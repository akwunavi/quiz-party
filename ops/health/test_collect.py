from datetime import datetime
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import collect as c


class Health(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.folder = Path(work.name).resolve()
        self.base = self.folder / 'backups'
        self.media = self.base / 'quiz-media' / 'media-2026-01-02.zip'
        self.media.parent.mkdir(parents=True)
        self.dump = self.base / 'db-2026-01-02.sql.gz'
        self.now = int(datetime(2026, 1, 2, 8).timestamp())
        self.store(self.media, self.now - 11520)
        self.store(self.dump, self.now - 14400)
        self.show = {}
        for prefix in ('quiz-media', 'quiz-media-check', 'quiz-media-replica'):
            self.show[prefix + '.timer'] = dict(LoadState='loaded', UnitFileState='enabled', ActiveState='active')
            self.show[prefix + '.service'] = dict(
                LoadState='loaded', ActiveState='inactive', Result='success',
                ExecMainCode='1', ExecMainStatus='0',
                ExecMainStartTimestampMonotonic='100', ExecMainExitTimestampMonotonic='900')
        self.records = {}
        for name, message in [('quiz-media-check.service', 'MEDIA OK 2026-01-02'),
                              ('quiz-media-replica.service', 'MEDIA REPLICA OK ' + 'c'*64)]:
            self.records[name] = {
                '_UID': '0', '_TRANSPORT': 'stdout', '_SYSTEMD_UNIT': name, 'MESSAGE': message,
                '__MONOTONIC_TIMESTAMP': '500', '__REALTIME_TIMESTAMP': str((self.now-600) * 10**6)}
        self.version = '30\n'

    def store(self, path, stamp):
        path.write_bytes(b'opaque')
        os.utime(path, (stamp, stamp))

    def cmd(self, *args, data=b''):
        if args == c.DOCKER:
            self.assertIn(b'READ ONLY', data)
            self.assertIn(b'statement_timeout', data)
            self.assertIn(b'quiz_release.access_history', data)
            self.assertIn(b'quiz_release.packages', data)
            return self.version
        if args[0] == '/usr/bin/systemctl':
            return '\n'.join(f'{k}={v}' for k, v in self.show[args[-1]].items())
        self.assertEqual(args[0], '/usr/bin/journalctl')
        unit = next(a.split('=', 1)[1] for a in args if a.startswith('_SYSTEMD_UNIT='))
        return json.dumps(self.records[unit]) + '\n'

    def collect(self, now=None):
        with patch.object(c, 'command', self.cmd):
            return c.collect(self.base, now or self.now)

    def test_exact_schema(self):
        with patch.object(c.shutil, 'disk_usage', return_value=type('Disk', (), dict(total=300, free=101))):
            self.assertEqual(self.collect(), dict(
                schema=1, at=self.now, disk=33, migration='0030', dump=self.now-14400, media=self.now-11520,
                check=self.now-600, replica=self.now-600, remote='ok', backup='ok'))

    def test_fixed_read_only_command(self):
        with patch.object(c.subprocess, 'run') as run:
            run.return_value.stdout = b'28\n'
            self.assertEqual(c.migration(), '0028')
            args, kw = run.call_args
            self.assertEqual(args[0], ('/usr/bin/docker', 'exec', '-i', 'supabase-db', 'psql',
                                       '-XqAt', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'postgres'))
            self.assertGreater(kw['timeout'], 0)
            self.assertIs(kw['stderr'], subprocess.DEVNULL)
            self.assertFalse(kw.get('shell'))

    def test_bad_output_does_not_leak(self):
        for self.version in ('STALE', '30\n31\n', '-1\n', '12345\n', ''):
            self.assertIsNone(self.collect()['migration'])
        self.records['quiz-media-replica.service']['MESSAGE'] = 'MEDIA REPLICA OK ' + 'a'*64 + ' PRIVATE'
        stats = self.collect()
        self.assertNotIn('PRIVATE', json.dumps(stats))
        self.assertEqual(stats['remote'], 'unknown')
        self.assertIsNone(stats['replica'])

    def test_unavailable_sources(self):
        with patch.object(c, 'command', side_effect=subprocess.TimeoutExpired('private', 7)):
            stats = c.collect(self.folder / 'missing', self.now)
        self.assertEqual(stats, dict(schema=1, at=self.now, disk=None, migration=None, dump=None,
                                     media=None, check=None, replica=None, remote='unknown', backup='unknown'))

    def test_disabled_failed_and_result_without_receipt(self):
        self.show['quiz-media-replica.timer']['UnitFileState'] = 'disabled'
        self.assertEqual(self.collect()['remote'], 'disabled')
        self.show['quiz-media-check.service']['ExecMainCode'] = '0'
        self.assertEqual(self.collect()['backup'], 'unknown')
        self.show['quiz-media-check.service'].update(ActiveState='failed', Result='exit-code')
        self.assertEqual(self.collect()['backup'], 'failed')
        self.assertIsNone(self.collect()['check'])

    def test_bad_or_stale_receipt(self):
        name = 'quiz-media-check.service'
        good = self.records[name]
        for field, value in [('_UID', '1000'), ('_TRANSPORT', 'journal'), ('_SYSTEMD_UNIT', 'other.service'),
                             ('MESSAGE', 'MEDIA OK 2026-01-01'), ('MESSAGE', 'MEDIA OK 2026-01-02 PRIVATE'),
                             ('__MONOTONIC_TIMESTAMP', '90'), ('__MONOTONIC_TIMESTAMP', '1000'),
                             ('__REALTIME_TIMESTAMP', str((self.now + 1) * 10**6))]:
            self.records[name] = {**good, field: value}
            with self.subTest(field=field, value=value):
                stats = self.collect()
                self.assertEqual(stats['backup'], 'unknown')
                self.assertIsNone(stats['check'])
        self.records[name] = good
        self.store(self.media, self.now - 1)
        self.assertIsNone(self.collect()['check'])

    def test_missing_stale_or_invalid_files(self):
        self.store(self.base / 'db-2026-01-01.sql.gz', self.now - 86400)
        self.assertEqual(self.collect()['dump'], self.now-14400)
        self.dump.unlink()
        self.dump.symlink_to(self.media)
        self.assertIsNone(self.collect()['dump'])
        self.media.unlink()
        self.assertEqual(self.collect()['backup'], 'failed')
        self.store(self.media.parent / 'media-2026-01-01.zip', self.now - 86400)
        self.assertEqual(self.collect()['backup'], 'failed')
        self.assertEqual(self.collect(self.now-4500)['backup'], 'failed')  # 06:45
        self.assertEqual(self.collect(self.now-4501)['backup'], 'unknown')
        self.store(self.media, self.now + 1)
        self.assertIsNone(self.collect()['media'])
        self.media.write_bytes(b'')
        self.assertIsNone(self.collect()['media'])

    def test_atomic_private_directory(self):
        runtime = self.folder / 'run'
        runtime.mkdir()
        runtime.chmod(0o755)
        dest = runtime / 'status.json'
        old = self.folder / 'existing'
        old.write_text('untouched')
        dest.symlink_to(old)
        report = self.collect()
        c.publish(report, runtime)
        self.assertFalse(dest.is_symlink())
        self.assertEqual(old.read_text(), 'untouched')
        self.assertEqual(json.loads(dest.read_bytes()), report)
        self.assertEqual(dest.stat().st_mode & 0o777, 0o644)
        with patch.object(c.os, 'replace', side_effect=OSError), self.assertRaises(OSError):
            c.publish({}, runtime)
        self.assertEqual(json.loads(dest.read_bytes()), report)
        self.assertEqual(list(runtime.iterdir()), [dest])
        runtime.chmod(0o777)
        with self.assertRaises(ValueError):
            c.publish(report, runtime)


if __name__ == '__main__':
    unittest.main()
