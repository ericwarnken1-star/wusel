package de.fluselo.app;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.widget.RemoteViews;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Was gerade dran ist, für das Widget und den Timer auf dem Sperrbildschirm. Den Stand schreibt index.html (jetztStand), er bleibt auf dem Gerät.
 * Aufbau: {bis, offen, fertig, geheim, sperr, aufgabe:{id,titel,min,um,schritte:[{t,d}],ab?}|null, termine:[{ab,bis,aufgabe}], timer:{titel,phase,laeuft,bis,rest}|null}
 */
final class Jetzt {

    static final String EXTRA_TAT = "fluselo.tat", EXTRA_ID = "fluselo.id", EXTRA_NR = "fluselo.nr";
    private static final String KANAL = "fokus";
    private static final int NR = 1;

    private Jetzt() {}

    private static SharedPreferences ablage(Context c) {
        return c.getSharedPreferences("fluselo.jetzt", Context.MODE_PRIVATE);
    }

    static JSONObject stand(Context c) {
        try {
            return new JSONObject(ablage(c).getString("stand", "{}"));
        } catch (JSONException e) {
            return new JSONObject();
        }
    }

    static synchronized void setze(Context c, String json) throws JSONException {
        new JSONObject(json); // Kaputtes gar nicht erst speichern
        ablage(c).edit().putString("stand", json).apply();
        zeige(c);
    }

    static synchronized void weg(Context c) {
        ablage(c).edit().clear().apply();
        zeige(c);
    }

    /* ---- Was im Widget angetippt wurde, wartet hier, bis index.html es abholt ---- */

    static synchronized void merke(Context c, String art, String id, int nr, String t) {
        try {
            JSONArray l = new JSONArray(ablage(c).getString("taten", "[]"));
            l.put(new JSONObject().put("art", art).put("id", id).put("nr", nr).put("t", t).put("at", System.currentTimeMillis()));
            ablage(c).edit().putString("taten", l.toString()).commit();
        } catch (JSONException ignored) {}
        JetztPlugin.melde();
    }

    static synchronized String hole(Context c) {
        String l = ablage(c).getString("taten", "[]");
        if (!"[]".equals(l)) ablage(c).edit().remove("taten").commit();
        return l;
    }

    /** Hakt einen Schritt gleich im Widget ab, damit der nächste erscheint, ohne dass Fluselo aufgeht */
    static synchronized void schritt(Context c, String id, int nr) {
        try {
            JSONObject s = stand(c);
            String text = null;
            JSONArray termine = s.optJSONArray("termine");
            int n = termine == null ? 0 : termine.length();
            for (int i = -1; i < n; i++) {
                JSONObject a = i < 0 ? s.optJSONObject("aufgabe") : termine.getJSONObject(i).optJSONObject("aufgabe");
                if (a == null || !id.equals(a.optString("id"))) continue;
                JSONObject x = a.getJSONArray("schritte").optJSONObject(nr);
                if (x == null || x.optBoolean("d")) continue; // zweimal getippt
                x.put("d", true);
                text = x.optString("t");
            }
            if (text == null) return;
            ablage(c).edit().putString("stand", s.toString()).commit();
            merke(c, "schritt", id, nr, text);
        } catch (JSONException ignored) {}
        zeige(c);
    }

    /* ---- Anzeigen ---- */

    static void zeige(Context c) {
        JSONObject s = stand(c);
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m == null ? new int[0] : m.getAppWidgetIds(new ComponentName(c, JetztWidget.class));
        for (int id : ids) m.updateAppWidget(id, bild(c, s, m.getAppWidgetOptions(id)));
        wecker(c, s, ids.length > 0);
        sperrbildschirm(c, s);
    }

    private static JSONObject aufgabe(JSONObject s, long jetzt) {
        JSONArray l = s.optJSONArray("termine");
        for (int i = 0; l != null && i < l.length(); i++) {
            JSONObject t = l.optJSONObject(i);
            if (t != null && t.optLong("ab") <= jetzt && jetzt < t.optLong("bis")) return t.optJSONObject("aufgabe");
        }
        return s.optJSONObject("aufgabe");
    }

    private static JSONObject laeuft(JSONObject s, long jetzt) {
        JSONObject t = s.optJSONObject("timer");
        return t != null && t.optBoolean("laeuft") && t.optLong("bis") > jetzt ? t : null;
    }

