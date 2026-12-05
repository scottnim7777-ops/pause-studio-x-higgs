"""코리아포스트 광고 상세 이미지 — 메시지 하나('월 관리비 $0'), 같은 틀의 포스터 5장.
사이트 서체·로고·대표 서명·실제 작업 화면만 쓴다. 실행: drafts/v38에서 bash render.sh"""
import re
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
logo = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
logo = re.sub(r'<title>.*?</title>', '', logo).replace('#FCEED8', 'currentColor')
sig = re.search(r'signatureOutline = "([^"]+)"', (ROOT / 'site/src/assets/signature.ts').read_text(encoding='utf8')).group(1)
fonts_css = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")
W = 'img/'

CSS = """
:root{--ink:#0C0C0B;--cream:#FCEED8;--paper:#EFE8DC;--on:#141311;--dim:#A8A196;--dimp:#6B655C;--rule:#2C2A27;--rulep:#CFC6B7}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--ink);color:var(--cream);font-family:'PS Text',sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased}
.pn{position:relative;min-height:1000px;padding:44px 60px 88px;overflow:hidden}
.paper{background:var(--paper);color:var(--on)}
.top{display:flex;justify-content:space-between;align-items:center;font-size:17px;letter-spacing:.08em;color:var(--dim);padding-bottom:18px;border-bottom:1px solid var(--rule)}
.paper .top{color:var(--dimp);border-color:var(--rulep)}
.h{font-family:'PS Display';font-size:58px;line-height:1.28;letter-spacing:-.015em;margin-top:84px}
.cap{font-size:16px;color:var(--dim);margin-top:12px;letter-spacing:.02em}
.paper .cap{color:var(--dimp)}
/* 1 */
.p1 .logo{width:170px;margin-top:110px;color:var(--cream)}
.p1 .lab{font-family:'PS Display';font-size:52px;margin-top:150px}
.p1 .zero{font-family:'PS Ledger';font-weight:800;font-stretch:92%;font-size:420px;line-height:.76;margin:28px 0 0 -14px;letter-spacing:-.02em}
.p1 .h{margin-top:70px;font-size:50px}
/* 2 */
.bars{margin-top:96px}
.bar{margin-top:54px}
.bar .k{display:flex;justify-content:space-between;align-items:baseline}
.bar .k span{font-size:22px;color:var(--dim)}
.bar .k b{font-family:'PS Ledger';font-weight:700;font-stretch:80%;font-size:78px;line-height:1}
.bar .t{height:26px;margin-top:16px;background:#2A2825}
.bar .t i{display:block;height:100%}
.bar.o .k b{color:#77716A}
.bar.o .t i{width:100%;background:#5A5650}
.bar.m .k span{color:var(--cream)}
.bar.m .t i{width:21%;background:var(--cream)}
.note{font-size:16px;color:#77716A;margin-top:40px;line-height:1.6}
/* 3 */
.apps{margin:64px -60px 0;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.apps .im{height:560px;overflow:hidden}
.apps .im img{display:block;height:100%;width:auto}
.apps .a1 img{margin-left:-200px}
.apps .a2{display:grid;grid-template-rows:1fr 1fr;gap:12px;height:560px}
.apps .a2 div{overflow:hidden}
.apps .a2 img{width:100%;height:100%;object-fit:cover;object-position:left top;display:block}
.apps + .caps{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.full{margin-top:64px;height:560px;overflow:hidden}
.full img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
/* 4 */
.grid{margin-top:64px;display:grid;grid-template-columns:1fr 1fr;gap:30px 16px}
.grid .im{height:212px;overflow:hidden;background:#d8d0c3}
.grid .im img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
/* 5 */
.p5 .sig{display:block;width:380px;color:var(--cream);margin:72px 0 0 -8px}
.p5 .h{margin-top:30px}
.ct{margin-top:72px;display:grid;grid-template-columns:220px 1fr;gap:34px;align-items:center;border-top:1px solid var(--rule);padding-top:44px}
.ct img{width:220px;height:220px;background:#fff;padding:12px;display:block}
.ct .k{font-size:17px;color:var(--dim);letter-spacing:.04em}
.ct .v{font-family:'PS Display';font-size:40px;margin:6px 0 22px}
.ct .v:last-child{margin-bottom:0}
.end{margin-top:70px;display:flex;justify-content:space-between;align-items:center}
.end .logo{width:150px}
.end span{font-size:18px;color:var(--dim)}
"""

work = [('ref03', '한식당'), ('ref04', '오클랜드 현지 여행사'), ('ref08', '헤어 살롱'), ('chillenq', '냉장 · 냉동 설비'), ('ref02', '홈메이드 케이크'), ('ref07', '호스피스')]
grid = ''.join(f'<div><div class="im"><img src="{W}{k}-880.jpg"></div><div class="cap">{c}</div></div>' for k, c in work)


def top(n, label):
    return f'<div class="top"><span>{n} / 05</span><span>{label}</span></div>'


html = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{fonts_css}{CSS}</style></head><body>

<section class="pn p1">
  {top('01', 'PAUSE STUDIO')}
  <div class="lab">웹사이트 월 관리비</div>
  <div class="zero">$0</div>
  <div class="h">한 번 내면 끝입니다.</div>
  <div class="logo">{logo}</div>
</section>

<section class="pn">
  {top('02', '5년 동안 내는 돈')}
  <div class="h">처음엔 싸 보여도,<br>5년이면 다릅니다.</div>
  <div class="bars">
    <div class="bar o"><div class="k"><span>월 관리비 $150인 곳</span><b>$9,500</b></div><div class="t"><i></i></div></div>
    <div class="bar m"><div class="k"><span>PAUSE STUDIO</span><b>$1,990</b></div><div class="t"><i></i></div></div>
  </div>
  <div class="note">예시: 제작비 $500 + 월 $150 × 60개월 / PAUSE STARTER NZD 1,990, 호스팅·기본 유지보수 포함</div>
</section>

<section class="pn">
  {top('03', '기능')}
  <div class="h">“안 돼요” 하던 기능,<br>만들어 드립니다.</div>
  <div class="full"><img src="{W}taxi-top.jpg"></div><div class="cap">택시 호출 · 배차 앱</div>
  <div class="full" style="height:300px;margin-top:34px"><img src="{W}ref15-880.jpg" style="object-position:left top"></div><div class="cap">토스 핀테크 파트너 앱</div>
</section>

<section class="pn paper">
  {top('04', 'PORTFOLIO')}
  <div class="h">업종에 맞춰,<br>처음부터 만듭니다.</div>
  <div class="grid">{grid}</div>
</section>

<section class="pn p5">
  {top('05', '상담')}
  <svg class="sig" viewBox="0 0 1363 432"><path d="{sig}" fill="currentColor" fill-rule="evenodd"/></svg>
  <div class="h">대표가 직접 상담하고,<br>직접 만듭니다.</div>
  <div class="ct">
    <img src="{W}kakao-qr.png">
    <div><div class="k">카카오톡 ID</div><div class="v">cosmic0809</div><div class="k">전화 · 문자</div><div class="v">020 488 7198</div></div>
  </div>
  <div class="end"><div class="logo">{logo}</div><span>pause8studio.com</span></div>
</section>
</body></html>"""
(HERE / 'ad.html').write_text(html, encoding='utf8')
print('ok')
