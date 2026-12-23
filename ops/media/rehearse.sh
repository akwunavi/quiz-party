#!/usr/bin/env bash
# PostgreSQL 17 tools on PATH. Only this process's temporary cluster is used.
set -euo pipefail
umask 077
cd "$(dirname "$0")"
unset PGHOSTADDR PGPORT PGSERVICE PGSERVICEFILE PGOPTIONS PGPASSWORD
export PGUSER=postgres PGDATABASE=postgres
PGHOST=$(mktemp -d)
export PGHOST
initdb -D "$PGHOST/db" -U postgres --no-locale -E UTF8 -A trust > /dev/null
pg_ctl -D "$PGHOST/db" -l "$PGHOST/log" -o "-c listen_addresses='' -k $PGHOST -c jit=off" -w start
trap 'pg_ctl -D "$PGHOST/db" -m fast -w stop' EXIT
mkdir -p "$PGHOST/store/bucket" "$PGHOST/backups"
printf 'sample' > "$PGHOST/store/bucket/a.mp3"
psql -Xq -v ON_ERROR_STOP=1 <<'SQL'
CREATE TABLE media_ref(path text);
INSERT INTO media_ref VALUES ('bucket/a.mp3');
SQL
pg_dump | gzip > "$PGHOST/backups/db-2026-01-01.sql.gz"
python3 -B - <<'PY'
import os
from datetime import date
from pathlib import Path
from snapshot import snapshot, restore_check, verify
p = Path(os.environ['PGHOST'])
snapshot(p/'store', p/'backups', date(2026,1,1))
archive = p/'backups/quiz-media/media-2026-01-01.zip'
restore_check(archive)
verify(archive, p/'recovered')
PY
createdb rehearsal
gzip -dc "$PGHOST/backups/db-2026-01-01.sql.gz" | psql -Xq -d rehearsal -v ON_ERROR_STOP=1
ref=$(psql -XqAt -d rehearsal -c 'SELECT path FROM media_ref')
test "$ref" = bucket/a.mp3
cmp "$PGHOST/store/$ref" "$PGHOST/recovered/storage/$ref"
echo "MEDIA DATABASE RESTORE OK"
