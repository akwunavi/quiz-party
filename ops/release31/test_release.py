"""Use only replay.sh's disposable cluster. No Docker or external connections."""
import hashlib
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
    expected = {'check-0026', 'check-0030', 'check-0031'}
    expected.update(f'{mode}-{n:04d}' for n in range(26, 32) for mode in ('plan', 'apply'))
    tc.assertCountEqual(runner.COMMANDS, expected)
    editor = (lab / 'editor-postgres').read_text()
    topic = (lab / 'topic-postgres').read_text()
    with tc.assertRaises(ValueError):
        build.build(editor, editor)
    with tc.assertRaises(ValueError):
        build.build(topic, topic)
    installer = build.build(editor, topic)
    tc.assertEqual(installer, build.build(editor, topic))
    tc.assertEqual(installer, (runner.ROOT / 'install-0031.py').read_bytes())
    files = build.payload(editor, topic)
    runner.ROOT = lab / 'package31'
    runner.ROOT.mkdir()
    for name, content in files.items():
        (runner.ROOT / name).write_bytes(content.encode())

    def call(version, mode, label):
        folder = lab / label
        folder.mkdir()
        return runner.run(base, prev, version, mode, folder)

    version = 'select max(version) from quiz_release.access_history'
    capability = """select public.topic_action('{"op":"check","capability":"answersFromRead"}')
                            = '{"answersFromRead":true}'::jsonb"""
    tc.assertEqual(base.query(version), '0030')
    tc.assertEqual(base.query(capability), 'f')
    tc.assertEqual(call('0030', 'check', 'deploy_before31'), 'VERIFIED')
    with tc.assertRaisesRegex(ValueError, 'migration required'):
        call('0031', 'check', 'check_before31')
    base.query("insert into game_sessions(name,game_id,phase) values ('topic31live',gen_random_uuid(),'question')")
    with tc.assertRaises(subprocess.CalledProcessError):
        call('0031', 'plan', 'active31')
    base.query("delete from game_sessions where name='topic31live'")
    tc.assertEqual(call('0031', 'plan', 'preview31'), 'REHEARSED')
    with patch.object(base, 'snapshot', side_effect=OSError()), tc.assertRaises(OSError):
        call('0031', 'apply', 'no_backup31')
    tc.assertEqual(base.query(version), '0030')
    tc.assertEqual(base.query(capability), 'f')
    tc.assertEqual(call('0031', 'apply', 'apply31'), 'APPLIED')
    tc.assertEqual(call('0031', 'apply', 'repeat31'), 'VERIFIED')
    tc.assertFalse((lab / 'repeat31/postgres.dump').exists())
    tc.assertEqual(call('0031', 'plan', 'verify31'), 'VERIFIED')
    for v in ('0026', '0030', '0031'):
        tc.assertEqual(call(v, 'check', 'after31_' + v), 'VERIFIED')
    tc.assertEqual(base.query(version), '0031')
    tc.assertEqual(base.query(capability), 't')
    tc.assertEqual(base.query("select backup from quiz_release.access_history where version='0031'"), 'apply31')

    def denied(sql, guard, message):
        with tc.assertRaises(subprocess.CalledProcessError) as error:
            base.db(base.PSQL, input=('BEGIN;' + sql + guard + 'ROLLBACK;').encode(),
                    stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        tc.assertIn(message, error.exception.stderr)

    denied("update quiz_release.access_history set backup='' where version='0031';",
           runner.ledger('0031'), b'access ledger mismatch')
    denied('GRANT EXECUTE ON FUNCTION public.topic_action(jsonb) TO PUBLIC;',
           runner.TOPIC_RIGHTS, b'unexpected topic function')
    for role in ('anon', 'authenticated'):
        denied(f'REVOKE EXECUTE ON FUNCTION public.topic_action(jsonb) FROM {role};',
               runner.TOPIC_RIGHTS, b'unexpected topic grants')
        for table in ('topic_vault', 'topic_devices'):
            denied(f'GRANT SELECT ON public.{table} TO {role};', runner.TOPIC_RIGHTS, b'unexpected topic grants')
    tc.assertEqual(call('0031', 'check', 'after_grant_test31'), 'VERIFIED')

    base.query('create database restore31 template template0')
    with (lab/'apply31/postgres.dump').open('rb') as archive:
        digest = hashlib.file_digest(archive, 'sha256').hexdigest()
        tc.assertEqual((lab/'apply31/SHA256SUMS').read_text(), digest + '  postgres.dump\n')
        archive.seek(0)
        db(['pg_restore', '-d', 'restore31', '--single-transaction', '--exit-on-error'], stdin=archive)
    base.PSQL[-1] = 'restore31'
    tc.assertEqual(base.query(version), '0030')
    tc.assertEqual(base.query(capability), 'f')
    tc.assertEqual(call('0030', 'check', 'restored31'), 'VERIFIED')
    tc.assertEqual(call('0031', 'plan', 'replay31'), 'REHEARSED')
    (runner.ROOT / 'reference-0031.txt').write_text('invalid')
    with tc.assertRaisesRegex(ValueError, 'checksum mismatch'):
        call('0031', 'plan', 'invalid_reference31')
    print('0031 REHEARSED APPLIED VERIFIED RESTORED')


if __name__ == '__main__':
    test()
