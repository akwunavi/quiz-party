"""Run only from ops/audit/replay.sh after release29 tests."""
import fcntl
from io import BytesIO
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from unittest import TestCase
from unittest.mock import patch

from delivery import check_capacity, dispatch
from lab_gate import lab_db
from ssh_lab import Endpoint
from stage import ddl, encode, initialize, LIMIT, observe, receive, release
from test_verify import keygen
from verify import IDENTITY, digest, manifest


def test():
    lab, runner, prior, base, compare = lab_db('rollout')
    tc = TestCase()
    base.query('create database packaged template rollout')
    base.PSQL[-1] = 'packaged'
    db = base.db
    reference = Path('ops/release29/reference-0029.txt')
    base.query('alter table game_sessions disable trigger game_pause_guard')
    with tc.assertRaises(subprocess.CalledProcessError):
        initialize(base, prior, runner, compare, reference)
    base.query('alter table game_sessions enable trigger game_pause_guard')
    base.query("update quiz_release.access_history set backup='' where version='0029'")
    with tc.assertRaises(subprocess.CalledProcessError):
        initialize(base, prior, runner, compare, reference)
    base.query("update quiz_release.access_history set backup='apply29' where version='0029'")

    def live_room():
        base.query("update teams set last_seen_at=now()-interval '1 hour';"
                   "insert into game_sessions(name,game_id,phase) "
                   "select 'livepkg',game_id,'question' from teams limit 1")
        tc.assertEqual(base.query("select count(*) from game_sessions join teams using(game_id) "
                                  "where game_sessions.name='livepkg'"), '1')

    live_room()
    with tc.assertRaises(subprocess.CalledProcessError):
        initialize(base, prior, runner, compare, reference)
    base.query("update game_sessions set phase='lobby' where name='livepkg'")
    initialize(base, prior, runner, compare, reference)
    base.query("delete from game_sessions where name='livepkg'")
    inbox = lab / 'inbox'
    inbox.mkdir(mode=0o700)

    def snapshot():
        return observe(base, compare)

    with tempfile.TemporaryDirectory(dir=lab) as temp:
        ssh = Endpoint(Path(temp), lab) if os.getenv('QUIZ_SSH_LAB') == '1' else None
        key = Path(temp) / 'key'
        keygen('-t', 'ed25519', '-N', '', '-f', key)
        policy = lab / 'signers'
        policy.write_text(IDENTITY + ' ' + key.with_suffix('.pub').read_text())
        for version, sql in [(30, b'CREATE TABLE public.lab_fixture (id bigint PRIMARY KEY);'),
                             (31, b'ALTER TABLE public.lab_fixture ADD COLUMN note text;')]:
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
                command = op + ' ' + ident
                if ssh:
                    proc = ssh.request(role, command, data)
                else:
                    proc = subprocess.run([sys.executable, '-B', 'ops/packages/lab_gate.py', role],
                                          env=dict(os.environ, SSH_ORIGINAL_COMMAND=command),
                                          input=data, capture_output=True, timeout=30)
                if expected is None:
                    tc.assertEqual(proc.returncode, 64, proc.stderr)
                    tc.assertEqual(proc.stdout, b'')
                else:
                    tc.assertEqual(proc.returncode, 0, proc.stderr)
                    tc.assertEqual(proc.stdout.decode().strip(), expected)

            if ssh:
                for role, hosts in [('unknown', 'known_hosts'), ('key', 'known_hosts'),
                                    ('delivery', 'wrong_hosts')]:
                    rejected = ssh.request(role, 'stage ' + pid, wire, hosts)
                    tc.assertEqual(rejected.returncode, 255, rejected.stderr)
                    tc.assertEqual(rejected.stdout, b'')
                    error = b'Host key verification failed' if hosts == 'wrong_hosts' else b'Permission denied'
                    tc.assertIn(error, rejected.stderr)
                for cmd in ('', 'whoami', 'plan ' + pid + '; echo unexpected'):
                    denied = ssh.request('delivery', cmd)
                    tc.assertEqual(denied.returncode, 64, denied.stderr)
                    tc.assertEqual(denied.stdout, b'')
            gate('stage', wire, role='operator')
            gate('apply', role='operator')
            gate('stage', wire[:-1])
            gate('stage', b'x' * (LIMIT + 1))
            gate('stage', wire, ident='../' + pid)
            gate('stage', encode(sql + b' ', after, receive(BytesIO(wire))['signature']))
            gate('stage', encode(sql, after, b'invalid signature'))
            tc.assertFalse((inbox / pid).exists())
            gate('stage', wire, 'REHEARSED')
            gate('stage', wire, 'REHEARSED')
            stored = inbox / pid
            tc.assertEqual(stored.read_bytes(), wire)
            with patch('delivery.INBOX_BYTES', len(wire)), tc.assertRaises(OSError):
                check_capacity(inbox, wire)
            with patch('delivery.INBOX_FILES', 1), tc.assertRaises(OSError):
                check_capacity(inbox, wire)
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
            gate('check')
            gate('check', wire)
            if version == 31:
                gate('check', ident=previous_id, expected='VERIFIED')

            def call(confirm=None, payload=wire):
                folder = Path(tempfile.mkdtemp(dir=lab))
                return release(base, prior, runner, compare, policy, BytesIO(payload), pid, folder, confirm)

            tc.assertEqual(call(), 'REHEARSED')
            tc.assertEqual(snapshot(), before)
            with tc.assertRaises(ValueError):
                call('0'*64)
            with tc.assertRaises(ValueError):
                call(pid, encode(sql + b' ', after, receive(BytesIO(wire))['signature']))
            live_room()
            # A quiet phone does not imply a finished game. Check each restriction separately.
            def blocked(case):
                with tc.subTest(case=case), tc.assertRaises(subprocess.CalledProcessError):
                    call(pid)
                tc.assertEqual(snapshot(), before)
                tc.assertEqual(base.query('SELECT max(version) FROM quiz_release.packages'), str(version - 1))

            blocked('question with no recent teams')
            base.query("update game_sessions set phase='lobby',pack_id=(select id from packs limit 1) "
                       "where name='livepkg'")
            blocked('lobby with a selected pack')
            base.query("update game_sessions set phase='finale' where name='livepkg'")
            tc.assertEqual(call(), 'REHEARSED')
            base.query("update game_sessions set paused_at=now() where name='livepkg'")
            blocked('paused finale')
            base.query("update game_sessions set paused_at=null where name='livepkg';"
                       "update teams set last_seen_at=now()")
            blocked('recent team activity')
            base.query("delete from game_sessions where name='livepkg'")
            with patch('stage.shutil.disk_usage') as space, patch.object(base, 'snapshot') as dump:
                space.return_value.free = 1024
                with tc.assertRaisesRegex(OSError, 'insufficient backup space'):
                    call(pid)
                dump.assert_not_called()
            with patch.object(base, 'snapshot', side_effect=OSError('no disk')), tc.assertRaises(OSError):
                call(pid)
            tc.assertEqual(snapshot(), before)
            if version == 30:
                for index in range(3):
                    failure = [None] * index + [OSError('sync failed')]
                    with patch('stage.sync', side_effect=failure), tc.assertRaisesRegex(OSError, 'sync failed'):
                        call(pid)
                    tc.assertEqual(snapshot(), before)
                    tc.assertEqual(base.query('SELECT max(version) FROM quiz_release.packages'), '29')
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
            gate('check', expected='VERIFIED')
            if version == 31:
                gate('check', ident=previous_id)
            previous_id = pid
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
            if version == 31:
                restored = lab / 'restored-inbox'
                restored.mkdir(mode=0o700)
                anchor = base.query('SELECT package FROM quiz_release.packages WHERE version=30')
                saved = (lab / backup / anchor).read_bytes()

                def replay(stream, package, confirm, check_only=False):
                    return release(base, prior, runner, compare, policy, stream, package,
                                   lab / 'unused', confirm, check_only=check_only)

                for op, data in [('stage', saved), ('check', b'')]:
                    tc.assertEqual(dispatch(restored, {'stage', 'check'}, op + ' ' + anchor,
                                            BytesIO(data), replay), 'VERIFIED')
                tc.assertFalse((lab / 'unused').exists())
                print('ARCHIVED PACKAGE RESTORED')
            base.PSQL[-1] = 'packaged'
            if version == 31:
                base.query('delete from quiz_release.packages where version=30')
                gate('check')
                gate('apply', role='operator')
            print('PACKAGE LAB', version, 'VERIFIED RESTORED')
    if ssh:
        print('OPENSSH LAB PASSED')
    for bad in [b'DROP TABLE public.answers;', b'COMMIT;', b'CREATE TABLE public.a (id bigint PRIMARY KEY); SELECT 1;']:
        with tc.assertRaises(ValueError):
            ddl(bad)
    with tc.assertRaises(ValueError):
        receive(BytesIO(b'x'*(LIMIT+1)))


if __name__ == '__main__':
    test()
