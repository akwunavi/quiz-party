import subprocess
import unittest
from unittest.mock import patch

from check_publish import check


class Publish(unittest.TestCase):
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
        run.reset_mock()
        with self.assertRaises(ValueError):
            check('a' * 64 + ' extra', *args[1:])
        run.assert_not_called()


if __name__ == '__main__':
    unittest.main()
