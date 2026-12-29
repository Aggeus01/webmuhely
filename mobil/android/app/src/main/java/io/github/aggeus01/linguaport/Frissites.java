package io.github.aggeus01.linguaport;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;

import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;

/** Új verzió a Play Áruházban: megkérdezi, van-e, és a Play saját ablakával frissít. Ha az app nem a Playről van, csendben marad. */
class Frissites {
    interface Jelez { void van(int verzio); }

    private static final AppUpdateOptions TELJES = AppUpdateOptions.defaultOptions(AppUpdateType.IMMEDIATE);
    private final Activity app;
    private final AppUpdateManager bolt;
    private final Jelez jelez;

    Frissites(Activity app, Jelez jelez) {
        this.app = app;
        this.jelez = jelez;
        bolt = AppUpdateManagerFactory.create(app.getApplicationContext());
    }

    /** Minden megnyitáskor: 0, ha nincs új verzió. A félbemaradt frissítést folytatja. */
    void nezd() {
        bolt.getAppUpdateInfo().addOnSuccessListener(i -> {
            if (app.isFinishing() || app.isDestroyed()) return;
            if (i.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS) bolt.startUpdateFlow(i, app, TELJES);
            else jelez.van(i.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE ? i.availableVersionCode() : 0);
        });
    }

    /** A „Frissítem” gomb. Egy lekérdezés csak egy indításra jó, ezért itt újra kérdezünk. */
    void most() {
        bolt.getAppUpdateInfo().addOnSuccessListener(i -> {
            if (app.isFinishing() || app.isDestroyed()) return;
            if (i.isUpdateTypeAllowed(TELJES)) bolt.startUpdateFlow(i, app, TELJES).addOnFailureListener(e -> aruhaz()); else aruhaz();
        }).addOnFailureListener(e -> aruhaz());
    }

    private void aruhaz() {
        Uri lap = Uri.parse("market://details?id=" + app.getPackageName());
        try { app.startActivity(new Intent(Intent.ACTION_VIEW, lap)); }
        catch (ActivityNotFoundException e) { /* nincs Play Áruház a telefonon */ }
    }
}
