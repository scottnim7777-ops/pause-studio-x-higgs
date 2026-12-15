"""코리아포스트 광고 상세 v41 — 사람 얼굴 없음. 순흑 + 밝은 회백 + 주황 한 점, SUIT 굵은 고딕 + Archivo 숫자.
거대한 글자와 주황 취소선이 그래픽. 실행: python build.py && python render.py"""
from pathlib import Path

H = Path(__file__).parent
sig = (H / 'sig.svg.txt').read_text(encoding='utf8')

CSS = """
@font-face{font-family:Suit;src:url('../fonts/SUIT-Variable.woff2');font-weight:100 900}
@font-face{font-family:Arch;src:url('../fonts/Archivo-VF.ttf');font-weight:100 900;font-stretch:62% 125%}
:root{--bk:#0A0A0B;--wh:#F5F5F2;--or:#FF5B1F;--gy:#8C8C88;--ln:#D4D4CF;--e:40px}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--wh);color:var(--bk);font-family:Suit,sans-serif;font-size:34px;line-height:1.55;word-break:keep-all;-webkit-font-smoothing:antialiased}
section{padding-left:var(--e);padding-right:var(--e)}
.bk{background:var(--bk);color:var(--wh)}
.num{font-family:Arch,sans-serif;font-weight:700;font-size:26px;letter-spacing:.08em;color:var(--or)}
.h2{font-size:78px;line-height:1.14;font-weight:800;letter-spacing:-.045em}
.cut{height:0}

/* 1 훅 */
.hero{padding-top:52px;padding-bottom:44px}
.hero .logo{display:block;width:300px}
.hero .t1{margin-top:110px;font-size:62px;line-height:1.2;font-weight:600;letter-spacing:-.04em}
.hero .t2{display:block;margin:8px 0 0 -12px;font-size:366px;line-height:318px;font-weight:800;letter-spacing:-.055em;white-space:nowrap}
.hero .t3{display:block;margin:34px 0 0 0;font-size:184px;line-height:1.02;font-weight:800;letter-spacing:-.03em;white-space:nowrap}
.or{color:var(--or)}

/* 2 업체 대화 */
.talk{padding-top:90px;padding-bottom:40px}
.ex{padding:52px 0 58px;border-top:2px solid var(--bk)}
.ex:first-child{border-top:0;padding-top:0}
.q{font-size:30px;line-height:1.5;font-weight:500;color:var(--gy)}
.a{margin-top:26px;font-size:100px;line-height:1.14;font-weight:800;letter-spacing:-.05em}
.l{position:relative;display:inline-block;white-space:nowrap}
.l::after{content:'';position:absolute;left:-10px;right:-8px;top:54%;height:13px;background:var(--or);transform:rotate(-1.4deg)}

/* 3 속마음 */
.mind{padding-top:130px;padding-bottom:130px}
.mind .dot{display:block;width:16px;height:16px;border-radius:50%;background:var(--or);margin-bottom:64px}
.mind p{font-size:42px;line-height:1.7;font-weight:500;color:#9A9A95}
.mind .hit{margin-top:78px;font-size:64px;line-height:1.3;font-weight:800;color:var(--wh);letter-spacing:-.045em}

/* 4 일은 그대로 */
.still{padding-top:100px;padding-bottom:110px}
.still .h2{font-size:96px}
.still ul{list-style:none;margin-top:84px;border-top:2px solid var(--bk)}
.still li{display:flex;gap:30px;align-items:baseline;padding:28px 0 30px;border-bottom:1px solid var(--ln);font-size:62px;line-height:1.2;font-weight:800;letter-spacing:-.05em}
.still p{margin-top:56px;font-size:35px;color:#55554F}

/* 5 템플릿 */
.tpl{padding-top:20px;padding-bottom:140px}
.tpl .lead{margin-top:38px;font-size:37px;color:#3A3A36;max-width:600px}
.tpl ul{list-style:none;margin-top:70px;border-top:2px solid var(--bk)}
.tpl li{display:flex;gap:28px;padding:26px 0;border-bottom:1px solid var(--ln);font-size:36px;line-height:1.4;font-weight:600}
.tpl li .num{flex:none;padding-top:4px}
.tpl .note{margin-top:30px;font-size:28px;color:var(--gy)}

/* 6 $0 */
.zero{padding-top:130px;padding-bottom:120px}
.zero .h2{color:var(--wh)}
.zero .k{display:block;margin-top:70px;margin-bottom:60px;font-size:28px;font-weight:600;color:var(--or);letter-spacing:.04em}
.zero .n{display:block;margin:6px 0 0 -18px;font:900 600px/470px Arch,sans-serif;font-stretch:62%;letter-spacing:-.04em;color:var(--wh)}
.zero table{width:100%;margin-top:70px;border-collapse:collapse;font-size:38px;font-weight:600}
.zero td{padding:26px 0;border-top:1px solid #3A3A3C}
.zero td:last-child{text-align:right;color:var(--or)}
.zero tr:last-child td{border-bottom:1px solid #3A3A3C}

/* 7 제작 사례 */
.cases{padding-top:130px;padding-bottom:110px}
.cases .lead{margin-top:26px;font-size:35px;color:#55554F}
.cases figure{margin-top:60px}
.cases figure:first-of-type{margin-top:70px}
.cases img{display:block;width:100%;height:350px;object-fit:cover;object-position:0 0}
.cases figcaption{display:flex;gap:24px;align-items:baseline;padding:20px 0 22px;border-bottom:2px solid var(--bk);font-size:40px;font-weight:800;letter-spacing:-.03em}

/* 8 AI 영상 */
.ai{padding:130px 0 0}
.ai .pad{padding:0 var(--e)}
.ai .h2{color:var(--wh)}
.ai .pad p{margin-top:34px;font-size:35px;color:#A5A5A0}
.pr{margin-top:100px}
.pr .hd{display:flex;justify-content:space-between;align-items:flex-end;padding:0 var(--e) 30px}
.pr .hd b{display:block;font-size:56px;font-weight:800;letter-spacing:-.04em;line-height:1.1}
.pr .hd small{display:block;margin-top:6px;font-size:28px;color:var(--gy);font-weight:500}
.pr .bf{width:230px;text-align:right}
.pr .bf img{display:block;width:230px;height:172px;object-fit:cover;filter:saturate(.9)}
.pr .bf span{display:block;margin-top:10px;font-family:Arch;font-size:24px;font-weight:600;letter-spacing:.16em;color:var(--gy)}
.pr .af{display:block;width:750px;height:900px;object-fit:cover}
.pr .tg{padding:20px var(--e) 0;font-family:Arch;font-size:26px;font-weight:600;letter-spacing:.16em}
.pr .tg::before{content:'';display:inline-block;width:14px;height:14px;border-radius:50%;background:var(--or);margin-right:14px}

/* 9 마무리 */
.end{padding-top:150px;padding-bottom:70px}
.end .q{font-size:36px;line-height:1.6;font-weight:500;color:#C6C6C1}
.end h2{margin-top:50px;font-weight:800;letter-spacing:-.07em;white-space:nowrap}
.end .w1{display:block;font-size:244px;line-height:214px;margin-left:-10px}
.end .w2{display:block;margin-top:30px;font-size:128px;line-height:1.05}
.end .w2 .p{color:var(--or)}
.end .sig{display:block;width:250px;margin:36px 0 0 auto;color:var(--wh);fill:currentColor}
.end .ct{display:flex;justify-content:space-between;align-items:flex-end;margin-top:40px;padding-top:50px;border-top:2px solid var(--wh)}
.end .ct div{font-size:40px;line-height:1.7;font-weight:600}
.end .ct img{width:200px;height:200px;background:#fff;padding:9px}
.end .lg{display:block;width:150px;margin:64px 0 0 auto}
"""

