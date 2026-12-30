"""Local Supabase Storage backup. No credentials, uploads or SQL execution."""
from argparse import ArgumentParser
from datetime import date, datetime, timedelta
import fcntl
import gzip
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import tempfile
from zipfile import ZipFile, ZIP_STORED

RESERVE = 512 * 1024**2
FORMAT = "quiz-media-2"
LEGACY = "quiz-media-1"
BASE = Path('/backups')
SOURCE = Path('/root/supabase/docker/volumes/storage')
DUE_HOUR = 6


def require(ok):
    if not ok:
        raise ValueError("Invalid snapshot or source")


def digest(stream, target=None):
    h = hashlib.sha256()
    while data := stream.read(1024 * 1024):
        h.update(data)
        if target is not None:
            target.write(data)
    return h.hexdigest()


def open_member(root, name):
    # Reject replaced parent directories, even if the tree changes during the scan.
    entry = PurePosixPath(name)
    require(not entry.is_absolute() and '..' not in entry.parts)
    flags = os.O_DIRECTORY | os.O_NOFOLLOW
    fd = os.open(root, flags)
    try:
        for folder in entry.parts[:-1]:
            child = os.open(folder, flags, dir_fd=fd)
            os.close(fd)
            fd = child
        stream = os.fdopen(os.open(entry.name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd), 'rb')
        if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode):
            stream.close()
            raise ValueError('Not a regular file')
        return stream
    finally:
        os.close(fd)


def inventory(source):
    files = {}
    def fail(error):
        raise error
    for root, dirs, names in os.walk(source, onerror=fail):
        for name in dirs:
            require(not (Path(root) / name).is_symlink())
        for name in names:
            path = Path(root) / name
            info = path.lstat()
            require(stat.S_ISREG(info.st_mode))
            files[path.relative_to(source).as_posix()] = (
                info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)
    require(files)
    return files


def unique(pairs):
    result = dict(pairs)
    require(len(pairs) == len(result))
    return result


def metadata(z, path):
    names = z.namelist()
    require(len(names) == len(set(names)) and 'manifest.json' in names)
    for info in z.infolist():
        require(info.orig_filename == info.filename and not info.is_dir()
                and stat.S_IFMT(info.external_attr >> 16) in (0, stat.S_IFREG)
                and info.compress_type == ZIP_STORED and info.file_size == info.compress_size)
    require(z.getinfo('manifest.json').file_size <= 64 * 1024**2)
    m = json.loads(z.read('manifest.json'), object_pairs_hook=unique)
    day = date.fromisoformat(m['day']).isoformat()
    require(m['day'] == day and path.name == f'media-{day}.zip' and m['db'] == f'db-{day}.sql.gz')
    require(m['format'] in (LEGACY, FORMAT) and isinstance(m['sha256'], dict) and m['sha256'])
    require(re.fullmatch('[a-f0-9]{64}', m['db_sha256']))
    expected = {'manifest.json'}
    if m['format'] == FORMAT:
        require(type(m['db_mtime_ns']) is int and m['db_mtime_ns'] > 0)
        expected.add(m['db'])
    for name, checksum in m['sha256'].items():
        entry = PurePosixPath(name)
        require(name.startswith('storage/') and '..' not in entry.parts and '\\' not in name
                and entry.as_posix() == name and len(entry.parts) >= 2)
        require(re.fullmatch('[a-f0-9]{64}', checksum))
        expected.add(name)
    require(set(names) == expected)
    return m


def check_stream(stream, expected, target=None):
    if target is None:
        actual = digest(stream)
    else:
        target.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        with target.open('xb') as out:
            actual = digest(stream, out)
        with target.open('rb') as saved:
            require(digest(saved) == expected)
    require(actual == expected)


