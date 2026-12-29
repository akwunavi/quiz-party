from pathlib import Path
import subprocess
import sys
import tempfile
from unittest import TestCase, main
from unittest.mock import call, patch

import install as i


class Installer(TestCase):
    def setUp(self):
        root = Path(__file__).resolve().parent
        script = subprocess.check_output([sys.executable, '-B', root / 'build.py'])
        data = {'__name__': 'bundle'}
        exec(compile(script, 'bundle', 'exec'), data)
        files = data['FILES']
        self.assertEqual(len(files), 8)
        for name, body in files.items():
            self.assertEqual(body, (root / name).read_text())
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        base = Path(tmp.name)
        for name, value in dict(APP=base/'app', UNITS=base/'units',
                                ARCHIVES=base/'media', FILES=files).items():
            self.mock(name, new=value)
        i.UNITS.mkdir()
        self.run_cmd = self.mock('run')
        self.mount = self.mock('check_mount')

    def mock(self, name, **kwargs):
        p = patch.object(i, name, **kwargs)
        self.addCleanup(p.stop)
        return p.start()

    def test_stage_reentrant(self):
        i.stage()
        i.stage()
        i.verify()
        self.assertFalse(any('enable' in c.args for c in self.run_cmd.call_args_list))
        other = i.UNITS / 'quiz-media.timer'
        other.write_text('foreign')
        with self.assertRaises(ValueError):
            i.stage()
        self.assertEqual(other.read_text(), 'foreign')

    def test_wrong_volume(self):
        self.mount.side_effect = ValueError()
        with self.assertRaises(ValueError):
            i.stage()
        self.assertFalse(i.APP.exists())
        self.run_cmd.assert_not_called()

    def test_link_rejected(self):
        i.ARCHIVES.symlink_to(i.UNITS)
        with self.assertRaises(ValueError):
            i.stage()
        self.run_cmd.assert_not_called()

    def test_no_enable_if_restore_fails(self):
        i.stage()
        self.run_cmd.reset_mock()
        self.run_cmd.side_effect = [None, RuntimeError()]
        with self.assertRaises(RuntimeError):
            i.action('enable')
        self.assertEqual([x.args[-1] for x in self.run_cmd.call_args_list], ['save','restore-check'])

    def test_separate_replica(self):
        i.stage()
        self.run_cmd.reset_mock()
        i.action('enable')
        calls = self.run_cmd.call_args_list
        self.assertEqual([x.args[-1] for x in calls[:-1]], ['save','restore-check','status'])
        self.assertEqual(calls[-1], call('/usr/bin/systemctl', 'enable', '--now', *i.LOCAL))
        self.run_cmd.reset_mock()
        i.action('enable-replica')
        self.assertEqual(self.run_cmd.call_args_list[-2], call(i.PY, '-I', i.APP / 'replica.py', 'save'))
        self.assertEqual(self.run_cmd.call_args, call('/usr/bin/systemctl','enable','--now', i.REMOTE))
        (i.ARCHIVES / 'kept').touch()
        i.action('disable')
        self.assertTrue((i.ARCHIVES / 'kept').exists())

    def test_stop_with_disk_missing(self):
        i.stage()
        i.ARCHIVES.rmdir()
        i.action('disable')
        self.assertIn('stop', self.run_cmd.call_args.args)
        self.assertIn('quiz-media.service', self.run_cmd.call_args.args)

    def test_failed_service_is_not_healthy(self):
        i.stage()
        with patch('install.subprocess.check_output', return_value=b'exit-code\\n'), self.assertRaises(ValueError):
            i.action('status')

    def test_mismatch_refused(self):
        i.stage()
        (i.APP / 'snapshot.py').chmod(0o777)
        with self.assertRaises(ValueError):
            i.action('enable')


if __name__ == '__main__':
    main()
