"""Reproducible installer for the pause migration. No credentials or live data."""
import hashlib
import sys

import runner


def build():
    root = runner.ROOT.parents[1]
    batch = runner.engine(root / 'ops/release27', runner.ROOT)
    prior = batch.previous(root / 'ops/release25')
    prior.legacy(root / 'ops/release')
    files = {}
    for name, digest in batch.FILES.items():
        folder = root / 'supabase/migrations' if name.endswith('.sql') else (
            runner.ROOT if name in runner.FILES else root / 'ops/release27')
        content = prior.checked(folder / name, digest)
        if name in runner.FILES:
            files[name] = content
    files['runner.py'] = (runner.ROOT/'runner.py').read_text()
    template = (runner.ROOT/'install.py').read_text()
    result = template.replace('FILES = {}  # bundle', 'FILES = ' + repr(files))
    compile(result, 'install-0028.py', 'exec')
    return result.encode()


if __name__ == '__main__':
    data = build()
    print(hashlib.sha256(data).hexdigest(), file=sys.stderr)
    sys.stdout.buffer.write(data)
