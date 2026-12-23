"""Run only from ops/audit/replay.sh after release27 tests."""
from io import BytesIO
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from unittest import TestCase
from unittest.mock import patch

from stage import ddl, encode, release, receive, LIMIT
from test_verify import keygen
from verify import IDENTITY, NAMESPACE, digest, manifest

sys.path.insert(0, str(Path('ops/release27').resolve()))
import runner


def test():
    lab = Path(os.environ['PGHOST'])
    if not lab.is_absolute() or not (lab / 'db/postmaster.pid').is_file():
        raise RuntimeError('use ops/audit/replay.sh')
    prior = runner.previous(Path('ops/release25'))
    base = prior.legacy(Path('ops/release'))
    base.DOCKER = []
    base.PSQL[-1] = 'rollout'
    tc = TestCase()
    tc.assertEqual(Path(base.query('show data_directory')), lab / 'db')
    base.query('create database packaged template rollout')
    base.PSQL[-1] = 'packaged'
    db = base.db

    def local(args, **kw):
        if args[0] == 'pg_dump':
            tc.assertEqual(args[-1], 'postgres')
            args = args[:-1] + ['packaged']
        return db(args, **kw)

    base.db = local
    base.query(Path('supabase/migrations/0028_game_pause.sql').read_text())
    base.query("""CREATE ROLE quiz_schema_writer NOLOGIN;
        GRANT CREATE ON SCHEMA public TO quiz_schema_writer;
        CREATE TABLE quiz_release.packages(version int primary key, package text unique not null,
            expected text not null, backup text not null, payload text not null);
        REVOKE ALL ON quiz_release.packages FROM PUBLIC, anon, authenticated, quiz_schema_writer;
        UPDATE teams SET last_seen_at=now()-interval '1 hour';""")
    compare = Path('ops/audit/compare.sql').read_text()

    def snapshot():
        return (base.query(compare) + '\n').encode()

    initial = snapshot()
    base.query(f"INSERT INTO quiz_release.packages VALUES(28,repeat('0',64),'{digest(initial)}','fixture','initial')")
    with tempfile.TemporaryDirectory(dir=lab) as temp:
        key = Path(temp) / 'key'
        keygen('-t', 'ed25519', '-N', '', '-f', key)
        policy = key.with_name('signers')
        policy.write_text(IDENTITY + ' ' + key.with_suffix('.pub').read_text())
        for version, sql in [(29, b'CREATE TABLE public.lab_fixture (id bigint PRIMARY KEY);'),
                             (30, b'ALTER TABLE public.lab_fixture ADD COLUMN note text;')]:
            before = snapshot()
            after = (base.query(base.START + 'SET LOCAL ROLE quiz_schema_writer;\n' +
                                ddl(sql) + '\nRESET ROLE;\n' + compare[compare.index('WITH t AS'):]) + '\n').encode()
            msg = manifest(version, before, after, sql)
            pid = digest(msg)
            wire = encode(sql, after, keygen('-Y', 'sign', '-n', NAMESPACE, '-f', key, data=msg))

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
                tc.assertEqual(call(pid), 'APPLIED')
            else:
                query = base.query

                def interrupted(statement):
                    result = query(statement)
                    if statement.endswith('COMMIT;'):
                        raise ConnectionError('lost acknowledgement')
                    return result

                with patch.object(base, 'query', side_effect=interrupted), tc.assertRaises(ConnectionError):
                    call(pid)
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
            print('PACKAGE LAB', version, 'VERIFIED RESTORED')
    for bad in [b'DROP TABLE public.answers;', b'COMMIT;', b'CREATE TABLE public.a (id bigint PRIMARY KEY); SELECT 1;']:
        with tc.assertRaises(ValueError):
            ddl(bad)
    with tc.assertRaises(ValueError):
        receive(BytesIO(b'x'*(LIMIT+1)))


if __name__ == '__main__':
    test()
