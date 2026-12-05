"""코리아포스트 목록 썸네일 GIF — '안 돼요' → '안'이 지워지고 '돼요.' → 로고가 그려짐.
목록에서는 약 50px로 보이므로 한 화면에 큰 글자 하나만. 25fps.
프레임은 5x5 묶음 HTML을 크롬 헤드리스로 캡처해 자른다(한 프레임씩 열면 느림)."""
import re
import subprocess
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
FPS, DUR = 25, 5.6
N = round(FPS * DUR)
S = 400          # 결과 크기
G = 5            # 묶음 한 변 칸 수

svg = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
svg = re.sub(r'<title>.*?</title>', '', svg)
rings = re.sub(r'<circle[^>]*/>|<path[^>]*/>', '', svg).replace('<ellipse ', '<ellipse pathLength="1" ')
word = re.sub(r'<g fill="none".*?</g>', '', svg)
fonts = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")

PAGE = """<!doctype html><html><head><meta charset="utf-8"><style>%(fonts)s
*{margin:0;padding:0;box-sizing:border-box}
body{width:%(gw)dpx;background:#0C0C0B;display:grid;grid-template-columns:repeat(%(g)d,%(s)dpx)}
.f{position:relative;width:%(s)dpx;height:%(s)dpx;overflow:hidden;background:#0C0C0B;color:#FCEED8;font-family:'PS Display'}
.w{position:absolute;left:0;top:0;font-size:124px;line-height:1;white-space:nowrap;letter-spacing:-.02em}
.an,.dy,.dot{position:absolute;top:0}
.dot{color:#E9552C}
.line{position:absolute;height:13px;background:#E9552C;transform-origin:left center}
.lg{position:absolute;left:50%%;top:50%%;width:300px;height:151px;transform:translate(-50%%,-58%%)}
.lg .r,.lg .m{position:absolute;inset:0}
.lg svg{position:absolute;left:0;top:0;width:300px;display:block}
.tag{position:absolute;left:0;right:0;top:268px;text-align:center;font-family:'PS Text';font-size:19px;color:#A8A196;letter-spacing:.01em}
</style></head><body>%(tiles)s
<script>
const R=%(rings)s, W=%(word)s, FPS=%(fps)d, START=%(start)d, N=%(n)d;
const cl=(x)=>Math.max(0,Math.min(1,x)), seg=(t,a,b)=>cl((t-a)/(b-a));
const eo=(x)=>1-Math.pow(1-x,3), eio=(x)=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
document.fonts.ready.then(()=>{
 document.querySelectorAll('.f').forEach((el,i)=>{
  const t=(START+i)/FPS;
  el.innerHTML=`<div class="w"><span class="an">안</span><span class="dy">돼요</span><span class="dot">.</span></div><div class="line"></div><div class="lg"><div class="r">${R}</div><div class="m">${W}</div></div><div class="tag">안 된다던 기능, 만들어 드립니다</div>`;
  const an=el.querySelector('.an'),dy=el.querySelector('.dy'),dot=el.querySelector('.dot'),ln=el.querySelector('.line'),w=el.querySelector('.w');
  // 측정: 같은 글꼴 폭
  const aw=an.getBoundingClientRect().width, gap=30, dw=dy.getBoundingClientRect().width, pw=dot.getBoundingClientRect().width;
  const total=aw+gap+dw, x0=(400-total)/2, y0=(400-124)/2-6;
  // 1) 등장 0~0.55s: 아래에서 올라옴(글자별 시차)
  const up=(d)=>{const p=eo(seg(t,0+d,0.5+d));return [ (1-p)*70, p ]};
  // 2) 줄 긋기 1.25~1.6s
  const ls=eio(seg(t,1.25,1.6));
  // 3) '안' 떨어짐 + '돼요' 가운데로 1.7~2.25s
  const mv=eio(seg(t,1.7,2.25));
  // 4) '돼요.' 퇴장 3.05~3.4s, 로고 3.2~4.5s
  const out=eio(seg(t,3.05,3.4));
  const sc=1+0.32*mv;
  const finalW=(dw+pw)*1.32, fx=(400-finalW)/2;
  const [ay,ao]=up(0), [dyy,dop]=up(0.08);
  const anDrop=eio(seg(t,1.7,2.1));
  an.style.cssText=`left:${x0}px;top:${y0+ay+anDrop*60}px;opacity:${ao*(1-anDrop)};transform:rotate(${anDrop*-8}deg)`;
  const dxStart=x0+aw+gap, dx=dxStart+(fx-dxStart)*mv;
  const dyTop=y0+dyy - 0*mv;
  w.style.cssText=`left:0;top:0;width:400px;height:400px;opacity:${1-out};transform:translateY(${-out*40}px)`;
  dy.style.cssText=`left:${dx}px;top:${dyTop}px;opacity:${dop};transform:scale(${sc});transform-origin:left 60%%`;
  dot.style.cssText=`left:${dx+dw*sc}px;top:${dyTop}px;opacity:${eo(seg(t,2.05,2.3))};transform:scale(${sc});transform-origin:left 60%%`;
  ln.style.cssText=`left:${x0-8}px;top:${y0+66}px;width:${aw+16}px;transform:scaleX(${ls}) translateY(${anDrop*60}px);opacity:${1-anDrop}`;
  // 로고: 원 두 개가 그려지고 글자가 왼쪽부터 드러남
  const rp=eio(seg(t,3.25,4.25)), wp=eio(seg(t,3.7,4.45)), tp=eo(seg(t,4.2,4.7));
  el.querySelectorAll('.r ellipse').forEach((e,k)=>{e.setAttribute('stroke-dasharray','1 1');e.setAttribute('stroke-dashoffset',String(1-eio(seg(t,3.25+k*0.12,4.25+k*0.12))))});
  el.querySelector('.r').style.opacity=t>=3.2?1:0;
  el.querySelector('.m').style.cssText=`position:absolute;inset:0;clip-path:inset(0 ${100-wp*100}%% 0 0)`;
  el.querySelector('.tag').style.cssText=`opacity:${tp};transform:translateY(${(1-tp)*10}px)`;
  // 끝: 처음으로 자연스럽게(로고 서서히 사라짐)
  const fin=eio(seg(t,5.25,5.6));
  el.querySelector('.lg').style.opacity=1-fin; el.querySelector('.tag').style.opacity=tp*(1-fin);
 });
 document.title='ready';
});
</script></body></html>"""