CASES = [('ref03-1920.jpg', '한식 다이닝'), ('ref02-1920.jpg', '홈메이드 케이크'), ('ref08-1920.jpg', '헤어 살롱'),
         ('chillenq-1920.jpg', '냉장·냉동 설비'), ('unframe-1920.jpg', '타투 스튜디오'), ('ref01-1920.jpg', '여행·유학원')]
cases = ''.join(f'<figure><img src="img/{f}" alt=""><figcaption><span class="num">{i + 1:02d}</span>{n}</figcaption></figure>'
                + ('<div class="cut"></div>' if i == 1 else '') for i, (f, n) in enumerate(CASES))


def ex(q, a1, a2=None):
    body = f'<span class="l">“{a1}</span>' + (f'<br><span class="l">{a2}”</span>' if a2 else '”')
    if not a2:
        body = f'<span class="l">“{a1}”</span>'
    return f'<div class="ex"><p class="q">{q}</p><p class="a">{body}</p></div>'


def pair(name, sub, before, after):
    return (f'<div class="pr"><div class="hd"><div><b>{name}</b><small>{sub}</small></div>'
            f'<div class="bf"><img src="img/{before}" alt=""><span>BEFORE</span></div></div>'
            f'<img class="af" src="img/{after}" alt=""><div class="tg">AFTER · AI VIDEO</div></div>')


