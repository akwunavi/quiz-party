"""Reproducible, offline package. Only fixed SQL files, fingerprints and runner."""
import hashlib
import sys

import runner


def build():
    root = runner.ROOT.parents[1]
    prev = runner.previous(root / 'ops/release25')
    prev.legacy(root / 'ops/release')
    files = {}
    for name, digest in runner.FILES.items():
        folder = root / 'supabase/migrations' if name.endswith('.sql') else runner.ROOT
        if name in ('reference-0026.txt', 'reference-0027.txt'):
            folder = root / 'ops/release27'
        elif name == 'reference-0028.txt':
            folder = root / 'ops/release28'
        files[name] = prev.checked(folder / name, digest)
    files['runner.py'] = (runner.ROOT/'runner.py').read_text()
    template = (runner.ROOT/'install.py').read_text()
    result = template.replace('FILES = {}  # bundle', 'FILES = ' + repr(files))
    compile(result, 'install-0029.py', 'exec')
    return result.encode()


if __name__ == '__main__':
    data = build()
    print(hashlib.sha256(data).hexdigest(), file=sys.stderr)
    sys.stdout.buffer.write(data)
