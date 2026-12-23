"""Read-only deployment prerequisite for the isolated package lab."""
import re
import subprocess
import sys


def check(package_id, host, port, key, hosts):
    if (not re.fullmatch('[a-f0-9]{64}', package_id)
            or not re.fullmatch('[a-zA-Z0-9][a-zA-Z0-9.-]*', host)
            or not 1 <= int(port) <= 65535
            or not re.fullmatch('/[a-zA-Z0-9_./-]+', hosts)):
        raise ValueError('invalid release configuration')
    result = subprocess.run([
        '/usr/bin/ssh', '-F', 'none', '-nT', '-p', str(int(port)), '-i', key,
        '-o', 'IdentitiesOnly=yes', '-o', 'IdentityAgent=none', '-o', 'BatchMode=yes',
        '-o', 'StrictHostKeyChecking=yes', '-o', 'HostKeyAlgorithms=ssh-ed25519',
        '-o', 'GlobalKnownHostsFile=/dev/null', '-o', 'UpdateHostKeys=no',
        '-o', 'UserKnownHostsFile=' + hosts, 'quiz-delivery@' + host, 'check ' + package_id
    ], capture_output=True, timeout=30)
    if result.returncode or result.stdout != b'VERIFIED\n':
        raise ValueError('unconfirmed package')


if __name__ == '__main__':
    if len(sys.argv) != 6:
        sys.exit(64)
    try:
        check(*sys.argv[1:])
    except (OSError, ValueError, subprocess.TimeoutExpired):
        sys.exit('Release check failed')
    print('VERIFIED')
