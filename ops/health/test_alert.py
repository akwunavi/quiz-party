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
                alert.deliver(state, code, calls.append, {'backup': 'ok', 'check': 2000})
            self.assertEqual(calls, ['local-backup-failed', 'ok'])

    def test_no_recovery_without_confirmation(self):
        with tempfile.TemporaryDirectory() as work:
            state = Path(work) / 'event'
            calls = []
            row = dict(at=200000, dump=199999, check=None, media=199990, replica=None, disk=None,
                       backup='failed', remote='disabled')
            for status in ('failed', 'unknown', 'disabled', 'ok'):
                row['backup'] = status
                alert.deliver(state, alert.incident(row), calls.append, row)
            self.assertEqual(calls, ['local-backup-failed'])
            row['check'] = 199999
            alert.deliver(state, alert.incident(row), calls.append, row)
            self.assertEqual(calls[-1], 'ok')
            row.update(remote='unknown', media=180000)
            self.assertEqual(alert.incident(row), 'unconfirmed-remote')
            row.update(backup='unknown', check=None)
            self.assertEqual(alert.incident(row), 'unconfirmed-local')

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
