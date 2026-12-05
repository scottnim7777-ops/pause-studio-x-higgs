"""코리아포스트 목록 썸네일 GIF — '$150' 숫자가 깎여 '$0' → '0'이 로고의 원으로 이어지며 로고 완성.
목록 썸네일은 약 50px: 작은 글씨 없음, 큰 숫자 하나. 사이트의 '관리비 다이어트'(PS Ledger 가변 글꼴) 움직임을 그대로 씀.
프레임은 5x5 묶음 HTML을 크롬 헤드리스로 캡처해 자른다. 실행: python drafts/v38/build_gif.py [--keys]"""
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
FPS = 100 / 3          # GIF 한 장 30ms
DUR = 5.4
N = round(FPS * DUR)
S, G = 400, 5
START_AT = 2.4         # 첫 장 = '$0'이 서 있는 순간(목록이 첫 장만 쓰는 경우에도 핵심이 보이게)

svg = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
word_path = re.search(r'<path fill="#FCEED8" d="([^"]+)"', svg).group(1)
fonts = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")

PAGE = r"""<!doctype html><html><head><meta charset="utf-8"><style>%(fonts)s
*{margin:0;padding:0;box-sizing:border-box}
body{width:%(gw)dpx;background:#0C0C0B;display:grid;grid-template-columns:repeat(%(g)d,400px)}
.f{position:relative;width:400px;height:400px;overflow:hidden;background:#0C0C0B;color:#FCEED8}
.lab{position:absolute;left:0;right:0;top:58px;text-align:center;font-family:'PS Display';font-size:46px;letter-spacing:-.01em}
.num{position:absolute;left:0;right:0;top:118px;height:230px;display:flex;justify-content:center;align-items:flex-end;font-family:'PS Ledger';font-size:215px;line-height:.8;white-space:nowrap}
.num span{display:inline-block;text-align:center}
svg.lg{position:absolute;left:0;top:0;width:400px;height:400px;overflow:visible}
</style></head><body>%(tiles)s
<script>
const FPS=%(fps)f, T0=%(t0)f, DUR=%(dur)f, WORD='%(word)s';
const cl=x=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>cl((t-a)/(b-a)), mix=(a,b,p)=>a+(b-a)*p;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, eo=x=>1-Math.pow(1-x,4);
const back=x=>{const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
// 로고 배치: 폭 320px, 가운데
const K=320/1500.23, OX=200-(99.73+1500.23/2)*K, OY=200-(102.49+756.26/2)*K;
const L={cx:643.82*K+OX, cy:480.62*K+OY, rx:364.28*K, ry:371.98*K}, R={cx:1023.03*K+OX}, SW=12.29*K;
const GAP0=(375.24-480.62)*K+L.cy, GAP1=(597.45-480.62)*K+L.cy;  // 원이 글자 뒤에서 끊기는 구간
document.fonts.ready.then(()=>{
 document.querySelectorAll('.f').forEach((el,i)=>{
  const t=((+el.dataset.i)/FPS+T0)%%DUR;
  el.innerHTML=`<div class="lab">월 관리비</div><div class="num"><span class="c0">$</span><span class="c1">1</span><span class="c2">5</span><span class="c3">0</span></div>
   <svg class="lg" viewBox="0 0 400 400"><defs><mask id="m${i}" maskUnits="userSpaceOnUse"><rect width="400" height="400" fill="#fff"/><rect class="gap" x="0" width="400" fill="#000"/></mask></defs>
   <g mask="url(#m${i})" fill="none" stroke="#FCEED8"><ellipse class="eL"/><ellipse class="eR"/></g>
   <g class="wm"><path transform="translate(${OX} ${OY}) scale(${K})" fill="#FCEED8" d="${WORD}"/><circle cx="${1561.44*K+OX}" cy="${406.01*K+OY}" r="${34.17*K}" fill="none" stroke="#FCEED8" stroke-width="${8.69*K}"/></g></svg>`;
  const q=s=>el.querySelector(s), lab=q('.lab'), num=q('.num'), c=[0,1,2,3].map(k=>q('.c'+k));
  // 1) 등장 0~0.5s: 글자가 아래에서 올라옴(시차)
  const ins=[0,1,2,3].map(k=>eo(seg(t,0.05+k*0.06,0.5+k*0.06)));
  // 2) 다이어트 1.0~1.7s: '1','5'가 좁아지고 가늘어지다 사라짐
  const d1=eio(seg(t,1.0,1.6)), d2=eio(seg(t,1.08,1.7));
  // 3) '$0'이 굵고 크게 1.62~2.1s(살짝 튕김)
  const grow=back(seg(t,1.62,2.1));
  // 4) 매치컷 2.85~: '$'·글자 퇴장, '0' → 원
  const out=eio(seg(t,2.85,3.2)), mc=eio(seg(t,2.95,3.5));
  const fin=eio(seg(t,4.95,5.4));
  const st=[0,1,2,3].map(k=>k==1?mix(78,62,d1):k==2?mix(78,62,d2):mix(78,92,cl(grow)));
  const wt=[0,1,2,3].map(k=>k==1?mix(700,300,d1):k==2?mix(700,300,d2):mix(700,800,cl(grow)));
  const coll=[0,seg(t,1.25,1.6),seg(t,1.33,1.7),0].map(eio);
  c.forEach((s,k)=>{
    const y=(1-ins[k])*120, blur=k==1||k==2?Math.sin(coll[k]*Math.PI)*4:0;
    s.style.cssText=`font-stretch:${st[k]}%%;font-weight:${wt[k]};transform:translateY(${y}px);opacity:${ins[k]*(k==1||k==2?1-coll[k]:1)};filter:blur(${blur}px)`;
  });
  // 좁아진 뒤 폭을 접어 '$'와 '0'이 붙게
  [1,2].forEach(k=>{if(coll[k]>0){const w=c[k].getBoundingClientRect().width;c[k].style.width=`${w*(1-coll[k])}px`;c[k].style.overflow='hidden'}});
  num.style.transform=`scale(${mix(1,1.28,grow)})`; num.style.transformOrigin='50%% 100%%';
  const li=eo(seg(t,0.15,0.6));
  lab.style.cssText=`opacity:${li*(1-out)};transform:translateY(${(1-li)*16-out*18}px)`;
  c[0].style.opacity=String(ins[0]*(1-out)); c[0].style.transform+=` translateX(${-out*40}px)`;
  // '0'의 화면 위치 → 같은 자리에 원을 놓고 바꿔치기
  const r0=c[3].getBoundingClientRect(), fr=el.getBoundingClientRect();
  const g={cx:r0.left-fr.left+r0.width*%(gx)f, cy:r0.top-fr.top+r0.height*%(gy)f, rx:r0.width*%(grx)f, ry:r0.height*%(gry)f};
  const sw0=r0.width*%(gsw)f;
  const swap=seg(t,2.95,3.02);
  c[3].style.opacity=String((1-swap)*ins[3]);
  const eL=q('.eL'), eR=q('.eR');
  const P={cx:mix(g.cx,L.cx,mc),cy:mix(g.cy,L.cy,mc),rx:mix(g.rx,L.rx,mc),ry:mix(g.ry,L.ry,mc)};
  const sw=mix(sw0,SW,eio(seg(t,3.0,3.45)));
  const on=t>=2.95;
  for(const [e,x,o] of [[eL,P.cx,swap],[eR,mix(P.cx,R.cx,eio(seg(t,3.3,3.85))),cl(seg(t,3.3,3.85)*3)]]){
    e.setAttribute('cx',x);e.setAttribute('cy',P.cy);e.setAttribute('rx',P.rx);e.setAttribute('ry',P.ry);e.setAttribute('stroke-width',sw);
    e.style.opacity=on?String(o*(1-fin)):'0';
  }
  // 글자 자리만큼 원이 벌어지고, 워드마크가 왼쪽부터
  const gp=eio(seg(t,3.6,4.05)), mid=(GAP0+GAP1)/2, gap=q('.gap');
  gap.setAttribute('y',mix(mid,GAP0,gp)); gap.setAttribute('height',Math.max(0,(GAP1-GAP0)*gp));
  const wp=eio(seg(t,3.7,4.25));
  q('.wm').style.cssText=`clip-path:inset(0 ${100-wp*100}%% 0 0);opacity:${1-fin}`;
  const lg=q('svg.lg'); lg.style.transform=`scale(${mix(1,0.96,fin)})`; lg.style.transformOrigin='50%% 50%%';
 });
 document.title='ready';
});
</script></body></html>"""

