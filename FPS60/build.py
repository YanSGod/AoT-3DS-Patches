"""Build the version-checked HTML tools. No game files needed."""
import hashlib
import json
import sys
import zipfile
from pathlib import Path

here = Path(__file__).resolve().parent
out = Path(sys.argv[1] if len(sys.argv) > 1 else 'dist')
out.mkdir(parents=True, exist_ok=True)
if any(out.iterdir()):
    raise ValueError("Choose an empty directory")
profiles = json.loads((here / 'profiles.json').read_bytes())
if [p['key'] for p in profiles] != ['CHAIN', 'MNZ']:
    raise ValueError('Unexpected profiles')

def read(file):
    return (here / file).read_text(encoding='utf8')

sums = []
for profile in profiles:
    key = profile['key']
    page = read('template.html').replace('__CORE__', read('../src/core.cjs')+'\n'+read('apply.cjs'))
    page = page.replace('__TITLE__', profile['title']).replace('__ID__', profile['tid'])
    page = page.replace('__PROFILE__', json.dumps(profile, ensure_ascii=False))
    if any(item['sha'] not in page for item in profile['layouts'].values()) or len(page) > 20000:
        raise ValueError(key)
    names = {key+'-60FPS.html':page.encode(), 'README.md':read('README.md').encode(),
             'README.en.md':read('README.en.md').encode(), 'LICENSE':read('../LICENSE').encode()}
    path = out / (key+'-60FPS.zip')
    with zipfile.ZipFile(path, 'x') as archive:
        for name, data in names.items():
            info = zipfile.ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data)
    with zipfile.ZipFile(path) as archive:
        if archive.testzip() or archive.namelist()!=list(names) or any(archive.read(k)!=v for k,v in names.items()):
            raise ValueError(key)
    sums.append(hashlib.sha256(path.read_bytes()).hexdigest()+'  '+path.name)
(out/'SHA256SUMS').write_bytes(('\n'.join(sums)+'\n').encode())
