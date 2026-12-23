"""Bounded package transport and transactional rehearsal for the isolated lab."""
from base64 import b64decode, b64encode
import json
import re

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
        return f'CREATE TABLE public."{create[1]}" (id bigint PRIMARY KEY);'
    add = re.fullmatch(r'ALTER TABLE public\.' + name + ' ADD COLUMN ' + name +
                       ' (text|integer|boolean|bigint);', sql.decode('ascii').strip())
    if add:
        return f'ALTER TABLE ONLY public."{add[1]}" ADD COLUMN "{add[2]}" {add[3]};'
    raise ValueError('operation needs separate review')


def release(base, prior, release27, compare, keys, stream, package_id, folder, confirm=None):
    if not re.fullmatch('[a-f0-9]{64}', package_id):
        raise ValueError('invalid identifier')
    if confirm is not None and confirm != package_id:
        raise ValueError('wrong confirmation')
    data = receive(stream)
    before = (base.query(compare) + '\n').encode()
    payload = digest(encode(**data))
    current, installed, expected, stored = base.query(
        'SELECT version,package,expected,payload FROM quiz_release.packages ORDER BY version DESC LIMIT 1'
    ).split('|')
    if digest(before) != expected or not re.fullmatch('[a-f0-9]{64}', installed):
        raise ValueError('unexpected schema or history')
    if package_id == installed:
        if payload != stored:
            raise ValueError('different replay payload')
        return 'VERIFIED'
    verified = verify(current=int(current), observed=before, package_id=package_id,
                      allowed_signers=keys, **data)
    statement = ddl(verified.sql)
    start = base.START + base.GUARD + release27.QUIET + release27.ledger('0027')
    start += f"""
LOCK TABLE quiz_release.packages IN SHARE ROW EXCLUSIVE MODE;
DO $$ BEGIN
 IF (SELECT max(version) FROM quiz_release.packages) <> {int(current)}
    OR NOT EXISTS(SELECT FROM quiz_release.packages WHERE version={int(current)}
        AND package='{installed}' AND expected='{expected}')
    OR EXISTS(SELECT FROM public.game_sessions WHERE paused_at IS NOT NULL)
 THEN RAISE EXCEPTION 'state changed or paused'; END IF;
END $$;
"""
    after = verified.expected_schema
    batch = (start + prior.fingerprint(compare, before.decode()) +
             'SET LOCAL ROLE quiz_schema_writer;\n' + statement + '\nRESET ROLE;\n' +
             prior.fingerprint(compare, after.decode()))
    if not re.fullmatch('[a-zA-Z0-9_-]+', folder.name):
        raise ValueError('invalid archive folder')
    batch += f"""INSERT INTO quiz_release.packages(version,package,expected,backup,payload)
        VALUES ({verified.version},'{package_id}','{digest(after)}','{folder.name}','{payload}');\n"""
    base.query(batch + 'ROLLBACK;')
    if confirm is None:
        return 'REHEARSED'
    base.snapshot(folder)
    base.query(batch + 'COMMIT;')
    if (base.query(compare) + '\n').encode() != after or base.query(
            'SELECT package FROM quiz_release.packages ORDER BY version DESC LIMIT 1') != package_id:
        raise ValueError('post-commit verification failed')
    return 'APPLIED'