    private static String timerTitel(JSONObject t) {
        if ("break".equals(t.optString("phase"))) return "Kurze Pause";
        String x = t.optString("titel");
        return x.isEmpty() ? "Fokus" : x;
    }

    private static RemoteViews bild(Context c, JSONObject s, Bundle groesse) {
        long jetzt = System.currentTimeMillis();
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_jetzt);
        int hoch = groesse == null ? 0 : groesse.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
        // Was nicht hineinpasst, bleibt weg, sonst schneidet Android oben und unten etwas ab. Große Schrift braucht mehr Platz.
        float platz = hoch <= 0 ? 999 : hoch / Math.max(1f, c.getResources().getConfiguration().fontScale);
        boolean niedrig = platz < 130, winzig = platz < 88;

        String oben = "Fluselo", titel, schritt = "";
        String knopf = "", tat = "", id = "";
        int nr = -1;
        JSONObject timer = laeuft(s, jetzt);
        boolean frisch = s.optLong("bis") > jetzt;
        if (timer != null) {
            oben = "break".equals(timer.optString("phase")) ? "Durchatmen" : "Im Fokus";
            titel = timerTitel(timer);
            knopf = "Öffnen";
        } else if (!s.has("bis")) {
            titel = "Öffne Fluselo, dann steht hier dein nächster Schritt.";
        } else if (!frisch) {
            oben = "Neuer Tag";
            titel = "Tipp hier und schau, was heute passt.";
        } else {
            JSONObject a = aufgabe(s, jetzt);
            if (s.optBoolean("geheim")) {
                titel = a != null ? "Dein nächster Schritt wartet." : "Gerade ist nichts offen.";
            } else if (a == null) {
                titel = s.optInt("fertig") > 0 ? "Alles geschafft für heute." : "Was steht an?";
                knopf = s.optInt("fertig") > 0 ? "" : "Festhalten";
                tat = "neu";
            } else {
                String um = a.optString("um");
                boolean spaeter = jetzt < a.optLong("ab");
                oben = (spaeter ? "Als Nächstes" : "Jetzt dran") + (um.isEmpty() ? "" : " · " + um + " Uhr");
                titel = a.optString("titel");
                id = a.optString("id");
                knopf = spaeter ? "Schon anfangen" : "Los geht’s";
                tat = "fokus";
                JSONArray l = a.optJSONArray("schritte");
                for (int i = 0; l != null && i < l.length() && nr < 0; i++) {
                    JSONObject x = l.optJSONObject(i);
                    if (x != null && !x.optBoolean("d")) {
                        nr = i;
                        schritt = x.optString("t");
                    }
                }
                if (nr < 0 && l != null && l.length() > 0) {
                    schritt = "Alle Schritte geschafft.";
                    knopf = "Abhaken";
                    tat = "";
                }
            }
        }

        v.setTextViewText(R.id.oben, oben);
        v.setTextViewText(R.id.titel, titel);
        v.setViewVisibility(R.id.oben, platz < 150 ? View.GONE : View.VISIBLE);
        // Bei nur einer Zeile zählt der Schritt, den man abhaken kann
        v.setViewVisibility(R.id.titel, winzig && nr >= 0 ? View.GONE : View.VISIBLE);
        v.setInt(R.id.titel, "setMaxLines", niedrig || !schritt.isEmpty() ? 1 : 3);
        v.setTextViewText(R.id.schritt, schritt);
        v.setViewVisibility(R.id.zeile, schritt.isEmpty() ? View.GONE : View.VISIBLE);
        v.setViewVisibility(R.id.haken, nr >= 0 ? View.VISIBLE : View.GONE);
        if (nr >= 0) {
            v.setContentDescription(R.id.haken, "Schritt abhaken: " + schritt);
            Intent i = new Intent(c, JetztWidget.class).setAction(JetztWidget.SCHRITT).putExtra(EXTRA_ID, id).putExtra(EXTRA_NR, nr);
            v.setOnClickPendingIntent(R.id.haken, PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        }
        v.setViewVisibility(R.id.knopf, knopf.isEmpty() || niedrig ? View.GONE : View.VISIBLE);
        v.setTextViewText(R.id.knopf, knopf);
        v.setOnClickPendingIntent(R.id.knopf, oeffne(c, 2, tat, id));
        v.setOnClickPendingIntent(R.id.wurzel, oeffne(c, 3, "", ""));
        v.setViewVisibility(R.id.uhr, timer != null ? View.VISIBLE : View.GONE);
        v.setChronometerCountDown(R.id.uhr, true);
        v.setChronometer(R.id.uhr, SystemClock.elapsedRealtime() + (timer == null ? 0 : timer.optLong("bis") - jetzt), null, timer != null);
        return v;
    }

