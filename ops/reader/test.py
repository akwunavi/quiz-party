import runpy
import json
from pathlib import Path
from unittest.mock import patch
from unittest import TestCase

reader=runpy.run_path(str(Path(__file__).with_name('read.py')))
report=reader['report']
for scope in ('content','history'):
    rows=json.loads(report(scope,'catalog'))['rows']
    assert len(rows)==1
    assert 'team_name' not in rows[0]
    key=rows[0]['selector']
    result=report(scope,key)
    assert b'FORBIDDEN' not in result
    data=json.loads(result)['rows']
    if scope=='content':
        assert len(data)==1 and data[0]['correct_choice']=='A' and 'team_no' not in data[0] and 'team_name' not in data[0]
    else:
        assert len(data)==3 and 'correct_choice' not in result.decode()
        assert any(r['answer_text']=='A' and r['accepted_at'] and r['team_no']==1 for r in data)
        assert all(r['team_name'] == ('Изподвыподверта' if r['team_no'] else None) for r in data)
    assert not json.loads(report('history' if scope=='content' else 'content',key))['rows']
    for bad in ['*',"'; select 1;--",'A'*64,'','catalog\nother']:
        with TestCase().assertRaises(ValueError), patch('subprocess.run',side_effect=AssertionError):
            report(scope,bad)
print('Scope and data checks passed')
