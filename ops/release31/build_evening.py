"""Build the offline one-shot release from the same files verified in CI."""
import hashlib
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
SOURCES = (ROOT / 'install-0030.py', ROOT / 'install-0031.py',
           ROOT / 'after-game.sql', ROOT.parent / 'media/snapshot.py')


def build():
    template = (ROOT / 'evening.py').read_text(encoding='utf-8')
    marker = 'BUNDLE = {}  # build only'
    if template.count(marker) != 1:
        raise ValueError('bundle marker')
    files = {f.name: f.read_text(encoding='utf-8') for f in SOURCES}
    payload = json.dumps(files, ensure_ascii=False, separators=(',', ':'))
    return template.replace(marker, 'BUNDLE = ' + payload).encode()


if __name__ == '__main__':
    data = build()
    print(hashlib.sha256(data).hexdigest(), file=sys.stderr)
    sys.stdout.buffer.write(data)
