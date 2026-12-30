"""Disposable keys. The SQL fixtures are never executed."""
from pathlib import Path
import subprocess
import tempfile
import unittest

from verify import IDENTITY, NAMESPACE, digest, manifest, verify


def keygen(*args, data=None):
    return subprocess.run(['/usr/bin/ssh-keygen', '-q', *args], input=data,
                          capture_output=True, check=True, timeout=5).stdout


class PackageTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.key = Path(tmp.name) / 'approval'
        self.other = Path(tmp.name) / 'transport'
        for key in (self.key, self.other):
            keygen('-t', 'ed25519', '-N', '', '-f', key)
        policy = Path(tmp.name) / 'allowed_signers'
        policy.write_text(IDENTITY + ' ' + self.key.with_suffix('.pub').read_text())
        baseline = (Path(__file__).resolve().parents[1] / 'release29/reference-0029.txt').read_bytes()
        self.params = dict(current=29, observed=baseline, sql=b'SELECT 1;\n',
                           after=baseline, allowed_signers=policy)
        self.sign()

    def sign(self, key=None, namespace=NAMESPACE):
        p = self.params
        msg = manifest(p['current']+1, p['observed'], p['after'], p['sql'])
        p.update(package_id=digest(msg), signature=keygen(
            '-Y', 'sign', '-n', namespace, '-f', key or self.key, data=msg))

    def test_noncanonical_snapshot(self):
        ref = self.params['after']
        for bad in (ref[:-1], ref.replace(b'\n', b'\r\n'), ref.replace(b'cols|', b'cols|0')):
            with self.assertRaises(ValueError):
                manifest(30, ref, bad, self.params['sql'])

    def test_chain(self):
        first = verify(**self.params)
        self.assertEqual(first.version, 30)
        self.params.update(current=first.version, observed=first.expected_schema)
        with self.assertRaises(ValueError):
            verify(**self.params)
        self.params.update(sql=b'SELECT 2;\n')
        self.sign()
        self.assertEqual(verify(**self.params).version, 31)

    def test_skip_rejected_even_with_signature(self):
        self.params.update(current=30)
        self.sign()
        self.params.update(current=29)
        with self.assertRaises(ValueError):
            verify(**self.params)

    def test_changes(self):
        changed = self.params['after'].replace(b'cols|', b'cols|1', 1)
        for change in (dict(current=28), dict(current=30), dict(sql=b'SELECT 2;'),
                       dict(observed=changed), dict(after=changed), dict(package_id='0'*64),
                       dict(signature=b''), dict(sql=b'x'*1048577)):
            with self.subTest(field=next(iter(change))), self.assertRaises(ValueError):
                verify(**(self.params | change))

    def test_wrong_signer_or_purpose(self):
        for key, purpose in ((self.other, NAMESPACE), (self.key, 'test')):
            self.sign(key, purpose)
            with self.assertRaises(subprocess.CalledProcessError):
                verify(**self.params)

    def test_recomputed_id_without_new_signature(self):
        p = self.params
        p['sql'] = b'SELECT 3;'
        p['package_id'] = digest(manifest(30, p['observed'], p['after'], p['sql']))
        with self.assertRaises(subprocess.CalledProcessError):
            verify(**p)


if __name__ == '__main__':
    unittest.main()
