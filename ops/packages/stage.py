"""Bounded package transport and transactional rehearsal."""
from base64 import b64decode, b64encode
import json
import os
import re
import shutil

from verify import digest, verify

LIMIT = 1500000


def encode(sql, after, signature):
    return json.dumps([b64encode(x).decode('ascii') for x in (sql, after, signature)],
                      separators=(',', ':')).encode('ascii')


def receive(stream):
    wire = stream.read(LIMIT + 1)
    if len(wire) > LIMIT:
        raise ValueError('package too large')
    fields = json.loads(wire)
    if not isinstance(fields, list) or len(fields) != 3:
        raise ValueError('unexpected payload')
    sql, after, signature = (b64decode(x, validate=True) for x in fields)
    if wire != encode(sql, after, signature):
        raise ValueError('noncanonical payload')
    return dict(sql=sql, after=after, signature=signature)


def ddl(sql):
    # Reconstruct a single additive operation. Never interpolate arbitrary SQL in psql.
    name = r'([a-z][a-z0-9_]{0,48})'
    create = re.fullmatch(r'CREATE TABLE public\.' + name + r' \(id bigint PRIMARY KEY\);',
                          sql.decode('ascii').strip())
    if create:
        table = f'public."{create[1]}"'
        return (f'CREATE TABLE {table} (id bigint PRIMARY KEY); '
                f'ALTER TABLE {table} ENABLE ROW LEVEL SECURITY; '
                f'REVOKE ALL ON TABLE {table} FROM PUBLIC, anon, authenticated;')
    add = re.fullmatch(r'ALTER TABLE public\.' + name + ' ADD COLUMN ' + name +
                       ' (text|integer|boolean|bigint);', sql.decode('ascii').strip())
    if add:
        return f'ALTER TABLE ONLY public."{add[1]}" ADD COLUMN "{add[2]}" {add[3]};'
    raise ValueError('operation needs separate review')


def observe(base, compare):
    # Same normalization as release25.fingerprint, only for function bodies.
    normalized = compare.replace('pg_get_functiondef(p.oid)',
                                 'replace(pg_get_functiondef(p.oid),chr(13)||chr(10),chr(10))')
    return (base.query(normalized) + '\n').encode()


def sync(path):
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def snapshot(base, folder, previous=None):
    # Conservative estimate. A full decode still has to succeed before COMMIT.
    size = int(base.query('SELECT pg_database_size(current_database())'))
    if shutil.disk_usage(folder.parent).free < size * 2 + 1024**3:
        raise OSError('insufficient backup space')
    folder.mkdir(exist_ok=True)
    base.snapshot(folder)
    if previous:
        pid, payload = previous
        src = folder.parent / 'inbox' / pid
        with src.open('rb') as stored:
            wire = stored.read(LIMIT + 1)
        if len(wire) > LIMIT or digest(wire) != payload:
            raise ValueError('missing or changed previous package')
        with (folder / pid).open('xb') as archive:
            archive.write(wire)
            archive.flush()
            os.fsync(archive.fileno())
        with (folder / 'SHA256SUMS').open('a') as sums:
            sums.write(f'{payload}  {pid}\n')
    sync(folder / 'SHA256SUMS')
    sync(folder)
    sync(folder.parent)


def initialize(base, prior, batch, compare, reference, backup='baseline', token='initial'):
    if not re.fullmatch(r'initial|[a-f0-9]{32}', token):
        raise ValueError('invalid installation token')
    if not re.fullmatch(r'baseline|bootstrap-[a-f0-9]{32}', backup):
        raise ValueError('invalid bootstrap reference')
    expected = prior.checked(reference, batch.FILES['reference-0029.txt'])
    base.query(base.START + base.GUARD + batch.QUIET + batch.ledger('0029') +
               batch.RIGHTS + batch.PAUSE_RIGHTS + prior.fingerprint(compare, expected) + f"""
        DO $$ BEGIN
          IF EXISTS (SELECT FROM public.game_sessions WHERE paused_at IS NOT NULL
       OR phase IS NULL OR phase NOT IN ('lobby','finale') OR (phase='lobby' AND pack_id IS NOT NULL))
          THEN RAISE EXCEPTION 'active or paused session'; END IF;
        END $$;
        CREATE ROLE quiz_schema_writer NOLOGIN;
        GRANT CREATE ON SCHEMA public TO quiz_schema_writer;
        CREATE TABLE quiz_release.packages(version int primary key, package text unique not null,
            expected text not null, backup text not null, payload text not null,
            owned text[] NOT NULL DEFAULT ARRAY[]::text[]);
        REVOKE ALL ON quiz_release.packages FROM PUBLIC, anon, authenticated, quiz_schema_writer;
        INSERT INTO quiz_release.packages(version,package,expected,backup,payload) VALUES
            (29,'{batch.FILES[batch.CHANGES["0029"]]}','{digest(expected.encode())}','{backup}','{token}');
        COMMIT;""")


OWNED = """ARRAY(SELECT relname::text FROM pg_class WHERE relnamespace='public'::regnamespace
    AND relowner='quiz_schema_writer'::regrole AND relkind IN ('r','p') ORDER BY relname)::text[]"""
