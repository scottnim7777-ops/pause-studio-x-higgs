"""코리아포스트 광고 상세 이미지 — 포스터 6장(한 화면 = 그림 하나 + 한 줄).
사이트 서체·로고·대표 서명·실제 작업 화면만 쓴다. 실행: python drafts/v38/build.py → ad.html → 크롬 캡처"""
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
:root{--ink:#0C0C0B;--cream:#FCEED8;--paper:#EFE8DC;--on:#141311;--dim:#A8A196;--dimp:#6B655C;--rule:#2C2A27;--org:#E9552C}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--ink);color:var(--cream);font-family:'PS Text',sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased}
.pn{position:relative;padding:72px 60px 96px;overflow:hidden}
.paper{background:var(--paper);color:var(--on)}
.lab{font-size:19px;letter-spacing:.06em;color:var(--dim)}
.paper .lab{color:var(--dimp)}
.h{font-family:'PS Display';font-size:54px;line-height:1.3;letter-spacing:-.01em}
.s{font-size:24px;line-height:1.6;color:var(--dim);margin-top:20px}
.paper .s{color:var(--dimp)}
/* 1 */
.p1{height:1060px;display:flex;flex-direction:column}
.p1 .logo{width:150px}
.p1 .mid{margin-top:auto}
.p1 .heard{font-size:24px;color:var(--dim)}
.p1 .big{font-family:'PS Display';font-size:208px;line-height:1;margin:34px 0 0 -8px;white-space:nowrap;letter-spacing:-.03em}
.p1 .big .an{position:relative;color:#4A4741}
.p1 .big .an:after{content:'';position:absolute;left:-4%;right:-4%;top:52%;height:16px;background:var(--org)}
.p1 .big .dot{color:var(--org)}
.p1 .h{margin-top:56px;font-size:46px}
/* 2 */
.p2{padding-bottom:0}
.p2 .shot{margin:56px -60px 0;height:900px;overflow:hidden}
.p2 .shot img{width:160%;margin-left:-52%;display:block}
/* 3 */
.grid{margin-top:52px;display:grid;grid-template-columns:1fr 1fr;gap:34px 16px}
.grid .im{height:212px;overflow:hidden;background:#d8d0c3}
.grid .im img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.grid .c{font-size:17px;color:var(--dimp);margin-top:12px;letter-spacing:.01em}
/* 4 */
.p4{padding-top:80px}
.zero{display:flex;align-items:flex-end;gap:22px;margin-top:30px}
.zero .n{font-family:'PS Ledger';font-weight:600;font-stretch:66%;font-size:330px;line-height:.78;margin-left:-6px}
.zero .t{font-family:'PS Display';font-size:40px;line-height:1.25;padding-bottom:6px}
.cmp{margin-top:84px;border-top:1px solid var(--rule)}
.cmp .r{display:flex;justify-content:space-between;align-items:baseline;padding:26px 0;border-bottom:1px solid var(--rule)}
.cmp .r span{font-size:22px;color:var(--dim)}
.cmp .r b{font-family:'PS Ledger';font-weight:600;font-stretch:72%;font-size:64px}
.cmp .o b{color:#5E5A53;text-decoration:line-through;text-decoration-thickness:3px}
.cmp .m span{color:var(--cream)}
.fine{font-size:16px;color:#7C766C;margin-top:18px;line-height:1.6}
/* 5 */
.p5{padding-top:96px;padding-bottom:104px}
.p5 .sig{display:block;width:420px;color:var(--on);margin:0 0 0 -10px}
.p5 .h{margin-top:44px}
.p5 .s span{display:inline-block;margin-right:22px}
/* 6 */
.p6{text-align:center;padding-top:100px;padding-bottom:110px}
.p6 .logo{width:330px;margin:0 auto}
.p6 .h{font-size:42px;margin-top:70px}
.p6 .qr{width:230px;height:230px;background:#fff;padding:12px;margin:50px auto 0;display:block}
.p6 .id{font-family:'PS Display';font-size:40px;margin-top:30px}
.p6 .id small{display:block;font-family:'PS Text';font-size:18px;color:var(--dim);margin-bottom:8px;letter-spacing:.04em}
.p6 .more{margin-top:44px;padding-top:30px;border-top:1px solid var(--rule);display:flex;justify-content:center;gap:40px;font-size:22px;color:var(--dim)}
"""

work = [('ref03', '한식당'), ('ref04', '오클랜드 현지 여행사'), ('ref08', '헤어 살롱'), ('chillenq', '냉장 · 냉동 설비'), ('ref02', '홈메이드 케이크'), ('ref07', '호스피스')]
grid = ''.join(f'<div><div class="im"><img src="{W}{k}-880.jpg"></div><div class="c">Ref. {i + 1:02d}&nbsp;&nbsp;{c}</div></div>' for i, (k, c) in enumerate(work))

html = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{fonts_css}{CSS}</style></head><body>

<section class="pn p1">
  <div class="logo">{logo}</div>
  <div class="mid">
    <div class="heard">웹사이트 업체에서 들은 말</div>
    <div class="big"><span class="an">안</span> 돼요<span class="dot">.</span></div>
    <div class="h">다른 곳에서 안 된다던 기능,<br>저희는 만들어 드립니다.</div>
  </div>
</section>

<section class="pn p2">
  <div class="lab">PAUSE STUDIO가 만든 앱</div>
  <div class="h" style="margin-top:22px">택시 호출 앱까지<br>만드는 곳입니다.</div>
  <div class="shot"><img src="{W}ref10-880.jpg"></div>
</section>

<section class="pn paper">
  <div class="lab">PORTFOLIO</div>
  <div class="h" style="margin-top:22px">업종마다,<br>처음부터 새로.</div>
  <div class="grid">{grid}</div>
</section>

<section class="pn p4">
  <div class="lab">MONTHLY FEE</div>
  <div class="zero"><div class="n">$0</div><div class="t">매달 내는<br>관리비</div></div>
  <div class="cmp">
    <div class="r o"><span>월 관리비 $150인 곳, 5년</span><b>$9,500</b></div>
    <div class="r m"><span>PAUSE STUDIO, 5년</span><b>$1,990</b></div>
  </div>
  <div class="fine">예시: 다른 곳 제작비 $500 + 월 $150 × 60개월. PAUSE는 STARTER(NZD 1,990), 호스팅·기본 유지보수 포함.</div>
</section>

<section class="pn paper p5">
  <svg class="sig" viewBox="0 0 1363 432"><path d="{sig}" fill="currentColor" fill-rule="evenodd"/></svg>
  <div class="h">상담부터 개발까지,<br>대표가 직접 만듭니다.</div>
  <div class="s"><span>하청 없음</span><span>계약 기능 오류 무료 수리</span></div>
</section>

<section class="pn p6">
  <div class="logo">{logo}</div>
  <div class="h">안 된다던 기능,<br>카톡 한 줄로 물어보세요.</div>
  <img class="qr" src="{W}kakao-qr.png">
  <div class="id"><small>카카오톡 ID</small>cosmic0809</div>
  <div class="more"><span>020 488 7198</span><span>pause8studio.com</span></div>
</section>
</body></html>"""
(HERE / 'ad.html').write_text(html, encoding='utf8')
print('ok')
