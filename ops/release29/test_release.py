"""Use only replay.sh's disposable cluster. No Docker or external connections."""
import os
from pathlib import Path
import subprocess
from unittest import TestCase
from unittest.mock import patch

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
    source = runner.ROOT
    runner.ROOT = lab / 'package29'
    runner.ROOT.mkdir()
    for name in runner.FILES:
        path = base.ROOT if name.endswith('.sql') else source
        if name in ('reference-0026.txt', 'reference-0027.txt'):
            path = Path('ops/release27')
        elif name == 'reference-0028.txt':
            path = Path('ops/release28')
        (runner.ROOT / name).write_bytes((path / name).read_bytes())

    def call(version, mode, label):
        folder = lab / label
        folder.mkdir()
        return runner.run(base, prev, version, mode, folder)

    tc.assertEqual(base.query('select max(version) from quiz_release.access_history'), '0028')
    tc.assertEqual(call('0026', 'check', 'deploy_before29'), 'VERIFIED')
    tc.assertEqual(call('0029', 'plan', 'preview29'), 'REHEARSED')
    with patch.object(base, 'snapshot', side_effect=OSError()), tc.assertRaises(OSError):
        call('0029', 'apply', 'no_backup29')
    tc.assertEqual(base.query('select max(version) from quiz_release.access_history'), '0028')
    tc.assertEqual(base.query("select to_regprocedure('public.guard_game_pause()') is null"), 't')
    tc.assertEqual(call('0029', 'apply', 'apply29'), 'APPLIED')
    tc.assertEqual(call('0029', 'apply', 'repeat29'), 'VERIFIED')
    tc.assertEqual(call('0029', 'plan', 'verify29'), 'VERIFIED')
    tc.assertEqual(call('0026', 'check', 'deploy_after29'), 'VERIFIED')
    base.query('create database restore29 template template0')
    with (lab/'apply29/postgres.dump').open('rb') as archive:
        db(['pg_restore', '-d', 'restore29', '--single-transaction', '--exit-on-error'], stdin=archive)
    base.PSQL[-1] = 'restore29'
    tc.assertEqual(base.query('select max(version) from quiz_release.access_history'), '0028')
    tc.assertEqual(call('0029', 'plan', 'replay29'), 'REHEARSED')
    print('0029 REHEARSED APPLIED VERIFIED RESTORED')


if __name__ == '__main__':
    test()
