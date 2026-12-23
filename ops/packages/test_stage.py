"""Run only from ops/audit/replay.sh after release28 tests."""
import fcntl
from io import BytesIO
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from unittest import TestCase
from unittest.mock import patch

from lab_gate import lab_db
from stage import ddl, encode, initialize, LIMIT, observe, receive, release
from test_verify import keygen
from verify import IDENTITY, digest, manifest

def test():
    lab, runner, prior, base, compare = lab_db('pause_release')
    tc = TestCase()
    base.query('create database packaged template pause_release')
    base.PSQL[-1] = 'packaged'
    db = base.db
    reference = Path('ops/release28/reference-0028.txt')
    with tc.assertRaises(subprocess.CalledProcessError):
        initialize(base, prior, runner, compare, reference)
    base.query('alter table game_sessions enable trigger game_pause_guard')
    base.query("update quiz_release.access_history set backup='' where version='0028'")
    with tc.assertRaises(subprocess.CalledProcessError):
        initialize(base, prior, runner, compare, reference)
    base.query("update quiz_release.access_history set backup='apply28' where version='0028'")
    initialize(base, prior, runner, compare, reference)
    inbox = lab / 'inbox'
    inbox.mkdir(mode=0o700)

    def snapshot():
        return observe(base, compare)

    with tempfile.TemporaryDirectory(dir=lab) as temp:
        key = Path(temp) / 'key'
        keygen('-t', 'ed25519', '-N', '', '-f', key)
        policy = lab / 'signers'
        policy.write_text(IDENTITY + ' ' + key.with_suffix('.pub').read_text())
        for version, sql in [(29, b'CREATE TABLE public.lab_fixture (id bigint PRIMARY KEY);'),
                             (30, b'ALTER TABLE public.lab_fixture ADD COLUMN note text;')]:
            before = snapshot()
            after = (base.query(base.START + 'SET LOCAL ROLE quiz_schema_writer;\n' +
                                ddl(sql) + '\nRESET ROLE;\n' + compare[compare.index('WITH t AS'):]) + '\n').encode()
            msg = manifest(version, before, after, sql)
            pid = digest(msg)
            inputs = [Path(temp) / name for name in ('before', 'after', 'sql')]
            for path, data in zip(inputs, (before, after, sql)):
                path.write_bytes(data)
            signed = subprocess.run([sys.executable, '-B', 'ops/packages/pack.py', str(version),
                                     *inputs, key], capture_output=True, check=True)
            tc.assertEqual(signed.stderr.decode().strip(), pid)
            wire = signed.stdout

            def gate(op, data=b'', expected=None, role='delivery', ident=pid):
                proc = subprocess.run([sys.executable, '-B', 'ops/packages/lab_gate.py', role],
                                      env=dict(os.environ, SSH_ORIGINAL_COMMAND=op + ' ' + ident),
                                      input=data, capture_output=True, timeout=30)
                if expected is None:
                    tc.assertNotEqual(proc.returncode, 0)
                else:
                    tc.assertEqual(proc.returncode, 0, proc.stderr)
                    tc.assertEqual(proc.stdout.decode().strip(), expected)

            gate('apply', role='operator')
            gate('stage', wire[:-1])
            gate('stage', wire, ident='../' + pid)
            gate('stage', encode(sql + b' ', after, receive(BytesIO(wire))['signature']))
            gate('stage', encode(sql, after, b'invalid signature'))
            tc.assertFalse((inbox / pid).exists())
            gate('stage', wire, 'REHEARSED')
            gate('stage', wire, 'REHEARSED')
            stored = inbox / pid
            tc.assertEqual(stored.read_bytes(), wire)
            gate('apply')
            gate('apply', wire, role='operator')
            gate('plan', ident=pid + ' extra')
            lock = os.open(inbox, os.O_RDONLY | os.O_DIRECTORY)
            try:
                fcntl.flock(lock, fcntl.LOCK_EX)
                gate('plan')
            finally:
                os.close(lock)
            stored.write_bytes(wire[:-1])
            gate('apply', role='operator')
            stored.write_bytes(wire)
            gate('plan', expected='REHEARSED')

            def call(confirm=None, payload=wire):
                folder = Path(tempfile.mkdtemp(dir=lab))
                return release(base, prior, runner, compare, policy, BytesIO(payload), pid, folder, confirm)

            tc.assertEqual(call(), 'REHEARSED')
            tc.assertEqual(snapshot(), before)
            with tc.assertRaises(ValueError):
                call('0'*64)
            with tc.assertRaises(ValueError):
                call(pid, encode(sql + b' ', after, receive(BytesIO(wire))['signature']))
            base.query("insert into game_sessions(name,game_id) select 'livepkg',game_id from teams limit 1; update teams set last_seen_at=now()")
            with tc.assertRaises(subprocess.CalledProcessError):
                call(pid)
            base.query("delete from game_sessions where name='livepkg'")
            with patch.object(base, 'snapshot', side_effect=OSError('no disk')), tc.assertRaises(OSError):
                call(pid)
            tc.assertEqual(snapshot(), before)
            if version == 29:
                gate('apply', expected='APPLIED', role='operator')
            else:
                query = base.query

                def interrupted(statement):
                    result = query(statement)
                    if statement.endswith('COMMIT;'):
                        raise ConnectionError('lost acknowledgement')
                    return result

                with patch.object(base, 'query', side_effect=interrupted), tc.assertRaises(ConnectionError):
                    call(pid)
            gate('apply', expected='VERIFIED', role='operator')
            tc.assertEqual(call(pid), 'VERIFIED')
            with tc.assertRaises(ValueError):
                call(pid, encode(sql + b' ', after, receive(BytesIO(wire))['signature']))
            tc.assertEqual(snapshot(), after)
            backup = base.query(f'SELECT backup FROM quiz_release.packages WHERE version={version}')
            dest = f'pkg{version}'
            base.query(f'CREATE DATABASE {dest} TEMPLATE template0')
            with (lab / backup / 'postgres.dump').open('rb') as archive:
                db(['pg_restore', '-d', dest, '--single-transaction', '--exit-on-error'], stdin=archive)
            base.PSQL[-1] = dest
            tc.assertEqual(snapshot(), before)
            tc.assertEqual(base.query("select count(*) from answers where answer_text='fixture'"), '1')
            base.PSQL[-1] = 'packaged'
            if version == 30:
                base.query('delete from quiz_release.packages where version=29')
                gate('apply', role='operator')
            print('PACKAGE LAB', version, 'VERIFIED RESTORED')
    for bad in [b'DROP TABLE public.answers;', b'COMMIT;', b'CREATE TABLE public.a (id bigint PRIMARY KEY); SELECT 1;']:
        with tc.assertRaises(ValueError):
            ddl(bad)
    with tc.assertRaises(ValueError):
        receive(BytesIO(b'x'*(LIMIT+1)))


if __name__ == '__main__':
    test()
