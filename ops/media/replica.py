#!/usr/bin/python3 -I
"""Verified Storage + SQL copy. Rotation is exclusive to the dedicated Drive repository."""
from dataclasses import dataclass
from datetime import date
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import resource
import stat
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parent))
import snapshot

BASE = Path('/backups/quiz-media')
CONF = Path('/etc/quiz-media/restic.env')
ID = r'[0-9a-f]{64}'
DRIVE = 'rclone:quizdrive:quiz-party-backup-v1'
DAYS = 7
HEADROOM = 1024**3



def require(ok):
    if not ok:
        raise ValueError('invalid replica')


def private(path, directory=False):
    st = path.lstat()
    require(path.is_absolute() and path.resolve(strict=True) == path and st.st_uid == os.geteuid())
    if directory:
        require(stat.S_ISDIR(st.st_mode) and stat.S_IMODE(st.st_mode) == 0o700)
    else:
        require(stat.S_ISREG(st.st_mode) and stat.S_IMODE(st.st_mode) == 0o600 and st.st_nlink == 1)


def google_profile(folder):
    # A separate, non-shared config. rclone must be able to refresh the OAuth token here.
    private(folder, True)
    conf = folder / 'rclone.conf'
    private(conf)
    require(conf.stat().st_size <= 32768)
    lines = [line.strip() for line in conf.read_text().splitlines() if line.strip()]
    require(lines and lines.pop(0) == '[quizdrive]')
    fields = {}
    for line in lines:
        key, sep, value = line.partition('=')
        key = key.strip()
        require(sep and key not in fields and key in (
            'type', 'scope', 'token', 'client_id', 'client_secret', 'team_drive', 'root_folder_id'))
        fields[key] = value.strip()
    require(fields.get('type') == 'drive' and fields.get('scope') == 'drive.file'
            and not fields.get('team_drive') and not fields.get('root_folder_id'))
    token = json.loads(fields['token'])
    require(isinstance(token, dict) and isinstance(token.get('refresh_token'), str)
            and token['refresh_token'].strip())
    return str(conf)


def config(path):
    private(path.parent, True)
    private(path)
    values = {}
    for line in path.read_text().splitlines():
        if not line or line.startswith('#'):
            continue
        key, sep, value = line.partition('=')
        require(key not in values and sep and value and not re.search(r'[\s\x00]', value))
        values[key] = value
    require(set(values) == {'RESTIC_REPOSITORY', 'RESTIC_PASSWORD_FILE'})
    repo = values['RESTIC_REPOSITORY']
    if repo == DRIVE:
        values['RCLONE_CONFIG'] = google_profile(path.parent / 'google')
        # Never route ordinary Drive files through this service. Only restic
        # can remove its superseded snapshots, packs and transient locks here.
        values['RCLONE_CONFIG_QUIZDRIVE_USE_TRASH'] = 'false'
    else:
        url = urlsplit(repo.removeprefix('rest:'))
        require(repo.startswith('rest:https://') and url.hostname and not url.query and not url.fragment)
    password = Path(values['RESTIC_PASSWORD_FILE'])
    require(password.parent == path.parent and password != path)
    private(password)
    require(password.read_bytes().strip())
    return values


def run(settings, *args, source=subprocess.DEVNULL, target=subprocess.PIPE, limit=None):
    def bound_output():
        resource.setrlimit(resource.RLIMIT_FSIZE, (limit, limit))
    # No shell, inherited hooks, debug logging or secrets in argv.
    return subprocess.run(['/usr/bin/restic', '--no-cache', *args], check=True, timeout=3600,
                          stdin=source, stdout=target, preexec_fn=bound_output if limit else None, stderr=subprocess.DEVNULL,
                          env={'PATH': '/usr/bin:/bin', **settings}).stdout


def selected():
    reply = subprocess.check_output(['/usr/bin/python3', '-I', '/opt/quiz-media/snapshot.py', 'status'],
                                    stdin=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env={})
    match = re.fullmatch(rb'MEDIA OK (\d{4}-\d\d-\d\d)\n', reply)
    require(match)
    return date.fromisoformat(match[1].decode())


