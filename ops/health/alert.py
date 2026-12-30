"""Optional opt-in alert endpoint. Send event codes only, never backup data or keys."""
import http.client
import json
import os
from pathlib import Path
import sys
import time
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
import gateway


def incident(row):
    if row is None:
        return 'report-unavailable'
    if row['backup'] == 'failed':
        return 'local-backup-failed'
    if row['remote'] == 'failed':
        return 'remote-backup-failed'
    if row['disk'] is not None and row['disk'] <= 10:
        return 'low-space'
    for field in ('dump', 'media', 'check', 'replica'):
        if (field == 'replica' and row['remote'] == 'disabled'
                or field in ('media', 'check') and row['backup'] == 'disabled'):
            continue
        if row[field] is not None and row['at'] - row[field] > 27 * 3600:
            return 'overdue-' + field
    if row['dump'] is None:
        return 'no-daily-dump'
    pending = row['backup'] != 'disabled' and (
        row['backup'] != 'ok' or not row['check'] or not row['media'] or row['check'] < row['media'])
    offsite = row['remote'] != 'disabled' and (
        row['remote'] != 'ok' or not row['replica'] or (row['media'] and row['replica'] < row['media']))
    # Allow creation and verification to run at different times. Never turn
    # an absent receipt into a recovery, even during the waiting period.
    if pending or offsite:
        if row['media'] and row['at'] - row['media'] > 4 * 3600:
            return 'unconfirmed-local' if pending else 'unconfirmed-remote'
        return None
    return 'ok'


def confirmed(row, previous):
    if not row:
        return False
    if previous in ('local-backup-failed', 'overdue-media', 'overdue-check', 'unconfirmed-local'):
        return row['backup'] == 'ok' and bool(row['check'])
    if previous in ('remote-backup-failed', 'overdue-replica', 'unconfirmed-remote'):
        return row['remote'] == 'ok' and bool(row['replica'])
    if previous == 'low-space':
        return row['disk'] is not None and row['disk'] > 10
    return True


def post(url, event):
    parts = urlsplit(url)
    if (parts.scheme != 'https' or not parts.hostname or parts.username is not None
            or parts.password is not None or parts.fragment or any(c.isspace() for c in url)):
        raise ValueError()
    path = (parts.path or '/') + ('?' + parts.query if parts.query else '')
    conn = http.client.HTTPSConnection(parts.hostname, parts.port or 443, timeout=8)
    try:
        body = json.dumps({'service': 'quiz-party', 'event': event}).encode('ascii')
        conn.request('POST', path, body=body, headers={'Content-Type': 'application/json'})
        if conn.getresponse().status not in (200, 201, 202, 204):
            raise ValueError()
    finally:
        conn.close()


def deliver(state, current, send, row):
    now = int(time.time())
    previous, sent = state.read_text().split() if state.exists() else ('ok', '0')
    if current is None or (current == 'ok' and not confirmed(row, previous)):
        return
    if previous == current and (current == 'ok' or 0 <= now - int(sent) < 86400):
        return
    send(current)
    tmp = state.with_suffix('.new')
    tmp.write_text(f'{current} {now}\n')
    tmp.replace(state)


if __name__ == '__main__':
    try:
        try:
            row = json.loads(gateway.report())
        except (OSError, ValueError):
            row = None
        url = (Path(os.environ['CREDENTIALS_DIRECTORY']) / 'owner.url').read_text().strip()
        deliver(Path(os.environ['STATE_DIRECTORY']) / 'event', incident(row), lambda event: post(url, event), row)
    except Exception:
        sys.exit('OWNER ALERT FAILED')