HTML = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<section class="hero bk"><img class="logo" src="img/logo-cream.svg" alt="Pause Studio">
<p class="t1">홈페이지 만들고</p><span class="t2">후회</span><span class="t3">하셨죠<span class="or">?</span></span></section>
<section class="talk">
{ex('“예약 들어오면 카톡으로 알림 오게 해 주세요.”', '그건 안 돼요.', '템플릿이라서요.')}
{ex('“그럼 그 기능만 추가해 주세요.”', '추가 비용', '있습니다.')}
{ex('“관리는요?”', '월 관리비', '따로입니다.')}
</section>
<section class="mind bk"><span class="dot"></span>
<p>싸게 해 준다고 해서 맡겼는데,</p><p>기능 하나 넣을 때마다 돈이 나가고,</p><p>결국 원하는 건 못 얻고,</p>
<p class="hit">이미 낸 돈이 아까워서<br>그냥 쓰고 계시지 않나요?</p></section>
<section class="still"><h2 class="h2">홈페이지는<br>있는데 일은<br>그대로입니다.</h2>
<ul><li><span class="num">01</span>예약은 전화로,</li><li><span class="num">02</span>주문은 카톡으로,</li><li><span class="num">03</span>정리는 엑셀로.</li></ul>
<p>홈페이지가 일을 덜어 주는 게 아니라, 그냥 간판으로만 있는 겁니다.</p></section>
<div class="cut"></div>
<section class="tpl"><h2 class="h2">저희는 템플릿을<br>쓰지 않습니다.</h2>
<p class="lead">대표님 가게가 일하는 방식을 먼저 듣고, 거기에 맞춰 디자인과 기능을 만듭니다.</p>
<ul><li><span class="num">01</span>예약이 들어오면 알림이 바로 오고,</li><li><span class="num">02</span>주문과 결제가 홈페이지에서 끝나고,</li><li><span class="num">03</span>손님 휴대폰 홈 화면에는 앱처럼 아이콘이 생깁니다.</li></ul>
<p class="note">(앱 설치 기능은 무료입니다.)</p></section>
<section class="zero bk"><h2 class="h2">그리고 한 번<br>만들면 끝입니다.</h2><span class="k">월 관리비</span><span class="n">$0</span>
<table><tr><td>웹 호스팅</td><td>무료</td></tr><tr><td>유지보수</td><td>무료</td></tr><tr><td>대표님이 직접 고칠 수 있는 관리자 기능</td><td></td></tr></table></section>
<section class="cases"><h2 class="h2">실제 제작 사례</h2><p class="lead">다양한 업종의 제작 사례는 아래에서 보세요.</p>{cases}</section>
<section class="ai bk"><div class="pad"><h2 class="h2">평범한 사진 한 장이<br>광고영상이 됩니다</h2><p>AI 광고영상도 함께 만듭니다.<br>제품 촬영 없이 사진 한 장으로 브랜드에 맞는 영상을 만듭니다.</p></div>
{pair('SOOM', '세럼', 'soom-before.jpg', 'soom-after-crop.jpg')}
<div class="cut"></div>
{pair('Pause Glow', '크림', 'glow-before.jpg', 'glow-after-crop.jpg')}</section>
<section class="end bk"><p class="q">“그건 안 돼요” 들으셨던 기능,<br>지금 카톡으로 보내 주세요.</p>
<h2><span class="w1">저희는</span><span class="w2">가능합니다<span class="p">.</span></span></h2>{sig}
<div class="ct"><div>www.pause8studio.com<br>카카오톡 ID: cosmic0809<br>전화·문자: 020 488 7198</div><img src="img/kakao-qr.png" alt=""></div>
<img class="lg" src="img/logo-cream.svg" alt="Pause Studio"></section>
<script>document.fonts.ready.then(()=>{{const c=[...document.querySelectorAll('.cut')].map(e=>Math.round(e.getBoundingClientRect().top+scrollY));
document.body.dataset.m=JSON.stringify({{h:document.documentElement.scrollHeight,cuts:c,ow:document.documentElement.scrollWidth}});}});</script>
</body></html>"""
(H / 'ad.html').write_text(HTML, encoding='utf8')
print('ok', len(HTML))