# '0' 글자 안쪽 원 맞춤(글자 상자 대비 비율) — 키 프레임으로 눈으로 맞춘 값
GLYPH = dict(gx=0.5, gy=0.5, grx=0.36, gry=0.42, gsw=0.16)


def render(idx):
    frames = []
    for b in range(0, len(idx), G * G):
        chunk = idx[b:b + G * G]
        tiles = ''.join(f'<div class="f" data-i="{k}"></div>' for k in chunk)
        html = PAGE % dict(fonts=fonts, gw=S * G, g=G, tiles=tiles, fps=FPS, t0=START_AT, dur=DUR, word=word_path, **GLYPH)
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
    ts = [0.05, 0.3, 1.2, 1.45, 1.7, 2.3, 2.94, 3.1, 3.4, 3.7, 3.95, 4.6]
    fr = render([round(((x - START_AT) % DUR) * FPS) for x in ts])
    sheet = Image.new('RGB', (S * 3, S))
    for k, f in enumerate(fr):
        sheet.paste(f.resize((S // 2, S // 2)), ((k % 6) * S // 2, (k // 6) * S // 2))
    sheet.save(HERE / 'gif_keys.jpg', quality=90)
    sys.exit()

frames = render(list(range(N)))
pal = frames[round(FPS * 1.0)].quantize(colors=64, method=Image.Quantize.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
q[0].save(HERE / 'pause-ad-thumb.gif', save_all=True, append_images=q[1:], duration=30, loop=0, optimize=False, disposal=1)
print('frames', len(frames), (HERE / 'pause-ad-thumb.gif').stat().st_size)
