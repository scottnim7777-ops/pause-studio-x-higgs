"""코리아포스트 광고 상세 이미지 — 메시지 하나('그건 안 돼요'가 없다), 같은 틀의 포스터 4장. 가격 없음.
타겟: 완벽한 기능을 원하고 가격은 상관없는 대표. 작업물은 하나를 내세우지 않고 같은 크기로 여러 개(택시 앱 제외).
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
:root{--ink:#0C0C0B;--cream:#FCEED8;--paper:#EFE8DC;--on:#141311;--dim:#A8A196;--dimp:#6B655C;--rule:#2C2A27;--rulep:#CFC6B7;--org:#E9552C}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--ink);color:var(--cream);font-family:'PS Text',sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased}
.pn{position:relative;min-height:1000px;padding:44px 60px 88px;overflow:hidden}
.paper{background:var(--paper);color:var(--on)}
.top{display:flex;justify-content:space-between;align-items:center;font-size:17px;letter-spacing:.08em;color:var(--dim);padding-bottom:18px;border-bottom:1px solid var(--rule)}
.paper .top{color:var(--dimp);border-color:var(--rulep)}
.h{font-family:'PS Display';font-size:56px;line-height:1.3;letter-spacing:-.015em;margin-top:84px}
.cap{font-size:17px;color:var(--dim);margin-top:22px;letter-spacing:.02em}
.paper .cap{color:var(--dimp)}
/* 1 */
.p1 .heard{font-size:24px;color:var(--dim);margin-top:190px}
.p1 .big{font-family:'PS Display';font-size:200px;line-height:1;margin:30px 0 0 -8px;white-space:nowrap;letter-spacing:-.03em}
.p1 .big .an{position:relative}
.p1 .big .an:after{content:'';position:absolute;left:-6%;right:-6%;top:51%;height:16px;background:var(--org)}
.p1 .big .dot{color:var(--org)}
.p1 .h{margin-top:64px;font-size:46px}
.p1 .logo{width:170px;margin-top:96px}
/* 2 */
.idx{margin-top:70px;border-top:1px solid var(--rule)}
.idx div{display:flex;align-items:baseline;gap:26px;padding:24px 0;border-bottom:1px solid var(--rule);font-family:'PS Display';font-size:38px}
.idx span{font-family:'PS Text';font-size:17px;color:var(--dim);width:28px;flex:none}
/* 3 */
.wall{margin-top:64px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.wall div{height:128px;overflow:hidden;background:#d8d0c3}
.wall img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
/* 4 */
.p4 .sig{display:block;width:380px;color:var(--cream);margin:72px 0 0 -8px}
.p4 .h{margin-top:30px}
.ct{margin-top:72px;display:grid;grid-template-columns:220px 1fr;gap:34px;align-items:center;border-top:1px solid var(--rule);padding-top:44px}
.ct img{width:220px;height:220px;background:#fff;padding:12px;display:block}
.ct .k{font-size:17px;color:var(--dim);letter-spacing:.04em}
.ct .v{font-family:'PS Display';font-size:40px;margin:6px 0 22px}
.ct .v:last-child{margin-bottom:0}
.end{margin-top:70px;display:flex;justify-content:space-between;align-items:center}
.end .logo{width:150px}
.end span{font-size:18px;color:var(--dim)}
"""

can = ['업무 자동화', '판매처 동시 등록', '예약 · 주문 · 재고 연동', '우리 가게 전용 앱', 'AI 자동화', '쓰던 프로그램과 연결']
idx = ''.join(f'<div><span>{i + 1:02d}</span>{c}</div>' for i, c in enumerate(can))
# 밝은·어두운 화면이 고루 섞이게 배치. 하나를 크게 내세우지 않는다(사용자 2026-12-06)
works = ['ref03', 'ref13', 'ref02', 'ref08', 'ref01', 'chillenq', 'ref15', 'ref04', 'unframe', 'ref11', 'ref09', 'ref14', 'ref05', 'ref12', 'ref07']
wall = ''.join(f'<div><img src="{W}{k}-880.jpg"></div>' for k in works)


def top(n, label):
    return f'<div class="top"><span>{n} / 04</span><span>{label}</span></div>'


html = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{fonts_css}{CSS}</style></head><body>

<section class="pn p1">
  {top('01', 'PAUSE STUDIO')}
  <div class="heard">웹사이트 업체에서 들은 말</div>
  <div class="big"><span class="an">안</span> 돼요<span class="dot">.</span></div>
  <div class="h">PAUSE STUDIO에는<br>이 말이 없습니다.</div>
  <div class="logo">{logo}</div>
</section>

<section class="pn">
  {top('02', '기능')}
  <div class="h">템플릿이 멈추는 곳에서<br>시작합니다.</div>
  <div class="idx">{idx}</div>
</section>

<section class="pn paper">
  {top('03', '실제 작업')}
  <div class="h">식당부터 핀테크 앱까지,<br>모두 처음부터.</div>
  <div class="wall">{wall}</div>
  <div class="cap">실제 고객 사이트와 앱 화면입니다.</div>
</section>

<section class="pn p4">
  {top('04', '상담')}
  <svg class="sig" viewBox="0 0 1363 432"><path d="{sig}" fill="currentColor" fill-rule="evenodd"/></svg>
  <div class="h">필요한 기능,<br>말씀만 해 주세요.<br>대표가 직접 만듭니다.</div>
  <div class="ct">
    <img src="{W}kakao-qr.png">
    <div><div class="k">카카오톡 ID</div><div class="v">cosmic0809</div><div class="k">전화 · 문자</div><div class="v">020 488 7198</div></div>
  </div>
  <div class="end"><div class="logo">{logo}</div><span>pause8studio.com</span></div>
</section>
</body></html>"""
(HERE / 'ad.html').write_text(html, encoding='utf8')
print('ok')
