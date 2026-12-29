## Neue Versionen online stellen (GitHub)

Der Code liegt im öffentlichen GitHub-Speicher `ericwarnken1-star/wusel`. Ist Cloudflare Pages mit diesem Speicher verbunden, geht jede Änderung auf `main` automatisch online. Einstellungen dort: Branch `main`, Build-Befehl leer, Ausgabeordner `wusel-app`. Die Datei `netlify.toml` gilt nur noch für die alte Seite bei Netlify.

# Fluselo betreiben

Ordner:
- `wusel-app/` ist die fertige Web-App (App, Verwaltung, Rechtstexte). Diesen Ordner lädst du hoch.
- `store-app/` macht aus derselben Web-App die Handy-App für iPhone und Android (siehe „Handy-Apps“).
- `supabase/` enthält die Datenbank-Einrichtung (SQL) und den Quelltext der Server-Funktionen (`fokus-ai`, `fokus-stripe`, `fokus-cancel`, `fokus-push`, `fokus-stimme`, `fokus-support`).

Fluselo läuft im selben Supabase-Projekt wie DigiFit (Projektname in Supabase: „Zeus“). Alle Fluselo-Tabellen beginnen mit `fokus_`, die DigiFit-Tabellen werden nicht angefasst. Beide Apps teilen sich die Konten: Wer ein DigiFit-Konto hat, meldet sich in Fluselo damit an. Wird ein Konto in der DigiFit-Verwaltung gelöscht, sind auch seine Fluselo-Daten weg.

## Einmalig einrichten (im Projekt „Zeus“ schon erledigt: Schritt 1 und 6)

1. **Datenbank anlegen:** SQL Editor → Inhalt von `supabase/fokus.sql` einfügen → Run. Danach dasselbe mit `supabase/fokus_zugang.sql` `supabase/fokus_gemeinsam.sql` (Aufgaben zu zweit) `supabase/fokus_einladung.sql` (Partner per Code) `supabase/fokus_meldungen.sql` (gemeldete KI-Antworten) `supabase/fokus_kostenlos.sql` (kostenlos ohne KI) `supabase/fokus_erinnern.sql` (Erinnerungen) und ganz am Ende `supabase/fokus_partner.sql` (Partner-Modus, aktueller Stand), in dieser Reihenfolge. Führst du eine der früheren Dateien noch mal aus, danach immer auch `fokus_partner.sql`. In einem anderen Projekt vorher in `fokus_erinnern.sql` die Adresse in `fokus_push_tick` anpassen. Stripe-Links trägst du in der Verwaltung bei den Paketen ein.
2. **KI-Schlüssel:** console.anthropic.com → API Keys → neuen Schlüssel anlegen. Dort am besten auch ein monatliches Ausgabelimit setzen. Dann in Supabase: Edge Functions → Secrets → `ANTHROPIC_API_KEY` = dein Schlüssel. Für die natürlichen Stimmen genauso `ELEVENLABS_API_KEY` (elevenlabs.io → Developers → API Keys, nur „Text to Speech“ erlauben und ein Limit setzen, die Zahl ohne Punkt, also 20000). Fehlt er, liest die Gerätestimme vor.
3. **Online stellen:** dash.cloudflare.com → Workers & Pages → Create application → Pages → „Import an existing Git repository“ → `wusel` wählen, Einstellungen wie oben. Der Projektname wird zur Adresse, z. B. `https://NAME.pages.dev`. Fluselo läuft unter `https://fluselo.pages.dev`. Bei einer neuen Adresse auch `WEB` in `store-app/nativ.js` ändern. Wichtig: nicht „Direct Upload“ nehmen, das lässt sich später nicht mit GitHub verbinden.
4. **Adresse bei Supabase eintragen:** Authentication → URL Configuration → unter Redirect URLs deine Adresse mit `/**` hinzufügen. Die Site URL gehört DigiFit und bleibt, wie sie ist. Ohne den Eintrag landen Bestätigungs-Mails aus Fluselo bei DigiFit.
5. **Konto anlegen:** Deine Adresse öffnen, registrieren, Mail bestätigen.
6. **Admin werden:** Im SQL Editor ausführen (deine E-Mail einsetzen):
   `insert into public.fokus_admins(uid) select id from auth.users where lower(email)=lower('DEINE@EMAIL.DE');`
