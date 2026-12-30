#!/usr/bin/python3 -I
"""Loopback reader for the owner's status panel. Run as an unprivileged user."""
from http.client import HTTPConnection, HTTPException
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import grp
import json
import os
import re
import stat
from threading import BoundedSemaphore
import time

ORIGIN = 'https://akwunavi.github.io'
ROUTE = '/quiz-health/v1'
DIRECTORY = '/run/quiz-health'
ROOT_UID = 0
STAMPS = ('dump', 'media', 'check', 'replica')
KEYS = {'schema', 'at', 'disk', 'migration', 'remote', 'backup', *STAMPS}
STATES = ('disabled', 'ok', 'failed', 'unknown')
ALLOW = 'Authorization, apikey, Content-Type, Cache-Control, Pragma'


def require(ok):
    if not ok:
        raise ValueError('invalid report')


def unique(pairs):
    obj = dict(pairs)
    require(len(obj) == len(pairs))
    return obj


def read_group():
    try:
        return grp.getgrnam('quiz-health-read').gr_gid
    except KeyError:
        raise ValueError('missing group') from None


def report():
    gid = read_group()
    # The collector publishes one small regular file atomically. Pin both descriptors.
    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
    folder = os.open(DIRECTORY, flags | os.O_DIRECTORY)
    try:
        info = os.fstat(folder)
        require(info.st_uid == ROOT_UID and info.st_gid == gid and stat.S_IMODE(info.st_mode) == 0o750)
        fd = os.open('status.json', flags, dir_fd=folder)
    finally:
        os.close(folder)
    try:
        info = os.fstat(fd)
        require(stat.S_ISREG(info.st_mode) and info.st_uid == ROOT_UID and info.st_gid == gid and info.st_nlink == 1
                and stat.S_IMODE(info.st_mode) == 0o640 and 0 < info.st_size <= 1024)
        raw = os.read(fd, 1025)
        require(len(raw) == info.st_size)
    finally:
        os.close(fd)
    now = time.time()
    require(0 <= now - info.st_mtime <= 900)
    data = json.loads(raw.decode('ascii'), object_pairs_hook=unique)
    require(type(data) is dict and data.keys() == KEYS)
    require(type(data['schema']) is int and data['schema'] == 1)
    require(type(data['at']) is int and 0 <= int(now) - data['at'] <= 900)
    disk = data['disk']
    require(disk is None or (type(disk) is int and 0 <= disk <= 100))
    version = data['migration']
    require(version is None or (type(version) is str and re.fullmatch('[0-9]{4}', version)))
    for field in STAMPS:
        stamp = data[field]
        require(stamp is None or (type(stamp) is int and 0 < stamp <= int(now)))
    require(data['remote'] in STATES and data['backup'] in STATES)
    return json.dumps(data, separators=(',', ':'), sort_keys=True).encode('ascii')


def permission(token, key):
    # The fixed local PostgREST endpoint resolves the current identity and role.
    # No redirect following, proxy configuration or service key.
    conn = HTTPConnection('127.0.0.1', 8000, timeout=3)
    try:
        conn.request('POST', '/rest/v1/rpc/is_owner', body=b'{}', headers={
            'Authorization': token, 'apikey': key, 'Content-Type': 'application/json',
            'Accept': 'application/json', 'Connection': 'close'})
        response = conn.getresponse()
        if response.status != 200:
            return response.status if response.status in (401, 403) else 503
        return 200 if response.read(33) == b'true' else 403
    finally:
        conn.close()


class Gateway(BaseHTTPRequestHandler):
    timeout = 5

    def log_message(self, *args):
        pass  # Never log a request line, credential or upstream response.

    def send_error(self, code, message=None, explain=None):
        self.respond(code)

    def respond(self, code, payload=b'', cors=False):
        self.close_connection = True
        self.send_response_only(code)
        self.send_header('Connection', 'close')
        self.send_header('Cache-Control', 'private, no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Vary', 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers')
        if cors:
            self.send_header('Access-Control-Allow-Origin', ORIGIN)
        if code == 204:
            self.send_header('Access-Control-Allow-Methods', 'GET')
            self.send_header('Access-Control-Allow-Headers', ALLOW)
            self.send_header('Access-Control-Max-Age', '0')
        else:
            self.send_header('Content-Length', str(len(payload)))
        if payload:
            self.send_header('Content-Type', 'application/json')
        self.end_headers()
        if payload:
            self.wfile.write(payload)

    def one(self, field):
        values = self.headers.get_all(field, [])
        return values[0] if len(values) == 1 else ''

    def serve(self):
        if self.path != ROUTE or self.requestline.split()[1] != ROUTE:
            return self.respond(404)
        if self.one('Origin') != ORIGIN:
            return self.respond(403)
        if ('Transfer-Encoding' in self.headers or 'Expect' in self.headers
                or self.headers.get_all('Content-Length', []) not in ([], ['0'])):
            return self.respond(400)
        if self.command == 'OPTIONS':
            allowed = ALLOW.lower().split(', ')
            requested = self.headers.get_all('Access-Control-Request-Headers', [])
            if (self.one('Access-Control-Request-Method') != 'GET'
                    or len(requested) > 1
                    or any(item.strip().lower() not in allowed
                           for line in requested for item in line.split(','))):
                return self.respond(403)
            return self.respond(204, cors=True)
        token = self.one('Authorization')
        key = self.one('apikey')
        if (not re.fullmatch(r'Bearer [a-zA-Z0-9._-]{1,8192}', token)
                or not re.fullmatch(r'[a-zA-Z0-9._-]{1,4096}', key)):
            return self.respond(401, cors=True)
        try:
            status = permission(token, key)
            payload = report() if status == 200 else b''
        except (OSError, ValueError, HTTPException, RecursionError):
            return self.respond(503, cors=True)
        return self.respond(status, payload, cors=True)

    do_GET = serve
    do_OPTIONS = serve


class Server(ThreadingHTTPServer):
    slots = BoundedSemaphore(16)

    def handle_error(self, request, client_address):
        pass

    def process_request(self, request, client_address):
        if not self.slots.acquire(blocking=False):
            return self.shutdown_request(request)
        try:
            super().process_request(request, client_address)
        except Exception:
            self.slots.release()
            raise

    def process_request_thread(self, request, client_address):
        try:
            super().process_request_thread(request, client_address)
        finally:
            self.slots.release()


if __name__ == '__main__':
    with Server(('127.0.0.1', 8765), Gateway) as server:
        server.serve_forever()