def batch(start: int) -> Path:
    n = min(G * G, N - start)
    tiles = '<div class="f"></div>' * n
    html = PAGE % dict(fonts=fonts, gw=S * G, g=G, s=S, tiles=tiles, rings=repr(rings), word=repr(word), fps=FPS, start=start, n=N)
    p = HERE / f'_gif_{start}.html'
    p.write_text(html, encoding='utf8')
    png = HERE / f'_gif_{start}.png'
    rows = -(-n // G)
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                    '--force-device-scale-factor=2', f'--window-size={S * G},{S * rows}', '--virtual-time-budget=6000',
                    f'--screenshot={png}', p.resolve().as_uri()], capture_output=True)
    return png


frames = []
for start in range(0, N, G * G):
    im = Image.open(batch(start)).convert('RGB')
    for i in range(min(G * G, N - start)):
        x, y = (i % G) * S * 2, (i // G) * S * 2
        frames.append(im.crop((x, y, x + S * 2, y + S * 2)).resize((S, S), Image.LANCZOS))
for p in HERE.glob('_gif_*'):
    p.unlink()

# 팔레트 하나로 통일(프레임마다 색이 흔들리지 않게)
pal = frames[int(FPS * 2.6)].quantize(colors=48, method=Image.Quantize.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
k0 = int(FPS * 0.6)
q = q[k0:] + q[:k0]
q[0].save(HERE / 'pause-ad-thumb.gif', save_all=True, append_images=q[1:], duration=1000 // FPS, loop=0, optimize=True, disposal=1)
sheet = Image.new('RGB', (S * 6 // 2, S // 2 * 2))
for k, t in enumerate([0.3, 1.0, 1.45, 1.95, 2.7, 3.6, 4.0, 4.4, 4.9, 5.4, 0.6, 2.2]):
    sheet.paste(frames[min(N - 1, int(t * FPS))].resize((S // 2, S // 2)), ((k % 6) * S // 2, (k // 6) * S // 2))
sheet.save(HERE / 'gif_sheet.jpg', quality=88)
print('frames', len(frames), (HERE / 'pause-ad-thumb.gif').stat().st_size)