- **Automatischer Kalender:** `supabase/fokus_kalender.sql` im SQL Editor ausführen und die Funktion `fokus-cal` ohne JWT-Prüfung installieren (bei DigiFit schon erledigt).
- **Eigene Termine in Fluselo:** `supabase/fokus_termine.sql` im SQL Editor ausführen und die Funktion `fokus-termine` mit JWT-Prüfung installieren (alle drei Dateien aus dem Ordner). Sie holt die Kalender-Links der Nutzer ab. In den Handy-Apps geht es auch ohne Link, direkt vom Gerät.
- **Anleitung fürs Handy:** `https://deine-adresse/installieren.html`.
- **Vorteile:** `https://deine-adresse/vorteile.html`, auf der Startseite der gelbe Reiter „Ihre Vorteile“. Nach dem Verkaufsstart verschwindet dort „kostenlos“ von selbst.
- **Preisseite:** `https://deine-adresse/preise.html` zeigt „Fluselo ist kostenlos“, nach dem Verkaufsstart die aktiven Pakete.
7. **Verwaltung:** `https://deine-adresse/admin.html`. Dort schaltest du neue Konten frei, vergibst Zugänge und bearbeitest Pakete.

Aufs Handy: Adresse im Handy-Browser öffnen → Teilen → „Zum Home-Bildschirm“.

## Handy-Apps (iPhone und Android)

Beide Apps packen `wusel-app/` fest ein. Eine neue Version braucht also einen neuen Bau, die Webseite aktualisiert sie nicht mit. Die Versionsnummer steht nur in `store-app/package.json`.

**iPhone:** GitHub baut auf einem Mac in der Cloud (`.github/workflows/iphone.yml`). Einmalig unter GitHub → Settings → Secrets and variables → Actions anlegen: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (Inhalt der .p8-Datei) und `APPLE_TEAM_ID`. Der Schlüssel kommt aus App Store Connect → Benutzer und Zugriff → Integrationen, Rolle „Admin“. Danach: Actions → „iPhone-App“ → „Run workflow“ auf `main`. Die App landet bei TestFlight.

**Android:** Einmalig zwei Secrets anlegen: `ANDROID_KEYSTORE_B64` und `ANDROID_KEYSTORE_PASS`. Danach reicht eine höhere Version in `store-app/package.json` auf `main`, GitHub baut und veröffentlicht sie von selbst. Von Hand geht es mit `store-app/android-bauen.sh`. Der Signatur-Schlüssel liegt nicht auf GitHub, sondern in den Projektdateien unter `wusel/store/geheim`. Geht er verloren, lassen sich installierte Apps nicht mehr aktualisieren.

**Regeln:** In den Handy-Apps stehen keine Preise und keine Links zu Stripe. Wer im App Store digitale Pakete verkauft, muss Apples In-App-Kauf anbieten.

## Kostenlos ohne KI (Stand jetzt)

Solange „Verkauf starten“ aus ist, nutzen alle Fluselo kostenlos und ohne KI, ohne Preise und ohne Kauf-Knöpfe.
- **KI** haben nur Admins und Konten, denen du unter Verwaltung → Nutzer → „Zugang vergeben“ ein Paket mit KI gibst (z. B. Basis oder Plus). Der Server prüft das bei jeder Anfrage. Die Person stimmt vorher in der App zu, dass Eingaben an Anthropic gehen.
- **Läuft ein Paket ab**, geht es kostenlos und ohne KI weiter. „Pausiert“ sperrt ein Konto ganz.
- **Neue Konten** kommen direkt rein, oder sie warten auf deine Freischaltung. Das stellst du unter Verwaltung → Gewerbe um. Für die Apple-Prüfung muss die Freischaltung aus sein.
- **Eingeladene Partner** warten nie: Wer einen gültigen Einladungscode hat, kommt sofort kostenlos und ohne KI rein. Ein Code öffnet ein Konto, und jede Person kann so höchstens 5 Konten in 30 Tagen hereinholen.

## Später: Verkauf starten

Wer sich in der kostenlosen Zeit angemeldet hat, behält das Paket „Kostenlos“ ohne KI. Neue Konten bekommen dann die Probezeit.


1. Gewerbe anmelden.
2. In der Verwaltung unter „Gewerbe“ deine Daten eintragen. Impressum, Datenschutz und AGB füllen sich damit automatisch. Lass die Texte trotzdem prüfen (Anwalt oder Dienst wie eRecht24), vor allem wegen Gesundheitsdaten und Widerrufsrecht. In der Datenschutzerklärung (`wusel-app/datenschutz.html`) steht Cloudflare als Hosting-Anbieter, bei einem Wechsel anpassen.
3. Stripe-Konto anlegen (stripe.com). Pro Paket einen **Payment Link** mit wiederkehrender Zahlung erstellen, als Weiterleitung nach der Zahlung deine App-Adresse eintragen. Den Link in der Verwaltung beim Paket einfügen.
4. In Stripe unter Entwickler → Webhooks den Endpunkt aus der Verwaltung (Seite „Start“) anlegen, Ereignisse: `checkout.session.completed`, `checkout.session.async_payment_succeeded` (Lastschrift), `invoice.paid`, `customer.subscription.deleted`. Das Signing Secret in Supabase als Secret `WUSEL_STRIPE_WEBHOOK_SECRET` speichern, den geheimen Stripe-Schlüssel als `STRIPE_SECRET_KEY` (für den Kündigungsknopf).
5. In der Verwaltung das Häkchen „Rechtstexte geprüft“ setzen und **Verkauf starten**.

