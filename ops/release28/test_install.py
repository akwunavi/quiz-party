"""Nonprivileged checks of the offline artifact. No access to SSH or sudo."""
import os
from pathlib import Path
import runpy
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import build
import install


class BundleTest(unittest.TestCase):
    def test_artifact(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            script = root / 'install.py'
            script.write_bytes(build.build())
            self.assertEqual(script.read_bytes(), build.build())
            package = runpy.run_path(str(script))
            files = package['FILES']
            self.assertEqual(set(files), set(build.runner.FILES) | {'runner.py'})
            with patch.object(install, 'APP', root / 'install'), patch.object(install, 'FILES', files), \
                 patch.object(install, 'trusted'), patch.object(install, 'command'), \
                 patch.object(install.tempfile, 'TemporaryDirectory', side_effect=temporary(root)):
                install.stage()
                install.stage()
                self.assertEqual((install.APP/'runner.py').stat().st_mode & 0o777, 0o700)
                with patch.object(subprocess, 'check_output', return_value=b'bad'), self.assertRaises(SystemExit):
                    install.enable()
                (install.APP/'runner.py').write_text('changed')
                with self.assertRaises(SystemExit):
                    install.enable()

    def test_gate(self):
        for command in ('', 'apply', 'apply-0027 other', 'plan-0025', 'check-0027', 'apply-0026; extra', 'plan-0028', 'apply-0028'):
            result = subprocess.run(['/bin/sh', '-c', install.GATE, 'gate', '-c', 'quiz-0024'],
                                    env=dict(os.environ, SSH_ORIGINAL_COMMAND=command))
            self.assertEqual(result.returncode, 64)


def temporary(root):
    factory = tempfile.TemporaryDirectory
    return lambda **kwargs: factory(dir=root)


if __name__ == '__main__':
    unittest.main()
