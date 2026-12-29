import tempfile
from pathlib import Path
from unittest import TestCase, main
from unittest.mock import Mock

from client import execute, validate
from target import target
from verify import digest, manifest
from stage import encode


class Client(TestCase):
    def test_fail_closed_target(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'target'
            with self.assertRaises(ValueError):
                target(path)
            for bad in [b'', b'0029\n', b'legacy\nextra\n', b'0'*64, b'A'*64+b'\n']:
                path.write_bytes(bad)
                with self.assertRaises(ValueError):
                    target(path)
            for pin in ('legacy', 'f'*64):
                path.write_text(pin + '\n')
                self.assertEqual(target(path), pin)

    def test_exact_package(self):
        before = (Path(__file__).parent.parent / 'release29/reference-0029.txt').read_bytes()
        sql = b'CREATE TABLE public.item (id bigint PRIMARY KEY);'
        pid = digest(manifest(30, before, before, sql))
        wire = encode(sql, before, b'fixture')
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            folder = root / pid
            folder.mkdir()
            (folder/'packet.json').write_bytes(wire)
            (folder/'version').write_text('0030\n')
            (folder/'before.txt').write_bytes(before)
            self.assertEqual(validate('stage', pid, '', root), ('0030', wire))
            confirm = 'APPLY-0030-' + pid
            validate('apply', pid, confirm, root)
            for op, value, code in [('apply', pid, ''), ('stage', pid, confirm),
                                    ('apply', pid, 'APPLY-0031-' + pid),
                                    ('check', '../' + pid, ''), ('unknown', pid, '')]:
                with self.assertRaises(ValueError):
                    validate(op, value, code, root)
            (folder/'packet.json').write_bytes(encode(sql + b'\n', before, b'fixture'))
            with self.assertRaises(ValueError):
                validate('apply', pid, confirm, root)
            (folder/'packet.json').unlink()
            (folder/'packet.json').symlink_to('version')
            with self.assertRaises(ValueError):
                validate('stage', pid, '', root)

    def test_only_stage_sends_data(self):
        send = Mock(return_value=b'REHEARSED\n')
        execute('stage', 'id', b'packet', send)
        send.assert_called_once_with('stage id', b'packet')
        send = Mock(side_effect=[b'REHEARSED\n', b'APPLIED\n', b'VERIFIED\n'])
        self.assertEqual(execute('apply', 'id', b'packet', send), 'VERIFIED')
        self.assertEqual([x.args for x in send.call_args_list],
                         [(verb + ' id', b'') for verb in ['plan','apply','check']])
        for bad in [b'APPLIED\n', b'VERIFIED\n\n', b'', b'OK\n']:
            send = Mock(return_value=bad)
            with self.assertRaises(ValueError):
                execute('apply', 'id', b'', send)
            self.assertEqual(send.call_count, 1)
        send = Mock(return_value=b'VERIFIED\n')
        execute('apply', 'id', b'', send)
        self.assertEqual(send.call_count, 2)
        with self.assertRaises(ValueError):
            execute('check', 'id', b'', Mock(return_value=b'REHEARSED\n'))


if __name__ == '__main__':
    main()
