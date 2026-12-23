"""Only in replay.sh, using the databases left by test_release for 0027."""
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
    batch = runner.engine(Path('ops/release27'), runner.ROOT)
    prior = batch.previous(Path('ops/release25'))
    prior.ROOT = Path('ops/audit')
    base = prior.legacy(Path('ops/release'))
    base.ROOT = Path('supabase/migrations')
    base.DOCKER = []
    base.PSQL[-1] = 'restore27'  # dump immediately before 0027
    tc = TestCase()
    tc.assertEqual(Path(base.query('show data_directory')), lab / 'db')
    base.query('create database pause_release template restore27')
    base.PSQL[-1] = 'pause_release'
    db = base.db

    def local(args, **kw):
        if args[0] == 'pg_dump':
            tc.assertEqual(args[-1], 'postgres')
            args = args[:-1] + ['pause_release']
        return db(args, **kw)

    base.db = local
    package = lab / 'pause-package'
    package.mkdir()
    for name in runner.FILES:
        folder = base.ROOT if name.endswith('.sql') else runner.ROOT
        (package / name).write_bytes((folder / name).read_bytes())
    old = lab / 'package'
    (old/'runner.py').write_bytes(Path('ops/release27/runner.py').read_bytes())
    batch = runner.engine(old, package)

    def call(op, label, version='0028'):
        folder = lab / label
        folder.mkdir()
        return batch.run(base, prior, version, op, folder)

    for mode in ('plan', 'apply', 'check'):
        with tc.assertRaises(ValueError):
            call(mode, 'before27_' + mode)
    tc.assertEqual(call('apply', 'install27', '0027'), 'APPLIED')
    with tc.assertRaises(ValueError):
        call('check', 'deploy_too_soon')
    tc.assertEqual(call('plan', 'plan28'), 'REHEARSED')
    with patch.object(base, 'snapshot', side_effect=OSError()), tc.assertRaises(OSError):
        call('apply', 'disk_full28')
    tc.assertEqual(base.query('select max(version) from quiz_release.access_history'), '0027')
    base.query("insert into game_sessions(name,game_id) select 'live28',game_id from teams limit 1; update teams set last_seen_at=now()")
    with tc.assertRaises(subprocess.CalledProcessError):
        call('apply', 'busy28')
    base.query("delete from game_sessions where name='live28'")
    tc.assertEqual(call('apply', 'apply28'), 'APPLIED')
    tc.assertEqual(call('check', 'deploy_ready28'), 'VERIFIED')
    tc.assertEqual(call('apply', 'repeat28'), 'VERIFIED')
    tc.assertFalse((lab / 'repeat28/postgres.dump').exists())
    base.query('alter table game_sessions disable trigger game_pause_guard')
    with tc.assertRaises(subprocess.CalledProcessError):
        call('check', 'bad_guard28')
    base.query('create database restore28 template template0')
    with (lab/'apply28/postgres.dump').open('rb') as archive:
        db(['pg_restore','-d','restore28','--single-transaction','--exit-on-error'], stdin=archive)
    base.PSQL[-1] = 'restore28'
    tc.assertEqual(call('plan', 'restored28'), 'REHEARSED')
    tc.assertEqual(base.query("select count(*) from answers where answer_text='fixture'"), '1')
    print('0028 REHEARSED APPLIED VERIFIED RESTORED')


if __name__ == '__main__':
    test()
