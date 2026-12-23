"""Ephemeral OpenSSH endpoint for replay.sh. No listener or installed keys."""
import os
from pathlib import Path
import pwd
import re
import shlex
import shutil
import subprocess
import sys

from test_verify import keygen


class Endpoint:
    def __init__(self, root, lab):
        self.root = root
        if os.geteuid() == 0 or root.stat().st_mode & 0o077:
            raise RuntimeError('use a private directory as an unprivileged user')
        if not re.fullmatch(r'/[a-zA-Z0-9_./-]+', str(root)):
            raise ValueError('unsupported temporary path')
        for role in ('host', 'delivery', 'operator', 'unknown'):
            keygen('-t', 'ed25519', '-N', '', '-f', root / role)
        for name, key in [('known_hosts', 'host'), ('wrong_hosts', 'unknown')]:
            (root / name).write_text('package-lab ' + (root / (key + '.pub')).read_text())

        # Supply only the local socket and tools to the forced command.
        env = ['PGHOST=' + str(lab), 'PGUSER=postgres', 'TMPDIR=' + str(lab),
               'PATH=' + str(Path(shutil.which('psql')).parent) + ':/usr/bin:/bin']
        auth = []
        for role in ('delivery', 'operator'):
            command = 'cd ' + shlex.quote(str(Path.cwd())) + ' && exec ' + shlex.join(
                ['/usr/bin/env', *env, sys.executable, '-B', 'ops/packages/lab_gate.py', role])
            if '"' in command or '\n' in command:
                raise ValueError('unsupported command path')
            auth.append(f'restrict,command="{command}" ' + (root / (role + '.pub')).read_text())
        (root / 'authorized_keys').write_text(''.join(auth))
        # Only for a pipe to our own child process. /tmp has writable ancestors.
        (root / 'config').write_text(f"""HostKey {root}/host
AuthorizedKeysFile {root}/authorized_keys
StrictModes no
AuthenticationMethods publickey
PasswordAuthentication no
KbdInteractiveAuthentication no
DisableForwarding yes
PermitTTY no
PermitUserRC no
PermitUserEnvironment no
LogLevel ERROR
""")

    def request(self, role, command, data=b'', hosts='known_hosts'):
        user = pwd.getpwuid(os.geteuid()).pw_name
        return subprocess.run([
            '/usr/bin/ssh', '-F', 'none', '-T', '-o', 'BatchMode=yes',
            '-o', 'IdentitiesOnly=yes', '-o', 'IdentityAgent=none',
            '-o', 'HostKeyAlgorithms=ssh-ed25519', '-o', 'StrictHostKeyChecking=yes',
            '-o', 'GlobalKnownHostsFile=/dev/null', '-o', 'UpdateHostKeys=no',
            '-o', f'UserKnownHostsFile={self.root / hosts}',
            '-o', f'ProxyCommand=/usr/sbin/sshd -ie -f {self.root}/config',
            '-i', self.root / role, '-l', user, 'package-lab', command
        ], input=data, capture_output=True, timeout=30)