def checksum(stream):
    return hashlib.file_digest(stream, 'sha256').hexdigest()


def quota(settings, size):
    result = subprocess.run(['/usr/bin/rclone', 'about', DRIVE.removeprefix('rclone:'), '--json'],
                            check=True, timeout=60, stdin=subprocess.DEVNULL,
                            stderr=subprocess.DEVNULL, stdout=subprocess.PIPE,
                            env={'PATH': '/usr/bin:/bin', 'RCLONE_CONFIG': settings['RCLONE_CONFIG']})
    free = json.loads(result.stdout)['free']
    # Assume no deduplication. Never sacrifice the previous week to fit a new upload.
    require(type(free) is int and free >= HEADROOM + size + size // 20 + 16 * 1024**2)


@dataclass(frozen=True)
class Entry:
    day: str
    identifier: str
    size: int
    checksum: str
    tree: str
    verified_from: str | None


def entry(item):
    require(item['hostname'] == 'quiz-media' and re.fullmatch(ID, item['id'])
            and re.fullmatch(ID, item['tree']))
    tags = item['tags']
    require(isinstance(tags, list) and 1 <= len(tags) <= 2)
    tag, = [t for t in tags if t.startswith('quiz-media:')]
    match = re.fullmatch(r'quiz-media:(\d{4}-\d\d-\d\d):([1-9]\d*):(' + ID + ')', tag)
    require(match)
    day = date.fromisoformat(match[1]).isoformat()
    name = f'media-{day}.zip'
    require(item['paths'] in (['/' + name], [name]))
    original = None
    if len(tags) == 2:
        marker, = [t for t in tags if t != tag]
        require(re.fullmatch('verified-' + ID, marker))
        original = marker.removeprefix('verified-')
    return Entry(day, item['id'], int(match[2]), match[3], item['tree'], original)


def entries(settings):
    # Listing a mixed repository must never lead to a forget operation.
    data = json.loads(run(settings, 'snapshots', '--json'))
    require(isinstance(data, list))
    rows = [entry(item) for item in data]
    require(len({row.identifier for row in rows}) == len(rows))
    return rows


def catalog(settings):
    return sorted(((r.day, r.identifier, r.size) for r in entries(settings)
                   if settings['RESTIC_REPOSITORY'] != DRIVE or r.verified_from), reverse=True)


def expired(rows, new):
    # Names and restic paths change daily. Group by backup day in the manifest,
    # not restic's default (host, paths) groups or the time zone of the reader.
    require(new in rows and new.verified_from and all(row.day <= new.day for row in rows))
    kept = {new.day: new.identifier}
    for row in sorted(rows, key=lambda a: (a.day, a.identifier), reverse=True):
        if row.verified_from and len(kept) < DAYS:
            kept.setdefault(row.day, row.identifier)
    cutoff = min(kept)
    return sorted(r.identifier for r in rows if
                  (r.day in kept and r.identifier != kept[r.day]) or
                  (len(kept) == DAYS and r.day < cutoff))


def mark_and_rotate(settings, uploaded):
    require(settings['RESTIC_REPOSITORY'] == DRIVE)
    if not uploaded.verified_from:
        run(settings, 'tag', '--add', 'verified-' + uploaded.identifier, uploaded.identifier)
    rows = entries(settings)
    if uploaded.verified_from:
        current, = [r for r in rows if r == uploaded]
    else:
        current, = [r for r in rows if r.verified_from == uploaded.identifier]
    require((current.day, current.size, current.checksum, current.tree) ==
            (uploaded.day, uploaded.size, uploaded.checksum, uploaded.tree))
    obsolete = expired(rows, current)
    if obsolete:
        require(current.identifier not in obsolete)
        run(settings, 'forget', '--prune', *obsolete)
        remaining = entries(settings)
        require(current in remaining and {r.identifier for r in remaining} ==
                {r.identifier for r in rows}.difference(obsolete))
    return current.identifier


def replicate(base, settings, recovery_id=None, status=selected):
    private(base, True)
    fd = os.open(base / '.replica.lock', os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
    with os.fdopen(fd, 'r+b') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        return transfer(base, settings, recovery_id, status)


def transfer(base, settings, recovery_id, status):
    private(base, True)
    expected = None
    if recovery_id is None:
        # Keep the source descriptor, not the snapshot lock, during network I/O.
        with (base / '.lock').open('rb') as lock:
            fcntl.flock(lock, fcntl.LOCK_SH | fcntl.LOCK_NB)
            current = status()
            require(current == date.today())
            day = current.isoformat()
            path = base / f'media-{day}.zip'
            private(path)
            # restic reads the same descriptor directly after rewind.
            source = path.open('rb', buffering=0)
        with source:
            with ZipFile(source) as z:
                require(json.loads(z.read('manifest.json'))['format'] == 'quiz-media-2')
            source.seek(0)
            size = os.fstat(source.fileno()).st_size
            digest = checksum(source)
            expected = f'quiz-media:{day}:{size}:{digest}'
            # A transfer may have finished even when the acknowledgement was lost.
            # Reuse an identical candidate, including an unverified upload, but
            # never grant it a receipt or remove any other day without a fresh read.
            ref = None
            if settings['RESTIC_REPOSITORY'] == DRIVE:
                rows = entries(settings)
                require(all(row.day <= day for row in rows))
                matches = [r for r in rows if (r.day, r.size, r.checksum) == (day, size, digest)]
                if matches:
                    ref = max(matches, key=lambda r: (bool(r.verified_from), r.identifier)).identifier
                else:
                    quota(settings, size)
            if ref is None:
                source.seek(0)
                log = run(settings, 'backup', '--json', '--stdin', '--stdin-filename', path.name,
                          '--host', 'quiz-media', '--tag', expected, source=source)
                summary = json.loads(log.splitlines()[-1])
                ref = summary['snapshot_id']
                require(summary['message_type'] == 'summary' and re.fullmatch(r'[0-9a-f]{8}|' + ID, ref))
    else:
        require(re.fullmatch(ID, recovery_id))
        ref = recovery_id

    # Older restic versions return a short ID in the backup summary. Resolve
    # precisely this snapshot and bind its metadata to the source before reading.
    item, = json.loads(run(settings, 'snapshots', '--json', ref))
    uploaded = entry(item)
    full, size = uploaded.identifier, uploaded.size
    require(full.startswith(ref))
    require(expected is None or expected in item['tags'])
    name = f'media-{uploaded.day}.zip'
    require(shutil.disk_usage(base).free > size + 512 * 1024**2)
    # Never expand a tree supplied by the storage provider. Materialize one file only.
    with tempfile.TemporaryDirectory(dir=base) as temp:
        file = Path(temp) / name
        with file.open('xb') as out:
            run(settings, 'dump', full, '/' + name, target=out, limit=size)
            os.fsync(out.fileno())
        require(file.stat().st_size == size)
        with file.open('rb') as stream:
            require(checksum(stream) == uploaded.checksum)
        with ZipFile(file) as z:
            require(json.loads(z.read('manifest.json'))['format'] == snapshot.FORMAT)
        snapshot.verify(file)
        if recovery_id is not None:
            dest = base / ('recovery-' + full)
            dest.mkdir(mode=0o700)
            try:
                os.link(file, dest / name)
            except Exception:
                dest.rmdir()
                raise
    if recovery_id is None and settings['RESTIC_REPOSITORY'] == DRIVE:
        return mark_and_rotate(settings, uploaded)
    return full


if __name__ == '__main__':
    os.umask(0o077)
    try:
        require(os.getuid() == os.geteuid() == 0)
        require(sys.argv[1:] in (['save'], ['list']) or (len(sys.argv) == 3 and sys.argv[1] == 'recover'))
        settings = config(CONF)
        if sys.argv[1:] == ['list']:
            for row in catalog(settings):
                print(*row)
            sys.exit(0)
        snapshot_id = replicate(BASE, settings, None if len(sys.argv) == 2 else sys.argv[2])
    except Exception:
        sys.exit('MEDIA REPLICA FAILED')
    print('MEDIA REPLICA OK', snapshot_id)
