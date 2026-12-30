"""Produce a self-contained, inspectable installer. No keys or host settings."""
import hashlib
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
names = ['snapshot.py', 'replica.py']
for stem in ('quiz-media', 'quiz-media-check', 'quiz-media-replica'):
    names.extend([stem + '.timer', stem + '.service'])
files = {name: (root / name).read_text() for name in names}
for name in ('snapshot.py', 'replica.py'):
    compile(files[name], name, 'exec')
source = (root / 'install.py').read_text()
assert source.count('FILES = {}  # bundle') == 1
source = source.replace('FILES = {}  # bundle', 'FILES = ' + repr(files))
compile(source, 'install-media.py', 'exec')
print(hashlib.sha256(source.encode()).hexdigest(), file=sys.stderr)
sys.stdout.buffer.write(source.encode())
