// Kiejtés-ellenőrzés: a diák felvesz legfeljebb 45 másodpercet, és az AI a hangot hallgatja meg (nem az átiratot).
// Használja: a szóbeli eredménylapja (js/views/oral.js) és a Kiejtésjavító „Az AI meghallgat” része (js/views/pron.js).
// A felvétel nem kerül tárolásra. A böngésző beszédfelismerője nem kell hozzá, ezért iPhone-on és Firefoxban is megy.
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { startRecording, toWavBase64 } from './mic.js';
import { say, stopVoice } from './voice.js';
import { logActivity } from './activity.js';

const MAX_SEC = 45;
const accentNow = () => (localStorage.getItem('lp_accent') === 'US' ? 'US' : 'GB');

// box: ide rajzol. target: a felolvasandó szöveg; ha nincs, question: a kérdés, amire szabadon válaszol.
export function mountHear(box, { target = '', question = '', level = 'B1' } = {}) {
    let rec = null, timer = null, url = '';
    box.innerHTML = `<div class="lp-hear">
        <div class="small text-muted">${target ? 'Olvasd fel hangosan:' : 'Válaszolj szabadon, 20–45 másodpercben:'}</div>
        <div class="lp-hear-text lp-en">${esc(target || question)}</div>
        <div class="d-flex flex-wrap align-items-center gap-2 mt-2">
            <button type="button" class="btn btn-lp" data-h="rec"><i class="fa-solid fa-microphone me-1"></i>Felvétel indítása</button>
            <button type="button" class="btn btn-light" data-h="sample"><i class="fa-solid fa-volume-high me-1"></i>${target ? 'Minta (gépi hang)' : 'Kérdés felolvasása'}</button>
            <span class="lp-clock" data-h="clock" hidden></span></div>
        <div data-h="play" class="mt-2"></div>
        <div data-h="res" aria-live="polite"></div></div>`;
    const $ = k => box.querySelector(`[data-h="${k}"]`);
    const btn = $('rec');

    const Idle = () => {
        clearInterval(timer); rec = null; btn.disabled = false; btn.classList.remove('mic-on'); $('clock').hidden = true;
        btn.innerHTML = `<i class="fa-solid fa-microphone me-1"></i>${url ? 'Újra felveszem' : 'Felvétel indítása'}`;
    };
    $('sample').addEventListener('click', () => { if (rec) return; stopVoice(); say(target || question, { accent: accentNow(), rate: 0.88 }); });
    btn.addEventListener('click', async () => {
        if (rec) { rec.stop(); return; }
        stopVoice(); btn.disabled = true;
        try { rec = await startRecording({ maxMs: MAX_SEC * 1000 }); } catch (e) { toast(e.message, 5000); Idle(); return; }
        btn.disabled = false; btn.classList.add('mic-on'); btn.innerHTML = '<i class="fa-solid fa-stop me-1"></i>Kész';
        $('res').innerHTML = ''; $('play').innerHTML = '';
        let left = MAX_SEC;
        const clock = $('clock'); clock.hidden = false; clock.textContent = `0:${left}`;
        timer = setInterval(() => {
            if (!box.isConnected) { clearInterval(timer); rec?.stop(); return; }
            left = Math.max(0, left - 1); clock.textContent = `0:${String(left).padStart(2, '0')}`;
        }, 1000);
        const blob = await rec.done;
        if (url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(blob);
        Idle();
        if (!box.isConnected) { URL.revokeObjectURL(url); return; }
        $('play').innerHTML = `<div class="small mb-1">Hallgasd vissza magad, aztán kérd az értékelést:</div>
            <audio controls src="${url}" class="lp-hear-audio"></audio>
            <div><button type="button" class="btn btn-ink mt-2" data-h="go"><i class="fa-solid fa-ear-listen me-1"></i>Hallgassa meg az AI</button></div>
            <div class="small text-muted mt-1">A felvételt az AI meghallgatja, de az oldal nem tárolja el.</div>`;
        $('go').addEventListener('click', () => Judge(blob));
    });

    async function Judge(blob) {
        const res = $('res'), go = $('go');
        if (store.isDemo()) { res.innerHTML = '<div class="lp-tip">Bemutató módban nincs AI-értékelés.</div>'; return; }
        go.disabled = true; btn.disabled = true;
        res.innerHTML = '<div class="mt-2"><i class="fa-solid fa-spinner fa-spin me-1"></i>Az AI hallgatja a felvételedet…</div>';
        try {
            const wav = await toWavBase64(blob);
            if (wav.silent || wav.seconds < 2) throw new Error('Alig hallatszik valami a felvételen. Beszélj közelebb a mikrofonhoz, és vedd fel újra.');
            const r = await store.aiCall('hear_speech', { audio: wav.data, target, question, level });
            if (!r.speech) throw new Error('Az AI nem hallott érthető angol beszédet. Vedd fel újra, csendesebb helyen.');
            for (const w of (r.words || []).slice(0, 6)) store.mistakeAdd({ category: 'kiejtés', wrong: w.said_hu, correct: w.word, note: w.how_hu }).catch(() => {});
            logActivity('speaking', 8);
            res.innerHTML = ResultHtml(r);
            res.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { stopVoice(); say(b.dataset.say, { accent: accentNow(), rate: 0.7 }); }));
        } catch (e) { res.innerHTML = `<div class="text-danger small mt-2">${esc(e.message)}</div>`; }
        go.disabled = false; btn.disabled = false;
    }
}

function ResultHtml(r) {
    const p = Math.max(0, Math.min(100, Math.round(Number(r.score) || 0)));
    return `<div class="lp-hear-res">
        <div class="d-flex align-items-center gap-3"><div class="lp-pn-score ${p >= 80 ? 'ok' : p >= 55 ? 'mid' : 'bad'}">${p}%</div>
            <div><b>Ennyire vagy érthető</b><div class="small text-muted">tájékoztató becslés a hangod alapján</div></div></div>
        <p class="mb-2">${esc(r.summary_hu)}</p>
        <div class="small mb-2"><b>Ezt hallottam:</b> <span class="lp-en">„${esc(r.heard)}”</span></div>
        ${(r.words || []).map(w => `<div class="lp-fix"><b class="lp-en">${esc(w.word)}</b> <button type="button" class="btn btn-sm btn-light py-0" data-say="${esc(w.word)}" aria-label="${esc(w.word)} meghallgatása"><i class="fa-solid fa-volume-high"></i></button>
            <div class="small">Így hangzott: <span class="wrong">${esc(w.said_hu)}</span> → <span class="right">${esc(w.right_hu)}</span></div><div class="small">${esc(w.how_hu)}</div></div>`).join('')}
        <div class="small mb-1"><b>Tempó, hangsúly:</b> ${esc(r.flow_hu)}</div>
        <div class="small"><b>A következő felvételnél:</b> ${esc(r.next_hu)}</div></div>`;
}
