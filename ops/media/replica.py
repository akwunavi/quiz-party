#!/usr/bin/python3 -I
"""Optional restic copy of one verified v2 pair. No repository initialization or pruning."""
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


def replicate(base, settings, recovery_id=None, status=selected):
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
            expected = f'quiz-media:{day}:{size}:{checksum(source)}'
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
    full = item['id']
    require(re.fullmatch(ID, full) and full.startswith(ref) and item['hostname'] == 'quiz-media')
    tag, = item['tags']
    require(expected is None or tag == expected)
    match = re.fullmatch(r'quiz-media:(\d{4}-\d\d-\d\d):([1-9]\d*):(' + ID + ')', tag)
    require(match)
    day = date.fromisoformat(match[1]).isoformat()
    name = f'media-{day}.zip'
    size = int(match[2])
    require(shutil.disk_usage(base).free > size + 512 * 1024**2)
    # Never expand a tree supplied by the storage provider. Materialize one file only.
    with tempfile.TemporaryDirectory(dir=base) as temp:
        file = Path(temp) / name
        with file.open('xb') as out:
            run(settings, 'dump', full, '/' + name, target=out, limit=size)
            os.fsync(out.fileno())
        require(file.stat().st_size == size)
        with file.open('rb') as stream:
            require(checksum(stream) == match[3])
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
    return full


if __name__ == '__main__':
    os.umask(0o077)
    try:
        require(os.getuid() == os.geteuid() == 0)
        require(sys.argv[1:] == ['save'] or (len(sys.argv) == 3 and sys.argv[1] == 'recover'))
        snapshot_id = replicate(BASE, config(CONF), None if len(sys.argv) == 2 else sys.argv[2])
    except Exception:
        sys.exit('MEDIA REPLICA FAILED')
    print('MEDIA REPLICA OK', snapshot_id)
