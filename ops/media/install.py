#!/usr/bin/python3 -I
"""One-time root installation. Refuse foreign files. Never delete existing archives."""
import fcntl
import json
import os
from pathlib import Path
import stat
import subprocess
import sys
import tempfile

FILES = {}  # bundle
APP = Path('/opt/quiz-media')
UNITS = Path('/etc/systemd/system')
ARCHIVES = Path('/backups/quiz-media')
SOURCE = Path('/root/supabase/docker/volumes/storage')
PY = '/usr/bin/python3'
LOCAL = ('quiz-media.timer', 'quiz-media-check.timer')
REMOTE = 'quiz-media-replica.timer'


def require(condition):
    if not condition:
        raise ValueError('check failed')


def directory(path, private=False):
    st = path.lstat()
    require(stat.S_ISDIR(st.st_mode) and path.resolve(strict=True) == path
            and st.st_uid == os.geteuid() and not st.st_mode & 0o022)
    if private:
        require(stat.S_IMODE(st.st_mode) == 0o700)


def run(*args):
    subprocess.run(args, stdin=subprocess.DEVNULL, check=True)


def check_mount():
    mounts = json.loads(subprocess.check_output(
        ['/usr/bin/docker', 'inspect', '--format', '{{json .Mounts}}', 'supabase-storage'],
        timeout=15, stdin=subprocess.DEVNULL))
    volume, = [v for v in mounts if v['Destination'] == '/var/lib/storage']
    require(volume['Type'] == 'bind' and Path(volume['Source']) == SOURCE
            and SOURCE.is_dir() and SOURCE.resolve(strict=True) == SOURCE)


def planned():
    for name, contents in FILES.items():
        script = name.endswith('.py')
        yield (APP if script else UNITS) / name, contents.encode(), 0o700 if script else 0o644


def verified(path, content, mode):
    info = path.lstat()
    require(stat.S_ISREG(info.st_mode) and info.st_uid == os.geteuid() and info.st_nlink == 1
            and stat.S_IMODE(info.st_mode) == mode and path.read_bytes() == content)


def verify():
    directory(APP, True)
    directory(ARCHIVES, True)
    for entry in planned():
        verified(*entry)


def stage():
    check_mount()
    for path in (APP, ARCHIVES):
        path.mkdir(mode=0o700, exist_ok=True)
        directory(path, True)
    for entry in planned():
        if os.path.lexists(entry[0]):
            verified(*entry)
    for path, content, mode in planned():
        if not path.exists():
            with tempfile.NamedTemporaryFile(dir=path.parent) as tmp:
                tmp.write(content)
                tmp.flush()
                os.fchmod(tmp.fileno(), mode)
                os.fsync(tmp.fileno())
                os.link(tmp.name, path)
    verify()
    run('/usr/bin/systemd-analyze', 'verify', *(p for p, _, _ in planned() if p.parent == UNITS))
    run('/usr/bin/systemctl', 'daemon-reload')
    print('MEDIA STAGED')


def action(op):
    if op == 'stage':
        stage()
        return
    if op == 'disable':
        for entry in planned():
            if entry[0].parent == UNITS:
                verified(*entry)
        run('/usr/bin/systemctl', 'disable', '--now', REMOTE, *LOCAL)
        run('/usr/bin/systemctl', 'stop', 'quiz-media-replica.service',
            'quiz-media-check.service', 'quiz-media.service')
        print('MEDIA SERVICES DISABLED')
        return
    verify()
    check_mount()
    snapshot = (PY, '-I', APP / 'snapshot.py')
    if op == 'enable':
        run(*snapshot, 'save')
        run(*snapshot, 'restore-check')
        run(*snapshot, 'status')
        run('/usr/bin/systemctl', 'enable', '--now', *LOCAL)
        print('MEDIA LOCAL ENABLED')
    elif op == 'enable-replica':
        for timer in LOCAL:
            run('/usr/bin/systemctl', 'is-active', timer)
        run(*snapshot, 'status')
        run(PY, '-I', APP / 'replica.py', 'save')
        run('/usr/bin/systemctl', 'enable', '--now', REMOTE)
        print('MEDIA REPLICA ENABLED')
    elif op == 'status':
        run(*snapshot, 'status')
        for timer in (*LOCAL, REMOTE):
            if timer == REMOTE:
                state = subprocess.check_output(['/usr/bin/systemctl', 'show', '-p',
                                                 'UnitFileState', '--value', timer]).strip()
                if state == b'disabled':
                    print('MEDIA REPLICA DISABLED')
                    continue
                require(state == b'enabled')
            run('/usr/bin/systemctl', 'is-active', timer)
            run('/usr/bin/systemctl', 'is-enabled', timer)
            service = timer.replace('.timer', '.service')
            require(subprocess.check_output(['/usr/bin/systemctl', 'show', '-p',
                        'Result', '--value', service]).strip() == b'success')
    else:
        raise ValueError('invalid operation')


def main():
    require(os.getuid() == os.geteuid() == 0 and sys.flags.isolated and FILES and len(sys.argv) == 2)
    require(sys.version_info >= (3, 11))
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    for folder in (UNITS, Path('/run')):
        directory(folder)
    fd = os.open('/run/quiz-media-install.lock', os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW, 0o600)
    with os.fdopen(fd, 'r+b') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if sys.argv[1] != 'disable':
            directory(APP.parent)
            directory(ARCHIVES.parent)
        action(sys.argv[1])


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, KeyError, subprocess.SubprocessError):
        sys.exit('MEDIA INSTALL FAILED')
