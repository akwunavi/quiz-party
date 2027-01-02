#!/usr/bin/python3 -I
"""One local, operator-initiated release. No network downloads or arbitrary SQL."""
from datetime import date
import fcntl
import gzip
import json
import os
from pathlib import Path
import pwd
import runpy
import shutil
import stat
import subprocess
import sys
import tempfile

BUNDLE = {}  # build only
BACKUPS = Path('/backups')
DATA = Path('/var/lib/quiz-release')
DOCKER = ['/usr/bin/docker', 'exec', '-i', 'supabase-db']
SCRIPTS = ('install-0030.py', 'install-0031.py', 'after-game.sql', 'snapshot.py')
VERSIONS = ('0029', '0030', '0031')


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def trusted(path, directory=True):
    info = path.lstat()
    correct_kind = stat.S_ISDIR if directory else stat.S_ISREG
    require(correct_kind(info.st_mode) and info.st_uid == 0 and not info.st_mode & 0o022
            and path.resolve(strict=True) == path, 'Unsafe release path')


def output(argv, timeout=30):
    return subprocess.check_output(argv, timeout=timeout, stdin=subprocess.DEVNULL,
                                   stderr=subprocess.DEVNULL, text=True).strip()


def query(sql):
    args = DOCKER + ['psql', '-XqAt', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'postgres']
    return subprocess.check_output(args, timeout=30, input=sql, text=True,
                                   stderr=subprocess.DEVNULL).strip()


def state():
    version = query("BEGIN READ ONLY; SET LOCAL statement_timeout='5s'; "
                    "SELECT max(version) FROM quiz_release.access_history; ROLLBACK;")
    require(version in VERSIONS, 'Unexpected schema version')
    shell = pwd.getpwnam('quiz-release').pw_shell
    allowed = VERSIONS[VERSIONS.index(version):VERSIONS.index(version)+2]
    require(shell in [f'/opt/quiz-release-{v}/gate' for v in allowed], 'Unexpected release handler')
    return version


def report():
    rows = query(BUNDLE['after-game.sql']).splitlines()
    require(rows and rows[0] == '0|0', 'Room busy, paused or active in the last ten minutes')
    require(len(rows) in (1, 2), 'Unexpected history result')
    if len(rows) == 1:
        return 'No completed play recorded' + '\n'
    labels = ('played_utc teams shown all_rows votes replies correct ungraded '
              'before_show timed p50_p95_seconds').split()
    return ''.join(f'{key} = {value}\n' for key, value in zip(labels, rows[1].split('|'), strict=True))


def storage(media):
    source = media['SOURCE']
    mounts = json.loads(output(['/usr/bin/docker', 'inspect', '--format', '{{json .Mounts}}',
                                'supabase-storage']))
    roots = [m for m in mounts if m['Destination'] == '/var/lib/storage']
    require(len(roots) == 1 and roots[0]['Type'] == 'bind'
            and Path(roots[0]['Source']) == source and source.resolve(strict=True) == source
            and source.is_dir(), 'Storage mount not verified')
    return media['inventory'](source)