## Partner-Modus testen

`store-app/test/partner-server.sh` startet einen echten Supabase-Server auf deinem Rechner (braucht Docker) und spielt die SQL-Dateien ein. `node store-app/test/partner.test.cjs` spielt dann mit echten Testkonten alles durch: einladen, verbinden, teilen, Funkloch, Grüße, trennen, löschen und fremde Zugriffe. Das Live-Projekt wird dabei nicht angefasst.

## Gut zu wissen

- **Sicherheit:** `supabase/fokus_sicherheit.sql` gehört ganz ans Ende der SQL-Dateien. Führst du eine frühere noch mal aus, danach immer auch diese. Testen: erst `store-app/test/partner-server.sh`, dann `node store-app/test/sicherheit.test.cjs`.
- **Konto:** `node store-app/test/konto.test.cjs` spielt auf demselben Testserver anlegen, anmelden, Passwort vergessen, zwei Geräte, abmelden, löschen und die Zugriffsrechte durch. Die drei Tests nacheinander starten, nicht gleichzeitig.
- **KI für alle (gratis mit Limit):** `supabase/fokus_ki_frei.sql` ganz am Ende ausführen, auch nach `fokus_sicherheit.sql` und `fokus_testkauf.sql`, und die Funktion `fokus-ai` neu installieren. Danach ist noch nichts an. Ein- und ausschalten, Anfragen pro Tag und Monatsbudget: Verwaltung → „Start“ → „KI für alle“. Dort stehen auch die Kosten des Monats. Ändert Anthropic die Preise oder wechselst du das Modell, `PREIS` in `supabase/functions/fokus-ai/index.ts` anpassen. Testen: `NUR=Gratis-KI node store-app/test/sicherheit.test.cjs`.
- **Treffpunkt auf dem Globus:** `supabase/fokus_treff.sql` ganz am Ende ausführen. Ansicht und Tiere stehen in `wusel-app/treff.js`, dort auch die Listen für Spitznamen und Grüße (nur hinten anfügen und die Grenzen im SQL mitziehen). Freien Text gibt es absichtlich nicht: Dafür bräuchte es Melden, Blockieren, ein Mindestalter und jemanden, der sich kümmert. Testen: erst `store-app/test/partner-server.sh`, dann `node store-app/test/treff.test.cjs`.
- **Support:** Im Profil unter „Fragen und Support“ kommen zuerst fertige Antworten (`wusel-app/support.js`) oder, wo die KI an ist, die KI. Der Rest wird ein Ticket, auf Wunsch mit Bildern und Videos. Du bekommst eine Mail ohne den Inhalt und antwortest unter Verwaltung → „Support“. Einrichten: `supabase/fokus_support.sql` nach `fokus_erinnern.sql` ausführen und die Funktion `fokus-support` ohne JWT-Prüfung installieren. Die Mails gehen über die Secrets `SMTP_USER` und `SMTP_PASS`, die auch DigiFit benutzt. Ändern sich Namen oder Wege in der App, die Antworten in `support.js` mit anpassen. Testen: `NUR=Support node store-app/test/sicherheit.test.cjs`.
- **Kauf testen, ohne den Verkauf zu starten:** `supabase/fokus_testkauf.sql` nach `fokus_kostenlos.sql` ausführen. Wie du ein Konto zum Tester machst, steht oben in der Datei. Löscht der Tester seine Fluselo-Daten, ist er danach kein Tester mehr.
- **Schutzschicht:** `wusel-app/_headers` legt fest, mit welchen Adressen die Webseite reden darf. Kommt ein neuer Dienst dazu, muss er dort unter `connect-src` stehen, sonst blockt ihn der Browser.
- **Supabase kostenlos:** Projekte im kostenlosen Tarif werden nach einer Woche ohne Nutzung pausiert, und die eingebauten Mails sind auf wenige pro Stunde begrenzt. Für den echten Verkauf: Supabase Pro und unter Authentication → SMTP einen eigenen Mail-Versand (z. B. Brevo, Postmark) eintragen.
- **KI-Kosten:** Jede KI-Anfrage kostet dich einen kleinen Betrag bei Anthropic. Die Tageslimits pro Paket schützen dich. Behalte die Zahlen in der Anthropic-Konsole und den KI-Zähler in der Verwaltung im Blick.
- **Grenzen des Buddys:** Flirten höchstens „Frech“, nur nach Bestätigung 18+, nichts Sexuelles. Das ist auch für die App-Stores und die Nutzungsrichtlinien von Anthropic wichtig.
- Fluselo ist kein Medizinprodukt. Werbe nicht mit Heilversprechen (z. B. „hilft gegen ADHS“), sonst kann die App als Medizinprodukt gelten.
