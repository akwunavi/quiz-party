import tempfile
from pathlib import Path
from unittest import TestCase, main
from unittest.mock import patch
import alert


class Alerts(TestCase):
    def test_change_only(self):
        with tempfile.TemporaryDirectory() as work:
            state = Path(work) / 'event'
            calls = []
            for code in ('ok', 'local-backup-failed', 'local-backup-failed', 'ok', 'ok'):
                alert.deliver(state, code, calls.append)
            self.assertEqual(calls, ['local-backup-failed', 'ok'])

    @patch('alert.http.client.HTTPSConnection')
    def test_http_and_redirect_refused(self, conn):
        with self.assertRaises(ValueError):
            alert.post('http://example.invalid/', 'ok')
        conn.assert_not_called()
        conn.return_value.getresponse.return_value.status = 302
        with self.assertRaises(ValueError):
            alert.post('https://example.invalid/fixture', 'ok')
        self.assertEqual(conn.return_value.request.call_count, 1)
        self.assertNotIn(b'fixture', conn.return_value.request.call_args.kwargs['body'])

    def test_overdue(self):
        row = dict(at=200000, dump=199999, check=None, media=None, replica=None, disk=None,
                   backup='disabled', remote='disabled')
        self.assertEqual(alert.incident(row), 'ok')
        self.assertEqual(alert.incident({**row, 'dump': 5}), 'overdue-dump')
        self.assertEqual(alert.incident({**row, 'backup': 'failed'}), 'local-backup-failed')
        self.assertEqual(alert.incident(None), 'report-unavailable')


if __name__ == '__main__':
    main()
