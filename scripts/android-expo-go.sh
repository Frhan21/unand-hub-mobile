#!/usr/bin/env bash
set -euo pipefail

AVD="${ANDROID_AVD:-Medium_Phone_API_36.1}"
SDK="${ANDROID_SDK_WINDOWS:-/mnt/c/Users/Asus/AppData/Local/Android/Sdk}"
ADB="$SDK/platform-tools/adb.exe"
BRIDGE="${ANDROID_HOME:-$HOME/.android-windows-sdk}"

mkdir -p "$BRIDGE/platform-tools" "$BRIDGE/emulator"
ln -sfn "$ADB" "$BRIDGE/platform-tools/adb"
ln -sfn "$SDK/emulator/emulator.exe" "$BRIDGE/emulator/emulator"
export ANDROID_HOME="$BRIDGE"
export ANDROID_SDK_ROOT="$BRIDGE"
export PATH="$BRIDGE/platform-tools:$BRIDGE/emulator:$PATH"

if ! "$ADB" devices | tr -d '\r' | grep -q $'\tdevice$'; then
  powershell.exe -NoProfile -Command \
    "Start-Process \"\$env:LOCALAPPDATA\\Android\\Sdk\\emulator\\emulator.exe\" -ArgumentList \"-avd\",\"$AVD\""

  printf 'Menunggu emulator %s' "$AVD"
  for _ in {1..90}; do
    if [[ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]]; then
      echo ' siap.'
      break
    fi
    printf '.'
    sleep 2
  done

  [[ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]] || {
    echo ' gagal boot dalam 180 detik.' >&2
    exit 1
  }
fi

"$ADB" reverse tcp:8081 tcp:8081
exec npx expo start --localhost --android
