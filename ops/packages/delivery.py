"""Local transport. Bind permissions, storage and DB callbacks outside the request."""
import fcntl
from io import BytesIO
import os
from pathlib import Path
import re
import stat
import tempfile

from stage import encode, receive


def persist(path, wire):
    with tempfile.NamedTemporaryFile(dir=path.parent) as tmp:
        tmp.write(wire)
        tmp.flush()
        os.fsync(tmp.fileno())
        os.link(tmp.name, path)
    fd = os.open(path.parent, os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def dispatch(inbox, grants, command, stream, run):
    match = re.fullmatch(r'(stage|plan|apply) ([a-f0-9]{64})', command)
    if not match or match[1] not in grants:
        raise ValueError('denied')
    op, pid = match.groups()
    incoming = None
    if op == 'stage':
        incoming = encode(**receive(stream))
    elif stream.read(1):
        raise ValueError('unexpected input')
    fd = os.open(inbox, os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        info = os.fstat(fd)
        if info.st_uid != os.geteuid() or info.st_mode & 0o077:
            raise ValueError('insecure inbox')
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        path = Path(inbox) / pid
        try:
            src = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
        except FileNotFoundError:
            if incoming is None:
                raise
            result = run(BytesIO(incoming), pid, None)
            if result == 'REHEARSED':
                persist(path, incoming)
            return result
        with os.fdopen(src, 'rb') as stored:
            if not stat.S_ISREG(os.fstat(src).st_mode):
                raise ValueError('invalid package file')
            wire = encode(**receive(stored))
        if incoming is not None and incoming != wire:
            raise ValueError('different package at this identifier')
        return run(BytesIO(wire), pid, pid if op == 'apply' else None)
    finally:
        os.close(fd)
