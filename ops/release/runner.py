#!/usr/bin/python3 -I
"""Fixed Timeweb batch. No SQL, paths or connection options from the caller."""
import datetime
import fcntl
import hashlib
import os
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
DATA = Path('/var/lib/quiz-release')
DOCKER = ['/usr/bin/docker', 'exec', '-i', 'supabase-db']
PSQL = ['psql', '-XqAt', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'postgres']
FILES = {
    '0022_maze_result_guard.sql': 'a1146bef5b76c5a5797e7b33ba52748a78fa02115342c83414af0a96d79610af',
    '0022_maze_result_guard_verify.sql': '64d400667d7f074b8b294b9e9915ebe32bb11638e40954bc34f843fe84ce088e',
    '0023_sprint_deadline.sql': '8d527c508856be9159276a1d6ebec7338ea4d6754eb9b6629d511ec6b57df621',
    '0023_sprint_deadline_verify.sql': '52cdc3387a09b2d3b0f7eb7db2c721b30f4c7d4be6901b8907467e7aa6450b80',
    '0024_topic_wager.sql': '46bb1e534e82499fd75380cc6d8abcea5f722f4713e6df0e5ed0d9e7ad22302b',
    '0024_topic_wager_verify.sql': '46ea61b0d4fe50dfcbbf199e3cb056442fdcb05091c469696f503fe0aff850eb',
}
START = """BEGIN;
SET LOCAL lock_timeout='3s';
SET LOCAL statement_timeout='30s';
SET LOCAL idle_in_transaction_session_timeout='45s';
SET LOCAL search_path=pg_catalog,public;
"""
GUARD = """
SELECT pg_advisory_xact_lock(174297, 24);
DO $pre$
BEGIN
 IF to_regprocedure('public.is_editor()') IS NULL OR
 NOT EXISTS (SELECT FROM pg_trigger WHERE tgrelid='public.answers'::regclass
   AND tgname='answers_service_guard' AND tgfoid='public.answers_service_guard()'::regprocedure
   AND tgenabled IN ('O','A')) OR
 NOT EXISTS (SELECT FROM pg_trigger WHERE tgrelid='public.game_sessions'::regclass
   AND tgname='game_sessions_state_rev' AND tgenabled IN ('O','A')) OR
 NOT EXISTS (SELECT FROM pg_proc WHERE oid='public.player_pack_questions(uuid)'::regprocedure
   AND prosrc LIKE '%- ''accept''%' AND prosrc LIKE '%- ''correct''%') OR
 NOT EXISTS (SELECT FROM pg_proc WHERE oid='public.answers_service_guard()'::regprocedure
   AND prosrc LIKE '%q-blitz%') THEN RAISE EXCEPTION 'baseline mismatch'; END IF;
 PERFORM icon,game_id,last_seen_at FROM public.teams LIMIT 0;
 PERFORM timer_started_at,melody,phase,round_number,pack_id FROM public.game_sessions LIMIT 0;
 PERFORM position,timer_seconds,mechanic FROM public.pack_rounds LIMIT 0;
 PERFORM question_ref,stake,answer_text,is_correct FROM public.answers LIMIT 0;
END $pre$;
"""
FRESH = """
DO $fresh$
BEGIN
 IF EXISTS (SELECT FROM pg_proc WHERE oid='public.answers_service_guard()'::regprocedure
             AND prosrc LIKE '%q-maze-res-%')
 OR EXISTS (SELECT FROM pg_proc WHERE pronamespace='public'::regnamespace
            AND proname IN ('answers_sprint_guard','topic_action','topic_transition','topic_protect_reply'))
 OR EXISTS (SELECT FROM pg_trigger WHERE tgrelid IN ('public.answers'::regclass,'public.game_sessions'::regclass)
            AND tgname IN ('answers_sprint_guard','topic_transition','topic_protect_reply'))
 OR to_regclass('public.topic_devices') IS NOT NULL OR to_regclass('public.topic_vault') IS NOT NULL
 OR to_regnamespace('quiz_release') IS NOT NULL
 THEN RAISE EXCEPTION 'unexpected partial or untracked release'; END IF;
END $fresh$;
"""
LEDGER = """
CREATE SCHEMA quiz_release;
REVOKE ALL ON SCHEMA quiz_release FROM PUBLIC, anon, authenticated;
CREATE TABLE quiz_release.history (
 version text PRIMARY KEY, digest text NOT NULL, backup text NOT NULL,
 installed_at timestamptz NOT NULL DEFAULT transaction_timestamp());
REVOKE ALL ON quiz_release.history FROM PUBLIC, anon, authenticated;
"""


