"""코리아포스트 목록 썸네일 GIF — 주황 바탕 "안 돼요?" → 검정이 위로 덮으며 "됩니다." → 로고가 그려짐.
목록 썸네일은 약 50px(대부분 폰): 작은 글씨 없음, 한 화면에 큰 말 하나, 정신없지 않게. 흰 목록 사이에서 눈에 띄게 주황 바탕.
5x5 묶음 HTML을 크롬 헤드리스로 캡처해 자른다. 실행: python drafts/v38/build_gif.py [--keys]"""
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
FPS = 100 / 3          # GIF 한 장 30ms
DUR = 5.6
N = round(FPS * DUR)
S, G = 400, 5
START_AT = 0.9         # 첫 장 = 주황 바탕 "안 돼요?"가 다 보인 순간

svg = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
word_path = re.search(r'<path fill="#FCEED8" d="([^"]+)"', svg).group(1)
fonts = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")

PAGE = r"""<!doctype html><html><head><meta charset="utf-8"><style>%(fonts)s
*{margin:0;padding:0;box-sizing:border-box}
body{width:%(gw)dpx;background:#0C0C0B;display:grid;grid-template-columns:repeat(%(g)d,400px)}
.f{position:relative;width:400px;height:400px;overflow:hidden;background:#E9552C}
.L{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.t{font-family:'PS Display';font-size:132px;line-height:1;letter-spacing:-.035em;white-space:nowrap;display:flex}
.t i{font-style:normal;display:inline-block}
.a .t{color:#0C0C0B;font-size:104px}
.b{background:#0C0C0B}
.b .t{color:#FCEED8}
.dot{color:#E9552C}
svg.lg{position:absolute;left:0;top:0;width:400px;height:400px}
</style></head><body>%(tiles)s
<script>
const FPS=%(fps)f, T0=%(t0)f, DUR=%(dur)f, WORD='%(word)s';
const cl=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>cl((t-a)/(b-a)), mix=(a,b,p)=>a+(b-a)*p;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, eo=x=>1-Math.pow(1-x,4), e5=x=>x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2;
const K=300/1500.23, OX=200-(99.73+1500.23/2)*K, OY=200-(102.49+756.26/2)*K;
const L={cx:643.82*K+OX, cy:480.62*K+OY, rx:364.28*K, ry:371.98*K}, RX=1023.03*K+OX, SW=12.29*K;
const GAP0=(375.24-480.62)*K+L.cy, GAP1=(597.45-480.62)*K+L.cy;
const chars=(s,c)=>[...s].map(ch=>(ch==' '?`<i style="width:.3em"></i>`:`<i class="${c}">${ch}</i>`)).join('');
document.fonts.ready.then(()=>{
 document.querySelectorAll('.f').forEach((el,i)=>{
  const t=((+el.dataset.i)/FPS+T0)%%DUR;
  el.innerHTML=`<div class="L a"><div class="t">${chars('안 돼요?','x')}</div></div>
   <div class="L b"><div class="t">${chars('됩니다','y')}<i class="y dot">.</i></div></div>
   <svg class="lg" viewBox="0 0 400 400"><defs><mask id="m${i}" maskUnits="userSpaceOnUse"><rect width="400" height="400" fill="#fff"/><rect class="gap" x="0" width="400" fill="#000"/></mask></defs>
   <g mask="url(#m${i})" fill="none" stroke="#FCEED8"><ellipse class="e" pathLength="1"/><ellipse class="e" pathLength="1"/></g>
   <g class="wm"><path transform="translate(${OX} ${OY}) scale(${K})" fill="#FCEED8" d="${WORD}"/><circle cx="${1561.44*K+OX}" cy="${406.01*K+OY}" r="${34.17*K}" fill="none" stroke="#FCEED8" stroke-width="${8.69*K}"/></g></svg>`;
  const q=s=>el.querySelector(s), qa=s=>[...el.querySelectorAll(s)];
  // 1) 주황 바탕 "안 돼요?" — 글자마다 아래에서 올라와 자리 잡음(살짝 시차)
  qa('.x').forEach((c,k)=>{const p=eo(seg(t,0.05+k*0.05,0.6+k*0.05));c.style.transform=`translateY(${(1-p)*150}px)`;c.style.opacity=p});
  // 2) 검정 면이 아래에서 위로 덮음 1.5~1.95 (주황 글자는 위로 밀려남)
  const wipe=e5(seg(t,1.5,1.95));
  q('.a .t').style.transform=`translateY(${-wipe*90}px)`;
  const B=q('.L.b'); B.style.clipPath=`inset(${(1-wipe)*100}%% 0 0 0)`;
  // 3) "됩니다." 글자마다 올라옴 1.75~ , 마침표는 마지막에 톡
  qa('.y').forEach((c,k)=>{const p=eo(seg(t,1.78+k*0.06,2.3+k*0.06));c.style.transform=`translateY(${(1-p)*120}px)`;c.style.opacity=p});
  // 4) "됩니다." 위로 사라짐 3.0~3.35 → 로고 원 두 개가 그려지고 3.15~3.95, 가운데가 열리며 글자 3.6~4.2
  const out=eio(seg(t,3.0,3.35));
  q('.b .t').style.transform=`translateY(${-out*70}px)`; q('.b .t').style.opacity=1-out;
  const fin=eio(seg(t,5.1,5.6));
  qa('.e').forEach((e,k)=>{const d=eio(seg(t,3.15+k*0.12,3.95+k*0.12));
    e.setAttribute('cx',k?RX:L.cx);e.setAttribute('cy',L.cy);e.setAttribute('rx',L.rx);e.setAttribute('ry',L.ry);e.setAttribute('stroke-width',SW*1.15);
    e.setAttribute('stroke-dasharray','1 1');e.setAttribute('stroke-dashoffset',String(1-d));e.style.opacity=t>3.1?1:0});
  const gp=eio(seg(t,3.6,4.0)), mid=(GAP0+GAP1)/2, gap=q('.gap');
  gap.setAttribute('y',mix(mid,GAP0,gp)); gap.setAttribute('height',Math.max(0,(GAP1-GAP0)*gp));
  const wp=eio(seg(t,3.7,4.25));
  q('.wm').style.clipPath=`inset(0 ${100-wp*100}%% 0 0)`;
  // 5) 끝 5.1~5.6: 주황 면이 아래에서 다시 덮으며 처음으로(이음매 없이 반복)
  const lg=q('svg.lg'); lg.style.opacity=1;
  if(t>=5.1){B.style.clipPath=`inset(0 0 ${fin*100}%% 0)`; lg.style.clipPath=`inset(0 0 ${fin*100}%% 0)`;
    qa('.x').forEach(c=>{c.style.transform=`translateY(${(1-fin)*150}px)`;c.style.opacity=fin}); q('.a .t').style.transform='none'}
 });
 document.title='ready';
});
</script></body></html>"""


