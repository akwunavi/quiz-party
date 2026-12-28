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
    runner.ROOT = lab / 'package28'
    runner.ROOT.mkdir()
    for name in runner.FILES:
        path = base.ROOT if name.endswith('.sql') else source
        if name in ('reference-0026.txt', 'reference-0027.txt'):
            path = Path('ops/release27')
        (runner.ROOT / name).write_bytes((path / name).read_bytes())

    def call(version, mode, label):
        folder = lab / label
        folder.mkdir()
        return runner.run(base, prev, version, mode, folder)

    tc.assertEqual(call('0028','plan','preview28'), 'REHEARSED')
    with patch.object(base, 'snapshot', side_effect=OSError()), tc.assertRaises(OSError):
        call('0028','apply','no_backup28')
    tc.assertEqual(base.query('select max(version) from quiz_release.access_history'), '0027')
    tc.assertEqual(call('0028','apply','apply28'), 'APPLIED')
    tc.assertEqual(call('0028','apply','repeat28'), 'VERIFIED')
    tc.assertEqual(call('0026','check','deploy_after28'), 'VERIFIED')
    base.query('create database restore28 template template0')
    with (lab/'apply28/postgres.dump').open('rb') as archive:
        db(['pg_restore','-d','restore28','--single-transaction','--exit-on-error'],stdin=archive)
    base.PSQL[-1] = 'restore28'
    tc.assertEqual(base.query('select max(version) from quiz_release.access_history'), '0027')
    tc.assertEqual(call('0028','plan','replay28'), 'REHEARSED')
    print('0028 REHEARSED APPLIED VERIFIED RESTORED')


if __name__ == '__main__':
    test()
