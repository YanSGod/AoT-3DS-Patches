"""Build four reproducible, game-specific distributions. Run from repo root."""
import hashlib
import json
import os
from pathlib import Path
import sys
import zipfile

def read(name):
    return Path(name).read_text(encoding='utf-8')

def data(name):
    return json.loads(read('src/' + name + '.json'))

config = data('release')
version = config['version']
if os.environ.get('GITHUB_REF_TYPE') == 'tag' and os.environ['GITHUB_REF_NAME'] != version:
    raise ValueError('Wrong release tag')
out = Path(sys.argv[1] if len(sys.argv) > 1 else 'dist')
out.mkdir(exist_ok=True, parents=True)
if any(out.iterdir()):
    raise ValueError('Choose an empty output directory')
sums = []
def package(key, files):
    path = out / config['assets'][key]
    files['LICENSE'] = read('LICENSE').encode()
    with zipfile.ZipFile(path, 'x') as z:
        for name, content in files.items():
            if len(content) > 500000 or not name.endswith(('.md','.html','.ips','LICENSE')):
                raise ValueError(name)
            info = zipfile.ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            z.writestr(info, content)
    with zipfile.ZipFile(path) as z:
        if z.testzip() or z.namelist() != list(files) or any(z.read(k)!=v for k,v in files.items()):
            raise ValueError(path)
    sums.append(hashlib.sha256(path.read_bytes()).hexdigest() + '  ' + path.name)

for game in data('editions'):
    key, tid = game['key'], game['tid']
    profiles = [p for p in data('manifest') if p['id']==key and p['tid']==tid]
    assert len(profiles)==1
    lines = read('Patcher.html').splitlines(keepends=True)
    i, = [i for i,line in enumerate(lines) if line.startswith('const profiles=')]
    lines[i] = 'const profiles='+json.dumps(profiles,ensure_ascii=False,separators=(',',':'))+';\n'
    page = ''.join(lines)
    assert 'games.value=single?profiles[0].id:selected' in page
    files = {'Patcher.html':page.encode()}
    for patch in game['patches']:
        name = patch['file']
        assert Path(name).name==name and name.endswith('.ips')
        files['ips/'+patch['label'].title()+'.ips'] = Path('patches',name).read_bytes()
    assert set(files)=={'Patcher.html','ips/Base.ips','ips/Update.ips'}
    notes = f"""# {data('titles')['zh-Hans'][key]} · {version}

Title ID `{tid}` · 仅限模拟器。先备份存档和旧补丁。请勿在实机安装。

1. 已另装更新程序时，使用 ips/Update.ips。未更新的日版本体使用 ips/Base.ips。
2. 关闭模拟器。把所选文件复制到用户目录 `load/mods/{tid}/` 并改名为 code.ips。不要覆盖其他补丁。
3. 重新启动游戏，不读即时存档。撤销时移走这次添加的 code.ips。

也可在电脑浏览器打开 Patcher.html，游戏已选好。选择匹配的已解密、未压缩 .3ds 或 .cci，另存修正版（预留 2 GB）。使用修正版时停用 IPS 和外部更新。恢复时打开原件。

## {data('titles')['en'][key]}

Emulators only. Back up saves and mods. Use ips/Update.ips for a matching installed update or ips/Base.ips for the original Japanese game. Close the emulator and copy one file to `load/mods/{tid}/code.ips` in its user directory. Cold boot. Remove the added file to undo.

Alternatively open Patcher.html on desktop, select an unpatched, decrypted, uncompressed .3ds or .cci and save a new copy (2 GB free). Run the new copy without IPS or a separate update. Reopen the original to undo.

https://yansgod.github.io/AoT-3DS-Patches/
"""
    if key in ('chain','coordinates'):
        notes = """打开 Patcher.html，默认同时修复渲染并启用 60 帧。也可仅选一项。含 60 帧时请保存并启动新副本，模拟速度保持 100%，停用外部更新和 IPS。播片服务工作时恢复原等待。可选纹理锐化（远景可能闪烁）和跳过模拟器右滑垫校准，默认均关闭。新功能经过离线检查，实际游戏表现待确认。下面的 IPS 仅修复渲染。

Open Patcher.html for graphics fixes + 60 FPS (default) or either option alone. For 60 FPS, launch the saved copy at 100% speed without external updates or IPS. Movie conversion restores the original wait. Sharper textures (possible shimmer) and skipping Circle Pad Pro calibration on supported emulators are opt-in. New features were checked offline and still need playtesting. The IPS files below are graphics only.

""" + notes
    files['START.md'] = notes.encode()
    package(key, files)
package('aevj',{'AEVJ.html':read('AEVJ/AEVJ.html').encode(),'START.md':read('AEVJ/README.md').encode()})
assert len(set(sums))==4
(out/'SHA256SUMS').write_bytes(('\n'.join(sums)+'\n').encode())
print(*sums,sep='\n')
