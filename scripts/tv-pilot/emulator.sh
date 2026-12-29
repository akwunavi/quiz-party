#!/usr/bin/env bash
# Disposable GitHub-hosted runner. Don't print or upload pairing screenshots.
set -euo pipefail
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
export ANDROID_USER_HOME="$HOME/.android"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
sdkmanager --list > "$RUNNER_TEMP/packages"
images=$(awk '$1 ~ /^system-images;android-[0-9]+;android-tv;x86(_64)?$/ {print $1}' "$RUNNER_TEMP/packages" | sort -Vu)
if [[ "${TV_DEVICE:-current}" == older ]]; then
  # API 29 is Android 10. Only use TV images, not phone system images.
  image=$(grep -E 'android-(29|30|31);' <<< "$images" | head -n1)
else
  image=$(grep -E 'android-3[2-5];' <<< "$images" | tail -n1)
fi
if [[ -z "$image" ]]; then
  echo 'No supported Android TV image available'
  exit 1
fi
echo "Testing $image"
sdkmanager "emulator" "platform-tools" "$image"
device=()
if avdmanager list device | grep '"tv_1080p"' >/dev/null; then device=(--device tv_1080p); fi
echo no | avdmanager create avd --name quiztv --package "$image" "${device[@]}" --force
# Recent command-line tools may put the AVD in an XDG directory.
if [[ ! -f "$ANDROID_AVD_HOME/quiztv.ini" ]]; then
  ini=$(find "$HOME" "$RUNNER_TEMP" -name quiztv.ini -print -quit)
  [[ -n "$ini" ]] || { avdmanager list avd; exit 1; }
  export ANDROID_AVD_HOME
  ANDROID_AVD_HOME=$(dirname "$ini")
fi
emulator -list-avds
if [[ ! -w /dev/kvm ]]; then
  if command -v setfacl >/dev/null; then
    sudo setfacl -m "u:$(id -un):rw" /dev/kvm
  else
    sudo chgrp "$(id -gn)" /dev/kvm
    sudo chmod g+rw /dev/kvm
  fi
fi
emulator @quiztv -no-window -no-snapshot -no-boot-anim -no-audio -gpu swiftshader \
  -camera-back none -camera-front none -memory 2048 > "$RUNNER_TEMP/emulator.log" 2>&1 &
emu=$!
trap 'adb emu kill >/dev/null 2>&1 || true' EXIT
for i in {1..120}; do
  if ! kill -0 "$emu" 2>/dev/null; then tail -40 "$RUNNER_TEMP/emulator.log"; exit 1; fi
  if [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]]; then break; fi
  sleep 2
done
adb shell getprop ro.build.version.sdk
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
adb shell settings put global window_animation_scale 0
adb shell getprop ro.build.version.release
adb shell dumpsys webviewupdate | grep -i 'Current WebView package' || true
# All installs and resets below are confined to this disposable, freshly-created AVD.
[[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" == 1 ]] || exit 1
adb install -t QuizParty-TV-debug.apk
adb install -t SizeProbe.apk
python3 -m venv "$RUNNER_TEMP/vision"
"$RUNNER_TEMP/vision/bin/pip" install --quiet zxing-cpp==2.3.0 pillow==11.3.0
"$RUNNER_TEMP/vision/bin/python" scripts/tv-pilot/smoke.py
