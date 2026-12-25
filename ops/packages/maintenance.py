"""Local root operations in the disposable VM. Never called by the SSH gate."""
import fcntl
from hashlib import sha256
from io import BytesIO
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tempfile

APP = Path('/opt/quiz-packages')
sys.path.insert(0, str(APP))
from stage import LIMIT, receive, release
DATA = Path("/var/lib/quiz-release")
INBOX = DATA / "inbox"

KEYS = {
    role: (APP / ('quiz-' + role) / '.ssh/authorized_keys', None, 0o644)
    for role in ('delivery', 'operator', 'publish')
}
KEYS['sign'] = (APP / 'signers', 'quiz-release-approver ', 0o600)


def require(ok):
    if not ok:
        sys.exit('Maintenance check failed')


def checked(path, mode, limit):
    info = path.lstat()
    require(stat.S_ISREG(info.st_mode) and info.st_uid == os.geteuid()
            and info.st_nlink == 1 and stat.S_IMODE(info.st_mode) == mode and info.st_size <= limit)
    return path.read_bytes()


def sync_dir(folder):
    fd = os.open(folder, os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def replace(path, data, mode):
    with tempfile.TemporaryDirectory(dir=path.parent) as tmp:
        staged = Path(tmp) / 'new'
        with staged.open('xb') as out:
            out.write(data)
            out.flush()
            os.fchmod(out.fileno(), mode)
            os.fsync(out.fileno())
        os.replace(staged, path)
        sync_dir(path.parent)


def public(raw):
    match = re.fullmatch(rb'(ssh-ed25519 [A-Za-z0-9+/]{68})(?: [^\r\n]*)?\r?\n?', raw)
    require(match)
    key = match[1]
    subprocess.run(['/usr/bin/ssh-keygen', '-lf', '-'], input=key + b'\n',
                   check=True, capture_output=True, timeout=5)
    return key


def entry(prefix, key):
    if prefix is None:
        prefix = 'restrict,command="quiz-package-' + sha256(key).hexdigest() + '" '
    return prefix.encode() + key + b'\n'


def rotate(role, old, new):
    require(role in KEYS)
    active = {}
    for name, (path, prefix, mode) in KEYS.items():
        raw = checked(path, mode, 512)
        active[name] = public(raw.split(b" ", 1)[1])
        require(raw == entry(prefix, active[name]))
    require(len(set(active.values())) == len(KEYS))
    require(public(Path(old).read_bytes()) == active[role])
    key = public(Path(new).read_bytes())
    require(key not in active.values())
    path, prefix, mode = KEYS[role]
    replace(path, entry(prefix, key), mode)
    print('ROTATED', role)


def identifier(value):
    require(re.fullmatch('[a-f0-9]{64}', value))
    return value


def cleanup_plan(rows, inbox):
    require(rows and [int(row[0]) for row in rows] == list(range(29, 29 + len(rows))))
    require(len({row[1] for row in rows}) == len(rows))
    records = []
    for version, pid, payload in rows:
        path = inbox / identifier(pid)
        try:
            wire = checked(path, 0o600, LIMIT)
        except FileNotFoundError:
            require(pid != rows[-1][1])
            continue
        require(sha256(wire).hexdigest() == payload)
        records.append(f'{version} {pid} {payload}')
    token = sha256(('quiz-cleanup-v1\n' + '\n'.join(records)).encode()).hexdigest()
    return token, [row.split()[1] for row in records[:-1]]


def maintain(args):
    if len(args) == 4 and args[0] == 'rotate':
        return rotate(*args[1:])
    import runner
    engine = runner.engine(runner.OLD, APP)
    prior = engine.previous(engine.PREVIOUS)
    base = prior.legacy(prior.BASE)
    compare = prior.checked(prior.ROOT / 'compare.sql', prior.FILES['compare.sql'])

    def verify(pid, wire, check_only):
        return release(base, prior, engine, compare, APP / 'signers', BytesIO(wire),
                       pid, DATA / 'dryrun', check_only=check_only)

    if len(args) == 2 and args[0] == 'resign':
        pid = identifier(args[1])
        path = INBOX / pid
        old = receive(BytesIO(checked(path, 0o600, LIMIT)))
        wire = sys.stdin.buffer.read(LIMIT + 1)
        new = receive(BytesIO(wire))
        require(old['sql'] == new['sql'] and old['after'] == new['after'])
        require(verify(pid, wire, False) == 'REHEARSED')
        replace(path, wire, 0o600)
        print('REHEARSED')
        return
    require(args == ['preview'] or (len(args) == 2 and args[0] == 'prune'))
    raw = base.query('SELECT version,package,payload FROM quiz_release.packages WHERE version>28 ORDER BY version')
    rows = [line.split('|') for line in raw.splitlines()]
    token, obsolete = cleanup_plan(rows, INBOX)
    current = rows[-1][1]
    require(verify(current, checked(INBOX / current, 0o600, LIMIT), True) == 'VERIFIED')
    for (_, pid, payload), (version, _, _) in zip(rows, rows[1:]):
        if pid in obsolete:
            backup = base.query(f'SELECT backup FROM quiz_release.packages WHERE version={int(version)}')
            require(re.fullmatch('[a-f0-9]{32}', backup))
            archived = checked(DATA / backup / pid, 0o600, LIMIT)
            require(sha256(archived).hexdigest() == payload)
    if args[0] == 'preview':
        for pid in obsolete:
            print('OBSOLETE', pid)
        print('PLAN', token)
        return
    require(args[1] == token)
    for pid in obsolete:
        (INBOX / pid).unlink()
    sync_dir(INBOX)
    print('REMOVED', len(obsolete))


if __name__ == '__main__':
    require(os.getuid() == 0)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/bin:/bin', HOME='/root')
    with (DATA / 'installer.lock').open('a') as setup, (DATA / 'lock').open('a') as lock:
        for fd in (setup, lock):
            fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        require(checked(APP / 'enabled', 0o600, 32))
        maintain(sys.argv[1:])