def load():
    sql = {}
    for name, digest in FILES.items():
        raw = (ROOT / name).read_bytes()
        if hashlib.sha256(raw).hexdigest() != digest:
            raise ValueError('digest mismatch')
        sql[name] = raw.decode()
    return sql


def statements(sql, backup):
    changes, checks, rows = [], [], []
    for name, source in sql.items():
        version = name[:4]
        if name.endswith('_verify.sql'):
            query = '\n'.join(line for line in source.splitlines()
                              if not line.startswith('--')).strip().removesuffix(';')
            # Every field must be true. 0022 has a text label and three ok rows.
            test = "v.ok IS TRUE" if version == '0022' else (
                "NOT EXISTS (SELECT FROM jsonb_each(to_jsonb(v)) WHERE value IS DISTINCT FROM 'true'::jsonb)")
            size = 3 if version == '0022' else 1
            checks.append(f"""DO $verify$
BEGIN
 IF (SELECT count(*)={size} AND bool_and({test}) FROM ({query}) v) IS NOT TRUE
 THEN RAISE EXCEPTION 'verification {version} failed'; END IF;
END $verify$;""")
            continue
        if version == '0024':
            header, body = source.split('\nbegin;\n')
            if not header.startswith('--') or not body.strip().endswith('\ncommit;'):
                raise ValueError('unexpected transaction')
            source = body.strip().removesuffix('\ncommit;')
        changes.append(source)
        rows.append(f"('{version}','{FILES[name]}')")
    values = ','.join(rows)
    insert = f"""INSERT INTO quiz_release.history(version,digest,backup)
SELECT v,d,'{backup}' FROM (VALUES {values}) AS batch(v,d);"""
    history = f"""DO $history$
BEGIN
 IF (SELECT count(*) FROM quiz_release.history) <> 3 OR
 EXISTS (VALUES {values} EXCEPT SELECT version,digest FROM quiz_release.history)
 THEN RAISE EXCEPTION 'ledger mismatch'; END IF;
END $history$;"""
    checks.append(history)
    return '\n'.join([LEDGER, *changes, insert]), '\n'.join(checks)


def db(args, **kw):
    return subprocess.run(DOCKER + args, check=True, timeout=180, **kw)


def query(sql):
    return db(PSQL, input=sql.encode(), stdout=subprocess.PIPE).stdout.decode().strip()


def snapshot(folder):
    archive = folder / 'postgres.dump'
    with archive.open('xb') as out:
        db(['pg_dump', '-U', 'postgres', '-Fc', '--lock-wait-timeout=5s', 'postgres'],
           stdin=subprocess.DEVNULL, stdout=out)
        out.flush()
        os.fsync(out.fileno())
    # Decode the entire archive, not just its table of contents.
    with archive.open('rb') as src:
        db(['pg_restore', '--exit-on-error', '--file=/dev/null'], stdin=src)
    with archive.open('rb') as src:
        digest = hashlib.file_digest(src, 'sha256').hexdigest()
    (folder / 'SHA256SUMS').write_text(digest + '  postgres.dump\n')


def run(mode, folder):
    sql = load()
    changes, checks = statements(sql, folder.name)
    existing = query(START + "SET TRANSACTION READ ONLY; SELECT to_regnamespace('quiz_release') IS NOT NULL; ROLLBACK;")
    if existing == 't':
        query(START + 'SET TRANSACTION READ ONLY;' + GUARD + checks + '\nROLLBACK;')
        return 'VERIFIED'
    if existing != 'f':
        raise ValueError('unknown ledger')
    query(START + 'SET TRANSACTION READ ONLY;' + GUARD + FRESH + 'ROLLBACK;')
    if mode == 'apply':
        snapshot(folder)
    end = 'COMMIT;' if mode == 'apply' else 'ROLLBACK;'
    query(START + GUARD + FRESH + changes + '\n' + checks + '\n' + end)
    return 'APPLIED' if mode == 'apply' else 'REHEARSED'


def main():
    if sys.argv[1:] not in (['plan'], ['apply']):
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/bin:/bin', HOME='/root')
    os.chdir('/')
    with (DATA / 'lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        prefix = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%SZ-')
        folder = Path(tempfile.mkdtemp(dir=DATA, prefix=prefix))
        with (folder / 'run.log').open('x') as log:
            os.dup2(log.fileno(), 2)
            print(sys.argv[1], file=log, flush=True)
            result = run(sys.argv[1], folder)
            print(result, file=log)
            print(result)


if __name__ == '__main__':
    main()
