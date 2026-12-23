"""Write a reproducible offline installer to stdout, SHA-256 to stderr."""
import hashlib
from pathlib import Path
import sys

import runner


def build():
    root = Path(__file__).resolve().parents[2]
    base = runner.legacy(root / 'ops/release')
    base.ROOT = root / 'supabase/migrations'
    payload = {}
    for name, digest in runner.FILES.items():
        path = base.ROOT if name.startswith('0025') else root / 'ops/audit'
        payload[name] = runner.checked(path / name, digest)
    runner.statements(base, payload, 'fixture')
    payload['runner.py'] = (runner.ROOT / 'runner.py').read_text()
    template = (runner.ROOT / 'install.py').read_text()
    installer = template.replace('FILES = {}  # bundle', 'FILES = ' + repr(payload))
    compile(installer, 'install-0025.py', 'exec')
    return installer.encode()


if __name__ == '__main__':
    result = build()
    print(hashlib.sha256(result).hexdigest(), file=sys.stderr)
    sys.stdout.buffer.write(result)