def render(idx):
    frames = []
    for b in range(0, len(idx), G * G):
        chunk = idx[b:b + G * G]
        tiles = ''.join(f'<div class="f" data-i="{k}"></div>' for k in chunk)
        html = PAGE % dict(fonts=fonts, gw=S * G, g=G, tiles=tiles, fps=FPS, t0=START_AT, dur=DUR, word=word_path)
        p = HERE / f'_gif_{b}.html'
        p.write_text(html, encoding='utf8')
        png = HERE / f'_gif_{b}.png'
        rows = -(-len(chunk) // G)
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                        '--force-device-scale-factor=2', f'--window-size={S * G},{S * rows}', '--virtual-time-budget=6000',
                        f'--screenshot={png}', p.resolve().as_uri()], capture_output=True)
        im = Image.open(png).convert('RGB')
        for i in range(len(chunk)):
            x, y = (i % G) * S * 2, (i // G) * S * 2
            frames.append(im.crop((x, y, x + S * 2, y + S * 2)).resize((S, S), Image.LANCZOS))
    for p in HERE.glob('_gif_*'):
        p.unlink()
    return frames


if '--keys' in sys.argv:
    ts = [0.3, 0.9, 1.6, 1.75, 1.95, 2.6, 3.15, 3.5, 3.8, 4.1, 4.7, 5.35]
    fr = render([round(((x - START_AT) % DUR) * FPS) for x in ts])
    sheet = Image.new('RGB', (S * 3, S))
    for k, f in enumerate(fr):
        sheet.paste(f.resize((S // 2, S // 2)), ((k % 6) * S // 2, (k // 6) * S // 2))
    sheet.save(HERE / 'gif_keys.jpg', quality=90)
    sys.exit()

frames = render(list(range(N)))
pal = frames[round(FPS * 1.75)].quantize(colors=64, method=Image.Quantize.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
q[0].save(HERE / 'pause-ad-thumb.gif', save_all=True, append_images=q[1:], duration=30, loop=0, optimize=False, disposal=1)
print('frames', len(frames), (HERE / 'pause-ad-thumb.gif').stat().st_size)
