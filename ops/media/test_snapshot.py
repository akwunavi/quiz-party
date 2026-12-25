from datetime import date, datetime
import os
import gzip
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from zipfile import BadZipFile
import snapshot as s


class Backup(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        base = Path(temp.name)
        self.store = base / 'store'
        self.backups = base / 'backups'
        self.backups.mkdir()
        (self.store / 'bucket').mkdir(parents=True)
        self.file = self.store / 'bucket' / 'Тест.mp3'
        self.file.write_bytes(b'quiz'*1024)
        self.root = self.backups / 'quiz-media'
        self.path = self.root / 'media-2026-01-01.zip'
        self.db = self.backups / 'db-2026-01-01.sql.gz'
        self.db.write_bytes(gzip.compress(b'CREATE TABLE test (id int);'))

    def save(self, day=1, prune=False):
        s.snapshot(self.store, self.backups, date(2026,1,day), prune)

    def dated_pair(self):
        self.save()
        stamp = datetime(2026, 1, 1, 4, 50).timestamp()
        for path in (self.path, self.db):
            os.utime(path, (stamp, stamp))

    def test_deadline_and_read_only(self):
        self.dated_pair()
        with patch.object(s.tempfile, 'TemporaryDirectory', side_effect=AssertionError):
            for now in (datetime(2026, 1, 1, 5), datetime(2026, 1, 2, 5, 29, 59)):
                self.assertEqual(s.freshness(self.backups, now), date(2026, 1, 1))
        with self.assertRaises(FileNotFoundError):
            s.freshness(self.backups, datetime(2026, 1, 2, 5, 30))

    def test_invalid_today_never_falls_back(self):
        self.dated_pair()
        (self.root / 'media-2026-01-02.zip').write_bytes(b'broken')
        with self.assertRaises(FileNotFoundError):
            s.freshness(self.backups, datetime(2026, 1, 2, 5))

    def test_stale_or_future_mtime(self):
        self.dated_pair()
        for stamp in (datetime(2025, 12, 31, 23), datetime(2026, 1, 1, 7)):
            os.utime(self.db, (stamp.timestamp(), stamp.timestamp()))
            with self.assertRaises(ValueError):
                s.freshness(self.backups, datetime(2026, 1, 1, 6))

    def test_changed_dump_with_matching_date(self):
        self.dated_pair()
        stamp = self.db.stat().st_mtime
        self.db.write_bytes(gzip.compress(b'other'))
        os.utime(self.db, (stamp, stamp))
        with self.assertRaises(ValueError):
            s.freshness(self.backups, datetime(2026, 1, 1, 6))

    def test_roundtrip(self):
        self.save()
        self.save()
        s.restore_check(self.path)
        self.assertEqual(self.root.stat().st_mode & 0o077, 0)
        self.db.write_bytes(gzip.compress(b'other dump'))
        with self.assertRaises(ValueError):
            s.restore_check(self.path)

    def test_corruption(self):
        self.save()
        self.path.write_bytes(self.path.read_bytes()[:20])
        with self.assertRaises(BadZipFile):
            self.save()

    def test_fail_closed(self):
        with patch.object(s,'RESERVE',10**16), self.assertRaises(ValueError):
            self.save()
        self.file.unlink()
        with self.assertRaises(ValueError):
            self.save()
        self.file.symlink_to(self.db)
        with self.assertRaises(ValueError):
            self.save()
        self.assertFalse(self.path.exists())

    def test_changed_during_copy(self):
        before = s.inventory(self.store)
        with patch.object(s,'inventory',side_effect=[before,{}]), self.assertRaises(ValueError):
            self.save()
        self.assertFalse(self.path.exists())

    def test_retry_rotation(self):
        for day in range(1, 16):
            path = self.backups / f'db-2026-01-{day:02d}.sql.gz'
            path.write_bytes(self.db.read_bytes())
            self.save(day)
        self.save(15, True)
        self.assertEqual(len(list(self.root.glob('media-*.zip'))), 14)
        self.assertEqual(len(list(self.backups.glob('db-*.sql.gz'))), 15)
        self.assertFalse(self.path.exists())

    def test_daily_stale_dump(self):
        today = date.today()
        db = self.backups / f'db-{today.isoformat()}.sql.gz'
        db.write_bytes(self.db.read_bytes())
        os.utime(db, (1, 1))
        with self.assertRaises(ValueError):
            s.snapshot(self.store, self.backups, today, True, daily=True)
        self.assertEqual(list(self.root.glob('media-*.zip')), [])

    def test_retention(self):
        self.save()
        for day in range(2,16):
            path = self.backups / f'db-2026-01-{day:02d}.sql.gz'
            path.write_bytes(self.db.read_bytes())
            self.save(day, True)
        self.assertTrue(self.db.exists())
        self.assertFalse(self.path.exists())
        self.assertEqual(len(list(self.root.glob('media-*.zip'))),14)
        with self.assertRaises(FileNotFoundError):
            self.save(16, True)
        self.assertEqual(len(list(self.root.glob('media-*.zip'))),14)


if __name__ == '__main__':
    unittest.main()
