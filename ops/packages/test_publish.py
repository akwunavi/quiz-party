import base64
import subprocess
import unittest
from unittest.mock import patch

from check_publish import check, identity


class Publish(unittest.TestCase):
    def test_key_formats(self):
        blob = base64.b64encode(b'openssh-key-v1\0fixture').decode()
        pem = f'-----BEGIN OPENSSH PRIVATE KEY-----\n{blob}\n-----END OPENSSH PRIVATE KEY-----\n'
        for data in (pem, pem.replace('\n', '\r\n'), base64.b64encode(pem.encode()).decode(), blob):
            self.assertEqual(identity(data), pem)
        for data in ('', pem + pem, 'ssh-ed25519 abc'):
            with self.assertRaises(ValueError):
                identity(data)

    @patch('check_publish.subprocess.run')
    def test_exact_status(self, run):
        args = ('a' * 64, '127.0.0.1', '41298', '/tmp/key', '/tmp/hosts')
        for status, output in [(1, b'VERIFIED\n'), (0, b'REHEARSED\n'), (0, b'APPLIED\n'),
                               (0, b''), (0, b'VERIFIED\nextra\n'), (0, b'VERIFIED\n\n')]:
            run.return_value = subprocess.CompletedProcess([], status, stdout=output)
            with self.assertRaises(ValueError):
                check(*args)
        run.return_value = subprocess.CompletedProcess([], 0, stdout=b'VERIFIED\n')
        check(*args)
        self.assertEqual(run.call_args.args[0][-1], 'check ' + args[0])
        self.assertIn('quiz-publish@127.0.0.1', run.call_args.args[0])
        check('0028', *args[1:])
        self.assertEqual(run.call_args.args[0][-2:], ['quiz-release@127.0.0.1', 'check-0028'])
        run.reset_mock()
        with self.assertRaises(ValueError):
            check('a' * 64 + ' extra', *args[1:])
        run.assert_not_called()


if __name__ == '__main__':
    unittest.main()
