package io.github.aggeus01.linguaport;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.MimeTypeMap;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.Toast;

import androidx.core.content.FileProvider;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.OutputStream;
import java.util.Collections;
import java.util.LinkedHashSet;

/** Az app egyetlen ablaka: a csomagban lévő felületet mutatja, és a telefon szolgáltatásait adja hozzá. */
public class MainActivity extends Activity {
    private static final String GAZDA = "appassets.androidplatform.net", KEZDO = "https://" + GAZDA + "/index.html";
    static final String HOVA = "hova";
    private static final int K_FELISMERES = 1, K_FELVETEL = 2, K_ERTESITES = 3, V_KEP = 11, V_MENTES = 12;

    private final Handler fo = new Handler(Looper.getMainLooper());
    private FrameLayout keret;
    private View teteje, nyito;
    private WebView web;
    private Hang hang;
    private Frissites frissites;
    private Runnable figyelesre;
    private PermissionRequest felvetelre;
    private ValueCallback<Uri[]> kepre;
    private Uri foto;
    private byte[] mentendo;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false);
        keret = new FrameLayout(this);
        keret.setBackgroundColor(getColor(R.color.sotet));
        teteje = new View(this);
        teteje.setBackgroundColor(getColor(R.color.bordo));
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.bordo));
        keret.addView(web, new FrameLayout.LayoutParams(-1, -1));
        keret.addView(teteje, new FrameLayout.LayoutParams(-1, 0, Gravity.TOP));
        nyito = nyitokep();
        keret.addView(nyito, new FrameLayout.LayoutParams(-1, -1));
        setContentView(keret);
        savok(true);
        teljesKepernyo(getResources().getConfiguration());
        ViewCompat.setOnApplyWindowInsetsListener(keret, (v, i) -> {
            androidx.core.graphics.Insets s = i.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            int bill = i.getInsets(WindowInsetsCompat.Type.ime()).bottom;
            FrameLayout.LayoutParams p = (FrameLayout.LayoutParams) web.getLayoutParams();
            p.setMargins(s.left, s.top, s.right, Math.max(s.bottom, bill));
            web.setLayoutParams(p);
            teteje.getLayoutParams().height = s.top;
            teteje.requestLayout();
            return WindowInsetsCompat.CONSUMED;
        });

        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        hang = new Hang(this, this::js);
        frissites = new Frissites(this, v -> js("lpHid.frissites", v));
        web.addJavascriptInterface(new Hid(), "LonAndroid");
        web.setWebViewClient(new Lap());
        web.setWebChromeClient(new Ablak());
        // ha a rendszer közben bezárta az appot, ugyanott folytatjuk
        String hol = b == null ? null : b.getString("hol");
        web.loadUrl(hol != null && hol.startsWith(KEZDO) ? hol : KEZDO + "#" + hova(getIntent()));
        // ha a felület valamiért nem jelez, a nyitókép akkor se maradjon ott
        fo.postDelayed(this::nyitoEl, 8000);
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::vissza);
    }

    @Override public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        teljesKepernyo(c);
    }

    /** Elfordított telefonon a rendszer sávjai eltűnnek, mint egy videónál; a szélről behúzva rövid időre előjönnek. */
    private void teljesKepernyo(Configuration c) {
        WindowInsetsControllerCompat w = WindowCompat.getInsetsController(getWindow(), keret);
        w.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        if (c.orientation == Configuration.ORIENTATION_LANDSCAPE && c.screenHeightDp <= 500) w.hide(WindowInsetsCompat.Type.systemBars());
        else w.show(WindowInsetsCompat.Type.systemBars());
    }

    /** Az értesítés melyik képernyőre visz; más app ne nyithasson meg akármit. */
    private static String hova(Intent i) {
        String h = i == null ? null : i.getStringExtra(HOVA);
        return h != null && h.matches("/[a-z0-9/]{0,30}") ? h : "/";
    }

    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        if (i.hasExtra(HOVA) && !"/".equals(hova(i))) js("(h=>{location.hash=h})", hova(i));
    }

    private View nyitokep() {
        FrameLayout f = new FrameLayout(this);
        f.setBackgroundColor(getColor(R.color.bordo));
        ImageView k = new ImageView(this);
        k.setImageResource(R.drawable.splash);
        int m = Math.round(220 * getResources().getDisplayMetrics().density);
        f.addView(k, new FrameLayout.LayoutParams(m, m, Gravity.CENTER));
        return f;
    }

    private void nyitoEl() {
        if (nyito == null) return;
        View v = nyito;
        nyito = null;
        v.animate().alpha(0).setDuration(180).withEndAction(() -> keret.removeView(v));
    }

    /** Az alsó rendszersáv színe a képernyő aljához igazodik. */
    private void savok(boolean sotet) {
        keret.setBackgroundColor(sotet ? getColor(R.color.sotet) : Color.WHITE);
        WindowInsetsControllerCompat w = WindowCompat.getInsetsController(getWindow(), keret);
        w.setAppearanceLightStatusBars(false);
        w.setAppearanceLightNavigationBars(!sotet);
        // régi telefonon a gombok csak fehérek lehetnek: ott sötét sáv kell alájuk
        if (Build.VERSION.SDK_INT < 26) getWindow().setNavigationBarColor(getColor(R.color.sotet));
    }

    private void js(String fuggveny, Object... adatok) {
        StringBuilder s = new StringBuilder(fuggveny).append('(');
        for (int i = 0; i < adatok.length; i++) {
            if (i > 0) s.append(',');
            s.append(adatok[i] instanceof String ? JSONObject.quote((String) adatok[i]) : String.valueOf(adatok[i]));
        }
        String kod = s.append(')').toString().replace("\u2028", " ").replace("\u2029", " ");
        fo.post(() -> { if (web != null) web.evaluateJavascript("try{" + kod + "}catch(e){console.error(e)}", null); });
    }

    // ---------- vissza ----------
    private void vissza() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("!!(window.lpVissza&&window.lpVissza())", v -> { if (!"true".equals(v)) moveTaskToBack(true); });
    }

    @SuppressLint("GestureBackNavigation")
    @Override public void onBackPressed() { vissza(); }

    // ---------- életciklus ----------
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); if (web != null && web.getUrl() != null) b.putString("hol", web.getUrl()); }
    @Override protected void onStart() { super.onStart(); if (web != null) web.onResume(); }
    @Override protected void onResume() { super.onResume(); frissites.nezd(); }
    @Override protected void onStop() { if (hang != null) { hang.hallgass(); hang.figyelesVege(true); } if (web != null) web.onPause(); super.onStop(); }
    @Override protected void onDestroy() {
        fo.removeCallbacksAndMessages(null);
        hang.zar();
        if (web != null) { keret.removeView(web); web.destroy(); web = null; }
        super.onDestroy();
    }

    // ---------- engedélyek ----------
    private boolean szabad(String mit) { return checkSelfPermission(mit) == PackageManager.PERMISSION_GRANTED; }

    @Override public void onRequestPermissionsResult(int kod, String[] mik, int[] e) {
        super.onRequestPermissionsResult(kod, mik, e);
        boolean ok = e.length > 0 && e[0] == PackageManager.PERMISSION_GRANTED;
        if (kod == K_FELISMERES && figyelesre != null) { if (ok) figyelesre.run(); else hang.tiltott(); figyelesre = null; }
        if (kod == K_FELVETEL && felvetelre != null) { if (ok) hangotAd(felvetelre); else felvetelre.deny(); felvetelre = null; }
        if (kod == K_ERTESITES) js("lpErtesites", ok);
    }

    private static void hangotAd(PermissionRequest r) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); }

    // ---------- más appok válasza ----------
    @Override protected void onActivityResult(int kod, int e, Intent i) {
        super.onActivityResult(kod, e, i);
        if (kod == V_KEP && kepre != null) {
            Uri[] u = null;
            if (e == RESULT_OK) {
                ClipData tobb = i == null ? null : i.getClipData();
                if (tobb != null && tobb.getItemCount() > 0 && tobb.getItemAt(0).getUri() != null) {
                    u = new Uri[tobb.getItemCount()];
                    for (int k = 0; k < u.length; k++) u[k] = tobb.getItemAt(k).getUri();
                }
                else if (i != null && i.getData() != null) u = new Uri[]{i.getData()};
                else if (foto != null) u = new Uri[]{foto};
            }
            kepre.onReceiveValue(u);
            kepre = null; foto = null;
        }
        if (kod == V_MENTES && mentendo != null) {
            if (e == RESULT_OK && i != null && i.getData() != null) {
                try (OutputStream o = getContentResolver().openOutputStream(i.getData())) { o.write(mentendo); szol("Elmentve."); }
                catch (IOException | RuntimeException x) { szol("Nem sikerült elmenteni."); }
            }
            mentendo = null;
        }
    }

    private void szol(String t) { Toast.makeText(this, t, Toast.LENGTH_SHORT).show(); }

    private void kint(Uri u) {
        String s = String.valueOf(u.getScheme());
        if (!s.equals("https") && !s.equals("http") && !s.equals("mailto") && !s.equals("tel")) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
        catch (ActivityNotFoundException e) { szol(s.equals("mailto") ? "Nincs levelező app a telefonon." : "Nem nyitható meg."); }
    }

    /** A felület fájljai az app csomagjából jönnek; minden más cím a telefon böngészőjében nyílik. */
    private class Lap extends WebViewClient {
        private final WebViewAssetLoader fajlok = new WebViewAssetLoader.Builder().setDomain(GAZDA).addPathHandler("/", this::fajl).build();

        private WebResourceResponse fajl(String ut) {
            if (ut.isEmpty()) ut = "index.html";
            try { return new WebResourceResponse(tipus(ut), "utf-8", getAssets().open("www/" + ut)); }
            catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0])); }
        }

        private String tipus(String ut) {
            String v = ut.substring(ut.lastIndexOf('.') + 1).toLowerCase();
            switch (v) {
                case "js": case "mjs": return "text/javascript";
                case "html": return "text/html";
                case "css": return "text/css";
                case "json": return "application/json";
                case "svg": return "image/svg+xml";
                case "webp": return "image/webp";
                case "woff2": return "font/woff2";
                case "mp3": return "audio/mpeg";
                case "ogg": return "audio/ogg";
                default: String t = MimeTypeMap.getSingleton().getMimeTypeFromExtension(v); return t != null ? t : "application/octet-stream";
            }
        }

        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return fajlok.shouldInterceptRequest(r.getUrl()); }

        /** Ami az oldalon belül, keretben nyílhat meg: a „nem vagyok robot” ablak és a bemutatók megjelenítője. */
        private boolean keretben(Uri u) {
            String h = u.getHost() == null ? "" : u.getHost();
            return "about".equals(u.getScheme()) || h.equals("challenges.cloudflare.com") || h.endsWith(".officeapps.live.com");
        }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (GAZDA.equals(u.getHost()) && "https".equals(u.getScheme())) return false;
            if (!r.isForMainFrame()) return !keretben(u);
            kint(u);
            return true;
        }

        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // kevés memóriánál a rendszer leállíthatja a megjelenítőt: újraindítjuk
            keret.removeView(web);
            web.destroy();
            web = null;
            recreate();
            return true;
        }
    }

    private class Ablak extends WebChromeClient {
        @Override public boolean onJsAlert(WebView v, String u, String t, JsResult r) { return kerdez(t, r, false); }
        @Override public boolean onJsConfirm(WebView v, String u, String t, JsResult r) { return kerdez(t, r, true); }
        private boolean kerdez(String t, JsResult r, boolean valaszt) {
            if (isFinishing()) { r.cancel(); return true; }
            AlertDialog.Builder b = new AlertDialog.Builder(MainActivity.this).setMessage(t).setPositiveButton(valaszt ? "Igen" : "Rendben", (d, i) -> r.confirm()).setOnCancelListener(d -> r.cancel());
            if (valaszt) b.setNegativeButton("Mégse", (d, i) -> r.cancel());
            b.show();
            return true;
        }

        @Override public void onPermissionRequest(PermissionRequest r) {
            boolean mic = false;
            for (String x : r.getResources()) mic |= PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(x);
            if (!mic || !GAZDA.equals(r.getOrigin().getHost())) { r.deny(); return; }
            if (szabad(Manifest.permission.RECORD_AUDIO)) { hangotAd(r); return; }
            if (felvetelre != null) felvetelre.deny();
            felvetelre = r;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, K_FELVETEL);
        }

        /** A felület kiterjesztéseket is adhat (.pdf), a rendszernek típus kell. */
        private String[] tipusok(String[] kert) {
            LinkedHashSet<String> t = new LinkedHashSet<>();
            for (String k : kert) for (String x : k.split(",")) {
                x = x.trim().toLowerCase();
                if (x.startsWith(".")) x = MimeTypeMap.getSingleton().getMimeTypeFromExtension(x.substring(1));
                if (x != null && !x.isEmpty()) t.add(x);
            }
            return t.isEmpty() ? new String[]{"image/*"} : t.toArray(new String[0]);
        }

        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (kepre != null) kepre.onReceiveValue(null);
            kepre = cb;
            foto = null;
            String[] tipusok = tipusok(p.getAcceptTypes());
            boolean csakKep = tipusok.length == 1 && tipusok[0].equals("image/*");
            Intent fajl = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(csakKep ? "image/*" : "*/*");
            if (!csakKep) fajl.putExtra(Intent.EXTRA_MIME_TYPES, tipusok);
            if (p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) fajl.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
            Intent valaszto = Intent.createChooser(fajl, csakKep ? "Kép kiválasztása" : "Kép vagy fájl kiválasztása");
            Intent gep = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            if (gep.resolveActivity(getPackageManager()) != null) {
                File m = new File(getCacheDir(), "fotok");
                m.mkdirs();
                foto = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fotok", new File(m, "foto.jpg"));
                gep.putExtra(MediaStore.EXTRA_OUTPUT, foto).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                gep.setClipData(ClipData.newRawUri("", foto));
                valaszto.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{gep});
            }
            // a „Fotózok” gomb egyből a kamerát nyitja
            try { startActivityForResult(p.isCaptureEnabled() && foto != null ? gep : valaszto, V_KEP); } catch (ActivityNotFoundException e) { kepre = null; return false; }
            return true;
        }
    }

    /** Amit a felület a telefontól kérhet (www/hid.js hívja). */
    private class Hid {
        @JavascriptInterface public void hangokKerese() { fo.post(() -> hang.lista()); }
        @JavascriptInterface public void mondd(String id, String t, String h, String ny, float tempo, float magas) { fo.post(() -> hang.mondd(id, t, h, ny, tempo, magas)); }
        @JavascriptInterface public void hallgass() { fo.post(() -> hang.hallgass()); }
        @JavascriptInterface public boolean vanFelismero() { return hang.felismer(); }
        @JavascriptInterface public void figyelj(String ny, boolean kozben, int max) {
            fo.post(() -> {
                if (szabad(Manifest.permission.RECORD_AUDIO)) { hang.figyelj(ny, kozben, max); return; }
                figyelesre = () -> hang.figyelj(ny, kozben, max);
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, K_FELISMERES);
            });
        }
        @JavascriptInterface public void figyelesVege(boolean megszakit) { fo.post(() -> hang.figyelesVege(megszakit)); }
        @JavascriptInterface public void nyomtat(String cim) {
            fo.post(() -> ((PrintManager) getSystemService(Context.PRINT_SERVICE)).print(cim, web.createPrintDocumentAdapter(cim), new PrintAttributes.Builder().build()));
        }
        @JavascriptInterface public void masol(String t) { fo.post(() -> ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Londinium", t))); }
        @JavascriptInterface public void mentes(String nev, String tipus, String b64) {
            byte[] adat = Base64.decode(b64, Base64.DEFAULT);
            fo.post(() -> {
                mentendo = adat;
                try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(tipus.split(";")[0]).putExtra(Intent.EXTRA_TITLE, nev), V_MENTES); }
                catch (ActivityNotFoundException e) { mentendo = null; szol("Nem sikerült elmenteni."); }
            });
        }
        @JavascriptInterface public void emlekezteto(String at, String nev) { Emlekezteto.allit(getApplicationContext(), at, nev); }
        @JavascriptInterface public void uzenetek(String json) { Emlekezteto.uzenetek(getApplicationContext(), json); }
        @JavascriptInterface public void tanult(String nap) { Emlekezteto.tar(getApplicationContext()).edit().putString("tanult", nap).apply(); }
        @JavascriptInterface public boolean ertesithet() { return ((NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE)).areNotificationsEnabled(); }
        @JavascriptInterface public void ertesitesKerese() {
            fo.post(() -> { if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, K_ERTESITES); else js("lpErtesites", false); });
        }
        @JavascriptInterface public void alja(boolean sotet) { fo.post(() -> savok(sotet)); }
        @JavascriptInterface public String verzio() { try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; } catch (PackageManager.NameNotFoundException e) { return ""; } }
        @JavascriptInterface public void frissits() { fo.post(() -> frissites.most()); }
        @JavascriptInterface public void kesz() { fo.post(() -> { nyitoEl(); frissites.nezd(); }); }
    }
}
