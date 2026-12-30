#!/usr/bin/python3 -I
"""Fixed local health probes. Never publish command output or application data."""
from datetime import date, datetime
import json
import os
from pathlib import Path
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import time

BACKUPS = Path('/backups')
RUNTIME = Path('/run/quiz-health')
ENV = {'PATH': '/usr/bin:/bin', 'LC_ALL': 'C'}
DOCKER = ('/usr/bin/docker', 'exec', '-i', 'supabase-db', 'psql',
          '-XqAt', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'postgres')
SQL = br"""
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL statement_timeout = '4s';
SET LOCAL lock_timeout = '1s';
SET LOCAL search_path = pg_catalog;
SELECT to_regclass('quiz_release.packages') IS NOT NULL AS packaged
\gset
SELECT max(v) FROM (
    SELECT version::integer AS v FROM quiz_release.access_history WHERE btrim(backup) <> ''
\if :packaged
    UNION ALL SELECT version FROM quiz_release.packages WHERE btrim(backup) <> ''
\endif
) AS versions;
ROLLBACK;
"""


def probe(function, *args):
    try:
        return function(*args)
    except (OSError, ValueError, OverflowError, TypeError, KeyError, subprocess.SubprocessError):
        return None


def command(*args, data=b''):
    return subprocess.run(args, input=data, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          env=ENV, check=True, timeout=7).stdout.decode('utf-8')


def migration():
    value = command(*DOCKER, data=SQL)
    return value.rstrip('\n').zfill(4) if re.fullmatch(r'[1-9][0-9]{0,3}\n', value) else None


def disk(folder):
    usage = shutil.disk_usage(folder)
    if 0 <= usage.free <= usage.total and usage.total:
        return usage.free * 100 // usage.total


def latest(folder, pattern, now):
    if folder.resolve(strict=True) != folder:
        return None
    latest_day = None
    for path in folder.iterdir():
        match = re.fullmatch(pattern, path.name)
        if not match:
            continue
        day = date.fromisoformat(match[1])
        if latest_day is None or day > latest_day:
            latest_day, latest_path = day, path
    if latest_day is None:
        return None
    info = latest_path.lstat()
    stamp = info.st_mtime_ns // 10**9
    if (stat.S_ISREG(info.st_mode) and info.st_size > 0 and 0 < stamp <= now
            and date.fromtimestamp(stamp) == latest_day):
        return stamp


def unit(name):
    fields = ('LoadState,UnitFileState,ActiveState,Result,ExecMainCode,ExecMainStatus,'
              'ExecMainStartTimestampMonotonic,ExecMainExitTimestampMonotonic')
    lines = command('/usr/bin/systemctl', 'show', '--no-pager', '--property=' + fields, name)
    return dict(line.split('=', 1) for line in lines.splitlines() if '=' in line)


def state(timer, service):
    if timer is None:
        return 'unknown'
    if timer.get('LoadState') == 'not-found' or timer.get('UnitFileState') in ('disabled', 'masked'):
        return 'disabled'
    if (timer.get('LoadState') != 'loaded' or timer.get('UnitFileState') not in ('enabled', 'enabled-runtime')
            or service is None or service.get('LoadState') != 'loaded'):
        return 'unknown'
    if (timer.get('ActiveState') != 'active' or service.get('ActiveState') == 'failed'
            or service.get('Result') not in (None, '', 'success')):
        return 'failed'
    if service.get('Result') == 'success' and service.get('ActiveState') == 'inactive':
        return 'ok'
    return 'unknown'


