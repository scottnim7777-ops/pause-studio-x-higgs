"""코리아포스트 광고 상세 이미지 HTML 생성 — 사이트 서체·로고·서명·작업 화면을 그대로 쓴다.
실행: python drafts/v38/build.py → drafts/v38/ad.html (크롬 헤드리스로 750px 폭 캡처)"""
import re
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
F = '../../site/public/fonts/'
logo = (ROOT / 'site/public/brand/logo-cream.svg').read_text(encoding='utf8')
logo = re.sub(r'<title>.*?</title>', '', logo).replace('#FCEED8', 'currentColor')
sig_src = (ROOT / 'site/src/assets/signature.ts').read_text(encoding='utf8')
sig = re.search(r'signatureOutline = "([^"]+)"', sig_src).group(1)
fonts_css = (ROOT / 'site/src/styles/fonts.css').read_text(encoding='utf8').replace("url('/fonts/", f"url('{F}")

W = 'img/'
CSS = """
:root{--ink:#0C0C0B;--raise:#151513;--cream:#FCEED8;--paper:#EFE8DC;--on:#141311;--dim:#A8A196;--dimp:#6B655C;--rule:#2C2A27;--rulep:#CFC6B7}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--ink);color:var(--cream);font-family:'PS Text',sans-serif;word-break:keep-all;-webkit-font-smoothing:antialiased}
.d{font-family:'PS Display',sans-serif}
sec,section{display:block;padding:104px 60px}
.paper{background:var(--paper);color:var(--on)}
.lab{display:flex;align-items:center;gap:14px;font-size:19px;letter-spacing:.04em;color:var(--dim)}
.paper .lab{color:var(--dimp)}
.lab:before{content:'';width:30px;height:1.5px;background:currentColor}
h1,h2{font-family:'PS Display',sans-serif;font-weight:400;letter-spacing:-.01em}
h1{font-size:66px;line-height:1.26;margin-top:34px}
h2{font-size:50px;line-height:1.32;margin-top:28px}
p{font-size:24px;line-height:1.72;margin-top:26px;color:#D9D0C2}
.paper p{color:#3A3631}
.mark{background:var(--cream);color:var(--on);padding:0 6px}
.paper .mark{background:var(--on);color:var(--paper)}
/* cover */
.cover{padding:56px 60px 0;overflow:hidden}
.cover .logo{width:168px;color:var(--cream)}
.cover h1{margin-top:120px}
.cover p{max-width:600px}
.wall{margin:84px -60px 0;padding-bottom:60px}
.wall .r{display:flex;gap:14px;margin-top:14px}
.wall .t{flex:none;width:300px}
.wall .t img{display:block;width:100%;height:190px;object-fit:cover;object-position:top}
.wall .t span{display:block;font-size:15px;color:var(--dim);margin-top:9px;letter-spacing:.02em}
/* 01 */
.vs{margin-top:56px;border-top:1.5px solid var(--on)}
.vs .row{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid var(--rulep)}
.vs .row div{padding:22px 0;font-size:23px;line-height:1.5}
.vs .row div:first-child{color:var(--dimp);padding-right:20px}
.vs .row div:last-child{padding-left:24px;border-left:1px solid var(--rulep);font-weight:700}
.vs .hd div{font-size:18px!important;font-weight:400!important;letter-spacing:.03em;padding:16px 0!important}
.vs .hd div:last-child{color:var(--on)}
/* 02 */
.list{margin-top:52px}
.it{border-top:1px solid var(--rule);padding:30px 0 34px;display:grid;grid-template-columns:70px 1fr}
.it .n{font-family:'PS Display';font-size:20px;color:var(--dim);padding-top:7px}
.it b{display:block;font-family:'PS Display';font-weight:400;font-size:32px}
.it span{display:block;font-size:23px;line-height:1.65;color:#D9D0C2;margin-top:12px}
.after{font-size:23px;line-height:1.7;color:var(--dim);border-top:1px solid var(--rule);padding-top:30px}
/* 03 */
.pf{margin-top:52px}
.pf .two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.pf .two.big>div>.s{height:560px}
.pf .stack{display:grid;grid-template-rows:1fr 1fr;gap:16px;height:560px}
.pf .s{overflow:hidden;background:#d8d0c3}
.pf .s img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.pf .c{font-size:17px;color:var(--dimp);margin:12px 0 34px;letter-spacing:.01em}
.pf .c b{color:var(--on);font-weight:700;margin-left:6px}
.pf .two.sm .s{height:196px}
/* 04 */
.zero{margin-top:56px;display:flex;align-items:flex-end;gap:26px;border-bottom:1px solid var(--rule);padding-bottom:36px}
.zero .num{font-family:'PS Ledger';font-weight:500;font-stretch:70%;font-size:210px;line-height:.8}
.zero .cap{font-size:22px;line-height:1.6;color:var(--dim);padding-bottom:10px}
.zero .cap b{display:block;color:var(--cream);font-family:'PS Display';font-weight:400;font-size:30px}
.pl{margin-top:8px}
.pl .r{display:grid;grid-template-columns:1fr auto;align-items:baseline;border-bottom:1px solid var(--rule);padding:28px 0}
.pl .r .nm{font-family:'PS Display';font-size:26px}
.pl .r .nm small{display:block;font-family:'PS Text';font-size:19px;color:var(--dim);margin-top:8px}
.pl .r .pr{font-family:'PS Display';font-size:46px}
.pl .r .pr small{font-size:18px;color:var(--dim);margin-right:6px;vertical-align:8px}
.pl .r .pr i{font-style:normal;font-size:20px;color:var(--dim);margin-left:6px}
.inc{margin-top:30px;display:grid;grid-template-columns:1fr 1fr;gap:12px 20px;font-size:21px;color:#D9D0C2}
.inc div:before{content:'— ';color:var(--dim)}
.fine{font-size:17px;color:var(--dim);margin-top:26px;line-height:1.6}
/* letter */
.letter p{font-size:25px;line-height:1.85;color:#2A2724}
.sig{display:block;width:250px;color:var(--on);margin-top:44px}
.who{font-size:18px;color:var(--dimp);margin-top:10px;letter-spacing:.03em}
/* contact */
.ct{text-align:left;padding-bottom:80px}
.ct .logo{width:300px;color:var(--cream);margin:0 auto;display:block}
.ct h2{text-align:center;margin-top:64px;font-size:44px}
.ct .sub{text-align:center;font-size:22px;color:var(--dim);margin-top:16px}
.card{margin-top:52px;border:1px solid var(--rule);background:var(--raise);display:grid;grid-template-columns:1fr 190px;gap:30px;padding:36px;align-items:center}
.card .k{font-size:17px;color:var(--dim);letter-spacing:.03em;margin-top:22px}
.card .k:first-child{margin-top:0}
.card .v{font-family:'PS Display';font-size:34px;margin-top:6px}
.card img{width:190px;height:190px;background:#fff;padding:10px}
.btn{margin-top:22px;display:flex;justify-content:space-between;align-items:center;background:var(--cream);color:var(--on);padding:24px 30px;font-size:23px;font-weight:700}
.btn:after{content:'';width:34px;height:1.5px;background:currentColor}
"""

