"""Rehearse the application schemas from the pre-0025 archive on its own host."""
import hashlib
from pathlib import Path
import re
import subprocess
import sys

DOCKER = ['/usr/bin/docker', '--host=unix:///var/run/docker.sock']
LOOKUP = """BEGIN READ ONLY; SET LOCAL statement_timeout='5s';
SELECT backup FROM quiz_release.batches WHERE version='0025'; ROLLBACK;"""
CHECK = """SELECT 1 / ((array_agg(version order by version) = ARRAY['0022','0023','0024']) IS TRUE)::int
FROM quiz_release.history;
SELECT 1 / (exists(select from public.packs) and exists(select from public.teams)
 and exists(select from public.answers))::int;
"""
CHECK += """BEGIN READ ONLY;
SET LOCAL statement_timeout='10s';
SET LOCAL search_path=pg_catalog,public;
WITH t AS (
 SELECT oid,relname,relrowsecurity,relforcerowsecurity FROM pg_class
 WHERE relnamespace='public'::regnamespace AND relkind IN ('r','p')
), parts(kind,definition) AS (
 SELECT 'tables',row(relname,relrowsecurity,relforcerowsecurity)::text FROM t
 UNION ALL SELECT 'cols',row(relname,attname,format_type(atttypid,atttypmod),attnotnull,attidentity,attgenerated)::text FROM t JOIN pg_attribute ON attrelid=t.oid WHERE attnum>0 AND NOT attisdropped
 UNION ALL SELECT 'defaults',row(relname,attname,pg_get_expr(adbin,adrelid))::text FROM t JOIN pg_attrdef ON adrelid=t.oid JOIN pg_attribute ON attrelid=t.oid AND attnum=adnum
 UNION ALL SELECT 'constraints',row(relname,pg_get_constraintdef(c.oid),convalidated)::text FROM t JOIN pg_constraint c ON conrelid=t.oid
 UNION ALL SELECT 'indexes',row(relname,pg_get_indexdef(indexrelid),indisvalid,indisready)::text FROM t JOIN pg_index ON indrelid=t.oid
 UNION ALL SELECT 'triggers',row(pg_get_triggerdef(g.oid),tgenabled)::text FROM t JOIN pg_trigger g ON tgrelid=t.oid WHERE NOT tgisinternal
 UNION ALL SELECT 'policies',row(tablename,policyname,permissive,roles,cmd,qual,with_check)::text FROM pg_policies WHERE schemaname='public'
 UNION ALL SELECT 'functions',replace(pg_get_functiondef(p.oid),chr(13)||chr(10),chr(10)) FROM pg_proc p WHERE pronamespace='public'::regnamespace AND prokind='f' AND NOT EXISTS(SELECT FROM pg_depend WHERE classid='pg_proc'::regclass AND objid=p.oid AND deptype='e')
)
SELECT kind,count(*),left(encode(sha256(convert_to(string_agg(definition,chr(10) ORDER BY definition COLLATE "C"),'UTF8')),'hex'),24) FROM parts GROUP BY kind ORDER BY kind;
ROLLBACK;
"""
EXPECTED = """1
1
cols|137|c4c288e87d9707c4b4befe1f
constraints|45|2469bb4a1e8a8db80668fa3b
defaults|71|db40b088d439217d0b7dbc4e
functions|17|8d50c9d264d7a064c9145dc5
indexes|32|c1fca87ca6751e5bb1956ec0
policies|43|3f943103bccdbc10fe3fe07e
tables|17|6fb7f34197e9fd188073c7c3
triggers|12|1c72d40a6b42b8cb41a1cdc8
"""
# The disposable server is the sole restore target. No host paths or TCP.
LAB = r"""
set -eu
export PATH="/usr/lib/postgresql/17/bin:$PATH" PGHOST=/tmp PGUSER=postgres PGDATABASE=postgres
unset PGHOSTADDR PGSERVICE PGPORT
export PGDATA=/tmp/cluster
initdb -U postgres --no-locale -E UTF8 -A trust >/dev/null </dev/null
pg_ctl -D "$PGDATA" -l /tmp/server.log -w -o "-k /tmp -c listen_addresses='' -c shared_buffers=16MB -c jit=off" start >/dev/null </dev/null
psql -Xq -v ON_ERROR_STOP=1 -c 'create role anon; create role authenticated; create role service_role; create schema auth; create schema quiz_release;' </dev/null
echo READY
pg_restore --exit-on-error --single-transaction --no-owner --no-acl --no-publications --no-subscriptions -n auth -n public -n quiz_release -d postgres
echo RESTORED
psql -XqAt -v ON_ERROR_STOP=1 -c "$1" </dev/null
"""


def docker(*args, stream=None, seconds=15):
    return subprocess.run(DOCKER + list(args), stdin=stream or subprocess.DEVNULL,
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          timeout=seconds, check=True).stdout.decode()


def check():
    global stage
    stage = 'lookup'
    label = docker('exec', 'supabase-db', 'psql', '-XqAt', '-U', 'postgres',
                   '-d', 'postgres', '-v', 'ON_ERROR_STOP=1', '-c', LOOKUP).strip()
    if not re.fullmatch(r'[0-9]{8}T[0-9]{6}Z-[a-zA-Z0-9_-]+', label):
        raise ValueError()
    folder = Path('/var/lib/quiz-release') / label
    stage = 'checksum'
    with (folder / 'postgres.dump').open('rb') as archive:
        digest = hashlib.file_digest(archive, 'sha256').hexdigest()
        if (folder / 'SHA256SUMS').read_text() != digest + '  postgres.dump\n':
            raise ValueError()
        print('CHECKSUM OK', flush=True)
        archive.seek(0)
        stage = 'resources'
        if int(Path('/proc/meminfo').read_text().split('MemAvailable:')[1].split()[0]) < 786432:
            raise ValueError()
        image = docker('inspect', '--format', '{{.Image}}', 'supabase-db').strip()
        if not re.fullmatch('sha256:[0-9a-f]{64}', image):
            raise ValueError()
        stage = 'isolated restore'
        result = docker('run', '--rm', '-i', '--pull=never', '--network=none',
                        '--log-driver=none', '--user=postgres', '--cap-drop=ALL',
                        '--security-opt=no-new-privileges', '--memory=512m',
                        '--memory-swap=512m', '--cpus=0.5', '--pids-limit=64',
                        '--tmpfs=/tmp:rw,mode=1777,size=320m',
                        '--entrypoint=/usr/bin/timeout', image, '-k', '5', '150',
                        '/bin/sh', '-c', LAB, 'restore', CHECK, stream=archive, seconds=180)
        stage = 'schema comparison'
        if result != 'READY\nRESTORED\n' + EXPECTED:
            raise ValueError()
        print('RESTORE OK 0024 / 8 SCHEMA CHECKS OK')


if __name__ == '__main__':
    try:
        check()
    except Exception as error:
        if isinstance(error, subprocess.CalledProcessError):
            if error.stdout.startswith(b'READY\nRESTORED\n'):
                stage = 'data checks'
            elif error.stdout.startswith(b'READY\n'):
                stage = 'archive import'
        sys.exit('STOP / ' + stage)
