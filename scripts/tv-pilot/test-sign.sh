#!/usr/bin/env bash
# Run from labs/android-tv. Never read a release keystore or export this disposable APK.
set -euo pipefail
umask 077
unsigned=${1:-app/build/outputs/apk/compact/app-compact-unsigned.apk}
tools=${2:-"$ANDROID_HOME/build-tools/35.0.0"}
tmp=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/tv-test.XXXXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
export TV_SIGN_STORE_PASS
TV_SIGN_STORE_PASS=$(python3 -c 'import secrets; print(secrets.token_hex(24))')
export TV_SIGN_KEY_PASS="$TV_SIGN_STORE_PASS"
keytool -genkeypair -noprompt -storetype PKCS12 -alias rehearsal -dname CN=Disposable-TV-Rehearsal \
  -keyalg RSA -keysize 2048 -validity 2 -keystore "$tmp/test.p12" -storepass:env TV_SIGN_STORE_PASS
hash=$(sha256sum "$unsigned" | cut -d' ' -f1)
sign_trial() {
  python3 ../../scripts/tv-pilot/sign-release.py "$1" --tools "$tools" --sha256 "$2" \
    --keystore "$tmp/test.p12" --alias rehearsal --version-code "$3" --output "$4"
}
sign_trial "$unsigned" "$hash" 1 "$tmp/signed"
candidate="$tmp/signed/QuizParty-TV.apk"
"$tools/apksigner" verify "$candidate"
python3 - "$tmp/signed/release.json" "$candidate" "$unsigned" <<'PY'
import hashlib, json, pathlib, sys
meta, apk, original = map(pathlib.Path, sys.argv[1:])
m = json.loads(meta.read_text())
assert m['package'] == 'ru.quizparty.tv' and m['versionCode'] == 1
assert m['apk'] == apk.name and m['bytes'] == apk.stat().st_size
assert m['sha256'] == hashlib.sha256(apk.read_bytes()).hexdigest()
assert m['unsignedSha256'] == hashlib.sha256(original.read_bytes()).hexdigest()
assert len(m['certificateSha256']) == 64 and m['previousVersionCode'] is None
PY
reject() {
  if sign_trial "$1" "$2" "$3" "$4" >"$tmp/error" 2>&1; then
    echo "Expected rejection"
    exit 1
  fi
  grep -F "$5" "$tmp/error"
}
reject "$unsigned" wrong 1 "$tmp/wrong" 'Unsigned APK checksum changed'
reject "$unsigned" "$hash" 1 "$tmp/signed" 'Use a new output directory'
reject "$unsigned" "$hash" 2 "$tmp/next" 'Supply the previous trusted stable APK'
reject "$candidate" "$(sha256sum "$candidate" | cut -d' ' -f1)" 1 "$tmp/again" 'Input already signed'
test ! -e "$tmp/wrong" && test ! -e "$tmp/next" && test ! -e "$tmp/again"
echo "Offline TV signature and release metadata verified with disposable credentials"
