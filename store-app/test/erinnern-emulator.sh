#!/bin/bash
# Läuft im Emulator bei GitHub: Kommen Erinnerungen pünktlich, wenn die App beendet ist, das Handy tief schläft oder neu gestartet wurde?
APP=de.fluselo.app; mkdir -p fotos; fehler=0
sagt(){ adb logcat -d 2>/dev/null | grep -o "PROBE $1 .*" | tail -1 | sed -E 's/" *,? *source:.*//; s/ -- From.*//; s/ - File:.*//'; }
soll(){ echo "$PLAN" | python3 -c "import json,sys;s=sys.stdin.read();print(json.loads(s[s.index('{'):s.rindex('}')+1])['$1'])"; }
# Sekunden zwischen geplanter und wirklicher Zeit
kam(){ adb shell dumpsys notification --noredact > fotos/meldungen.txt; python3 - "$1" "$(soll "$1")" <<'P'
import re,sys
t=open('fotos/meldungen.txt',errors='ignore').read();titel,soll=sys.argv[1],int(sys.argv[2])
for b in re.split(r'(?=NotificationRecord\()',t):
    if 'de.fluselo.app' in b[:400] and re.search(r'android\.title=\S+ \('+re.escape(titel)+r'\)',b):
        m=re.search(r'\bwhen=(\d{12,})',b) or re.search(r'mCreationTimeMs=(\d+)',b)
        if m:print(round((int(m.group(1))-soll)/1000,1));break
P
}
pruefe(){ # Name, wie lange höchstens warten
  local ende=$(( $(soll "$1")/1000 + $2 )) d=
  while [ "$(adb shell date +%s | tr -d '\r')" -lt "$ende" ]; do d=$(kam "$1"); [ -n "$d" ] && break; sleep 3; done
  if [ -z "$d" ]; then echo "✗ $1 ist nicht angekommen"; fehler=1; elif python3 -c "exit(0 if -1<=$d<=15 else 1)"; then echo "✓ $1 kam $d Sekunden nach der geplanten Zeit ($3)"; else echo "✗ $1 kam $d Sekunden daneben ($3)"; fehler=1; fi; }
adb install -r android/app/build/outputs/apk/debug/app-debug.apk || exit 1
adb shell pm grant $APP android.permission.POST_NOTIFICATIONS; adb shell settings put global hide_error_dialogs 1; adb logcat -G 8M; adb logcat -c
adb shell am start -W -n $APP/.MainActivity
for i in $(seq 40); do PLAN=$(sagt geplant); [ -n "$PLAN" ] && break; sleep 2; done
[ -n "$PLAN" ] || { echo "Nichts geplant"; adb logcat -d | grep -iE 'PROBE|Capacitor|chromium' | tail -40; exit 1; }
echo "$PLAN"; sagt stand
# So beendet Android Apps im Hintergrund. Danach Tiefschlaf ohne Ladekabel.
adb shell input keyevent HOME; sleep 2; adb shell am kill $APP; sleep 2
adb shell pidof $APP && { adb shell am kill-all; sleep 2; }; adb shell pidof $APP && echo "Hinweis: App läuft noch"
adb shell dumpsys battery unplug; adb shell input keyevent SLEEP; adb shell dumpsys deviceidle force-idle
echo "Zustand: $(adb shell dumpsys deviceidle get deep)"
pruefe "Probe A" 60 "App beendet, Handy im Tiefschlaf"
pruefe "Probe B" 60 "App beendet, Handy im Tiefschlaf"
# Knopf „In 10 Min. nochmal“ drücken, während die App beendet ist
adb shell dumpsys deviceidle unforce >/dev/null; adb shell input keyevent WAKEUP; adb shell wm dismiss-keyguard; sleep 1; adb shell cmd statusbar expand-notifications; sleep 3
adb exec-out screencap -p > fotos/meldung.png; adb shell uiautomator dump /sdcard/m.xml >/dev/null 2>&1; adb shell cat /sdcard/m.xml > fotos/m.xml
p=$(tr '>' '\n' < fotos/m.xml | grep -i 'text="In 10 Min. nochmal"' | head -1 | sed -E 's/.*bounds="\[([0-9]+),([0-9]+)\]\[([0-9]+),([0-9]+)\]".*/\1 \2 \3 \4/'); set -- $p
if [ $# -eq 4 ]; then adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); for i in $(seq 20); do K=$(sagt knopf); [ -n "$K" ] && break; sleep 2; done
  case "$K" in *nochmal*) echo "✓ Knopf öffnet die App und wird erkannt: $K";; *) echo "✗ Knopf kam nicht in der App an"; fehler=1;; esac
else echo "✗ Knopf ist nicht zu sehen"; grep -oE 'text="[^"]+"' fotos/m.xml | sort -u | head -30; fehler=1; fi
pruefe "Probe C" 60 "nach dem Knopf"
adb reboot; adb wait-for-device; for i in $(seq 90); do [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && break; sleep 2; done; adb shell input keyevent 82
echo "Neustart fertig, App nicht geöffnet"; pruefe "Probe D" 120 "nach Neustart, ohne die App zu öffnen"
convert fotos/meldung.png -resize 50% -quality 50 klein.jpg 2>/dev/null && { echo "FOTO-ANFANG"; base64 -w 200 klein.jpg; echo "FOTO-ENDE"; }
exit $fehler