wall_rows = [['ref03', 'ref10', 'ref08', 'ref04'], ['ref13', 'chillenq', 'ref02', 'ref11']]
caps = {'ref03': 'Ref. 한식당', 'ref10': 'Ref. 택시 호출·배차 플랫폼', 'ref08': 'Ref. 헤어 살롱', 'ref04': 'Ref. 오클랜드 현지 여행사',
        'ref13': 'Ref. 토스 핀테크 파트너 앱', 'chillenq': 'Ref. 냉장·냉동 설비', 'ref02': 'Ref. 홈메이드 케이크', 'ref11': 'Ref. 여행사'}
wall = ''.join(
    f'<div class="r" style="margin-left:{-40 - i * 150}px">' +
    ''.join(f'<div class="t"><img src="{W}{k}-880.jpg"><span>{caps[k]}</span></div>' for k in row) + '</div>'
    for i, row in enumerate(wall_rows))

items = [
    ('식당', '예약이 들어오면 주방 화면에 바로 뜨고, 손님에게는 확인 문자가 갑니다.'),
    ('여행사', '날짜와 인원을 고르면 견적이 계산되어 바로 메일로 나갑니다.'),
    ('쇼핑몰 · 마트', '상품을 한 번 올리면 자사몰과 네이버 스마트스토어 등에 같이 올라가고, 재고도 한곳에서 봅니다.'),
    ('직원 업무', '직원 폰에 설치하는 전용 앱으로 주문, 재고, 일정을 함께 봅니다.'),
]
list_html = ''.join(f'<div class="it"><div class="n">{i + 1:02d}</div><div><b>{t}</b><span>{d}</span></div></div>' for i, (t, d) in enumerate(items))

html = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{fonts_css}{CSS}</style></head><body>

<section class="cover">
  <div class="logo">{logo}</div>
  <h1>웹사이트 업체에서<br>“그건 안 돼요”<br>들어 보셨나요?</h1>
  <p>예약이 들어오면 주방에 바로 알려 주는 사이트, 견적을 알아서 계산해 주는 사이트. 다른 곳에서 안 된다고 했던 기능, PAUSE STUDIO는 만들어 드립니다.</p>
  <div class="wall">{wall}</div>
</section>

<section class="paper">
  <div class="lab">01&nbsp;&nbsp;왜 안 된다고 할까요</div>
  <h2>템플릿은<br>이미 지어진 집이라서요.</h2>
  <p>템플릿 웹사이트는 이미 지어진 집에 벽지와 가구만 바꾸는 것과 같습니다. 금방 그럴듯해지지만, 방을 하나 더 내거나 벽을 옮기려고 하면 “그건 안 돼요”가 됩니다. 억지로 하려면 추가 프로그램(플러그인)을 사서 붙이고, 그때부터 매달 사용료가 나갑니다.</p>
  <p>PAUSE STUDIO는 <span class="mark">설계도부터 그립니다.</span> 사장님 가게가 일하는 순서에 맞춰 처음부터 짓기 때문에, 필요한 방을 넣을 수 있습니다.</p>
  <div class="vs">
    <div class="row hd"><div>흔한 템플릿</div><div>PAUSE STUDIO</div></div>
    <div class="row"><div>정해진 틀 안에서만</div><div>가게에 맞춰 처음부터</div></div>
    <div class="row"><div>기능은 플러그인으로</div><div>필요한 기능은 만들어서</div></div>
    <div class="row"><div>플러그인마다 매달 사용료</div><div>매달 내는 관리비 $0</div></div>
  </div>
