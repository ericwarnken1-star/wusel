#!/bin/sh
# Läuft im Emulator bei GitHub: App starten, Foto machen, Abstürze und JavaScript-Fehler melden.
mkdir -p fotos
adb install -r android/app/build/outputs/apk/release/app-release.apk || exit 1
# Der Startbildschirm des Emulators hängt manchmal, sein Hinweisfenster verdeckt dann die App. Hänger von Fluselo selbst fallen unten auf.
adb shell settings put global hide_error_dialogs 1
adb logcat -c
adb shell am start -W -n de.fluselo.app/.MainActivity
# Bis zu zwei Minuten warten: Der Emulator ist unterschiedlich schnell, und die Webansicht meldet ihre Texte oft erst beim zweiten Nachsehen.
da=; n=0
while [ $n -lt 12 ]; do
  n=$((n+1)); sleep 10
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 && adb shell cat /sdcard/ui.xml > fotos/ui.xml
  grep -q "Konto anlegen" fotos/ui.xml 2>/dev/null && { da=1; break; }
  # Hängt eine andere App des Emulators (Startbildschirm, Einrichtung), ihr Fenster mit „Close app“ wegtippen und Fluselo wieder nach vorn holen.
  h=$(grep -oE "text=\"[^\"]* isn't responding" fotos/ui.xml 2>/dev/null | cut -c7-)
  if [ -n "$h" ] && [ "$h" != "Fluselo isn't responding" ]; then
    echo "Im Emulator: $h. Hinweis wird geschlossen"
    p=$(tr '>' '\n' < fotos/ui.xml | grep 'text="Close app"' | sed -E 's/.*bounds="\[([0-9]+),([0-9]+)\]\[([0-9]+),([0-9]+)\]".*/\1 \2 \3 \4/')
    set -- $p; [ $# -eq 4 ] && adb shell input tap $((($1+$3)/2)) $((($2+$4)/2))
    sleep 2; adb shell am start -n de.fluselo.app/.MainActivity
  fi
done
adb exec-out screencap -p > fotos/start.png
adb logcat -d > fotos/protokoll.txt
grep -E "Capacitor|chromium|AndroidRuntime|ANR in" fotos/protokoll.txt | tail -40
convert fotos/start.png -resize 50% -quality 50 klein.jpg 2>/dev/null && { echo "FOTO-ANFANG"; base64 -w 200 klein.jpg; echo "FOTO-ENDE"; }
adb shell pidof de.fluselo.app || { echo "App läuft nicht mehr"; exit 1; }
# Nur Abstürze von Fluselo und seiner Webansicht zählen. Das Ablesewerkzeug uiautomator stürzt manchmal selbst ab, ohne „Process:“-Zeile.
grep -E "ANR in de\.fluselo|AndroidRuntime: Process: (de\.fluselo|com\.google\.android\.webview)" fotos/protokoll.txt && { echo "Fluselo hängt oder ist abgestürzt"; exit 1; }
[ -n "$da" ] && { echo "Anmeldeseite ist zu sehen (Versuch $n)"; exit 0; }
echo "Anmeldeseite fehlt. Zu sehen ist:"; grep -oE '(text|package)="[^"]+"' fotos/ui.xml | sort -u | head -40
exit 1