def receipt(name, service, now, media):
    # A default Result=success can mean "never ran". Match one root stdout record
    # to the completed oneshot in this boot, on the same monotonic time scale.
    if not service or (service.get('Result'), service.get('ExecMainCode'),
                       service.get('ExecMainStatus')) != ('success', '1', '0'):
        return None
    start = int(service['ExecMainStartTimestampMonotonic'])
    end = int(service['ExecMainExitTimestampMonotonic'])
    if not 0 < start <= end:
        return None
    if name == 'quiz-media-check.service':
        if not media:
            return None
        pattern = 'MEDIA OK ' + date.fromtimestamp(media).isoformat()
    else:
        pattern = r'MEDIA REPLICA OK [0-9a-f]{64}'
    args = ('/usr/bin/journalctl', '--boot=0', '--no-pager', '--output=json', '--lines=8',
            '--output-fields=MESSAGE,_SYSTEMD_UNIT,_UID,_TRANSPORT', '_SYSTEMD_UNIT=' + name,
            '_UID=0', '_TRANSPORT=stdout')
    for line in reversed(command(*args).splitlines()):
        event = json.loads(line)
        if (not isinstance(event, dict) or event.get('_UID') != '0'
                or event.get('_SYSTEMD_UNIT') != name or event.get('_TRANSPORT') != 'stdout'
                or not re.fullmatch(pattern, event.get('MESSAGE', ''))):
            continue
        mono = int(event['__MONOTONIC_TIMESTAMP'])
        stamp = int(event['__REALTIME_TIMESTAMP']) // 10**6
        if start <= mono <= end and 0 < stamp <= now:
            if name == 'quiz-media-check.service' and stamp < media:
                return None
            return stamp


def collect(folder=BACKUPS, now=None):
    now = int(time.time()) if now is None else now
    day = r'([0-9]{4}-[0-9]{2}-[0-9]{2})'
    dump = probe(latest, folder, 'db-' + day + r'\.sql\.gz', now)
    media = probe(latest, folder / 'quiz-media', 'media-' + day + r'\.zip', now)
    states, times = {}, {}
    for key in ('quiz-media', 'quiz-media-check', 'quiz-media-replica'):
        timer = probe(unit, key + '.timer')
        service = probe(unit, key + '.service')
        states[key] = state(timer, service)
        if key != 'quiz-media':
            times[key] = probe(receipt, key + '.service', service, now, media)
    check = times['quiz-media-check']
    replica = times['quiz-media-replica']
    local = {states['quiz-media'], states['quiz-media-check']}
    clock = datetime.fromtimestamp(now)
    overdue = ((clock.hour, clock.minute) >= (6, 45)
               and (media is None or date.fromtimestamp(media) != clock.date()))
    if 'failed' in local:
        backup = 'failed'
    elif 'disabled' in local:
        backup = 'disabled'
    elif 'unknown' in local:
        backup = 'unknown'
    elif overdue:
        backup = 'failed'
    else:
        backup = 'ok' if media and check else 'unknown'
    remote = states['quiz-media-replica']
    if remote == 'ok' and not replica:
        remote = 'unknown'
    return dict(schema=1, at=now, disk=probe(disk, folder), migration=probe(migration),
                dump=dump, media=media, check=check, replica=replica, remote=remote, backup=backup)


def publish(report, folder=RUNTIME):
    if folder.resolve(strict=True) != folder:
        raise ValueError('Unsafe runtime directory')
    info = folder.lstat()
    if not (stat.S_ISDIR(info.st_mode) and stat.S_IMODE(info.st_mode) == 0o750
            and info.st_uid == os.geteuid() and info.st_gid == os.getegid()):
        raise ValueError('Unsafe runtime directory')
    with tempfile.NamedTemporaryFile('w', dir=folder, delete=False) as out:
        try:
            json.dump(report, out, sort_keys=True, separators=(',', ':'))
            out.write('\n')
            out.flush()
            os.fchmod(out.fileno(), 0o640)
            os.fsync(out.fileno())
            os.replace(out.name, folder / 'status.json')
        finally:
            Path(out.name).unlink(missing_ok=True)


if __name__ == '__main__':
    if os.getuid() != 0 or os.geteuid() != 0 or len(sys.argv) != 1:
        sys.exit(64)
    os.umask(0o077)
    try:
        publish(collect())
    except Exception:
        sys.exit('HEALTH COLLECT FAILED')
