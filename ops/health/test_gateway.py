"""Loopback HTTP tests only. PostgREST is always mocked."""
from contextlib import redirect_stderr
from http.client import HTTPConnection
from io import StringIO
import json
import os
from pathlib import Path
import tempfile
from threading import Thread
import time
from unittest import TestCase, main
from unittest.mock import patch

import gateway as gw


class Health(TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.directory = Path(tmp.name)
        self.directory.chmod(0o750)
        self.path = self.directory / 'status.json'
        self.now = int(time.time())
        self.data = dict(schema=1, at=self.now, disk=55, migration='0029', dump=self.now-3000,
                         media=self.now-1000, check=self.now-950, replica=None, remote='disabled',
                         backup='ok')
        self.write(self.data)
        self.enterContext(patch.object(gw, 'DIRECTORY', str(self.directory)))
        self.enterContext(patch.object(gw, 'ROOT_UID', os.geteuid()))
        self.enterContext(patch.object(gw, 'read_group', return_value=os.getegid()))
        self.rpc = self.enterContext(patch.object(gw, 'HTTPConnection'))
        self.reply = self.rpc.return_value.getresponse.return_value
        self.reply.status = 200
        self.reply.read.return_value = b'true'
        self.headers = {'Origin': gw.ORIGIN, 'Authorization': 'Bearer test.session.only',
                        'apikey': 'example-public-key'}
        self.server = gw.Server(('127.0.0.1', 0), gw.Gateway)
        thread = Thread(target=self.server.serve_forever, kwargs={'poll_interval': .01}, daemon=True)
        thread.start()
        self.addCleanup(self.server.server_close)
        self.addCleanup(thread.join, 1)
        self.addCleanup(self.server.shutdown)

    def write(self, data):
        self.path.write_text(json.dumps(data))
        self.path.chmod(0o640)

    def request(self, method='GET', path=gw.ROUTE, headers=None, extra=()):
        conn = HTTPConnection(*self.server.server_address, timeout=3)
        try:
            conn.putrequest(method, path)
            for name, value in (self.headers if headers is None else headers).items():
                conn.putheader(name, value)
            for name, value in extra:
                conn.putheader(name, value)
            conn.endheaders()
            response = conn.getresponse()
            body = response.read()
            self.assertIn('no-store', response.getheader('Cache-Control', ''))
            if response.status != 200:
                self.assertEqual(body, b'')
            return response.status, response.headers, body
        finally:
            conn.close()

    def test_owner_gets_report_and_role_checked_every_time(self):
        code, headers, body = self.request()
        self.assertEqual(code, 200)
        self.assertEqual(headers['Access-Control-Allow-Origin'], gw.ORIGIN)
        self.assertEqual(json.loads(body), self.data)
        self.rpc.assert_called_once_with('127.0.0.1', 8000, timeout=3)
        req = self.rpc.return_value.request.call_args
        self.assertEqual(req.args, ('POST', '/rest/v1/rpc/is_owner'))
        self.assertEqual(req.kwargs['body'], b'{}')
        for field in ('Authorization', 'apikey'):
            self.assertEqual(req.kwargs['headers'][field], self.headers[field])
        self.assertNotIn('Origin', req.kwargs['headers'])
        self.reply.read.return_value = b'false'
        self.assertEqual(self.request()[0], 403)
        self.assertEqual(self.rpc.call_count, 2)

    def test_cors_preflight(self):
        req = {'Origin': gw.ORIGIN, 'Access-Control-Request-Method': 'GET',
               'Access-Control-Request-Headers': 'apikey, authorization'}
        code, headers, _ = self.request('OPTIONS', headers=req)
        self.assertEqual(code, 204)
        self.assertEqual(headers['Access-Control-Allow-Origin'], gw.ORIGIN)
        self.assertEqual(headers['Access-Control-Allow-Methods'], 'GET')
        for key, value in [('Origin', gw.ORIGIN + '.invalid'), ('Access-Control-Request-Method', 'POST'),
                           ('Access-Control-Request-Headers', 'X-Other')]:
            code, headers, _ = self.request('OPTIONS', headers={**req, key: value})
            self.assertEqual(code, 403)
            self.assertNotIn('Access-Control-Allow-Origin', headers)
        self.rpc.assert_not_called()

    def test_reject_ambiguous_request(self):
        self.assertNotEqual(self.request('POST')[0], 200)
        for path in ('/', gw.ROUTE + '?id=private', '/' + gw.ROUTE):
            self.assertEqual(self.request(path=path)[0], 404)
        for field in self.headers:
            for changes in ({k:v for k,v in self.headers.items() if k != field},
                            {**self.headers, field: 'bad header'}):
                self.assertIn(self.request(headers=changes)[0], (401, 403))
            self.assertIn(self.request(extra=[(field, self.headers[field])])[0], (401, 403))
        self.assertEqual(self.request(extra=[('Content-Length', '1')])[0], 400)
        self.rpc.assert_not_called()

    def test_fail_closed_and_no_logging(self):
        log = StringIO()
        with redirect_stderr(log), patch.object(gw, 'report') as read:
            for body in (b'false', b'1', b'[true]', b'true/private', b'"true"'):
                self.reply.read.return_value = body
                self.assertEqual(self.request()[0], 403)
            for status in (301, 302, 307, 401, 403, 404, 500):
                self.reply.status = status
                self.assertEqual(self.request()[0], status if status in (401, 403) else 503)
            self.rpc.return_value.request.side_effect = TimeoutError('must never be in logs')
            self.assertEqual(self.request()[0], 503)
            read.assert_not_called()
        self.assertEqual(log.getvalue(), '')

    def test_only_allowed_fields_and_types(self):
        for key, value in [('extra', 'private'), ('schema', True), ('schema', 2),
                           ('at', self.now-901), ('at', self.now+120), ('at', None),
                           ('disk', True), ('disk', -1), ('disk', 101), ('disk', 3.4),
                           ('migration', '29'), ('migration', 29), ('migration', '0029\n'),
                           ('dump', False), ('check', 'yesterday'), ('media', self.now+120),
                           ('replica', -1), ('remote', 'active'), ('backup', 'OK')]:
            with self.subTest(key=key, value=value):
                self.write({**self.data, key:value})
                self.assertEqual(self.request()[0], 503)
        self.write({k:v for k,v in self.data.items() if k != 'migration'})
        self.assertEqual(self.request()[0], 503)
        self.path.write_text('{"schema":1,' + json.dumps(self.data)[1:])
        self.assertEqual(self.request()[0], 503)
        self.write({**self.data, 'disk':None, 'migration':None, 'media':None, 'check':None,
                    'dump':None, 'remote':'unknown', 'backup':'failed'})
        self.assertEqual(self.request()[0], 200)

    def test_unsafe_stale_and_missing_files(self):
        self.directory.chmod(0o777)
        self.assertEqual(self.request()[0], 503)
        self.directory.chmod(0o750)
        with patch.object(gw, 'ROOT_UID', os.geteuid() + 1):
            self.assertEqual(self.request()[0], 503)
        self.path.chmod(0o666)
        self.assertEqual(self.request()[0], 503)
        self.path.chmod(0o640)
        for stamp in (self.now - 901, self.now + 300):
            os.utime(self.path, (stamp, stamp))
            self.assertEqual(self.request()[0], 503)
        self.path.write_bytes(b' ' * 1025)
        self.assertEqual(self.request()[0], 503)
        self.write(self.data)
        alternate = self.directory / 'other'
        alternate.hardlink_to(self.path)
        self.assertEqual(self.request()[0], 503)
        self.path.unlink()
        self.assertEqual(self.request()[0], 503)
        self.path.symlink_to(alternate)
        self.assertEqual(self.request()[0], 503)


if __name__ == '__main__':
    main()
