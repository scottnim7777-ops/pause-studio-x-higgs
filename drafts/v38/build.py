"""코리아포스트 광고 상세 이미지 — 이어지는 긴 한 장. 번호·구획 머리줄 없음, 로고는 맨 위·맨 끝만.
흐름(사용자 2026-12-06): 겪은 일("안 돼요", "추가 비용") → 돈은 돈대로·마음에 안 듦 → 그래서 저희에게 맡기는 분이 많음
→ 처음부터 만드니 기능이 됨 → 한 번 제작비로 끝, 추가 비용 없음 → 실제 작업(같은 크기 여러 개, 택시 앱 제외) → 대표 직접 · 연락.
타겟: 완벽한 기능을 원하고 가격은 상관없는 대표. 실행: drafts/v38에서 bash render.sh"""
import re
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
logo = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
logo = re.sub(r'<title>.*?</title>', '', logo).replace('#FCEED8', 'currentColor')
sig = re.search(r'signatureOutline = "([^"]+)"', (ROOT / 'site/src/assets/signature.ts').read_text(encoding='utf8')).group(1)
fonts_css = "@font-face{font-family:'Maru';src:url('../fonts/MaruBuri-Regular.woff2') format('woff2')}" + (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", "url('../../site/public/fonts/")
W = 'img/'

CSS = """
:root{--ink:#0C0C0B;--cream:#FCEED8;--dim:#A8A196;--mute:#6E6960;--rule:#2C2A27;--org:#E9552C}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--ink);color:var(--cream);font-family:'PS Text',sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased;padding:0 50px}
.d{font-family:'PS Display';letter-spacing:-.015em}
.mast{padding:64px 0 0;display:flex;justify-content:center}
.mast .logo{width:220px}
.lead{font-size:31px;color:var(--dim);line-height:1.6}
.dlg{margin-top:40px;border-top:1px solid var(--rule)}
.dlg .ask{font-size:30px;color:var(--dim);padding-top:30px}
.dlg .ans{font-family:'PS Display';font-size:62px;letter-spacing:-.02em;margin-top:8px;padding-bottom:30px;border-bottom:1px solid var(--rule)}
.q{margin-top:44px}
.q div{font-family:'PS Display';font-size:54px;line-height:1.25;color:#8C867C;letter-spacing:-.02em;margin-top:26px}
.q .hit{color:var(--cream);font-size:64px}
.q div:nth-child(2){padding-left:40px}
.q div:nth-child(3){padding-left:80px}
.big{font-family:'PS Display';font-size:64px;line-height:1.3;letter-spacing:-.015em}
.org{color:var(--org)}
.gap{height:150px}
.inner{font-family:'Maru',serif;font-size:60px;line-height:1.45;margin-top:34px;letter-spacing:-.02em}
.list{margin-top:44px;border-top:1px solid var(--rule)}
.list div{font-family:'PS Display';font-size:40px;padding:26px 0;border-bottom:1px solid var(--rule)}
.list div{display:block}
.list span{display:block;font-family:'PS Text';font-size:24px;color:var(--org);margin-bottom:8px}
.wall{margin-top:44px}
.wall figure{margin:0 0 46px}
.wall img{display:block;width:100%;height:auto}
.wall figcaption{font-size:24px;color:var(--dim);margin-top:14px}
.sig{display:block;width:360px;margin-left:-8px}
.ct{margin-top:64px;display:grid;grid-template-columns:220px 1fr;gap:34px;align-items:center;border-top:1px solid var(--rule);padding-top:44px}
.ct img{width:220px;height:220px;background:#fff;padding:12px;display:block}
.ct .k{font-size:22px;color:var(--dim);letter-spacing:.04em}
.ct .v{font-family:'PS Display';font-size:46px;margin:6px 0 22px}
.ct .v:last-child{margin-bottom:0}
.foot{padding:120px 0 90px;display:flex;flex-direction:column;align-items:center;gap:22px}
.foot .logo{width:260px}
.foot span{font-size:26px;color:var(--dim);letter-spacing:.02em}
"""

works = [('ref03', '한식당'), ('ref02', '홈메이드 케이크'), ('ref15', '핀테크 파트너 앱'), ('ref08', '헤어 살롱'), ('ref01', '여행 · 유학원'), ('chillenq', '냉장 · 냉동 설비'), ('unframe', '타투 스튜디오'), ('ref04', '오클랜드 현지 여행사')]
wall = ''.join(f'<figure><img src="{W}{k}-1920.jpg"><figcaption>{c}</figcaption></figure>' for k, c in works)
can = [('식당', '예약이 들어오면 주방 화면에 바로'), ('공장', '주문이 들어오면 생산 목록에 바로'), ('쇼핑몰', '상품 한 번 올리면 여러 판매처에'), ('회사', '견적은 알아서 계산해서 손님에게')]
lst = ''.join(f'<div><span>{a}</span>{b}</div>' for a, b in can)

html = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{fonts_css}{CSS}</style></head><body>
<div class="mast"><div class="logo">{logo}</div></div>

<div style="height:170px"></div>
<div class="lead">웹사이트 업체에 이렇게<br>말해 본 적 있으신가요?</div>
<div class="dlg">
  <div class="ask">“예약 오면 주방에 알림 가게 해 주세요.”</div><div class="ans">“그건 안 돼요.”</div>
  <div class="ask">“메뉴 하나만 바꿔 주세요.”</div><div class="ans">“수정은 유료예요.”</div>
  <div class="ask">“이 기능도 넣어 주실 수 있죠?”</div><div class="ans">“추가 비용 있어요.”</div>
</div>

<div class="gap"></div>
<div class="lead">그리고 속으로는,</div>
<div class="inner">돈은 돈대로 나가고,<br>원하는 대로는 안 되고.<br>이미 돈은 냈으니<br>그냥 쓰는 거죠.</div>

<div class="gap"></div>
<div class="big org">홈페이지는 있는데,<br>일은 그대로입니다.</div>
<div class="lead" style="margin-top:30px">예약은 여전히 전화로,<br>주문은 카톡으로, 정리는 엑셀로.</div>
<div class="lead" style="margin-top:26px">틀에 글과 사진만 바꿔 넣은 홈페이지라,<br>틀에 없는 기능은 못 넣기 때문입니다.</div>

<div class="gap"></div>
<div class="big">그래서 PAUSE STUDIO에<br>다시 맡기시는<br>대표님이 많습니다.</div>

<div class="gap"></div>
<div class="lead">저희는 대표님 가게가 일하는 방식대로<br>처음부터 만듭니다.</div>
<div class="list">{lst}</div>

<div class="gap"></div>
<div class="big">한 번 만들면 끝.</div>
<div class="lead" style="margin-top:24px">매달 내는 관리비가 없고,<br>만든 기능이 고장 나면 무료로 고쳐 드립니다.</div>

<div class="gap"></div>
<div class="lead">실제로 만든 사이트와 앱</div>
<div class="wall">{wall}</div>

<div class="gap"></div>
<svg class="sig" viewBox="0 0 1363 432"><path d="{sig}" fill="currentColor" fill-rule="evenodd"/></svg>
<div class="big" style="margin-top:30px">원하시는 기능,<br>말씀만 해 주세요.</div>
<div class="lead" style="margin-top:24px">되는지부터 솔직하게 말씀드립니다.<br>상담부터 개발까지 대표가 직접 합니다.</div>
<div class="ct">
  <img src="{W}kakao-qr.png">
  <div><div class="k">카카오톡 ID</div><div class="v">cosmic0809</div><div class="k">전화 · 문자</div><div class="v">020 488 7198</div></div>
</div>
<div class="foot"><div class="logo">{logo}</div><span>pause8studio.com</span></div>
</body></html>"""
(HERE / 'ad.html').write_text(html, encoding='utf8')
print('ok')
