"""Integration with the disposable 'legacy' DB created by ops/audit/replay.sh."""
import os
from pathlib import Path
import subprocess
import tempfile
from unittest import TestCase
from unittest.mock import patch

import runner as release


def test_release():
    lab = Path(os.environ['PGHOST'])
    if not lab.is_absolute() or not (lab / 'db/postmaster.pid').is_file():
        raise RuntimeError('use ops/audit/replay.sh')
    old = release.legacy(Path('ops/release').resolve())
    old.ROOT = Path('supabase/migrations')
    old.DOCKER = []
    old.PSQL[-1] = 'legacy'
    if Path(old.query('show data_directory')) != lab / 'db':
        raise RuntimeError('wrong cluster')
    tc = TestCase()
    db = old.db

    def local(args, **kw):
        if args[0] == 'pg_dump':
            tc.assertEqual(args[-1], 'postgres')
            args = args[:-1] + ['legacy']
        return db(args, **kw)

    old.db = local
    with tempfile.TemporaryDirectory(dir=lab) as tmp:
        release.ROOT = Path(tmp)
        for name in release.FILES:
            src = old.ROOT if name.startswith('0025') else Path('ops/audit')
            (release.ROOT / name).write_bytes((src / name).read_bytes())

        def attempt(mode, label):
            folder = release.ROOT / label
            folder.mkdir()
            return release.run(old, mode, folder)

        def clean():
            tc.assertEqual(old.query("""select to_regclass('quiz_release.batches') is null
                and to_regprocedure('public.check_team_game()') is null
                and (select count(*)=3 from quiz_release.history)"""), 't')

        clean()
        old.query("update quiz_release.history set digest='wrong' where version='0024'")
        with tc.assertRaises(subprocess.CalledProcessError):
            attempt('plan', 'bad_history')
        old.query("update quiz_release.history set digest='" + old.FILES['0024_topic_wager.sql'] +
                  "' where version='0024'")
        # Change only a function body, as on a CRLF-based installation.
        original_function = old.query("select pg_get_functiondef('public.answers_set_accepted_at()'::regprocedure)")
        old.query("""do $$begin execute replace(pg_get_functiondef(
            'public.answers_set_accepted_at()'::regprocedure),chr(10),chr(13)||chr(10)); end$$;""")
        tc.assertEqual(old.query("select strpos(prosrc,chr(13))>0 from pg_proc where "
                                 "oid='public.answers_set_accepted_at()'::regprocedure"), 't')
        tc.assertEqual(attempt('plan', 'mixed_endings'), 'REHEARSED')
        old.query(original_function)
        tc.assertEqual(attempt('plan', 'plan'), 'REHEARSED')
        clean()
        with patch.dict(release.FILES, {release.CHANGE: 'bad'}), tc.assertRaises(ValueError):
            attempt('apply', 'bad_hash')
        with patch.object(old, 'snapshot', side_effect=OSError), tc.assertRaises(OSError):
            attempt('apply', 'bad_backup')
        clean()
        original = release.statements

        def fail_after_backup(*args):
            guard, fresh, change, verify = original(*args)
            # Only commit attempt fails. Rehearsal has no archive yet.
            return guard, fresh, change, verify + "SELECT 1/current_setting('test.fail')::int;"

        def fail_snapshot(folder):
            os.environ['PGOPTIONS'] = '-c test.fail=0'

        with patch.dict(os.environ, PGOPTIONS='-c test.fail=1'), \
             patch.object(release, 'statements', fail_after_backup), \
             patch.object(old, 'snapshot', fail_snapshot), tc.assertRaises(subprocess.CalledProcessError):
            attempt('apply', 'rollback')
        clean()
        old.query("insert into game_sessions(name,game_id) select 'test25',game_id from teams limit 1; update teams set last_seen_at=now()")
        with tc.assertRaises(subprocess.CalledProcessError):
            attempt('plan', 'live')
        old.query("delete from game_sessions where name='test25'")
        old.query("create table public.drift(x int)")
        with tc.assertRaises(subprocess.CalledProcessError):
            attempt('plan', 'drift')
        old.query('drop table public.drift')
        clean()
        tc.assertEqual(attempt('apply', 'success'), 'APPLIED')
        tc.assertEqual(attempt('apply', 'repeat'), 'VERIFIED')
        tc.assertEqual(attempt('plan', 'check'), 'VERIFIED')
        tc.assertEqual(old.run('plan', release.ROOT), 'VERIFIED')
        tc.assertEqual(old.query('select backup from quiz_release.batches'), 'success')
        old.query("update quiz_release.batches set digest='wrong'")
        with tc.assertRaises(subprocess.CalledProcessError):
            attempt('apply', 'wrong_version')
        old.query("update quiz_release.batches set digest='" + release.FILES[release.CHANGE] + "'")
        old.query('create database before25 template template0')
        folder = release.ROOT / 'success'
        subprocess.run(['sha256sum','-c','SHA256SUMS'], cwd=folder, check=True)
        with (folder / 'postgres.dump').open('rb') as src:
            db(['pg_restore','-d','before25','--exit-on-error','--single-transaction'], stdin=src)
        tc.assertEqual(db(old.PSQL[:-1]+['before25','-c',"""select to_regclass('quiz_release.batches') is null
            and (select count(*)=3 from quiz_release.history)
            and exists(select from answers where answer_text='fixture')"""], stdout=subprocess.PIPE).stdout.strip(), b't')
        print('0025 REHEARSED APPLIED VERIFIED ROLLBACK RESTORED')


if __name__ == '__main__':
    test_release()
