"""Filesystem fixtures only. No installed paths or database."""
from hashlib import sha256
from pathlib import Path
import tempfile
import unittest

from maintenance import cleanup_plan


class Cleanup(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.rows = []
        for n in range(29, 32):
            data = str(n).encode()
            name = sha256(b'manifest' + data).hexdigest()
            path = self.root / name
            path.write_bytes(data)
            path.chmod(0o600)
            self.rows.append((str(n), name, sha256(data).hexdigest()))
        self.old = self.root / self.rows[0][1]
        self.latest = self.root / self.rows[-1][1]

    def test_only_confirmed_obsolete(self):
        token, old = cleanup_plan(self.rows[:2], self.root)
        self.assertEqual(old, [self.old.name])
        self.assertNotEqual(token, cleanup_plan(self.rows, self.root)[0])
        self.old.unlink()
        self.assertEqual(cleanup_plan(self.rows, self.root)[1], [self.rows[1][1]])
        self.latest.unlink()
        with self.assertRaises(SystemExit):
            cleanup_plan(self.rows, self.root)

    def test_reject_gap_or_changed_content(self):
        with self.assertRaises(SystemExit):
            cleanup_plan(self.rows[::2], self.root)
        self.old.write_bytes(b'changed')
        with self.assertRaises(SystemExit):
            cleanup_plan(self.rows, self.root)

    def test_reject_links_even_if_content_matches(self):
        original = self.root / 'archive'
        self.old.rename(original)
        self.old.symlink_to(original)
        with self.assertRaises(SystemExit):
            cleanup_plan(self.rows, self.root)
        self.old.unlink()
        self.old.hardlink_to(original)
        with self.assertRaises(SystemExit):
            cleanup_plan(self.rows, self.root)


if __name__ == '__main__':
    unittest.main()
