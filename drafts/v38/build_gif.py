"""코리아포스트 목록 썸네일 GIF — '안 돼요' → '안'이 그어져 접히고 '돼요.' → 마침표가 커져 로고의 원 → 로고 완성.
목록 썸네일은 약 50px: 작은 글씨 없음, 큰 글자 하나. 5x5 묶음 HTML을 크롬 헤드리스로 캡처해 자른다.
실행: python drafts/v38/build_gif.py [--keys]"""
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
START_AT = 0.95        # 첫 장 = '안 돼요'가 다 보인 순간(목록이 첫 장만 쓰는 경우 대비)

svg = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
word_path = re.search(r'<path fill="#FCEED8" d="([^"]+)"', svg).group(1)
fonts = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")

PAGE = r"""<!doctype html><html><head><meta charset="utf-8"><style>%(fonts)s
*{margin:0;padding:0;box-sizing:border-box}
body{width:%(gw)dpx;background:#0C0C0B;display:grid;grid-template-columns:repeat(%(g)d,400px)}
.f{position:relative;width:400px;height:400px;overflow:hidden;background:#0C0C0B;color:#FCEED8}
.w{position:absolute;left:0;top:0;width:400px;height:400px;font-family:'PS Display';font-size:132px;line-height:1;letter-spacing:-.03em}
.w span{position:absolute;top:0;white-space:nowrap}
.an{color:#FCEED8}
.ln{position:absolute;height:14px;background:#E9552C;transform-origin:left center}
svg.lg{position:absolute;left:0;top:0;width:400px;height:400px}
</style></head><body>%(tiles)s
<script>
const FPS=%(fps)f, T0=%(t0)f, DUR=%(dur)f, WORD='%(word)s';
const cl=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>cl((t-a)/(b-a)), mix=(a,b,p)=>a+(b-a)*p;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, eo=x=>1-Math.pow(1-x,4), ei=x=>x*x*x;
const back=x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const K=320/1500.23, OX=200-(99.73+1500.23/2)*K, OY=200-(102.49+756.26/2)*K;
const L={cx:643.82*K+OX, cy:480.62*K+OY, rx:364.28*K, ry:371.98*K}, RX=1023.03*K+OX, SW=12.29*K;
const GAP0=(375.24-480.62)*K+L.cy, GAP1=(597.45-480.62)*K+L.cy;
const ORG=[233,85,44], CRM=[252,238,216];
const col=p=>`rgb(${ORG.map((v,k)=>Math.round(mix(v,CRM[k],p))).join(',')})`;
document.fonts.ready.then(()=>{
 document.querySelectorAll('.f').forEach((el,i)=>{
  const t=((+el.dataset.i)/FPS+T0)%%DUR;
  el.innerHTML=`<div class="w"><span class="an">안</span><span class="d1">돼</span><span class="d2">요</span><span class="dot" style="color:#E9552C">.</span></div><div class="ln"></div>
   <svg class="lg" viewBox="0 0 400 400"><defs><mask id="m${i}" maskUnits="userSpaceOnUse"><rect width="400" height="400" fill="#fff"/><rect class="gap" x="0" width="400" fill="#000"/></mask></defs>
   <circle class="seed"/><g mask="url(#m${i})" fill="none"><ellipse class="eL"/><ellipse class="eR"/></g>
   <g class="wm"><path transform="translate(${OX} ${OY}) scale(${K})" fill="#FCEED8" d="${WORD}"/><circle cx="${1561.44*K+OX}" cy="${406.01*K+OY}" r="${34.17*K}" fill="none" stroke="#FCEED8" stroke-width="${8.69*K}"/></g></svg>`;
  const q=s=>el.querySelector(s), an=q('.an'), d1=q('.d1'), d2=q('.d2'), dot=q('.dot'), ln=q('.ln');
  const W=s=>s.getBoundingClientRect().width;
  const wa=W(an), w1=W(d1), w2=W(d2), wd=W(dot), sp=34;
  const tot=wa+sp+w1+w2, x0=(400-tot)/2, base=(400-132)/2-4;
  // 1) 등장: 글자마다 아래에서 올라오며(시차) 흐림이 걷힘
  const up=d=>eo(seg(t,0.05+d,0.55+d));
  const [ua,u1,u2]=[up(0),up(0.07),up(0.14)];
  // 2) '안'에 줄: 1.25~1.6
  const ls=eio(seg(t,1.25,1.6));
  // 3) '안'+줄이 왼쪽으로 접히며 사라지고(1.7~2.1) '돼요'가 가운데로 커짐(1.75~2.3), 마침표 튀어나옴(2.15~2.5)
  const fold=eio(seg(t,1.7,2.1)), mv=eio(seg(t,1.75,2.3)), sc=mix(1,1.2,mv), dp=back(seg(t,2.15,2.5));
  // 4) '돼요' 퇴장(3.0~3.35) → 마침표가 가운데로 가며 커져 원이 됨(3.05~3.6)
  const out=eio(seg(t,3.0,3.35)), grow=eio(seg(t,3.05,3.6)), fin=eio(seg(t,5.15,5.6));
  const fx=(400-(w1+w2+wd)*sc)/2, dxs=x0+wa+sp, dx=mix(dxs,fx,mv);
  const yb=base+(1-0)*0;
  an.style.cssText=`left:${x0}px;top:${base+(1-ua)*110}px;opacity:${ua*(1-fold)};transform-origin:left 60%%;transform:scaleX(${1-fold*0.85});filter:blur(${(1-ua)*6+fold*3}px)`;
  const yOut=-out*36, oOut=1-out;
  d1.style.cssText=`left:${dx}px;top:${base+(1-u1)*110+yOut}px;opacity:${u1*oOut};transform-origin:left 62%%;transform:scale(${sc});filter:blur(${(1-u1)*6+out*4}px)`;
  d2.style.cssText=`left:${dx+w1*sc}px;top:${base+(1-u2)*110+yOut}px;opacity:${u2*oOut};transform-origin:left 62%%;transform:scale(${sc});filter:blur(${(1-u2)*6+out*4}px)`;
  dot.style.cssText=`left:${dx+(w1+w2)*sc}px;top:${base+yOut}px;opacity:${t<3.05?cl(dp*1.5):0};transform-origin:left 62%%;transform:scale(${sc*Math.max(dp,0)})`;
  ln.style.cssText=`left:${x0-10}px;top:${base+70}px;width:${wa+20}px;transform:scaleX(${ls*(1-fold*0.85)});opacity:${1-fold}`;
  // 마침표 위치(화면) → 같은 자리에 점을 놓고 키워 원으로
  const dr=dot.getBoundingClientRect(), fr=el.getBoundingClientRect();
  const p0={x:dr.left-fr.left+dr.width*0.42, y:dr.top-fr.top+dr.height*0.80, r:dr.width*0.30};
  const seed=q('.seed'), eL=q('.eL'), eR=q('.eR');
  const sx=mix(p0.x,L.cx,grow), sy=mix(p0.y,L.cy,grow);
  // 채운 점 → 굵은 테두리 원 → 가는 로고 원, 색은 주황 → 크림
  const fillOut=eio(seg(t,3.05,3.3));
  seed.setAttribute('cx',sx);seed.setAttribute('cy',sy);seed.setAttribute('r',mix(p0.r,8,grow));
  seed.setAttribute('fill','#E9552C');seed.style.opacity=t>=3.05&&t<3.4?String(1-fillOut):'0';
  const rx=mix(p0.r,L.rx,grow), ry=mix(p0.r,L.ry,grow), sw=mix(p0.r,SW,eio(seg(t,3.1,3.65)));
  const c=col(eio(seg(t,3.2,3.7))), on=t>=3.05;
  const rp=eio(seg(t,3.55,4.05));
  for(const [e,x,o] of [[eL,sx,1],[eR,mix(sx,RX,rp),cl(rp*4)]]){
    e.setAttribute('cx',x);e.setAttribute('cy',sy);e.setAttribute('rx',rx);e.setAttribute('ry',ry);e.setAttribute('stroke-width',sw);e.setAttribute('stroke',c);
    e.style.opacity=on?String(o*(1-fin)):'0';
  }
  const gp=eio(seg(t,3.85,4.25)), mid=(GAP0+GAP1)/2, gap=q('.gap');
  gap.setAttribute('y',mix(mid,GAP0,gp)); gap.setAttribute('height',Math.max(0,(GAP1-GAP0)*gp));
  const wp=eio(seg(t,3.95,4.5));
  q('.wm').style.cssText=`clip-path:inset(0 ${100-wp*100}%% 0 0);opacity:${1-fin}`;
  const lg=q('svg.lg'); lg.style.transformOrigin='50%% 50%%'; lg.style.transform=`scale(${mix(1,0.95,fin)})`;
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
    ts = [0.2, 0.95, 1.45, 1.85, 2.05, 2.6, 3.15, 3.3, 3.5, 3.8, 4.1, 4.7]
    fr = render([round(((x - START_AT) % DUR) * FPS) for x in ts])
    sheet = Image.new('RGB', (S * 3, S))
    for k, f in enumerate(fr):
        sheet.paste(f.resize((S // 2, S // 2)), ((k % 6) * S // 2, (k // 6) * S // 2))
    sheet.save(HERE / 'gif_keys.jpg', quality=90)
    sys.exit()

frames = render(list(range(N)))
pal = frames[round(FPS * 1.5)].quantize(colors=64, method=Image.Quantize.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
q[0].save(HERE / 'pause-ad-thumb.gif', save_all=True, append_images=q[1:], duration=30, loop=0, optimize=False, disposal=1)
print('frames', len(frames), (HERE / 'pause-ad-thumb.gif').stat().st_size)
