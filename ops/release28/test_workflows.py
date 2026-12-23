"""Offline publication checks. Requires PyYAML. No SSH, credentials or live database."""
from pathlib import Path
import subprocess
import tempfile
import unittest

import yaml


def jobs(name):
    config = yaml.safe_load((Path('.github/workflows') / name).read_text())
    for job in config['jobs'].values():
        for step in job.get('steps', []):
            if 'run' in step:
                subprocess.run(['bash', '-n'], input=step['run'], text=True, check=True)
    return config['jobs']


class Publish(unittest.TestCase):
    def test_dependency(self):
        release = jobs('timeweb-release.yml')['release']
        deploy = jobs('1-deploy.yaml')
        self.assertEqual(deploy['deploy']['needs'], ['database', 'rehearsal'])
        self.assertIn("needs.rehearsal.result == 'success'", deploy['deploy']['if'])
        self.assertEqual(deploy['rehearsal'], {
            'permissions': {'contents': 'read'}, 'uses': './.github/workflows/game-rehearsal.yml'})
        browsers = jobs('game-rehearsal.yml')['browsers']
        self.assertNotIn('continue-on-error', browsers)
        self.assertNotIn('secrets.', str(browsers))
        self.assertNotIn('environment', browsers)
        self.assertFalse(any('continue-on-error' in s for s in browsers['steps']))
        self.assertTrue(any('--network=none' in s.get('run', '') for s in browsers['steps']))
        database = deploy['database']
        self.assertIn("needs.database.result == 'success'", deploy['deploy']['if'])
        self.assertRegex(database['env']['DB_TARGET'], r'^(?:0028|[a-f0-9]{64})\Z')
        self.assertEqual(database['environment'], 'timeweb-release')
        self.assertEqual(database['permissions'], {'contents': 'read'})
        self.assertIn("github.ref == 'refs/heads/main'", database['if'])
        self.assertEqual(database['steps'][-1]['run'], 'python3 -I ops/packages/check_publish.py --environment')
        self.assertNotIn('continue-on-error', database['steps'][-1])
        self.assertEqual(release['steps'][-1]['env']['OP'], "${{ inputs.operation || 'check-0028' }}")
        self.assertEqual(release['steps'][0]['if'], "inputs.operation == 'apply-0027'")
        jobs('timeweb-test.yml')
        jobs('verify-198.yml')

    def test_gate(self):
        script = jobs('timeweb-release.yml')['release']['steps'][-1]['run']
        for op, confirm, reply, ok in [
            ('check-0028', '', 'VERIFIED', True),
            ('check-0028', '', 'APPLIED', False),
            ('check-0028', '', 'REHEARSED', False),
            ('check-0028', '', 'unreachable', False),
            ('plan-0028', '', 'REHEARSED', True),
            ('apply-0028', '', 'APPLIED', False),
            ('apply-0028', 'APPLY-0026', 'APPLIED', False),
            ('apply-0028', 'PHONES-UPDATED-0027', 'APPLIED', False),
            ('apply-0028', 'APPLY-0028', 'APPLIED', True),
            ('apply-0027', 'APPLY-0028', 'APPLIED', False),
            ('apply-0027', 'PHONES-UPDATED-0027', 'APPLIED', True),
            ('apply-0029', 'APPLY-0029', 'VERIFIED', False),
        ]:
            with self.subTest(op=op, reply=reply, confirm=confirm), tempfile.TemporaryDirectory() as tmp:
                result = subprocess.run(['bash', '-c', '''
ssh-keygen() { true; }
ssh() {
  [[ "${!#}" == "$OP" && "$REPLY" != unreachable ]] || return 1
  echo "$REPLY"
}
''' + script], env=dict(PATH='/usr/bin:/bin', TMPDIR=tmp, OP=op, CONFIRM=confirm,
                        REPLY=reply, HOST_KEY='ssh-ed25519 YQ==', TARGET='example.invalid',
                        SSH_KEY='-----BEGIN OPENSSH PRIVATE KEY-----\nYQ==\n-----END OPENSSH PRIVATE KEY-----'),
                        capture_output=True, timeout=5)
                self.assertEqual(result.returncode == 0, ok, result.stderr)


if __name__ == '__main__':
    unittest.main()
