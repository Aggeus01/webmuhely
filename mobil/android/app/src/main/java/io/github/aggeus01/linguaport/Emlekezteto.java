package io.github.aggeus01.linguaport;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

/** Napi emlékeztető: a telefon időzíti, internet nélkül is megjön. Ha aznap már volt tanulás, elmarad. */
public class Emlekezteto extends BroadcastReceiver {
    private static final String SZOL = "io.github.aggeus01.linguaport.SZOL", CSATORNA = "emlekezteto";

    static SharedPreferences tar(Context c) { return c.getSharedPreferences("emlekezteto", Context.MODE_PRIVATE); }

    private static PendingIntent jelzes(Context c) {
        return PendingIntent.getBroadcast(c, 1, new Intent(c, Emlekezteto.class).setAction(SZOL), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Megnyitja az appot a megadott képernyőn. */
    private static PendingIntent nyit(Context c, int szam, String hova) {
        Intent i = new Intent(c, MainActivity.class).putExtra(MainActivity.HOVA, hova);
        return PendingIntent.getActivity(c, szam, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** at: „óó:pp”, üresen kikapcsol. */
    static void allit(Context c, String at, String nev) {
        tar(c).edit().putString("at", at).putString("nev", nev).apply();
        idozit(c);
    }

    /** Személyes üzenetek naponként: {"éééé-hh-nn": [cím, szöveg, "quick" | "words" | "gram:<cella>"?]}; a harmadik elem mondja meg, mi nyíljon koppintásra. */
    static void uzenetek(Context c, String json) { tar(c).edit().putString("uzenetek", json).apply(); }

    /** A "quick" az 5 perces kört, a "words" a mai szavakat, a "gram:<cella>" annak a nyelvtannak a magyarázatát nyitja meg. */
    private static String hova(String mi) {
        if (mi.equals("quick")) return "/quick/5";
        if (mi.equals("words")) return "/quick/3";
        return mi.matches("gram:[\\w-]+") ? "/summary/" + mi.substring(5) : "/";
    }

    static void idozit(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        am.cancel(jelzes(c));
        String at = tar(c).getString("at", "");
        if (!at.matches("([01]\\d|2[0-3]):[0-5]\\d")) return;
        Calendar k = Calendar.getInstance();
        k.set(Calendar.HOUR_OF_DAY, Integer.parseInt(at.substring(0, 2)));
        k.set(Calendar.MINUTE, Integer.parseInt(at.substring(3)));
        k.set(Calendar.SECOND, 0);
        if (k.getTimeInMillis() <= System.currentTimeMillis() + 1000) k.add(Calendar.DATE, 1);
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, k.getTimeInMillis(), jelzes(c));
    }

    @Override public void onReceive(Context c, Intent i) {
        idozit(c);
        if (!SZOL.equals(i.getAction())) return;
        String ma = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        if (ma.equals(tar(c).getString("tanult", ""))) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (!nm.areNotificationsEnabled()) return;
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(CSATORNA, c.getString(R.string.csatorna), NotificationManager.IMPORTANCE_DEFAULT));
            b = new Notification.Builder(c, CSATORNA);
        } else b = new Notification.Builder(c);
        String nev = tar(c).getString("nev", ""), cim = c.getString(R.string.emlek_cim), szoveg = c.getString(R.string.emlek_szoveg);
        if (!nev.isEmpty()) cim = nev + ", " + cim.substring(0, 1).toLowerCase() + cim.substring(1);
        // a felület előre megírta a következő hónap személyes üzeneteit; ha a mai napra nincs, az általános szöveg megy
        JSONArray mai = null;
        try { mai = new JSONObject(tar(c).getString("uzenetek", "{}")).optJSONArray(ma); } catch (JSONException e) { /* sérült adat */ }
        if (mai != null && mai.length() >= 2) { cim = mai.optString(0, cim); szoveg = mai.optString(1, szoveg); }
        nm.notify(1, b.setSmallIcon(R.drawable.ic_notification_icon).setColor(0xFF96102A)
                .setContentTitle(cim).setContentText(szoveg).setStyle(new Notification.BigTextStyle().bigText(szoveg)).setAutoCancel(true)
                .setContentIntent(nyit(c, 2, mai == null ? "/" : hova(mai.optString(2)))).addAction(new Notification.Action.Builder(null, c.getString(R.string.emlek_rovid), nyit(c, 3, "/quick/5")).build())
                .build());
    }
}
