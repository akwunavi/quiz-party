#!/bin/bash
# Disposable runner only. Synthetic migration names and timestamps, no project data.
set -euo pipefail
[[ ${GITHUB_ACTIONS:-} == true && ${RUNNER_ENVIRONMENT:-} == github-hosted ]]
sudo test ! -e /opt/quiz-health
sudo test ! -e /backups
sudo test ! -e /run/quiz-health
cd ops/health
docker run -d --name supabase-db --network none -e POSTGRES_HOST_AUTH_METHOD=trust postgres:17
docker exec supabase-db sh -ec 'until [ "$(cat /proc/1/comm)" = postgres ] && pg_isready -U postgres; do sleep 1; done'
sql() { docker exec -i supabase-db psql -X -v ON_ERROR_STOP=1 -U postgres -d postgres; }
sql <<'SQL'
CREATE SCHEMA quiz_release;
CREATE TABLE quiz_release.access_history(version text, backup text);
INSERT INTO quiz_release.access_history VALUES ('0028','fixture'), ('0029','');
SQL
sudo groupadd --system quiz-health-read
sudo install -d -m 755 /opt/quiz-health
sudo install -m 644 collect.py gateway.py alert.py /opt/quiz-health/
sudo install -m 644 quiz-health*.service quiz-health*.timer /etc/systemd/system/
sudo install -d -m 700 /backups/quiz-media
day=$(date +%F)
echo fixture | sudo tee "/backups/db-$day.sql.gz" "/backups/quiz-media/media-$day.zip" >/dev/null
for name in quiz-media quiz-media-check; do
  printf '[Service]\nType=oneshot\nExecStart=/usr/bin/python3 -c "import time; print(\\\"MEDIA OK %s\\\", flush=True); time.sleep(1)"\n' "$day" |
    sudo tee "/etc/systemd/system/$name.service" >/dev/null
  printf '[Timer]\nOnCalendar=daily\n[Install]\nWantedBy=timers.target\n' |
    sudo tee "/etc/systemd/system/$name.timer" >/dev/null
done
sudo systemctl daemon-reload
sudo systemctl enable --now quiz-media.timer quiz-media-check.timer
sudo systemctl start quiz-media.service quiz-media-check.service
sudo systemctl start quiz-health.service quiz-health-gateway.service
report=/run/quiz-health/status.json
sudo cat "$report"
if sudo -u nobody test -r "$report"; then exit 1; fi
sudo systemd-run --quiet --wait --collect -p DynamicUser=yes -p SupplementaryGroups=quiz-health-read \
    /usr/bin/python3 -I -c 'import sys; sys.path.insert(0,"/opt/quiz-health"); import gateway; assert gateway.report()'
sudo python3 -I -c 'import json,sys; r=json.load(open(sys.argv[1])); assert r["migration"]=="0028" and r["dump"] and r["media"] and r["disk"] is not None and r["backup"]=="ok" and r["check"]' "$report"
sql <<'SQL'
CREATE TABLE quiz_release.packages(version integer,backup text);
INSERT INTO quiz_release.packages VALUES (30,'test');
SQL
sudo systemctl start quiz-health.service
sudo python3 -I -c 'import json,sys; r=json.load(open(sys.argv[1])); assert r["migration"]=="0030"' "$report"
code=$(curl --retry 4 --retry-connrefused --max-time 5 -s -o /dev/null -w '%{http_code}' -H 'Origin: https://akwunavi.github.io' http://127.0.0.1:8765/quiz-health/v1)
test "$code" = 401
echo 'OWNER SYSTEMD PG17 OK'
