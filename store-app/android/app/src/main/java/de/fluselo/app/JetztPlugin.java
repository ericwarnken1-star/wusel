package de.fluselo.app;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.lang.ref.WeakReference;
import org.json.JSONException;

/** Verbindet nativ.js mit dem Widget und dem Timer auf dem Sperrbildschirm */
@CapacitorPlugin(name = "Jetzt")
public class JetztPlugin extends Plugin {

    private static WeakReference<JetztPlugin> offen = new WeakReference<>(null);

    @Override
    public void load() {
        offen = new WeakReference<>(this);
        lies(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent i) {
        super.handleOnNewIntent(i);
        lies(i);
    }

    /** „Los geht’s“ im Widget öffnet die App und legt den Wunsch zu den anderen */
    private void lies(Intent i) {
        String tat = i == null ? null : i.getStringExtra(Jetzt.EXTRA_TAT);
        if (tat == null) return;
        String id = i.getStringExtra(Jetzt.EXTRA_ID);
        i.removeExtra(Jetzt.EXTRA_TAT);
        // Aus der Liste der letzten Apps geöffnet: Der Tipp ist von früher
        if ((i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        Jetzt.merke(getContext(), tat, id == null ? "" : id, -1, "");
    }

    static void melde() {
        JetztPlugin p = offen.get();
        if (p != null) p.notifyListeners("tat", new JSObject());
    }

    @PluginMethod
    public void setze(PluginCall call) {
        try {
            Jetzt.setze(getContext(), call.getString("json", "{}"));
            call.resolve();
        } catch (JSONException e) {
            call.reject("json");
        }
    }

    @PluginMethod
    public void taten(PluginCall call) {
        call.resolve(new JSObject().put("json", Jetzt.hole(getContext())));
    }

    @PluginMethod
    public void weg(PluginCall call) {
        Jetzt.weg(getContext());
        call.resolve();
    }

    /** da: liegt schon ein Widget auf dem Startbildschirm? anheften: kann die App eins anbieten? */
    @PluginMethod
    public void info(PluginCall call) {
        AppWidgetManager m = AppWidgetManager.getInstance(getContext());
        ComponentName w = new ComponentName(getContext(), JetztWidget.class);
        call.resolve(new JSObject().put("da", m != null && m.getAppWidgetIds(w).length > 0).put("anheften", m != null && m.isRequestPinAppWidgetSupported()));
    }

    @PluginMethod
    public void anheften(PluginCall call) {
        AppWidgetManager m = AppWidgetManager.getInstance(getContext());
        boolean ok = m != null && m.isRequestPinAppWidgetSupported() && m.requestPinAppWidget(new ComponentName(getContext(), JetztWidget.class), null, null);
        call.resolve(new JSObject().put("ok", ok));
    }
}