</section>

<section>
  <div class="lab">02&nbsp;&nbsp;이런 걸 만듭니다</div>
  <h2>사장님이 하던 일을<br>사이트가 대신 합니다.</h2>
  <div class="list">{list_html}</div>
  <div class="after">이것 말고도, 지금 손으로 하고 있는 일이 있다면 말씀해 주세요. 사이트로 줄일 수 있는지부터 봐 드립니다.</div>
</section>

<section class="paper">
  <div class="lab">03&nbsp;&nbsp;PORTFOLIO</div>
  <h2>실제로 만든 화면입니다.</h2>
  <div class="pf">
    <div class="two big">
      <div><div class="s"><img src="{W}ref10-880.jpg"></div><div class="c">Ref. 01<b>택시 호출 · 배차 플랫폼</b></div></div>
      <div><div class="stack"><div class="s"><img src="{W}ref15-880.jpg" style="object-position:left top"></div><div class="s"><img src="{W}ref14-880.jpg" style="object-position:center"></div></div><div class="c">Ref. 02<b>토스 핀테크 파트너 앱</b></div></div>
    </div>
    <div class="two sm">
      <div><div class="s"><img src="{W}ref03-880.jpg"></div><div class="c">Ref. 03<b>한식당</b></div></div>
      <div><div class="s"><img src="{W}ref04-880.jpg"></div><div class="c">Ref. 04<b>오클랜드 현지 여행사</b></div></div>
      <div><div class="s"><img src="{W}chillenq-880.jpg"></div><div class="c">Ref. 05<b>냉장 · 냉동 설비</b></div></div>
      <div><div class="s"><img src="{W}ref08-880.jpg"></div><div class="c">Ref. 06<b>헤어 살롱</b></div></div>
    </div>
  </div>
</section>

<section>
  <div class="lab">04&nbsp;&nbsp;비용</div>
  <h2>제작비는 한 번.<br>매달 내는 관리비는 없습니다.</h2>
  <div class="zero"><div class="num">$0</div><div class="cap"><b>월 관리비</b>호스팅과 기본 유지보수 포함</div></div>
  <div class="pl">
    <div class="r"><div class="nm">STARTER<small>회사·가게 소개, 문의 받기</small></div><div class="pr"><small>NZD</small>1,990</div></div>
    <div class="r"><div class="nm">BUSINESS<small>예약 · 주문 · 결제 · 재고</small></div><div class="pr"><small>NZD</small>4,490<i>부터</i></div></div>
    <div class="r"><div class="nm">ENTERPRISE<small>업무 자동화 · 앱 · 다른 프로그램 연결</small></div><div class="pr" style="font-size:34px">맞춤 견적</div></div>
  </div>
  <div class="inc"><div>플러그인 비용 없음</div><div>사장님이 직접 글·사진 수정</div><div>계약 기능 오류는 무료 수리</div><div>한국어 · 영어 상담</div></div>
  <div class="fine">도메인, 카드 결제 수수료 같은 외부 서비스 비용은 따로 듭니다.</div>
</section>

<section class="paper letter">
  <div class="lab">대표가 드리는 말씀</div>
  <p style="margin-top:40px">큰 회사에 맡기면, 사장님 사이트는 수많은 프로젝트 중 하나가 됩니다. 저는 상담부터 디자인, 개발까지 직접 합니다. 담당자가 바뀌거나 하청으로 넘어가지 않습니다.</p>
  <p>다른 업체에서 안 된다고 들은 기능이 있다면, 카톡으로 한 줄만 보내 주세요. 되는지, 어떻게 만드는지, 얼마인지 솔직하게 말씀드리겠습니다.</p>
  <svg class="sig" viewBox="0 0 1363 432"><path d="{sig}" fill="currentColor" fill-rule="evenodd"/></svg>
  <div class="who">PAUSE STUDIO 대표</div>
</section>

<section class="ct">
  <div class="logo">{logo}</div>
  <h2>필요한 기능, 한 줄이면 됩니다.</h2>
  <div class="sub">상담은 무료입니다. 한국어로 편하게 물어보세요.</div>
  <div class="card">
    <div>
      <div class="k">카카오톡 ID</div><div class="v">cosmic0809</div>
      <div class="k">전화 · 문자</div><div class="v">020 488 7198</div>
      <div class="k">포트폴리오</div><div class="v">pause8studio.com</div>
    </div>
    <img src="{W}kakao-qr.png">
  </div>
  <div class="btn">카톡으로 무료 상담받기</div>
</section>
</body></html>"""
(HERE / 'ad.html').write_text(html, encoding='utf8')
print('ok', len(html))
