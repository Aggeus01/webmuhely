package io.github.aggeus01.linguaport;

import android.content.Context;
import android.content.Intent;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/** Felolvasás és beszédfelismerés a telefon saját szolgáltatásaival. Minden hívása a fő szálon történik. */
class Hang {
    interface Vissza { void js(String fuggveny, Object... adatok); }

    private final Context c;
    private final Vissza ki;
    private TextToSpeech tts;
    private boolean kesz, kertek;
    private final Map<String, Voice> hangok = new HashMap<>();
    private SpeechRecognizer figyelo;
    // a Google-hangok kódneve nem árulja el, férfi vagy női hang-e; a párbeszédekhez ez kell
    private static final String NOI = " gba gbc gbg fis sfg iob iog tpc tpf ", FERFI = " gbb gbd rjs iol iom tpd ";

    Hang(Context c, Vissza ki) { this.c = c.getApplicationContext(); this.ki = ki; indit(); }

    private void indit() {
        tts = new TextToSpeech(c, allapot -> {
            kesz = allapot == TextToSpeech.SUCCESS;
            if (kesz) tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { ki.js("lpHid.mondat", id, "start"); }
                @Override public void onDone(String id) { ki.js("lpHid.mondat", id, "vege"); }
                @Override public void onError(String id) { ki.js("lpHid.mondat", id, "hiba"); }
                @Override public void onError(String id, int kod) { ki.js("lpHid.mondat", id, "hiba"); }
                @Override public void onRangeStart(String id, int tol, int ig, int kep) { ki.js("lpHid.mondat", id, "szo", tol, ig - tol); }
            });
            if (kertek) lista();
        });
    }

    void lista() {
        kertek = true;
        if (!kesz) return;
        JSONArray l = new JSONArray();
        hangok.clear();
        try {
            Set<Voice> mind = tts.getVoices();
            if (mind != null) for (Voice v : mind) {
                Locale h = v.getLocale();
                Set<String> f = v.getFeatures();
                if (h == null || f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                if (!h.getLanguage().startsWith("en") && !h.getLanguage().startsWith("hu")) continue;
                hangok.put(v.getName(), v);
                String nev = v.getName(), nem = "";
                for (String r : nev.split("-")) { if (NOI.contains(" " + r + " ")) nem = " female"; else if (FERFI.contains(" " + r + " ")) nem = " male"; }
                l.put(new JSONObject().put("id", nev).put("nev", nev + nem + (v.getQuality() >= Voice.QUALITY_VERY_HIGH ? " enhanced" : ""))
                        .put("nyelv", h.toLanguageTag()).put("net", v.isNetworkConnectionRequired()));
            }
        } catch (JSONException | RuntimeException e) { /* a gyári hang marad */ }
        ki.js("lpHid.hangok", l);
    }

    void mondd(String id, String szoveg, String hang, String nyelv, float tempo, float magas) {
        if (!kesz) { ki.js("lpHid.mondat", id, "hiba"); return; }
        Voice v = hangok.get(hang);
        if (v != null) tts.setVoice(v);
        else if (tts.setLanguage(Locale.forLanguageTag(nyelv.replace('_', '-'))) < TextToSpeech.LANG_AVAILABLE) { ki.js("lpHid.mondat", id, "hiba"); return; }
        tts.setSpeechRate(tempo);
        tts.setPitch(magas);
        if (tts.speak(szoveg, TextToSpeech.QUEUE_ADD, null, id) != TextToSpeech.SUCCESS) ki.js("lpHid.mondat", id, "hiba");
    }

    void hallgass() { if (kesz) tts.stop(); }

    boolean felismer() { return SpeechRecognizer.isRecognitionAvailable(c); }

    void figyelj(String nyelv, boolean kozben, int max) {
        elenged();
        SpeechRecognizer f = figyelo = SpeechRecognizer.createSpeechRecognizer(c);
        f.setRecognitionListener(new RecognitionListener() {
            private boolean el() { return figyelo == f; }
            @Override public void onReadyForSpeech(Bundle b) { if (el()) ki.js("lpHid.beszed", "start"); }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float v) { }
            @Override public void onBufferReceived(byte[] b) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onEvent(int t, Bundle b) { }
            @Override public void onPartialResults(Bundle b) { if (el()) ki.js("lpHid.beszed", "reszlet", valasz(b)); }
            @Override public void onResults(Bundle b) { if (!el()) return; ki.js("lpHid.beszed", "kesz", valasz(b)); vege(); }
            @Override public void onError(int kod) { if (!el()) return; ki.js("lpHid.beszed", "hiba", hiba(kod)); vege(); }
        });
        f.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, nyelv)
                .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, c.getPackageName())
                .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, kozben)
                .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, Math.max(1, max)));
    }

    void tiltott() { ki.js("lpHid.beszed", "hiba", "not-allowed"); ki.js("lpHid.beszed", "vege"); }

    void figyelesVege(boolean megszakit) {
        if (figyelo == null) return;
        if (!megszakit) { figyelo.stopListening(); return; }
        ki.js("lpHid.beszed", "hiba", "aborted");
        vege();
    }

    private void vege() { elenged(); ki.js("lpHid.beszed", "vege"); }

    private void elenged() { if (figyelo != null) { SpeechRecognizer f = figyelo; figyelo = null; f.destroy(); } }

    private static JSONArray valasz(Bundle b) {
        JSONArray l = new JSONArray();
        ArrayList<String> sz = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        float[] p = b.getFloatArray(SpeechRecognizer.CONFIDENCE_SCORES);
        if (sz != null) for (int i = 0; i < sz.size(); i++) {
            // a részeredmény gyakran üres: az nem eredmény
            if (sz.get(i) == null || sz.get(i).isEmpty()) continue;
            double e = p != null && i < p.length && p[i] >= 0 ? p[i] : 0.8;
            l.put(new JSONArray().put(sz.get(i)).put(Double.valueOf(e)));
        }
        return l;
    }

    private static String hiba(int kod) {
        switch (kod) {
            case SpeechRecognizer.ERROR_NO_MATCH: case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: return "no-speech";
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: return "not-allowed";
            case SpeechRecognizer.ERROR_AUDIO: return "audio-capture";
            case SpeechRecognizer.ERROR_NETWORK: case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: case SpeechRecognizer.ERROR_SERVER: return "network";
            case 12: case 13: return "language-not-supported";
            default: return "aborted";
        }
    }

    void zar() { elenged(); if (tts != null) tts.shutdown(); }
}
