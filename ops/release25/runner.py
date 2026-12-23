#!/usr/bin/python3 -I
"""Fixed 0025 release. Reuse the pinned 0024 Docker, backup, lock and logging code."""
import hashlib
import importlib.util
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
BASE = Path('/opt/quiz-release-0024')
BASE_HASH = '43ebfb80c251d60e85d0ccb68e205c6b16be24ef01564409375f1a699f9a43a4'
CHANGE = '0025_game_records.sql'
VERIFY = '0025_game_records_verify.sql'
FILES = {
    CHANGE: 'd9287b9a6fd19d7c3c1713e3467f54ae4da5e24c0a3f27f50f508361a95f2581',
    VERIFY: '29e907000c51a5756e32978eb4442a4b6afa4391151510456614812506e5af1e',
    'compare.sql': 'f4dce17aaf898e8510b06d736e26c0d4111fd35c4bb4edb0b7abedbfbeb84c4f',
    'reference.txt': '002823fbfed9be20ad1430dbbbc7e7c78b501ad13179c67b5c05180de22d20ed',
    'reference-0025.txt': '003dc22a38e298498db046e0698394da180400a24fb5bb6172eec13bbe674660',
}


def checked(path, digest):
    raw = path.read_bytes()
    if hashlib.sha256(raw).hexdigest() != digest:
        raise ValueError('checksum mismatch: ' + path.name)
    return raw.decode()


def legacy(directory):
    path = directory / 'runner.py'
    checked(path, BASE_HASH)
    spec = importlib.util.spec_from_file_location('release24', path)
    old = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(old)
    return old


def fingerprint(compare, reference):
    # The six historical CRLF function bodies on Timeweb were verified separately.
    select = compare[compare.index('WITH t AS'):].removesuffix(';\nROLLBACK;\n')
    select = select.replace('pg_get_functiondef(p.oid)',
                            'replace(pg_get_functiondef(p.oid),chr(13)||chr(10),chr(10))')
    rows = []
    for line in reference.splitlines():
        name, count, digest = line.split('|')
        rows.append(f"('{name}',{int(count)},'{digest}')")
    if len(rows) != 9 or ';' in select:
        raise ValueError('invalid comparison')
    return f"""
DO $schema$
BEGIN
 IF EXISTS(WITH actual AS ({select}), expected AS (VALUES {','.join(rows)})
   (TABLE actual EXCEPT TABLE expected) UNION ALL (TABLE expected EXCEPT TABLE actual))
 THEN RAISE EXCEPTION 'schema mismatch'; END IF;
END $schema$;
"""


def statements(old, files, backup):
    if not re.fullmatch('[a-zA-Z0-9_-]+', backup):
        raise ValueError('invalid backup label')
    _, baseline = old.statements(old.load(), 'unused')
    before = fingerprint(files['compare.sql'], files['reference.txt'])
    after = fingerprint(files['compare.sql'], files['reference-0025.txt'])
    _, body = files[CHANGE].split('\nbegin;\n')
    if not body.endswith('\ncommit;\n'):
        raise ValueError('invalid transaction')
    body = body.removesuffix('\ncommit;\n')
    tests = files[VERIFY].strip().removesuffix(';').split(';\n')
    if len(tests) != 2:
        raise ValueError('invalid checks')
    checks = ''.join(f"""
DO $check$
BEGIN
 IF (SELECT count(*)=1 AND bool_and(NOT EXISTS (
     SELECT FROM jsonb_each(to_jsonb(v)) WHERE value IS DISTINCT FROM 'true'::jsonb))
     FROM ({test}) v) IS NOT TRUE THEN RAISE EXCEPTION '0025 verification failed'; END IF;
END $check$;
""" for test in tests)
    # The old installer requires exactly three rows in history.
    changes = f"""
{body}
CREATE TABLE quiz_release.batches(
 version text primary key, digest text not null, verification text not null,
 backup text not null, installed_at timestamptz not null default transaction_timestamp());
REVOKE ALL ON quiz_release.batches FROM PUBLIC, anon, authenticated;
INSERT INTO quiz_release.batches(version,digest,verification,backup)
 VALUES ('0025','{FILES[CHANGE]}','{FILES[VERIFY]}','{backup}');
"""
    verify = after + checks + f"""
DO $ledger$
BEGIN
 IF (SELECT count(*) FROM quiz_release.batches)<>1 OR NOT EXISTS(
  SELECT FROM quiz_release.batches WHERE version='0025' AND digest='{FILES[CHANGE]}'
  AND verification='{FILES[VERIFY]}' AND backup<>'')
 THEN RAISE EXCEPTION '0025 ledger mismatch'; END IF;
END $ledger$;
"""
    fresh = before + """
DO $fresh$
BEGIN
 IF to_regclass('quiz_release.batches') IS NOT NULL
 THEN RAISE EXCEPTION 'already installed'; END IF;
 IF EXISTS (SELECT FROM public.teams t JOIN public.game_sessions s USING(game_id)
            WHERE t.last_seen_at >= clock_timestamp()-interval '2 minutes')
 THEN RAISE EXCEPTION 'recent team activity'; END IF;
END $fresh$;
"""
    return old.GUARD + baseline, fresh, changes, verify


def run(old, mode, folder):
    if mode not in ('plan', 'apply'):
        raise ValueError('invalid operation')
    files = {name: checked(ROOT / name, digest) for name, digest in FILES.items()}
    guard, fresh, changes, verify = statements(old, files, folder.name)
    read = old.START + 'SET TRANSACTION READ ONLY;\n' + guard
    state = old.query(read + "SELECT to_regclass('quiz_release.batches') IS NOT NULL; ROLLBACK;")
    if state == 't':
        old.query(read + verify + 'ROLLBACK;')
        return 'VERIFIED'
    if state != 'f':
        raise ValueError('unknown ledger')
    batch = old.START + guard + fresh + changes + verify
    old.query(batch + 'ROLLBACK;')
    if mode == 'plan':
        return 'REHEARSED'
    old.snapshot(folder)
    old.query(batch + 'COMMIT;')
    old.query(read + verify + 'ROLLBACK;')
    return 'APPLIED'


if __name__ == '__main__':
    base = legacy(BASE)
    base.run = lambda mode, folder: run(base, mode, folder)
    base.main()
