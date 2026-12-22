#!/bin/sh
# Baut die signierte Android-Datei. Vorher "version" in package.json hochzählen.
# Aufruf: ./android-bauen.sh <Ordner mit fluselo-android.keystore und fluselo-android-passwort.txt>
# Ergebnis: Fluselo.apk. Als GitHub-Release mit dem Tag v<Version> hochladen, dann zeigt der feste Link darauf:
# https://github.com/ericwarnken1-star/wusel/releases/latest/download/Fluselo.apk
set -e
SCHLUESSEL=$(cd "$1" && pwd); cd "$(dirname "$0")"
[ -d node_modules ] || npm ci
node bauen.mjs; npx cap sync android
FLUSELO_KEYSTORE="$SCHLUESSEL/fluselo-android.keystore" FLUSELO_KEYSTORE_PASS=$(cat "$SCHLUESSEL/fluselo-android-passwort.txt") \
  sh -c 'cd android && ./gradlew assembleRelease --console=plain -q'
cp android/app/build/outputs/apk/release/app-release.apk Fluselo.apk; ls -l Fluselo.apk
