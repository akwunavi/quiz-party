from datetime import date, datetime
import gzip
import hashlib
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from zipfile import BadZipFile, ZipFile, ZipInfo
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

    def test_roundtrip(self):
        self.save()
        self.save()
        s.restore_check(self.path)
        self.assertEqual(self.root.stat().st_mode & 0o077, 0)
        self.assertEqual(self.path.stat().st_mode & 0o077, 0)
        expected = self.db.read_bytes()
        media = self.file.read_bytes()
        self.db.write_bytes(gzip.compress(b'other dump'))
        self.save()
        self.db.unlink()
        self.file.unlink()
        s.restore_check(self.path)
        dest = self.store.parent / 'full'
        s.extract(self.path, dest)
        self.assertEqual(dest.stat().st_mode & 0o077, 0)
        self.assertEqual((dest / self.db.name).read_bytes(), expected)
        self.assertEqual((dest / 'storage/bucket/Тест.mp3').read_bytes(), media)
        with self.assertRaises(FileExistsError):
            s.extract(self.path, dest)
        single = self.store.parent / 'one'
        s.extract(self.path, single, 'bucket/Тест.mp3')
        self.assertFalse((single / self.db.name).exists())
        self.assertEqual((single / 'storage/bucket/Тест.mp3').read_bytes(), media)
        self.assertFalse(self.file.exists())
        self.assertFalse(self.db.exists())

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

    def test_no_write_to_bad_target_or_invalid_object(self):
        self.save()
        dest = self.store.parent / 'result'
        for name in ('bucket/missing', '/bucket/Тест.mp3', '../db', 'bucket//Тест.mp3'):
            with self.assertRaises(ValueError):
                s.extract(self.path, dest, name)
            self.assertFalse(dest.exists())
        with patch.object(s, 'SOURCE', self.store), self.assertRaises(ValueError):
            s.extract(self.path, self.store / 'danger')
        self.assertFalse((self.store / 'danger').exists())
        dest.symlink_to(self.store, target_is_directory=True)
        with self.assertRaises(ValueError):
            s.extract(self.path, dest/'nested')
        self.assertFalse((self.store / 'nested').exists())

    def test_partial_or_replaced_dump_not_published(self):
        good = self.db.read_bytes()
        self.db.write_bytes(good[:-2])
        with self.assertRaises((EOFError, gzip.BadGzipFile)):
            self.save()
        self.assertFalse(self.path.exists())
        self.db.write_bytes(good)
        before = s.inventory(self.store)
        # Replace with another *valid* SQL gzip after the first inventory.
        # This must fail the source identity check, not gzip decoding.
        calls = 0
        def change_dump(_):
            nonlocal calls
            calls += 1
            if calls == 2:
                replacement = self.db.with_suffix('.new')
                replacement.write_bytes(gzip.compress(b'SELECT 2;'))
                replacement.replace(self.db)
            return before
        with patch.object(s, 'inventory', side_effect=change_dump), self.assertRaises(ValueError):
            self.save()
        self.assertFalse(self.path.exists())

    def test_v1_requires_original_dump(self):
        self.root.mkdir(mode=0o700)
        key = 'storage/bucket/Тест.mp3'
        manifest = dict(format='quiz-media-1', day='2026-01-01', db=self.db.name,
                        db_sha256=hashlib.sha256(self.db.read_bytes()).hexdigest(),
                        sha256={key: hashlib.sha256(self.file.read_bytes()).hexdigest()})
        with ZipFile(self.path, 'x') as out:
            out.writestr(key, self.file.read_bytes())
            out.writestr('manifest.json', json.dumps(manifest))
        dest = self.store.parent / 'old'
        s.extract(self.path, dest)
        self.assertEqual((dest / self.db.name).read_bytes(), self.db.read_bytes())
        self.db.write_bytes(gzip.compress(b'other dump'))
        with self.assertRaises(ValueError):
            s.restore_check(self.path)
        self.db.unlink()
        with self.assertRaises(FileNotFoundError):
            s.verify(self.path)

    def test_untrusted_zip(self):
        self.save()
        with ZipFile(self.path) as z:
            manifest = json.loads(z.read('manifest.json'))
        for key in ('storage/../escaped', 'storage//object', 'storage/./object',
                    'storage/obj\\etc', '/storage/x', 'storage/link', 'storage/wrong'):
            item = ZipInfo(key)
            if key == 'storage/link':
                item.external_attr = 0o120777 << 16
            manifest['sha256'] = {key: hashlib.sha256(b'object').hexdigest()}
            with ZipFile(self.path, 'w') as z:
                z.writestr(item, b'other' if key == 'storage/wrong' else b'object')
                z.writestr(manifest['db'], self.db.read_bytes())
                z.writestr('manifest.json', json.dumps(manifest))
            dest = self.store.parent / 'result'
            with self.subTest(key=key), self.assertRaises(ValueError):
                s.extract(self.path, dest)
            self.assertFalse(dest.exists())

    def test_health_checks_day_creation_time_and_pair(self):
        def touch(path, stamp):
            t = datetime.fromisoformat(stamp).timestamp()
            os.utime(path, (t, t))
        touch(self.db, '2026-01-01T04:30:00')
        self.save()
        self.db.unlink()
        touch(self.path, '2026-01-01T04:46:00')
        self.assertEqual(s.status(self.backups, datetime(2026,1,1,5)), date(2026,1,1))
        self.assertEqual(s.status(self.backups, datetime(2026,1,2,5,59)), date(2026,1,1))
        with self.assertRaises(FileNotFoundError):
            s.status(self.backups, datetime(2026,1,2,6))
        touch(self.path, '2026-01-01T09:00:00')
        with self.assertRaises(ValueError):
            s.status(self.backups, datetime(2026,1,1,8))
        touch(self.path, '2026-01-02T04:00:00')
        with self.assertRaises(ValueError):
            s.status(self.backups, datetime(2026,1,2,5))
        self.path.write_bytes(b'bad')
        with self.assertRaises(BadZipFile):
            s.status(self.backups, datetime(2026,1,1,8))

    def test_reject_stale_dump_with_current_filename(self):
        day = date.today()
        db = self.backups / f'db-{day.isoformat()}.sql.gz'
        db.write_bytes(self.db.read_bytes())
        os.utime(db, (100, 100))
        with self.assertRaises(ValueError):
            s.snapshot(self.store, self.backups, day, live=True)
        self.assertFalse((self.root / f'media-{day.isoformat()}.zip').exists())

    def test_live_cli_keeps_only_safe_status(self):
        day = date.today()
        db = self.backups / f'db-{day.isoformat()}.sql.gz'
        db.write_bytes(self.db.read_bytes())
        s.snapshot(self.store, self.backups, day, live=True)
        db.unlink()
        with patch.object(s, 'BASE', self.backups), patch('sys.argv', ['snapshot.py', 'status']), \
                patch('builtins.print') as report, patch.object(s.os, 'umask'):
            s.main()
            report.assert_called_once_with('MEDIA OK', day.isoformat())
            with patch('sys.argv', ['snapshot.py', 'status', '--day', day.isoformat()]), \
                    self.assertRaises(ValueError):
                s.main()

    def test_retry_prune_verifies_all_pairs_and_leaves_other_dumps_alone(self):
        for day in range(1,16):
            sql = self.backups / f'db-2026-01-{day:02d}.sql.gz'
            sql.write_bytes(self.db.read_bytes())
            self.save(day)
        middle = self.root / 'media-2026-01-08.zip'
        data = middle.read_bytes()
        middle.write_bytes(b'incomplete')
        with self.assertRaises(BadZipFile):
            self.save(15, True)
        self.assertTrue(self.path.exists())
        middle.write_bytes(data)
        self.save(15, True)
        self.assertFalse(self.path.exists())
        self.assertEqual(len(list(self.backups.glob('db-*.sql.gz'))), 15)
        self.assertEqual(len(list(self.root.glob('media-*.zip'))), 14)


if __name__ == '__main__':
    unittest.main()
