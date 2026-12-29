#!/usr/bin/env bash
# Two independent PostgreSQL clusters and two Python processes. Run as postgres
# in the network-disabled test image. Only the local rclone repo and recovery
# credentials survive between the first and second process.
set -euo pipefail
umask 077
cd "$(dirname "$0")"
lab=$(mktemp -d /tmp/quiz-drive.XXXXXXXX)
trap 'rm -rf -- "$lab"' EXIT
mkdir "$lab/disk" "$lab/vault"
printf '[quizdrive]\ntype = local\n' > "$lab/vault/rclone.conf"
python3 -I -c 'import secrets; print(secrets.token_hex(32))' > "$lab/vault/password"

phase() {
  python3 -IB - "$lab" "$1" <<'PY'
from datetime import date
import gzip
import hashlib
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

sys.path.insert(0, str(Path.cwd().resolve()))
import replica
import snapshot

lab = Path(sys.argv[1])
os.chdir(lab / 'disk')
settings = dict(RESTIC_REPOSITORY='rclone:quizdrive:quiz-party-backup-v1',
                RCLONE_CONFIG=str(lab / 'vault/rclone.conf'),
                RESTIC_PASSWORD_FILE=str(lab / 'vault/password'))

with tempfile.TemporaryDirectory(dir=lab, prefix='vps-') as tmp:
    host = Path(tmp)
    # No inherited libpq settings, no TCP listener, a fresh DB for each phase.
    env = dict(PATH=os.environ['PATH'], HOME=tmp, PGUSER='postgres', PGDATABASE='postgres',
               PGHOST=tmp, LC_ALL='C.UTF-8')

    def run(*args, data=b''):
        return subprocess.run(args, check=True, env=env, cwd=tmp,
                              input=data, stdout=subprocess.PIPE).stdout

    def sql(statement):
        return run('psql', '-XqAt', '-v', 'ON_ERROR_STOP=1', '-F', '\t', data=statement)

    cluster = host / 'db'
    run('initdb', '-D', cluster, '-U', 'postgres', '--no-locale', '-E', 'UTF8', '-A', 'trust')
    run('pg_ctl', '-D', cluster, '-l', host / 'log', '-w',
        '-o', f"-c listen_addresses='' -k {tmp} -c jit=off", 'start')
    try:
        backups = host / 'backups'
        backups.mkdir()
        base = backups / 'quiz-media'
        if sys.argv[2] == 'seed':
            replica.run(settings, 'init')
            assert Path('quiz-party-backup-v1/config').is_file()
            store = host / 'storage'
            ref = 'bucket/Сцена 1.webp'
            file = store / ref
            file.parent.mkdir(parents=True)
            run('ffmpeg', '-nostdin', '-loglevel', 'error', '-filter_threads', '1',
                '-f', 'lavfi', '-i', 'testsrc2=size=64x48', '-frames:v', '1',
                '-threads', '1', '-c:v', 'libwebp', file)
            digest = hashlib.sha256(file.read_bytes()).hexdigest()
            sql(('CREATE TABLE fixture(path text PRIMARY KEY, digest text NOT NULL);\n'
                 'COPY fixture FROM STDIN;\n' + ref + '\t' + digest + '\n\\.\n').encode())
            day = date.today()
            (backups / f'db-{day}.sql.gz').write_bytes(gzip.compress(run('pg_dump', '-d', 'postgres')))
            snapshot.snapshot(store, backups, day, live=True)
            # Direct helper injection for this local stand-in only. Do not retain the ID.
            replica.replicate(base, settings, status=lambda: snapshot.status(backups))
        else:
            assert sys.argv[2] == 'recover'
            assert sql(b"SELECT to_regclass('public.fixture') IS NULL;") == b't\n'
            base.mkdir(mode=0o700)
            (day, full, size), = replica.catalog(settings)
            assert date.fromisoformat(day).isoformat() == day
            assert re.fullmatch(r'[0-9a-f]{64}', full) and size > 0
            assert replica.replicate(base, settings, full) == full
            pair = base / ('recovery-' + full) / f'media-{day}.zip'
            assert pair.stat().st_size == size
            restored = host / 'recovered'
            snapshot.extract(pair, restored)
            sql(gzip.decompress((restored / f'db-{day}.sql.gz').read_bytes()))
            ref, digest = sql(b'SELECT path, digest FROM fixture;').decode().strip().split('\t')
            assert ref == 'bucket/Сцена 1.webp'
            file = restored / 'storage' / ref
            assert hashlib.sha256(file.read_bytes()).hexdigest() == digest
            pixels = run('ffmpeg', '-nostdin', '-loglevel', 'error', '-xerror',
                         '-filter_threads', '1', '-i', file, '-threads', '1',
                         '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-')
            assert len(pixels) == 64 * 48 * 3 and any(pixels)
    finally:
        run('pg_ctl', '-D', cluster, '-m', 'fast', '-w', 'stop')
PY
}

phase seed
# The first cluster, dump, ZIP, media files, and process-local state are gone.
if compgen -G "$lab/vps-*" >/dev/null; then exit 1; fi
phase recover
echo 'MEDIA DRIVE LOST VPS CATALOG PG17 WEBP RESTORE OK'
