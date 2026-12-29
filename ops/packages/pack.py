"""Offline signer. stdout is the envelope, stderr carries the approval ID."""
from pathlib import Path
import subprocess
import sys

from stage import ddl, encode, LIMIT
from verify import digest, manifest, NAMESPACE


def build(version, before, after, sql, key):
    ddl(sql)
    message = manifest(version, before, after, sql)
    sig = subprocess.run(['/usr/bin/ssh-keygen', '-Y', 'sign', '-n', NAMESPACE, '-f', str(key)],
                         input=message, check=True, capture_output=True, timeout=30).stdout
    wire = encode(sql, after, sig)
    if not 0 < len(sig) <= 4096 or len(wire) > LIMIT:
        raise ValueError('package out of bounds')
    return digest(message), wire


if __name__ == '__main__':
    version, before, after, sql, key = sys.argv[1:]
    pid, wire = build(int(version), Path(before).read_bytes(), Path(after).read_bytes(),
                      Path(sql).read_bytes(), key)
    sys.stdout.buffer.write(wire)
    print(pid, file=sys.stderr)
