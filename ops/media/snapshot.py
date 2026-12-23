"""Local Supabase Storage backup. No credentials, uploads or SQL execution."""
from argparse import ArgumentParser
from datetime import date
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
FORMAT = "quiz-media-1"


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


def verify(path, destination=None):
    require(not path.is_symlink())
    with ZipFile(path) as archive:
        names = archive.namelist()
        require(len(names) == len(set(names)) and 'manifest.json' in names)
        manifest = json.loads(archive.read('manifest.json'))
        hashes = manifest['sha256']
        day = date.fromisoformat(manifest['day']).isoformat()
        require(manifest['format'] == FORMAT and path.name == f'media-{day}.zip')
        require(set(names) == set(hashes) | {'manifest.json'} and hashes)
        require(manifest['db'] == f'db-{day}.sql.gz')
        for name, expected in hashes.items():
            entry = PurePosixPath(name)
            require(name.startswith('storage/') and '..' not in entry.parts and
                    entry.as_posix() == name and len(entry.parts) >= 2)
            with archive.open(name) as stream:
                if destination is None:
                    actual = digest(stream)
                else:
                    target = destination / entry
                    target.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
                    with target.open('xb') as out:
                        actual = digest(stream, out)
                require(actual == expected)
    return manifest


def restore_check(path):
    manifest = verify(path)
    db = path.parent.parent / manifest['db']
    require(stat.S_ISREG(db.lstat().st_mode))
    with db.open('rb') as f:
        require(digest(f) == manifest['db_sha256'])
    with gzip.open(db) as f:
        require(f.read(1))
        digest(f)
    with ZipFile(path) as z:
        require(shutil.disk_usage(path.parent).free > sum(i.file_size for i in z.infolist()) + RESERVE)
    with tempfile.TemporaryDirectory(dir=path.parent) as temp:
        verify(path, Path(temp))
        restored = Path(temp) / 'storage'
        require(len(inventory(restored)) == len(manifest['sha256']))
        for key, expected in manifest['sha256'].items():
            with (Path(temp) / key).open('rb') as f:
                require(digest(f) == expected)


def snapshot(source, backups, day, prune=False):
    key = day.isoformat()
    db = backups / f'db-{key}.sql.gz'
    root = backups / 'quiz-media'
    root.mkdir(mode=0o700, exist_ok=True)
    require(not root.is_symlink() and root.stat().st_uid == os.geteuid()
            and root.stat().st_mode & 0o077 == 0)
    require(not source.is_symlink() and not root.resolve().is_relative_to(source.resolve()))
    target = root / f'media-{key}.zip'
    with os.fdopen(os.open(root / '.lock', os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600), 'r+b') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if target.exists():
            restore_check(target)
            return
        require(stat.S_ISREG(db.lstat().st_mode))
        with db.open('rb') as f:
            db_hash = digest(f)
        with gzip.open(db) as f:
            require(f.read(1))
            digest(f)
        files = inventory(source)
        require(shutil.disk_usage(root).free > RESERVE + sum(v[2]+1024 for v in files.values()))
        hashes = {}
        with tempfile.TemporaryDirectory(dir=root) as temp:
            path = Path(temp) / target.name
            with ZipFile(path, 'x', compression=ZIP_STORED) as archive:
                for name in sorted(files):
                    key_in_zip = 'storage/' + name
                    with open_member(source, name) as f:
                        with archive.open(key_in_zip, 'w', force_zip64=True) as out:
                            hashes[key_in_zip] = digest(f, out)
                archive.writestr('manifest.json', json.dumps(dict(
                    format=FORMAT, day=key, db=db.name, db_sha256=db_hash, sha256=hashes)))
            require(files == inventory(source))
            with db.open('rb') as f:
                require(digest(f) == db_hash)
            verify(path)
            with path.open('rb') as f:
                os.fsync(f.fileno())
            os.link(path, target)
            fd = os.open(root, os.O_DIRECTORY)
            try:
                os.fsync(fd)
            finally:
                os.close(fd)
        if prune:
            restore_check(target)
            owned = sorted((p for p in root.iterdir() if re.fullmatch(
                r'media-\d{4}-\d{2}-\d{2}\.zip', p.name) and p.name <= target.name), reverse=True)
            if len(owned) > 14:
                for old in owned:
                    verify(old)
                for old in owned[14:]:
                    old.unlink()


if __name__ == '__main__':
    os.umask(0o077)
    parser = ArgumentParser()
    parser.add_argument('mode', choices=['save', 'restore-check'])
    parser.add_argument('--day', type=date.fromisoformat, default=date.today())
    parser.add_argument('--prune', action='store_true')
    args = parser.parse_args()
    base = Path('/backups')
    try:
        if args.mode == 'save':
            snapshot(Path('/root/supabase/docker/volumes/storage'), base, args.day, args.prune)
        else:
            restore_check(base / 'quiz-media' / f'media-{args.day.isoformat()}.zip')
    except Exception:
        raise SystemExit('MEDIA CHECK FAILED')
    print('MEDIA OK', args.day.isoformat())