TABLE_RIGHTS = """DO $$ BEGIN
             IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='quiz_schema_writer'
               AND NOT rolcanlogin AND NOT rolsuper AND NOT rolcreatedb AND NOT rolcreaterole
               AND NOT rolbypassrls AND NOT rolreplication AND has_schema_privilege(oid,'public','CREATE')
               AND NOT EXISTS(SELECT FROM pg_auth_members WHERE member=pg_roles.oid OR roleid=pg_roles.oid))
             OR EXISTS (SELECT FROM pg_class c
               WHERE c.relnamespace='public'::regnamespace
               AND c.relowner='quiz_schema_writer'::regrole AND c.relkind IN ('r','p')
               AND (NOT c.relrowsecurity OR
                    has_any_column_privilege('anon', c.oid, 'SELECT,INSERT,UPDATE,REFERENCES') OR
                    has_any_column_privilege('authenticated', c.oid, 'SELECT,INSERT,UPDATE,REFERENCES') OR
                    has_table_privilege('anon', c.oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER,MAINTAIN') OR
                    has_table_privilege('authenticated', c.oid, 'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER,MAINTAIN')))
             THEN RAISE EXCEPTION 'unsafe table privileges'; END IF;
             END $$;"""


def release(base, prior, engine, compare, keys, stream, package_id, folder, confirm=None, *, check_only=False):
    if not re.fullmatch('[a-f0-9]{64}', package_id):
        raise ValueError('invalid identifier')
    if confirm is not None and confirm != package_id:
        raise ValueError('wrong confirmation')
    data = receive(stream)
    before = observe(base, compare)
    payload = digest(encode(**data))
    current, installed, expected, stored = base.query(
        'SELECT version,package,expected,payload FROM quiz_release.packages ORDER BY version DESC LIMIT 1'
    ).split('|')
    if digest(before) != expected or not re.fullmatch('[a-f0-9]{64}', installed):
        raise ValueError('unexpected schema or history')
    history = engine.ledger('0029') + engine.RIGHTS + engine.PAUSE_RIGHTS + TABLE_RIGHTS + f"""
DO $chain$ BEGIN
 IF (SELECT min(version) FROM quiz_release.packages) <> 29
 OR (SELECT owned FROM quiz_release.packages WHERE version={int(current)}) IS DISTINCT FROM {OWNED}
 OR (SELECT max(version) FROM quiz_release.packages) <> {int(current)}
 OR (SELECT count(*) FROM quiz_release.packages) <> {int(current)-28}
 OR NOT EXISTS(SELECT FROM quiz_release.packages WHERE version=29
      AND package='{engine.FILES[engine.CHANGES["0029"]]}'
      AND expected='{engine.FILES["reference-0029.txt"]}')
 THEN RAISE EXCEPTION 'incomplete package history'; END IF;
END $chain$;
"""
    if package_id == installed:
        if payload != stored:
            raise ValueError('different replay payload')
        base.query("""BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
                   SET LOCAL statement_timeout='10s';
                   SET LOCAL search_path=pg_catalog,public;
                   """ + history + f"""
                   DO $$ BEGIN
                   IF NOT EXISTS (SELECT FROM quiz_release.packages
                       WHERE version={int(current)} AND package='{package_id}'
                       AND expected='{expected}' AND payload='{payload}')
                   THEN RAISE EXCEPTION 'changed receipt'; END IF;
                   END $$;
                   """ + prior.fingerprint(compare, before.decode()) + 'ROLLBACK;')
        return 'VERIFIED'
    if check_only:
        raise ValueError('package not installed')
    verified = verify(current=int(current), observed=before, package_id=package_id,
                      allowed_signers=keys, **data)
    statement = ddl(verified.sql)
    start = base.START + base.GUARD + engine.QUIET + history
    start += f"""
LOCK TABLE quiz_release.packages IN SHARE ROW EXCLUSIVE MODE;
DO $$ BEGIN
 IF (SELECT max(version) FROM quiz_release.packages) <> {int(current)}
    OR NOT EXISTS(SELECT FROM quiz_release.packages WHERE version={int(current)}
        AND package='{installed}' AND expected='{expected}')
    OR EXISTS(SELECT FROM public.game_sessions WHERE paused_at IS NOT NULL
       OR phase IS NULL OR phase NOT IN ('lobby','finale') OR (phase='lobby' AND pack_id IS NOT NULL))
 THEN RAISE EXCEPTION 'state changed or paused'; END IF;
END $$;
"""
    after = verified.expected_schema
    batch = (start + prior.fingerprint(compare, before.decode()) +
             'SET LOCAL ROLE quiz_schema_writer;\n' + statement + '\nRESET ROLE;\n' +
             TABLE_RIGHTS + prior.fingerprint(compare, after.decode()))
    if not re.fullmatch('[a-zA-Z0-9_-]+', folder.name):
        raise ValueError('invalid archive folder')
    batch += f"""INSERT INTO quiz_release.packages(version,package,expected,backup,payload,owned)
        VALUES ({verified.version},'{package_id}','{digest(after)}','{folder.name}','{payload}',{OWNED});\n"""
    base.query(batch + 'ROLLBACK;')
    if confirm is None:
        return 'REHEARSED'
    snapshot(base, folder, (installed, stored) if int(current) > 29 else None)
    base.query(batch + 'COMMIT;')
    if observe(base, compare) != after or base.query(
            'SELECT package FROM quiz_release.packages ORDER BY version DESC LIMIT 1') != package_id:
        raise ValueError('post-commit verification failed')
    return 'APPLIED'