    private static PendingIntent oeffne(Context c, int nr, String tat, String id) {
        Intent i = new Intent(c, MainActivity.class).setAction("fluselo.jetzt." + nr).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (!tat.isEmpty()) i.putExtra(EXTRA_TAT, tat).putExtra(EXTRA_ID, id);
        return PendingIntent.getActivity(c, nr, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Neu zeichnen, wenn der Timer endet, ein Termin dran ist oder der Tag vorbei ist. Ohne Widget braucht es keinen Wecker. */
    private static void wecker(Context c, JSONObject s, boolean widget) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        Intent i = new Intent(c, JetztWidget.class).setAction(JetztWidget.WECHSEL);
        PendingIntent p = PendingIntent.getBroadcast(c, 4, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        long jetzt = System.currentTimeMillis(), dann = Long.MAX_VALUE;
        JSONObject t = laeuft(s, jetzt);
        if (t != null) dann = t.optLong("bis");
        if (s.optLong("bis") > jetzt) dann = Math.min(dann, s.optLong("bis"));
        JSONArray l = s.optJSONArray("termine");
        for (int n = 0; l != null && n < l.length(); n++) {
            JSONObject x = l.optJSONObject(n);
            if (x == null) continue;
            for (String k : new String[] { "ab", "bis" }) if (x.optLong(k) > jetzt) dann = Math.min(dann, x.optLong(k));
        }
        am.cancel(p);
        if (!widget || dann == Long.MAX_VALUE) return;
        try {
            am.setExactAndAllowWhileIdle(AlarmManager.RTC, dann + 500, p);
        } catch (SecurityException e) { // Android 12: genaue Wecker abgeschaltet
            am.set(AlarmManager.RTC, dann + 500, p);
        }
    }

    /** Der laufende Timer als stille, bleibende Nachricht. Android zählt selbst herunter und räumt sie am Ende weg. */
    private static void sperrbildschirm(Context c, JSONObject s) {
        NotificationManagerCompat m = NotificationManagerCompat.from(c);
        long jetzt = System.currentTimeMillis();
        JSONObject t = laeuft(s, jetzt);
        boolean darf = Build.VERSION.SDK_INT < 33 || c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        if (t == null || !s.optBoolean("sperr", true) || !darf) {
            m.cancel(KANAL, NR);
            return;
        }
        NotificationChannel k = new NotificationChannel(KANAL, "Fokus-Timer", NotificationManager.IMPORTANCE_LOW);
        k.setDescription("Zeigt auf dem Sperrbildschirm, wie lange dein Timer noch läuft");
        k.setShowBadge(false);
        m.createNotificationChannel(k);
        NotificationCompat.Builder b = timer(c, t).setContentTitle(timerTitel(t));
        String schritt = t.optString("schritt");
        if (!schritt.isEmpty()) b.setContentText(schritt);
        // Wer auf dem Sperrbildschirm keine Inhalte zeigen lässt, sieht nur die Zeit
        b.setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(timer(c, t).setContentTitle("Fokus-Timer").build());
        Notification n = b.build();
        m.notify(KANAL, NR, n);
    }

    private static NotificationCompat.Builder timer(Context c, JSONObject t) {
        long bis = t.optLong("bis");
        Bundle oben = new Bundle();
        oben.putBoolean("android.requestPromotedOngoing", true); // ab Android 16 auch oben in der Statusleiste
        return new NotificationCompat.Builder(c, KANAL)
            .addExtras(oben)
            .setSmallIcon(R.drawable.ic_stat_fluselo)
            .setColor(c.getColor(R.color.widget_knopf))
            .setWhen(bis).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true)
            .setTimeoutAfter(Math.max(1, bis - System.currentTimeMillis()))
            .setOngoing(true).setOnlyAlertOnce(true).setSilent(true)
            .setCategory(NotificationCompat.CATEGORY_STOPWATCH)
            .setContentIntent(oeffne(c, 5, "", ""));
    }
}
