#!/usr/bin/python3 -I
"""Local diagnostic for the 0029 -> signed packages transition. No credentials in output."""
import hashlib
import re
import os
from pathlib import Path
import pwd
import shutil
import stat
import subprocess
import sys

DATA = Path('/var/lib/quiz-release')
APP = Path('/opt/quiz-packages')
ROLES = ('delivery', 'operator', 'publish')


def run(*args, sql=None):
    return subprocess.run(args, input=sql or '', text=True, capture_output=True, timeout=20,
                          check=True, env={'PATH': '/usr/sbin:/usr/bin:/bin', 'LC_ALL': 'C'}).stdout.strip()


def trusted(path):
    info = path.lstat()
    return (stat.S_ISDIR(info.st_mode) or stat.S_ISREG(info.st_mode)) and not (
        info.st_uid or info.st_mode & 0o022)


def database():
    args = ['/usr/bin/docker', 'exec', '-i', 'supabase-db', 'psql', '-XqAt',
            '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'postgres']
    sql = """BEGIN READ ONLY; SET LOCAL statement_timeout='5s';
    SELECT current_setting('server_version_num')::integer / 10000,
           max(version), pg_database_size(current_database())
    FROM quiz_release.access_history;
    ROLLBACK;"""
    major, latest, size = run(*args, sql=sql).split('|')
    if major != '17' or latest != '0029':
        return False
    return shutil.disk_usage(DATA).free >= 2 * int(size) + 1024**3


def ssh(role, config, port):
    name = 'quiz-' + role
    options = run('/usr/sbin/sshd', '-T', '-f', config, '-C',
                  f'user={name},host=localhost,addr=127.0.0.1,laddr=127.0.0.1,lport={port}')
    settings = {}
    for line in options.splitlines():
        field, _, value = line.partition(' ')
        settings.setdefault(field, []).extend(value.split())
    expected = dict(pubkeyauthentication='yes', strictmodes='yes', authenticationmethods='publickey',
                    passwordauthentication='no', kbdinteractiveauthentication='no',
                    authorizedkeyscommand='none', forcecommand='none', permituserenvironment='no',
                    disableforwarding='yes', permittty='no', permituserrc='no')
    return (all(settings.get(k) == [v] for k, v in expected.items())
            and str(port) in settings.get('port', [])
            and settings.get('authorizedkeysfile') in (['.ssh/authorized_keys'],
                                                       ['.ssh/authorized_keys', '.ssh/authorized_keys2'])
            and not any(settings.get(k) for k in ('denyusers', 'denygroups', 'allowgroups'))
            and name in settings.get('allowusers', [name]))


def enabled():
    marker = APP / 'enabled'
    return (trusted(APP) and not os.path.lexists(APP / 'pending') and trusted(marker)
            and marker.is_file() and bool(re.fullmatch('[a-f0-9]{32}', marker.read_text())))


def keyset():
    keys = set()
    for role in ROLES:
        auth = APP / ('quiz-' + role) / '.ssh/authorized_keys'
        if not trusted(auth) or not auth.is_file():
            return False
        match = re.fullmatch(rb'restrict,command="quiz-package-([a-f0-9]{64})" (ssh-ed25519 [A-Za-z0-9+/]{68})\n',
                             auth.read_bytes())
        if not match or hashlib.sha256(match[2]).hexdigest().encode() != match[1]:
            return False
        keys.add(match[2])
    signers = APP / 'signers'
    if not trusted(signers) or not signers.is_file():
        return False
    signer = re.fullmatch(rb'quiz-release-approver (ssh-ed25519 [A-Za-z0-9+/]{68})\n', signers.read_bytes())
    if not signer:
        return False
    keys.add(signer[1])
    for key in keys:
        run('/usr/bin/ssh-keygen', '-lf', '-', sql=key.decode() + '\n')
    return len(keys) == len(ROLES) + 1


def account(role):
    name = 'quiz-' + role
    user = pwd.getpwnam(name)
    home = APP / name
    sshdir = home / '.ssh'
    if (user.pw_uid == 0 or user.pw_shell != str(APP / 'gate') or user.pw_dir != str(home)
            or os.getgrouplist(name, user.pw_gid) != [user.pw_gid]
            or not all(trusted(p) for p in (APP, APP/'gate', APP/'worker.py', home, sshdir,
                                           sshdir/'authorized_keys'))
            or os.path.lexists(sshdir / 'authorized_keys2')):
        return False
    rules = run('/usr/bin/sudo', '-n', '-l', '-U', name)
    grants = [line.strip() for line in rules.splitlines() if line.strip().startswith('(')]
    if (len(grants) != 1 or not grants[0].endswith(f' {APP}/worker.py {role}')
            or 'NOPASSWD:' not in grants[0] or 'NOSETENV:' not in grants[0]):
        return False
    for folder in (DATA, '/backups'):
        run('/usr/bin/sudo', '-n', '-u', name, '/usr/bin/test', '!', '-r', folder,
            '-a', '!', '-x', folder)
    return True


def main():
    if os.getuid() != 0:
        sys.exit(64)
    config, port = '/etc/ssh/sshd_config', 22
    installing = sys.argv[1:] == ["--pending"]
    before = sys.argv[1:] == ["--before-install"]
    if len(sys.argv) == 3 and sys.argv[1] == '--lab-config':
        config, port = sys.argv[2], 41298
    elif not installing and not before and len(sys.argv) != 1:
        sys.exit(64)
    checks = {
        'runtime': lambda: sys.version_info >= (3, 11) and all(os.access('/usr/bin/' + tool, os.X_OK)
                           for tool in ('ssh-keygen', 'sudo', 'setfacl', 'docker')),
        'directories': lambda: all(trusted(p) for p in (Path('/opt'), Path('/var/lib'), DATA,
                                                       Path('/etc/sudoers.d'))),
        'postgres17-ledger0029-space': database,
    }
    if not before and os.path.lexists(APP):
        if not installing:
            checks['packages-enabled'] = enabled
        checks['role-keys'] = keyset
    for role in ROLES:
        checks['sshd-local-' + role] = lambda r=role: ssh(r, config, port)
        if not before and os.path.lexists(APP):
            checks['account-' + role] = lambda r=role: account(r)
        else:
            print('PENDING account-' + role)
    failed = False
    for label, probe in checks.items():
        try:
            ok = probe()
        except (OSError, KeyError, ValueError, subprocess.SubprocessError):
            ok = False
        failed |= not ok
        print('OK' if ok else 'REVIEW', label)
    return int(failed or (not before and not os.path.lexists(APP)))


if __name__ == '__main__':
    sys.exit(main())