def inspect_pair(path, output=None, member=None, include_sql=True):
    # output is always a new, private, empty directory.
    with open_member(path.parent, path.name) as raw, ZipFile(raw) as z:
        m = metadata(z, path)
        bundled = m['format'] == FORMAT
        sql = m['db']
        selected = set(m['sha256']) if member is None else {'storage/' + member}
        require(selected <= m['sha256'].keys())
        db_file = z.open(sql) if bundled else open_member(path.parent.parent, sql)
        with db_file as db:
            if output is not None:
                size = sum(z.getinfo(name).file_size for name in selected)
                if member is None and include_sql:
                    size += z.getinfo(sql).file_size if bundled else os.fstat(db.fileno()).st_size
                require(shutil.disk_usage(output).free > size + RESERVE)
            restore_sql = output is not None and include_sql and member is None
            check_stream(db, m['db_sha256'], output / sql if restore_sql else None)
            db.seek(0)
            with gzip.GzipFile(fileobj=db, mode='rb') as unpacked:
                require(unpacked.read(1))
                digest(unpacked)
        for name, expected in m['sha256'].items():
            target = output / name if output is not None and name in selected else None
            with z.open(name) as stream:
                check_stream(stream, expected, target)
    return m


def export_new(path, destination, member=None, include_sql=True):
    # Never merge into a live tree. Only the newly-created directory may be cleaned up.
    require(destination.is_absolute() and destination.parent.resolve(strict=True) == destination.parent)
    require(not destination.is_relative_to(SOURCE.resolve()) and not destination.is_relative_to(BASE.resolve()))
    for parent in destination.parents:
        info = parent.stat()
        require(info.st_uid in (0, os.geteuid()) and
                (not info.st_mode & 0o022 or info.st_mode & stat.S_ISVTX))
    destination.mkdir(mode=0o700)
    try:
        return inspect_pair(path, destination, member, include_sql)
    except Exception:
        shutil.rmtree(destination)
        raise


def verify(path, destination=None):
    if destination is None:
        return inspect_pair(path)
    return export_new(path, destination, include_sql=False)


def extract(path, destination, member=None):
    return export_new(path, destination, member)


def restore_check(path):
    with tempfile.TemporaryDirectory(dir=path.parent) as temp:
        result = inspect_pair(path, Path(temp))
        require(len(inventory(Path(temp) / 'storage')) == len(result['sha256']))
        return result


def same_day(ns, day, now):
    stamp = datetime.fromtimestamp(ns / 10**9)
    require(stamp.date() == day and stamp <= now)


def freshness(path, manifest, now):
    day = date.fromisoformat(manifest['day'])
    stamp = manifest['db_mtime_ns'] if manifest['format'] == FORMAT else (
        path.parent.parent / manifest['db']).lstat().st_mtime_ns
    archived = path.lstat().st_mtime_ns
    same_day(stamp, day, now)
    same_day(archived, day, now)
    require(stamp <= archived)


def status(backups, now=None):
    now = now or datetime.now()
    day = now.date()
    folder = backups / 'quiz-media'
    check_root(folder)
    path = folder / f'media-{day}.zip'
    if now.hour < DUE_HOUR and not os.path.lexists(path):
        day -= timedelta(days=1)
        path = folder / f'media-{day}.zip'
    freshness(path, verify(path), now)
    return day


def check_root(root):
    info = root.lstat()
    require(stat.S_ISDIR(info.st_mode) and info.st_uid == os.geteuid() and not info.st_mode & 0o077)


