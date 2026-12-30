#!/bin/bash
# First local installation only. No listener on public interfaces, no proxy edits.
set -euo pipefail
export PATH=/usr/sbin:/usr/bin:/sbin:/bin
umask 077
cd "$(dirname "$0")"
app=/opt/quiz-health
units=/etc/systemd/system
services=(quiz-health.service quiz-health.timer quiz-health-gateway.service)
fail() { echo "STOP: $1" >&2; exit 1; }
[[ $EUID = 0 ]] || fail ROOT_REQUIRED
[[ $(stat -c %u .) = 0 && $(stat -c %a .) = 700 ]] || fail PRIVATE_SETUP_DIR_REQUIRED
exec 8>/run/quiz-health-install.lock
flock -n 8 || fail INSTALL_IN_PROGRESS
for path in "$app" /run/quiz-health; do
  [[ ! -e $path && ! -L $path ]] || fail "ALREADY_PRESENT $path"
done
for name in quiz-health-read quiz-health-gateway; do
  if getent group "$name" >/dev/null || getent passwd "$name" >/dev/null; then fail "EXISTING_ACCOUNT $name"; fi
done
for unit in "${services[@]}"; do
  [[ ! -e $units/$unit && ! -L $units/$unit && ! -e $units/$unit.d ]] || fail "EXISTING_UNIT $unit"
  [[ $(systemctl show -p LoadState --value "$unit") = not-found ]] || fail "EXISTING_UNIT $unit"
done
for file in collect.py gateway.py "${services[@]}"; do
  [[ -f $file && ! -L $file ]] || fail MISSING_SOURCE
done
python3 -I -c 'import socket,sys; assert sys.version_info>=(3,11); socket.socket().bind(("127.0.0.1",8765))'
systemctl is-active --quiet quiz-media-check.timer || fail CHECK_TIMER_MISSING
# One read-only verification of the latest archive creates a journal receipt.
systemctl start quiz-media-check.service
# Never stop or restart Docker, the database, Caddy or the existing backup timers.
groupadd --system quiz-health-read
install -d -m 755 "$app"
install -m 644 collect.py gateway.py "$app/"
install -m 644 "${services[@]}" "$units/"
systemd-analyze verify "$units/quiz-health.service" "$units/quiz-health.timer" "$units/quiz-health-gateway.service"
systemctl daemon-reload
systemctl start quiz-health.service
systemctl start quiz-health-gateway.service
endpoint=http://127.0.0.1:8765/quiz-health/v1
code=$(curl --noproxy '*' --retry 4 --retry-connrefused --max-time 4 -s -o /dev/null -w '%{http_code}' -H 'Origin: https://akwunavi.github.io' "$endpoint")
[[ $code = 401 ]] || fail LOCAL_AUTH
[[ $(curl --noproxy '*' --max-time 4 -s -o /dev/null -w '%{http_code}' "$endpoint") = 403 ]] || fail LOCAL_ORIGIN
systemctl enable --now --quiet quiz-health.timer quiz-health-gateway.service
systemctl is-active --quiet quiz-health.timer
systemctl is-active --quiet quiz-health-gateway.service
python3 -I -c 'import json; d=json.load(open("/run/quiz-health/status.json")); print("DB",d["migration"],"disk",d["disk"],"local",d["backup"],"external",d["remote"]); print("DUMP",bool(d["dump"]),"MEDIA",bool(d["media"]),"CHECK",bool(d["check"]))'
echo 'HEALTH LOCAL OK'
