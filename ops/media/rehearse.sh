#!/usr/bin/env bash
# PostgreSQL 17, ffmpeg and Python 3. Only this process's temporary cluster is used.
set -euo pipefail
umask 077
cd "$(dirname "$0")"
unset PGHOSTADDR PGPORT PGSERVICE PGSERVICEFILE PGOPTIONS PGPASSWORD
export PGUSER=postgres PGDATABASE=postgres LC_ALL=C.UTF-8
PGHOST=$(mktemp -d /tmp/quiz-media.XXXXXXXX)
export PGHOST
initdb -D "$PGHOST/db" -U postgres --no-locale -E UTF8 -A trust > /dev/null
pg_ctl -D "$PGHOST/db" -l "$PGHOST/log" -o "-c listen_addresses='' -k $PGHOST -c jit=off" -w start
trap 'pg_ctl -D "$PGHOST/db" -m fast -w stop && rm -rf -- "$PGHOST"' EXIT

# All media are local test patterns. No music, user files or production dumps.
mkdir -p "$PGHOST/store/bucket" "$PGHOST/backups"
make_sample() {
    ffmpeg -nostdin -loglevel error -xerror -filter_threads 1 -f lavfi -i "$1" \
        -threads 1 "${@:3}" "$PGHOST/store/bucket/$2"
}
make_sample 'testsrc2=size=64x48' card.jpg -frames:v 1 -c:v mjpeg
make_sample 'color=c=red:size=64x48' 'Сцена 1.webp' -frames:v 1 -c:v libwebp
make_sample 'sine=frequency=440:sample_rate=44100:duration=0.25' tone.mp3 -c:a libmp3lame
make_sample 'testsrc2=size=64x48:rate=10:duration=1' clip.mp4 -c:v libx264 -preset ultrafast

python3 -BE - <<'PY'
from datetime import date
import gzip
import hashlib
import os
from pathlib import Path
import subprocess

from snapshot import snapshot, restore_check, extract

root = Path(os.environ['PGHOST'])
store, backups = root / 'store', root / 'backups'
dump = 'db-2026-01-01.sql.gz'
archive = backups / 'quiz-media/media-2026-01-01.zip'
single = 'bucket/Сцена 1.webp'
expected = {'bucket/card.jpg', single, 'bucket/tone.mp3', 'bucket/clip.mp4'}


def sql(db, statement):
    return subprocess.run(['psql', '-XqAt', '-v', 'ON_ERROR_STOP=1', '-F', '\t', '-d', db],
                          input=statement, stdout=subprocess.PIPE, check=True).stdout


def decode(path):
    if path.suffix == '.mp3':
        args = ['-map', '0:a:0', '-f', 's16le', '-ar', '44100', '-ac', '1']
    else:
        args = ['-map', '0:v:0', '-f', 'rawvideo', '-pix_fmt', 'rgb24']
    raw = subprocess.check_output(['ffmpeg', '-nostdin', '-loglevel', 'error', '-xerror',
                                   '-filter_threads', '1', '-i', path, '-threads', '1', *args, '-'])
    if path.suffix == '.mp3':
        assert len(raw) >= 44100 * 2 // 5 and any(raw)
    else:
        assert len(raw) == 64 * 48 * 3 * (10 if path.suffix == '.mp4' else 1)
    return hashlib.sha256(raw).hexdigest()


# Store the paths and hashes of decoded frames/samples in the synthetic pack.
subprocess.run(['createdb', 'sample_pack'], check=True)
rows = ''.join(f'{name}\t{decode(store / name)}\n' for name in sorted(expected))
sql('sample_pack', ('CREATE TABLE media_ref(path text PRIMARY KEY, decoded text NOT NULL);\n'
                    'COPY media_ref FROM STDIN;\n' + rows + '\\.\n').encode())
with gzip.open(backups / dump, 'wb') as out:
    out.write(subprocess.check_output(['pg_dump', '-d', 'sample_pack']))
snapshot(store, backups, date(2026, 1, 1))

# Eliminate all input copies before the first restore. Never use an external DB.
subprocess.run(['dropdb', 'sample_pack'], check=True)
(backups / dump).unlink()
for name in expected:
    (store / name).unlink()
restore_check(archive)
recovered = root / 'recovered'
extract(archive, recovered)
subprocess.run(['createdb', 'rehearsal'], check=True)
with gzip.open(recovered / dump, 'rb') as f:
    sql('rehearsal', f.read())
data = sql('rehearsal', b'SELECT path, decoded FROM media_ref;')
refs = dict(line.split('\t') for line in data.decode().splitlines())
assert refs.keys() == expected
for name, original in refs.items():
    assert decode(recovered / 'storage' / name) == original
print('MEDIA DATABASE RESTORE OK (JPEG, WebP, MP3, MP4)')

one = root / 'one'
extract(archive, one, member=single)
target = one / 'storage' / single
assert [p for p in one.rglob('*') if p.is_file()] == [target]
assert decode(target) == refs[single]
print('MEDIA SINGLE FILE RESTORE OK')
PY
