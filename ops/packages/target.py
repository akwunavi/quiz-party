"""Resolve the checked-in database requirement of this application revision."""
from pathlib import Path
import sys
import re


def target(path):
    if path.is_symlink() or not path.is_file() or path.stat().st_size > 65:
        raise ValueError('invalid deployment target')
    data = path.read_bytes()
    if not re.fullmatch(rb'(legacy|[0-9a-f]{64})\n', data):
        raise ValueError('invalid deployment target')
    return data[:-1].decode('ascii')


if __name__ == '__main__':
    print('target=' + target(Path(__file__).with_name('deploy-target.txt')))
