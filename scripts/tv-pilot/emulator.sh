#!/usr/bin/env bash
# Disposable GitHub-hosted runner. Don't print or upload pairing screenshots.
set -euo pipefail
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
export ANDROID_USER_HOME="$HOME/.android"
export ANDROID_AVD_HOME="$ANDROID_USER_HOME/avd"
mkdir -p "$ANDROID_AVD_HOME"
sdkmanager --list > "$RUNNER_TEMP/packages"
images=$(awk '$1 ~ /^system-images;android-[0-9]+;android-tv;x86(_64)?$/ {print $1}' "$RUNNER_TEMP/packages" | sort -Vu)
# Use TV system images already covered by the runner's SDK licence.
# The API 29 preview needs a separate agreement. Do not accept it in CI.
sdkmanager "emulator" "platform-tools" </dev/null
if [[ "${TV_DEVICE:-current}" == older ]]; then
  candidates=$(grep -E 'android-(30|31|32|33);' <<< "$images")
else
  candidates=$(grep -E 'android-3[4-5];' <<< "$images" | sort -Vr)
fi
image=""
while read -r candidate; do
  echo "Checking $candidate"
  if sdkmanager "$candidate" </dev/null > "$RUNNER_TEMP/image-install.log" 2>&1 &&
      [[ -f "$ANDROID_HOME/${candidate//;/\/}/system.img" ]]; then
    image=$candidate
    break
  fi
  tail -n 4 "$RUNNER_TEMP/image-install.log"
done <<< "$candidates"
if [[ -z "$image" ]]; then
  echo 'No supported Android TV image available'
  exit 1
fi
echo "Testing $image"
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
# Provision this fresh runner's local ADB identity before creating the virtual
# device. Starting ADB after boot can leave the AVD waiting for pairing.
adb start-server
export ANDROID_SERIAL=emulator-5554
emulator @quiztv -port 5554 -no-window -no-snapshot -no-boot-anim -no-audio -gpu swiftshader \
  -camera-back none -camera-front none -memory 2048 > "$RUNNER_TEMP/emulator.log" 2>&1 &
emu=$!
trap 'adb emu kill >/dev/null 2>&1 || true' EXIT
for i in {1..120}; do
  if ! kill -0 "$emu" 2>/dev/null; then tail -40 "$RUNNER_TEMP/emulator.log"; exit 1; fi
  if [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" == 1 ]]; then break; fi
  sleep 2
done
if [[ "$(adb shell getprop sys.boot_completed | tr -d '\r')" != 1 ]]; then
  adb devices
  exit 1
fi
adb shell getprop ro.build.version.sdk
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
adb shell settings put global window_animation_scale 0
adb shell getprop ro.build.version.release
adb shell dumpsys webviewupdate | grep -i 'Current WebView package' || true
# All installs and resets below are confined to this disposable, freshly-created AVD.
[[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" == 1 ]] || exit 1
if [[ "$TV_DEVICE" == older ]]; then
  adb install -t QuizParty-TV-debug.apk
  adb install -t SizeProbe.apk
fi
# AVD network assignment and first-boot setup can continue after BOOT_COMPLETED.
# Require a stable LAN address before starting an IP-bound game.
last=""
for _ in {1..18}; do
  ips=$(adb shell ip -4 addr show | awk '$1 == "inet" && $2 !~ /^127\./ {print $2}' | sort)
  if [[ -n "$ips" && "$ips" == "$last" ]]; then
    stable=$((stable+1))
    if (( stable >= 5 )); then break; fi
  else
    stable=0
    last="$ips"
  fi
  sleep 4
done
[[ "$stable" -ge 5 ]] || { echo "AVD network still changing"; exit 1; }
python3 -m venv "$RUNNER_TEMP/vision"
"$RUNNER_TEMP/vision/bin/pip" install --quiet zxing-cpp==2.3.0 pillow==11.3.0
"$RUNNER_TEMP/vision/bin/python" scripts/tv-pilot/smoke.py
