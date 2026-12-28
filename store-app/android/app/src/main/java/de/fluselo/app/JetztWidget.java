package de.fluselo.app;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

/** Das Widget „Dein nächster Schritt“. Was darin steht, entscheidet Jetzt.java. */
public class JetztWidget extends AppWidgetProvider {

    static final String SCHRITT = "de.fluselo.app.SCHRITT", WECHSEL = "de.fluselo.app.WECHSEL";

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (SCHRITT.equals(a)) Jetzt.schritt(c, i.getStringExtra(Jetzt.EXTRA_ID), i.getIntExtra(Jetzt.EXTRA_NR, -1));
        else if (WECHSEL.equals(a)) Jetzt.zeige(c);
        else super.onReceive(c, i);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        Jetzt.zeige(c);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle groesse) {
        Jetzt.zeige(c);
    }
}
