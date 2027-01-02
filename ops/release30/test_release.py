"""Use only replay.sh's disposable cluster. No Docker or external connections."""
import os
from pathlib import Path
import subprocess
from unittest import TestCase
from unittest.mock import patch

import build
import runner


def test():
    lab = Path(os.environ['PGHOST'])
    if not lab.is_absolute() or not (lab / 'db/postmaster.pid').is_file():
        raise RuntimeError('use ops/audit/replay.sh')
    prev = runner.previous(Path('ops/release25'))
    prev.ROOT = Path('ops/audit')
    base = prev.legacy(Path('ops/release'))
    base.ROOT = Path('supabase/migrations')
    base.DOCKER = []
    base.PSQL[-1] = 'legacy'
    tc = TestCase()
    tc.assertEqual(Path(base.query('show data_directory')), lab / 'db')
    base.PSQL[-1] = 'rollout'
    db = base.db

    def local(args, **kw):
        if args[0] == 'pg_dump':
            tc.assertEqual(args[-1], 'postgres')
            args = args[:-1] + ['rollout']
        return db(args, **kw)

    base.db = local
    expected = {'check-0026', 'check-0030'}
    expected.update(f'{mode}-{n:04d}' for n in range(26, 31) for mode in ('plan', 'apply'))
    tc.assertCountEqual(runner.COMMANDS, expected)
    reference = (lab / 'editor-postgres').read_text()
    with tc.assertRaises(ValueError):
        build.build(reference.replace('tables|', 'unexpected|'))
    tc.assertEqual(build.build(reference), build.build(reference))
    files = build.payload(reference)
    runner.ROOT = lab / 'package30'
    runner.ROOT.mkdir()
    for name, content in files.items():
        (runner.ROOT / name).write_bytes(content.encode())

    def call(version, mode, label):
        folder = lab / label
        folder.mkdir()
        return runner.run(base, prev, version, mode, folder)

    version = 'select max(version) from quiz_release.access_history'
    missing_rpc = "select to_regprocedure('public.save_editor_question(uuid,uuid,uuid,jsonb,jsonb)') is null"
    tc.assertEqual(base.query(version), '0029')
    tc.assertEqual(call('0026', 'check', 'deploy_before30'), 'VERIFIED')
    with tc.assertRaisesRegex(ValueError, 'migration required'):
        call('0030', 'check', 'check_before30')
    # Recent activity can be absent while the room is still playing.
    base.query("insert into game_sessions(name,game_id,phase) values ('editor30live',gen_random_uuid(),'question')")
    with tc.assertRaises(subprocess.CalledProcessError):
        call('0030', 'plan', 'active30')
    base.query("delete from game_sessions where name='editor30live'")
    tc.assertEqual(call('0030', 'plan', 'preview30'), 'REHEARSED')
    with patch.object(base, 'snapshot', side_effect=OSError()), tc.assertRaises(OSError):
        call('0030', 'apply', 'no_backup30')
    tc.assertEqual(base.query(version), '0029')
    tc.assertEqual(base.query(missing_rpc), 't')
    tc.assertEqual(call('0030', 'apply', 'apply30'), 'APPLIED')
    tc.assertEqual(call('0030', 'apply', 'repeat30'), 'VERIFIED')
    tc.assertEqual(call('0030', 'plan', 'verify30'), 'VERIFIED')
    tc.assertEqual(call('0030', 'check', 'check_after30'), 'VERIFIED')
    tc.assertEqual(call('0026', 'check', 'deploy_after30'), 'VERIFIED')
    tc.assertEqual(call('0029', 'plan', 'prior_after30'), 'VERIFIED')
    tc.assertEqual(base.query(version), '0030')
    # The new guard must reject a missing editor grant even without schema comparison.
    # This one connection always rolls back, including on the expected SQL exception.
    deny = 'REVOKE EXECUTE ON FUNCTION public.save_editor_question(uuid,uuid,uuid,jsonb,jsonb) FROM authenticated;'
    with tc.assertRaises(subprocess.CalledProcessError) as error:
        base.db(base.PSQL, input=('BEGIN;' + deny + runner.EDITOR_RIGHTS + 'ROLLBACK;').encode(),
                stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    tc.assertIn(b'unexpected editor function or grants', error.exception.stderr)
    tc.assertEqual(call('0030', 'check', 'after_grant_test30'), 'VERIFIED')

    base.query('create database restore30 template template0')
    with (lab/'apply30/postgres.dump').open('rb') as archive:
        db(['pg_restore', '-d', 'restore30', '--single-transaction', '--exit-on-error'], stdin=archive)
    base.PSQL[-1] = 'restore30'
    tc.assertEqual(base.query(version), '0029')
    tc.assertEqual(base.query(missing_rpc), 't')
    tc.assertEqual(call('0030', 'plan', 'replay30'), 'REHEARSED')
    (runner.ROOT / 'reference-0030.txt').write_text('invalid')
    with tc.assertRaisesRegex(ValueError, 'checksum mismatch'):
        call('0030', 'plan', 'invalid_reference30')
    print('0030 REHEARSED APPLIED VERIFIED RESTORED')


if __name__ == '__main__':
    test()