def archive(media, files, summary):
    size = int(query("BEGIN READ ONLY; SET LOCAL statement_timeout='5s'; "
                     "SELECT pg_database_size(current_database()); ROLLBACK;"))
    free = shutil.disk_usage(BACKUPS).free
    require(free > (1 << 30) + 4 * size + 2 * sum(v[2] + 1024 for v in files.values()),
            'Not enough backup space')
    require(shutil.disk_usage(DATA).free > (1 << 30) + 2 * size, 'Not enough migration space')
    day = date.today()
    folder = Path(tempfile.mkdtemp(prefix='evening-' + day.isoformat() + '-', dir=BACKUPS))
    with (folder / 'after-game.txt').open('x', encoding='utf-8') as out:
        out.write(summary)
        out.flush()
        os.fsync(out.fileno())
    # No shell pipeline. The DB dump must exit cleanly before the ZIP can be built.
    db = folder / f'db-{day.isoformat()}.sql.gz'
    args = DOCKER + ['pg_dump', '-U', 'postgres', '--lock-wait-timeout=5s', 'postgres']
    # Bound the entire Docker invocation. A pipe reader waiting for EOF could
    # otherwise block before a timeout on wait() is ever reached.
    with tempfile.TemporaryFile(dir=folder) as dump:
        subprocess.run(args, stdin=subprocess.DEVNULL, stdout=dump, stderr=subprocess.DEVNULL,
                       check=True, timeout=180)
        dump.seek(0)
        with db.open('xb') as raw:
            with gzip.GzipFile(fileobj=raw, mode='wb') as zipped:
                shutil.copyfileobj(dump, zipped, 1024 * 1024)
            raw.flush()
            os.fsync(raw.fileno())
    media['snapshot'](media['SOURCE'], folder, day, live=True)
    target = folder / 'quiz-media' / f'media-{day.isoformat()}.zip'
    manifest = media['restore_check'](target)
    require(len(manifest['sha256']) == len(files), 'Storage file count changed')
    print('Local database, Storage and game report saved in', folder, flush=True)


def run_version(version, op, expected):
    folder = Path('/opt/quiz-release-' + version)
    trusted(folder)
    trusted(folder / 'runner.py', False)
    trusted(folder / 'gate', False)
    require(pwd.getpwnam('quiz-release').pw_shell == str(folder / 'gate'), 'Wrong active handler')
    # Use the same restricted account, allowlist and sudo rule as the deployment.
    result = output(['/usr/bin/sudo', '-n', '-u', 'quiz-release', '--', '/usr/bin/env',
                     'SSH_ORIGINAL_COMMAND=' + op, folder / 'gate', '-c', 'quiz-0024'], timeout=480)
    require(result == expected, 'Unexpected status for ' + op)
    print(op, result, flush=True)


def install(directory, version, action):
    script = directory / ('install-' + version + '.py')
    output(['/usr/bin/python3', '-I', script, action], timeout=480)


def release(directory):
    version = state()
    if version == '0031':
        # Revalidate the installed files and live schema on retries. No new archive.
        install(directory, version, 'stage')
        install(directory, version, 'enable')
        run_version(version, 'check-0031', 'VERIFIED')
        return
    summary = report()
    media = runpy.run_path(str(directory / 'snapshot.py'))
    files = storage(media)
    archive(media, files, summary)
    for target in VERSIONS[VERSIONS.index(version)+1:]:
        require(report() == summary and storage(media) == files, 'Game or media changed while saving')
        install(directory, target, 'stage')
        install(directory, target, 'enable')
        run_version(target, 'plan-' + target, 'REHEARSED')
        require(state() == version and report() == summary and storage(media) == files,
                'State changed before migration')
        run_version(target, 'apply-' + target, 'APPLIED')
        run_version(target, 'check-' + target, 'VERIFIED')
        require(state() == target, 'Missing migration record')
        version = target


def main():
    if (os.geteuid() != 0 or sys.version_info < (3, 11) or tuple(BUNDLE) != SCRIPTS
            or sys.argv[1:] != ['EDITOR-0030', 'TOPIC-0031']):
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    os.chdir('/')
    for path in (BACKUPS, DATA, Path('/root'), Path('/opt')):
        trusted(path)
    # The per-operation lock in the existing runners remains separate.
    fd = os.open(DATA, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        with tempfile.TemporaryDirectory(dir='/root') as tmp:
            directory = Path(tmp)
            for name in SCRIPTS:
                (directory / name).write_bytes(BUNDLE[name].encode())
            release(directory)
    finally:
        os.close(fd)
    print('READY 0031')


if __name__ == '__main__':
    try:
        main()
    except RuntimeError as err:
        sys.exit('STOP: ' + str(err))
    except Exception as err:
        sys.exit('STOP: ' + type(err).__name__ + '. Do not publish. See local release logs.')
