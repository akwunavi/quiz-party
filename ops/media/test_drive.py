"""Local-only fixture. No cloud API keys, network or real archives."""
from dataclasses import replace
from datetime import date, timedelta
import gzip
import json
import os
from pathlib import Path
import tempfile
from unittest import TestCase, main
from unittest.mock import patch

import replica as r
import snapshot


def fixture(number, days, verified=True):
    return r.Entry((date.today() - timedelta(days=days)).isoformat(), f'{number:064x}', 8,
                   'c' * 64, 'd' * 64, 'e' * 64 if verified else None)


class Drive(TestCase):
    def setUp(self):
        old = os.umask(0o077)
        self.addCleanup(os.umask, old)
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        password = self.root / 'password'
        password.write_text('stand-only')
        self.profile = self.root/'google'/'rclone.conf'
        self.profile.parent.mkdir()
        self.env = self.root/'restic.env'
        self.env.write_text(f'RESTIC_REPOSITORY={r.DRIVE}\nRESTIC_PASSWORD_FILE={password}\n')
        self.sample = '[quizdrive]\ntype = drive\nscope = drive.file\ntoken = {"refresh_token":"test"}\n'
        self.profile.write_text(self.sample)

    def test_only_dedicated_profile(self):
        settings = r.config(self.env)
        self.assertEqual(settings['RCLONE_CONFIG'], str(self.profile))
        for bad in (self.sample.replace('drive.file', 'drive'),
                    self.sample.replace('type = drive', 'type = local'),
                    self.sample.replace('refresh_token', 'access_token'),
                    self.sample + '[personal]\ntype = drive\n',
                    self.sample + 'root_folder_id = foreign\n',
                    self.sample + 'service_account_file = /tmp/key\n',
                    self.sample + 'scope = drive.file\n'):
            self.profile.write_text(bad)
            with self.assertRaises(ValueError):
                r.config(self.env)
        self.profile.write_text(self.sample)
        self.profile.chmod(0o644)
        with self.assertRaises(ValueError):
            r.config(self.env)

    @patch('replica.subprocess.run')
    def test_require_available_bytes(self, run):
        settings = r.config(self.env)
        for value in (0, None, '8000000000', -1, r.HEADROOM):
            run.return_value.stdout = json.dumps({'free': value})
            with self.assertRaises(ValueError):
                r.quota(settings, 120)
        run.return_value.stdout = json.dumps({'free': 3 * r.HEADROOM})
        r.quota(settings, 120)
        self.assertNotIn('RESTIC_PASSWORD_FILE', run.call_args.kwargs['env'])

    def test_cannot_prune_unrelated_or_future(self):
        row = dict(hostname='personal', paths=['/a'], tags=['x'], id='b'*64, tree='d'*64)
        with self.assertRaises(ValueError):
            r.entry(row)
        current = fixture(1, 0)
        with self.assertRaises(ValueError):
            r.expired([current, fixture(2, -1)], current)
        with self.assertRaises(ValueError):
            r.expired([current], replace(current, verified_from=None))

    def test_days_not_calendar_or_attempts(self):
        rows = [fixture(i, d) for i, d in enumerate([0, 0, 8, 12, 14, 15, 20, 40, 45, 50])]
        pending = fixture(10, 2, False)
        expired = r.expired(rows + [pending], rows[0])
        self.assertEqual(set(expired), {rows[i].identifier for i in [1, 8, 9]})
        self.assertFalse(r.expired(rows[2:8], rows[2]))

    def test_rotation_and_failed_verification(self):
        # The local backend is injected below config() in this disconnected container only.
        cwd = os.getcwd()
        self.addCleanup(os.chdir, cwd)
        os.chdir(self.root)
        settings = r.config(self.env)
        self.profile.write_text('[quizdrive]\ntype = local\n')
        r.run(settings, 'init')
        source = self.root / 'store'
        source.mkdir()
        (source / 'image').write_bytes(b'fixture')
        base = self.root / 'quiz-media'
        today = date.today()
        for d in [30, 20, 17, 15, 14, 10, 1, 0]:
            day = today - timedelta(days=d)
            (self.root / f'db-{day}.sql.gz').write_bytes(gzip.compress(b'SELECT 1;'))
            snapshot.snapshot(source, self.root, day)
            if d:
                path = base / f'media-{day}.zip'
                with path.open('rb', buffering=0) as stream:
                    tag = f'quiz-media:{day}:{path.stat().st_size}:{r.checksum(stream)}'
                    stream.seek(0)
                    r.run(settings, 'backup', '--stdin', '--stdin-filename', path.name,
                          '--host', 'quiz-media', '--tag', tag, '--tag', f'verified-{d:064x}', source=stream)
        original = r.catalog(settings)
        self.assertEqual(len(original), 7)
        with patch.object(r, 'quota', side_effect=ValueError), self.assertRaises(ValueError):
            r.replicate(base, settings, status=lambda: today)
        self.assertEqual(len(r.entries(settings)), 7)
        with patch.object(snapshot, 'verify', side_effect=ValueError), self.assertRaises(ValueError):
            r.replicate(base, settings, status=lambda: today)
        self.assertEqual(r.catalog(settings), original)
        self.assertEqual(len(r.entries(settings)), 8)
        previous = None
        for attempt in range(2):
            with patch.object(r, 'quota', side_effect=AssertionError('unexpected second upload')):
                new_id = r.replicate(base, settings, status=lambda: today)
            if previous:
                self.assertEqual(new_id, previous)
            previous = new_id
            after = r.catalog(settings)
            self.assertEqual(len(r.entries(settings)), 7)
            self.assertEqual(after[0][:2], (today.isoformat(), new_id))
            self.assertEqual(after[1:], original[:-1])
        r.run(settings, 'check', '--read-data')
        # The oldest surviving snapshot must still be readable after actual pruning.
        r.replicate(base, settings, after[-1][1])
        print('DRIVE SEVEN VERIFIED DAYS, RETRY AND PRUNE OK')


if __name__ == '__main__':
    main()
