"""Open a downloaded zip only in the trusted workspace. Never log the report."""
import json
from pathlib import Path
import subprocess
import sys
import zipfile

if len(sys.argv)!=5:
    sys.exit('Usage: open_report.py archive.zip key-path scope selector')
archive, key, scope, selector = sys.argv[1:]
with zipfile.ZipFile(archive) as z:
    if z.namelist()!=['report.cms'] or z.infolist()[0].file_size>10*1024*1024:
        sys.exit('Unexpected archive')
    opened = subprocess.run(['openssl','cms','-decrypt','-binary','-inform','DER','-inkey',key],
                            input=z.read('report.cms'), capture_output=True, check=True)
result=json.loads(opened.stdout)
if result['scope']!=scope or result['selector']!=selector:
    sys.exit('Wrong report')
folder=Path(key).resolve().parent
output=folder/(Path(archive).stem+'.json')
with output.open('xb') as f:
    output.chmod(0o600)
    f.write(opened.stdout)
print('Saved in protected directory. Rows:',len(result['rows']))