def make_pair(source, target, db, day, live):
    files = inventory(source)
    with open_member(db.parent, db.name) as dump, tempfile.TemporaryDirectory(dir=target.parent) as temp:
        before = os.fstat(dump.fileno())
        if live:
            same_day(before.st_mtime_ns, day, datetime.now())
        size = before.st_size + sum(v[2]+1024 for v in files.values())
        require(shutil.disk_usage(target.parent).free > RESERVE + 2 * size)
        hashes = {}
        path = Path(temp) / target.name
        with ZipFile(path, 'x', compression=ZIP_STORED) as archive:
            path.chmod(0o600)
            with archive.open(db.name, 'w', force_zip64=True) as out:
                db_hash = digest(dump, out)
            for name in sorted(files):
                key = 'storage/' + name
                with open_member(source, name) as f:
                    with archive.open(key, 'w', force_zip64=True) as out:
                        hashes[key] = digest(f, out)
            archive.writestr('manifest.json', json.dumps(dict(
                format=FORMAT, day=day.isoformat(), db=db.name, db_sha256=db_hash,
                db_mtime_ns=before.st_mtime_ns, sha256=hashes)))
        manifest = verify(path)
        if live:
            freshness(path, manifest, datetime.now())
        with path.open('rb') as f:
            os.fsync(f.fileno())
        require(files == inventory(source))
        after = db.lstat()
        require(os.path.samestat(before, after) and before.st_size == after.st_size
                and before.st_mtime_ns == after.st_mtime_ns and before.st_ctime_ns == after.st_ctime_ns)
        os.link(path, target)
        fd = os.open(target.parent, os.O_DIRECTORY)
        try:
            os.fsync(fd)
        finally:
            os.close(fd)


def snapshot(source, backups, day, prune=False, *, live=False):
    key = day.isoformat()
    if live:
        require(day == date.today())
    db = backups / f'db-{key}.sql.gz'
    root = backups / 'quiz-media'
    root.mkdir(mode=0o700, exist_ok=True)
    check_root(root)
    require(not source.is_symlink() and not root.resolve().is_relative_to(source.resolve()))
    target = root / f'media-{key}.zip'
    with os.fdopen(os.open(root / '.lock', os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600), 'r+b') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        existing = os.path.lexists(target)
        if not existing:
            make_pair(source, target, db, day, live)
        if prune or existing:
            manifest = restore_check(target)
            if live:
                freshness(target, manifest, datetime.now())
        if prune:
            owned = sorted((p for p in root.iterdir() if re.fullmatch(
                r'media-\d{4}-\d{2}-\d{2}\.zip', p.name) and p.name <= target.name), reverse=True)
            if len(owned) > 14:
                require(owned[0] == target)
                for old in owned[1:]:
                    verify(old)
                for old in owned[14:]:
                    old.unlink()


class Parser(ArgumentParser):
    def error(self, message):
        raise ValueError('Invalid command')


def main():
    os.umask(0o077)
    parser = Parser(allow_abbrev=False)
    parser.add_argument('mode', choices=['save', 'restore-check', 'extract', 'status'])
    parser.add_argument('--day', type=date.fromisoformat)
    parser.add_argument('--prune', action='store_true')
    parser.add_argument('--output', type=Path)
    parser.add_argument('--object')
    parser.add_argument('--recovery')
    args = parser.parse_args()
    require(not args.prune or args.mode == 'save')
    require(args.mode == 'extract' or (args.output is None and args.object is None))
    day = args.day or date.today()
    path = BASE / 'quiz-media' / f'media-{day}.zip'
    if args.recovery is not None:
        require(args.day and args.mode in ('extract', 'restore-check')
                and re.fullmatch('[0-9a-f]{64}', args.recovery))
        check_root(path.parent)
        path = path.parent / ('recovery-' + args.recovery) / path.name
    if args.mode == 'save':
        snapshot(SOURCE, BASE, day, args.prune, live=True)
    elif args.mode == 'restore-check':
        check_root(path.parent)
        restore_check(path)
    elif args.mode == 'status':
        require(args.day is None)
        day = status(BASE)
    else:
        require(args.day and args.output)
        check_root(path.parent)
        extract(path, args.output, args.object)
    print('MEDIA OK', day.isoformat())


if __name__ == '__main__':
    try:
        main()
    except Exception:
        raise SystemExit('MEDIA CHECK FAILED')
