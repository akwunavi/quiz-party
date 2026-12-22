#!/usr/bin/python3 -I
"""Local provisioning only. Stage installs no accounts and does not access the DB."""
import hashlib
import os
from pathlib import Path
import pwd
import subprocess
import sys
import tempfile

REV = 'ebf820ca53c8502c58826f13ee3985ae0df918c8'
BASE = 'https://raw.githubusercontent.com/akwunavi/quiz-party/' + REV + '/ops/reader/'
APP = Path('/opt/quiz-reader')
FILES = {
    'gate': '86929b226dec58fc1547699ccd3e019d54cd9c53c0cd168d24d37ff54fda13da',
    'read.py': '062dbd1df4bd9128489eadcd1c1b74705416489985a7122135d5107ea88d127c',
    'recipient.pem': '8533f3a7326534bded9f74a66baf498686c01285ea57f261dccd55f88cc15d59',
}


def run(*args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def verify(path):
    for name,digest in FILES.items():
        if hashlib.sha256((path/name).read_bytes()).hexdigest() != digest:
            sys.exit('Invalid file: '+name)
    run('/bin/sh','-n',path/'gate')
    run('/usr/bin/openssl','x509','-noout','-checkend','0','-in',path/'recipient.pem')


def stage():
    if APP.exists() or APP.is_symlink():
        verify(APP)
    else:
        with tempfile.TemporaryDirectory(dir='/opt') as tmp:
            path = Path(tmp)
            for name in FILES:
                run('/usr/bin/curl','--proto','=https','--max-time','45','-fsS',BASE+name,'-o',path/name)
            verify(path)
            (path/'gate').chmod(0o755)
            (path/'read.py').chmod(0o700)
            path.chmod(0o711)
            path.rename(APP)
    print('STAGED reader')


def enable(scope):
    verify(APP)
    user = 'quiz-'+scope
    home = Path('/home') / user
    key = Path('/root') / user
    rule = Path('/etc/sudoers.d') / user
    if any(p.exists() or p.is_symlink() for p in (home,key,key.with_suffix('.pub'),rule)):
        sys.exit('Existing account files; refusing overwrite')
    try:
        pwd.getpwnam(user)
    except KeyError:
        pass
    else:
        sys.exit('Existing account')
    run('/usr/sbin/visudo','-c')
    run('/usr/sbin/useradd','--system','--no-create-home','-d',home,'-s','/usr/sbin/nologin',user)
    run('/usr/bin/setfacl','-m','u:'+user+':---','/backups')
    run('/usr/bin/ssh-keygen','-q','-t','ed25519','-N','','-C',user,'-f',key)
    home.mkdir()
    home.chmod(0o755)
    ssh = home/'.ssh'
    ssh.mkdir()
    ssh.chmod(0o755)
    auth = ssh/'authorized_keys'
    auth.write_text('restrict,command="'+scope+'" '+key.with_suffix('.pub').read_text())
    auth.chmod(0o644)
    with tempfile.TemporaryDirectory(dir='/root') as tmp:
        f=Path(tmp)/'rule'
        f.write_text(user+' ALL=(root) NOPASSWD: NOSETENV: /opt/quiz-reader/read.py '+scope+'\n')
        run('/usr/sbin/visudo','-cf',f)
        run('/usr/bin/install','-o','root','-g','root','-m','0440',f,rule)
    run('/usr/sbin/visudo','-c')
    run('/usr/sbin/usermod','-s',APP/'gate',user)
    print('ENABLED '+user)


if __name__ == '__main__':
    if os.getuid()!=0 or sys.argv[1:] not in (['stage'],['content'],['history']):
        sys.exit(64)
    os.umask(0o077)
    os.chdir('/')
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin',HOME='/root')
    stage() if sys.argv[1]=='stage' else enable(sys.argv[1])
