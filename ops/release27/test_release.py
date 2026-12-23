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
    base.query('create database rollout template legacy')
    base.PSQL[-1] = 'rollout'
    db = base.db

    def local(args, **kw):
        if args[0] == 'pg_dump':
            tc.assertEqual(args[-1], 'postgres')
            args = args[:-1] + ['rollout']
        return db(args, **kw)

    base.db = local
    source = runner.ROOT
    runner.ROOT = lab / 'package'
    runner.ROOT.mkdir()
    for name in runner.FILES:
        path = base.ROOT if name.endswith('.sql') else source
        (runner.ROOT / name).write_bytes((path / name).read_bytes())

    def call(version, mode, label):
        folder = lab / label
        folder.mkdir()
        return runner.run(base, prev, version, mode, folder)

    error = subprocess.CalledProcessError
    with tc.assertRaises(ValueError):
        call('0027', 'apply', 'early')
    with tc.assertRaises(ValueError):
        call('0026','check','deploy_blocked')
    tc.assertEqual(call('0026','plan','preview26'), 'REHEARSED')
    tc.assertEqual(base.query("select to_regclass('public.team_transfers') is null"), 't')
    with patch.object(base, 'snapshot', side_effect=OSError()), tc.assertRaises(OSError):
        call('0026','apply','no_backup')
    tc.assertEqual(base.query("select to_regclass('public.team_transfers') is null"), 't')
    tc.assertEqual(call('0026','apply','apply26'), 'APPLIED')
    tc.assertEqual(call('0026','check','deploy_ready'), 'VERIFIED')
    tc.assertEqual(call('0026','apply','repeat26'), 'VERIFIED')
    base.query("insert into game_sessions(name,game_id) select 'live27',game_id from teams limit 1; update teams set last_seen_at=now()")
    with tc.assertRaises(error):
        call('0027','apply','live27')
    tc.assertFalse((lab/'live27/postgres.dump').exists())
    base.query("delete from game_sessions where name='live27'")
    base.query("revoke execute on function public.team_sheet from anon")
    with tc.assertRaises(error):
        call('0027','plan','bad_rights')
    base.query("grant execute on function public.team_sheet to anon")
    tc.assertEqual(call('0027','plan','preview27'), 'REHEARSED')
    tc.assertEqual(base.query("select count(*) from pg_policies where policyname='answers_editor_only'"),'0')
    tc.assertEqual(call('0027','apply','apply27'), 'APPLIED')
    tc.assertEqual(call('0027','apply','repeat27'), 'VERIFIED')
    tc.assertEqual(call('0026','plan','after27'), 'VERIFIED')
    tc.assertEqual(call('0026','check','deploy_after27'), 'VERIFIED')
    tc.assertEqual(base.query("select count(*) from answers where answer_text='fixture'"), '1')
    for stage in ('26','27'):
        dest = 'restore' + stage
        base.query('create database ' + dest + ' template template0')
        with (lab/('apply'+stage)/'postgres.dump').open('rb') as archive:
            db(['pg_restore','-d',dest,'--single-transaction','--exit-on-error'],stdin=archive)
        base.PSQL[-1] = dest
        tc.assertEqual(call('00' + stage, 'plan', 'replay' + stage), 'REHEARSED')
        tc.assertEqual(base.query("select count(*) from answers where answer_text='fixture'"), '1')
        tc.assertEqual(base.query("select to_regclass('public.team_transfers') is null"), 't' if stage=='26' else 'f')
        tc.assertEqual(base.query("select count(*) from pg_policies where policyname='answers_editor_only'"),'0')
    print('0026 0027 REHEARSED APPLIED VERIFIED RESTORED')


if __name__ == '__main__':
    test()
