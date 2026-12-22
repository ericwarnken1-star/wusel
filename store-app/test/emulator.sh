#!/bin/sh
# Läuft im Emulator bei GitHub: App starten, Foto machen, Abstürze und JavaScript-Fehler melden.
mkdir -p fotos
adb install -r android/app/build/outputs/apk/release/app-release.apk || exit 1
adb logcat -c
adb shell am start -W -n de.fluselo.app/.MainActivity
sleep 25
adb exec-out screencap -p > fotos/start.png
adb logcat -d > fotos/protokoll.txt
grep -E "Capacitor|chromium|AndroidRuntime" fotos/protokoll.txt | tail -40
adb shell pidof de.fluselo.app || { echo "App läuft nicht mehr"; exit 1; }
adb shell uiautomator dump /sdcard/ui.xml >/dev/null && adb shell cat /sdcard/ui.xml > fotos/ui.xml
grep -q "Anmelden" fotos/ui.xml && echo "Anmeldeseite ist zu sehen" || { echo "Anmeldeseite fehlt"; exit 1; }
convert fotos/start.png -resize 50% -quality 50 klein.jpg 2>/dev/null && { echo "FOTO-ANFANG"; base64 -w 200 klein.jpg; echo "FOTO-ENDE"; }
