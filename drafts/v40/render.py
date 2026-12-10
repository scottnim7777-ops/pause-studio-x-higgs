"""ad.html → 3장(pause-ad-1~3.jpg) + 이어 붙인 pause-ad-all.jpg. 경계는 .cut 요소(리넨 여백 안)에서 자른다."""
import json, re, subprocess, sys
from pathlib import Path
from PIL import Image

H = Path(__file__).parent
CH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
URL = (H / 'ad.html').as_uri()
base = [CH, '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--allow-file-access-from-files',
        '--virtual-time-budget=6000', f'--user-data-dir={H / ".chrome-profile"}']
dom = subprocess.run([*base, '--window-size=750,2000', '--dump-dom', URL], capture_output=True, timeout=60).stdout.decode('utf8', 'replace')
m = json.loads(re.search(r'data-m="([^"]+)"', dom).group(1).replace('&quot;', '"'))
print(m)
h = m['h']
subprocess.run([*base, '--force-device-scale-factor=2', f'--window-size=750,{h}', f'--screenshot={H / "raw.png"}', URL], capture_output=True, timeout=120)
im = Image.open(H / 'raw.png').convert('RGB')
print('raw', im.size)
ys = [0, *m['cuts'], h]
sizes = []
for i in range(len(ys) - 1):
    part = im.crop((0, ys[i] * 2, 1500, ys[i + 1] * 2))
    part.save(H / f'pause-ad-{i + 1}@2x.jpg', quality=92)
    part.resize((750, part.size[1] // 2), Image.LANCZOS).save(H / f'pause-ad-{i + 1}.jpg', quality=93)
    sizes.append(ys[i + 1] - ys[i])
im.resize((750, im.size[1] // 2), Image.LANCZOS).save(H / 'pause-ad-all.jpg', quality=92)
print('parts', sizes, 'overflow', m['ow'] > 750)
