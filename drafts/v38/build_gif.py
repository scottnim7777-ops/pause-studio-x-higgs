"""코리아포스트 목록 썸네일 GIF — 주황 바탕 "안 돼요?"('?'가 고개 젓듯 흔들림) → '?' 자리에서 검은 원이 퍼지며 "됩니다."
→ 로고 원 두 개가 그려지고 글자가 부드럽게 번지듯 드러남 → 주황 원이 다시 퍼지며 처음으로(이음매 없음).
목록 썸네일은 약 50px(대부분 폰): 작은 글씨 없음, 한 화면에 말 하나. 멈춘 구간에도 아주 느린 다가옴을 넣어 끊김 없이.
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
DUR = 6.0
SPEED = 1.3          # 목록에서 눈에 띄게 1.3배속(한 바퀴 약 4.6초)
N = round(FPS * DUR / SPEED)
S, G = 400, 5
START_AT = 1.0         # 첫 장 = 주황 바탕 "안 돼요?"가 다 보인 순간

svg = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
word_path = re.search(r'<path fill="#FCEED8" d="([^"]+)"', svg).group(1)
fonts = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")

PAGE = r"""<!doctype html><html><head><meta charset="utf-8"><style>%(fonts)s
*{margin:0;padding:0;box-sizing:border-box}
body{width:%(gw)dpx;background:#0C0C0B;display:grid;grid-template-columns:repeat(%(g)d,400px)}
.f{position:relative;width:400px;height:400px;overflow:hidden;background:#E9552C}
.L{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.t{font-family:'PS Display';line-height:1;letter-spacing:-.035em;white-space:nowrap;display:flex}
.t i{font-style:normal;display:inline-block}
.a .t{color:#0C0C0B;font-size:104px}
.b .t{color:#FCEED8;font-size:128px}
.ink,.org{position:absolute;inset:0}
.ink{background:#0C0C0B}
.org{background:#E9552C}
svg.lg,.wmw{position:absolute;left:0;top:0;width:400px;height:400px}
.wmw svg{width:400px;height:400px;display:block}
</style></head><body>%(tiles)s
<script>
const FPS=%(fps)f, T0=%(t0)f, DUR=%(dur)f, WORD='%(word)s';
const cl=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>cl((t-a)/(b-a)), mix=(a,b,p)=>a+(b-a)*p;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, eo=x=>1-Math.pow(1-x,4), e5=x=>x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2;
const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const K=300/1500.23, OX=200-(99.73+1500.23/2)*K, OY=200-(102.49+756.26/2)*K;
const L={cx:643.82*K+OX, cy:480.62*K+OY, rx:364.28*K, ry:371.98*K}, RX=1023.03*K+OX, SW=12.29*K*1.15;
const GAP0=(375.24-480.62)*K+L.cy, GAP1=(597.45-480.62)*K+L.cy;
const chars=(s,c)=>[...s].map(ch=>ch==' '?`<i style="width:.3em"></i>`:`<i class="${c}">${ch}</i>`).join('');
document.fonts.ready.then(()=>{
 document.querySelectorAll('.f').forEach((el,i)=>{
  const t=((+el.dataset.i)/FPS*%(speed)f+T0)%%DUR;
  el.innerHTML=`<div class="L a"><div class="t">${chars('안 돼요?','x')}</div></div>
   <div class="ink"></div><div class="L b"><div class="t">${chars('됩니다.','y')}</div></div>
   <svg class="lg" viewBox="0 0 400 400"><defs><mask id="m${i}" maskUnits="userSpaceOnUse"><rect width="400" height="400" fill="#fff"/><rect class="gap" x="0" width="400" fill="#000"/></mask></defs>
   <g mask="url(#m${i})" fill="none" stroke="#FCEED8"><ellipse class="e" pathLength="1"/><ellipse class="e" pathLength="1"/></g></svg>
   <div class="wmw"><svg viewBox="0 0 400 400"><path transform="translate(${OX} ${OY}) scale(${K})" fill="#FCEED8" d="${WORD}"/><circle cx="${1561.44*K+OX}" cy="${406.01*K+OY}" r="${34.17*K}" fill="none" stroke="#FCEED8" stroke-width="${8.69*K}"/></svg></div>
   <div class="org"></div>`;
  const q=s=>el.querySelector(s), qa=s=>[...el.querySelectorAll(s)];
  const A=q('.a .t'), B=q('.b .t'), ink=q('.ink'), org=q('.org'), lg=q('svg.lg'), wm=q('.wmw');
  // 장면 1 "안 돼요?" (0~1.6): 글자마다 올라옴(흐림이 걷히며), 계속 아주 천천히 다가옴, '?'는 고개 젓듯 흔들림
  const xs=qa('.x');
  xs.forEach((c,k)=>{const p=eo(seg(t,0.0+k*0.06,0.55+k*0.06));c.style.transform=`translateY(${(1-p)*120}px)`;c.style.opacity=p;c.style.filter=`blur(${(1-p)*5}px)`});
  const qm=xs[xs.length-1], sh=seg(t,0.75,1.35);
  qm.style.transformOrigin='50%% 85%%';
  qm.style.transform+=` rotate(${Math.sin(sh*Math.PI*3)*14*(1-sh)}deg)`;
  A.style.transform=`scale(${mix(0.98,1.03,seg(t,0,1.7))})`;
  // 전환 1 (1.4~1.95): '?' 자리에서 검은 원이 퍼짐
  const r1=qm.getBoundingClientRect(), fr=el.getBoundingClientRect();
  const cx=r1.left-fr.left+r1.width/2, cy=r1.top-fr.top+r1.height/2;
  ink.style.clipPath=`circle(${eio(seg(t,1.35,2.0))*600}px at ${cx}px ${cy}px)`;
  // 장면 2 "됩니다." (1.7~3.6): 글자마다 올라와 살짝 튕김, 계속 천천히 다가옴, 위로 흩어지며 퇴장
  const ys=qa('.y');
  ys.forEach((c,k)=>{const p=seg(t,1.72+k*0.07,2.3+k*0.07);c.style.transform=`translateY(${(1-back(p))*110}px)`;c.style.opacity=cl(p*2.5);c.style.filter=`blur(${(1-eo(p))*5}px)`});
  ys.forEach((c,k)=>{const o=eio(seg(t,3.25+k*0.04,3.6+k*0.04));if(o>0){c.style.transform=`translateY(${-o*70}px)`;c.style.opacity=1-o;c.style.filter=`blur(${o*6}px)`}});
  B.style.transform=`scale(${mix(0.97,1.03,seg(t,1.7,3.5))})`;
  // 장면 3 로고 (3.4~5.4): 원 두 개가 반대 방향으로 동시에 그려지고, 가운데가 열리며 글자가 부드럽게 번짐
  qa('.e').forEach((e,k)=>{const d=eio(seg(t,3.4+k*0.08,4.3+k*0.08));
    e.setAttribute('cx',k?RX:L.cx);e.setAttribute('cy',L.cy);e.setAttribute('rx',L.rx);e.setAttribute('ry',L.ry);e.setAttribute('stroke-width',SW);
    e.setAttribute('stroke-dasharray','1 1');e.setAttribute('stroke-dashoffset',String(k?-(1-d):(1-d)));e.style.opacity=t>3.38?1:0});
  const gp=eio(seg(t,3.95,4.4)), mid=(GAP0+GAP1)/2, gap=q('.gap');
  gap.setAttribute('y',mix(mid,GAP0,gp)); gap.setAttribute('height',Math.max(0,(GAP1-GAP0)*gp));
  const wp=eio(seg(t,4.0,4.75))*130-15;
  wm.style.webkitMaskImage=`linear-gradient(90deg,#000 ${wp}%%,transparent ${wp+15}%%)`;
  lg.style.transform=wm.style.transform=`scale(${mix(0.97,1.02,seg(t,3.4,5.6))})`;
  // 전환 2 (5.35~5.95): 가운데에서 주황 원이 퍼지며 처음 장면으로
  org.style.clipPath=`circle(${eio(seg(t,5.3,5.95))*300}px at 200px 200px)`;
 });
 document.title='ready';
});
</script></body></html>"""


def render(idx):
    frames = []
    for b in range(0, len(idx), G * G):
        chunk = idx[b:b + G * G]
        tiles = ''.join(f'<div class="f" data-i="{k}"></div>' for k in chunk)
        html = PAGE % dict(fonts=fonts, gw=S * G, g=G, tiles=tiles, fps=FPS, t0=START_AT, dur=DUR, word=word_path, speed=SPEED)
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
    ts = [0.3, 1.0, 1.2, 1.55, 1.75, 2.0, 2.6, 3.45, 3.9, 4.4, 5.0, 5.65]
    fr = render([round(((x - START_AT) % DUR) * FPS / SPEED) for x in ts])
    sheet = Image.new('RGB', (S * 3, S))
    for k, f in enumerate(fr):
        sheet.paste(f.resize((S // 2, S // 2)), ((k % 6) * S // 2, (k // 6) * S // 2))
    sheet.save(HERE / 'gif_keys.jpg', quality=90)
    sys.exit()

frames = render(list(range(N)))
# 모든 장면에서 고르게 색을 뽑아 한 팔레트로(장면마다 가장자리 색이 깜빡이지 않게)
step = max(1, len(frames) // 16)
mont = Image.new('RGB', (S * 4, S * 4))
for k, f in enumerate(frames[::step][:16]):
    mont.paste(f, ((k % 4) * S, (k // 4) * S))
pal = mont.quantize(colors=96, method=Image.Quantize.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
q[0].save(HERE / 'pause-ad-thumb.gif', save_all=True, append_images=q[1:], duration=30, loop=0, optimize=False, disposal=1)
print('frames', len(frames), (HERE / 'pause-ad-thumb.gif').stat().st_size)
