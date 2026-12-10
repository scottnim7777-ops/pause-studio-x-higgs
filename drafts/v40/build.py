"""코리아포스트 광고 상세 v40 — 사람 사진(Higgsfield) 풀블리드 + 병녹색·리넨 + 세리프 대형 글자.
레퍼런스: 당근·토스(사람 사진 위 큰 문장), Casa Momo(풀블리드 사진), GDWEB·Awwwards 수상작.
실행: python build.py  → ad.html, 이어서 render.py"""
from pathlib import Path

H = Path(__file__).parent
sig = (H / 'sig.svg.txt').read_text(encoding='utf8')

CSS = """
@font-face{font-family:Hahmlet;src:url('../fonts/Hahmlet-VF.ttf');font-weight:100 900}
@font-face{font-family:Plex;src:url('../fonts/IBMPlexSansKR-Regular.ttf');font-weight:400}
@font-face{font-family:Plex;src:url('../fonts/IBMPlexSansKR-Medium.ttf');font-weight:500}
@font-face{font-family:Inst;src:url('../fonts/InstrumentSerif-Regular.ttf')}
:root{--lin:#E9E4D9;--grn:#16231E;--ink:#141412;--cr:#F1E9DA;--or:#E9552C;--mut:#6B675E;--edge:36px}
*{box-sizing:border-box;margin:0;padding:0}
body{width:750px;background:var(--lin);color:var(--ink);font-family:Plex,Hahmlet,sans-serif;font-size:34px;line-height:1.6;word-break:keep-all;-webkit-font-smoothing:antialiased}
.s{font-family:Hahmlet,serif}
.pad{padding-left:var(--edge);padding-right:var(--edge)}
.lbl{font-size:26px;letter-spacing:.12em;color:var(--mut)}

/* 1 훅: 사람 사진 풀블리드, 하단은 병녹색으로 녹아 다음 면과 이어짐 */
.hero{position:relative;height:1060px;background:url(img/night.jpg) 50% 12%/cover;color:var(--cr);overflow:hidden}
.hero::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,35,30,.0) 38%,rgba(22,35,30,.72) 62%,#16231E 92%)}
.hero .logo{position:absolute;left:var(--edge);top:44px;width:330px;z-index:2}
.hero h1{position:absolute;left:var(--edge);right:0;bottom:52px;z-index:2;font-weight:500}
.hero h1 .a{display:block;font-size:50px;line-height:1.2;letter-spacing:-.01em;margin-left:6px}
.hero h1 .b{display:block;font-size:330px;line-height:276px;font-weight:600;letter-spacing:-.045em;margin:6px 0 0 -8px;white-space:nowrap}
.hero h1 .c{display:block;font-size:118px;line-height:1.1;letter-spacing:-.03em;margin:10px 0 0 150px;white-space:nowrap}
.or{color:var(--or)}

/* 2 업체 대화: 지워지는 답변 */
.talk{background:var(--grn);color:var(--cr);padding:64px var(--edge) 110px}
.talk .q{font-size:28px;line-height:1.5;color:rgba(241,233,218,.7)}
.talk .ex{padding:46px 0 52px;border-top:1px solid rgba(241,233,218,.16)}
.talk .ex:first-child{border-top:0;padding-top:0}
.talk .a{margin-top:30px;font-size:90px;line-height:1.22;font-weight:500;letter-spacing:-.03em}
.talk .l{position:relative;display:inline-block;white-space:nowrap}
.talk .l::after{content:'';position:absolute;left:-14px;right:-10px;top:57%;height:10px;background:var(--or);transform:rotate(-1.6deg)}
.talk .ex:nth-child(2) .a{padding-left:54px}
.talk .ex:nth-child(3) .a{padding-left:108px}
.talk .oq{display:inline}

/* 3 속마음 */
.mind{padding:150px var(--edge) 150px}
.mind p{font-size:40px;line-height:1.75;font-weight:500;color:#76726A}
.mind p:nth-child(2){padding-left:56px}
.mind p:nth-child(3){padding-left:112px}
.mind .hit{margin-top:80px;font-size:56px;line-height:1.4;color:var(--ink);font-weight:500;letter-spacing:-.02em}
.dot{display:block;width:12px;height:12px;border-radius:50%;background:var(--or);margin-bottom:44px}

/* 4 일은 그대로 */
.still{padding:120px var(--edge) 130px}
.still h2{font-size:88px;line-height:1.16;font-weight:600;letter-spacing:-.035em}
.still ul{list-style:none;margin-top:70px}
.still li{border-top:1px solid #B9B3A6;padding:26px 0 30px;font-size:54px;line-height:1.3;font-weight:400;letter-spacing:-.03em}
.still li:last-child{border-bottom:1px solid #B9B3A6}
.still li:nth-child(2){padding-left:72px}
.still li:nth-child(3){padding-left:144px}
.still p{margin-top:64px;font-size:34px;color:#4B4840;max-width:520px;margin-left:auto}

/* 5 템플릿 */
.tpl{padding:20px var(--edge) 120px}
.h2{font-size:62px;line-height:1.2;font-weight:600;letter-spacing:-.03em}
.tpl .lead{margin-top:40px;font-size:36px;color:#3F3C36;max-width:560px}
.tpl ul{list-style:none;margin-top:64px;border-top:1px solid #B9B3A6}
.tpl li{padding:24px 0;border-bottom:1px solid #B9B3A6;font-size:35px;line-height:1.45}
.tpl .note{margin-top:30px;font-size:28px;color:var(--mut)}

/* 6 $0 */
.zero{padding:20px var(--edge) 110px}
.zero .k{margin-top:64px;display:inline-block;border-top:2px solid var(--or);padding-top:16px;font-size:26px;letter-spacing:.1em}
.zero .n{display:block;margin-top:34px;font:400 520px/430px Inst,serif;letter-spacing:-.02em;margin-left:-14px}
.zero table{width:100%;margin-top:70px;border-collapse:collapse;font-size:36px}
.zero td{padding:24px 0;border-top:1px solid #B9B3A6}
.zero td:last-child{text-align:right}
.zero tr:last-child td{border-bottom:1px solid #B9B3A6}

/* 7 제작 사례 */
.cases{padding:110px var(--edge) 100px}
.cases .lead{margin-top:24px;font-size:34px;color:#3F3C36}
.cases figure{margin-top:56px}
.cases figure:first-of-type{margin-top:64px}
.cases img{display:block;width:100%;height:340px;object-fit:cover;object-position:0 0}
.cases figcaption{display:flex;gap:26px;align-items:baseline;padding:18px 0 22px;border-bottom:1px solid #B9B3A6;font-size:36px;font-weight:500}
.cases figcaption i{font-style:normal;font-size:24px;letter-spacing:.1em;color:var(--mut);font-weight:400}

/* 8 AI 영상 비포/애프터 */
.ai{padding:100px 0 0}
.ai .pad p{margin-top:36px;font-size:35px;color:#3F3C36}
.ai .pr{margin-top:72px}
.ai .head{display:flex;justify-content:space-between;align-items:flex-end;padding:0 var(--edge) 28px}
.ai .head b{font-family:Hahmlet;font-size:44px;font-weight:500}
.ai .head small{display:block;font-size:26px;color:var(--mut);margin-top:6px}
.ai .bf{width:250px;text-align:right}
.ai .bf img{display:block;width:250px;height:188px;object-fit:cover}
.ai .bf span{display:block;margin-top:10px;font-size:24px;letter-spacing:.14em;color:var(--mut)}
.ai .af{display:block;width:750px;height:700px;object-fit:cover}
.ai .tag{padding:18px var(--edge) 0;font-size:26px;letter-spacing:.14em}
.ai .tag::before{content:'';display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--or);margin-right:14px}

/* 9 마무리 */
.end{margin-top:100px}
.end .ph{height:780px;background:url(img/smile.jpg) 50% 22%/cover}
.end .box{background:var(--grn);color:var(--cr);padding:76px var(--edge) 64px}
.end .q{font-size:32px;line-height:1.6;color:rgba(241,233,218,.82)}
.end h2{margin-top:44px;font-size:124px;line-height:1.1;font-weight:600;letter-spacing:-.04em;white-space:nowrap}
.end h2 .p{color:var(--or)}
.end .sig{display:block;width:260px;margin:30px 0 0 auto;color:var(--cr);fill:currentColor}
.end .ct{display:flex;justify-content:space-between;align-items:flex-end;margin-top:34px;padding-top:44px;border-top:1px solid rgba(241,233,218,.22)}
.end .ct div{font-size:38px;line-height:1.7}
.end .ct img{width:190px;height:190px;background:#fff;padding:8px}
.end .lg{display:block;width:150px;margin:56px 0 0 auto}
.cut{height:0}
"""

CASES = [('ref03-1920.jpg', '한식 다이닝'), ('ref02-1920.jpg', '홈메이드 케이크'), ('ref08-1920.jpg', '헤어 살롱'),
         ('chillenq-1920.jpg', '냉장·냉동 설비'), ('unframe-1920.jpg', '타투 스튜디오'), ('ref01-1920.jpg', '여행·유학원')]
cases = ''.join(f'<figure><img src="img/{f}" alt=""><figcaption><i>{i + 1:02d}</i>{n}</figcaption></figure>'
                for i, (f, n) in enumerate(CASES))


def ex(q, a1, a2=None):
    body = f'<span class="l"><span class="oq">“</span>{a1}</span>' + (f'<br><span class="l">{a2}”</span>' if a2 else '')
    if not a2:
        body = f'<span class="l"><span class="oq">“</span>{a1}”</span>'
    return f'<div class="ex"><p class="q">{q}</p><p class="a s">{body}</p></div>'


def pair(name, sub, before, after):
    return (f'<div class="pr"><div class="head"><div><b>{name}</b><small>{sub}</small></div>'
            f'<div class="bf"><img src="img/{before}" alt=""><span>BEFORE</span></div></div>'
            f'<img class="af" src="img/{after}" alt=""><div class="tag">AFTER · AI VIDEO</div></div>')


HTML = f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<section class="hero"><img class="logo" src="img/logo-cream.svg" alt="Pause Studio">
<h1 class="s"><span class="a">홈페이지 만들고</span><span class="b">후회</span><span class="c">하셨죠<span class="or">?</span></span></h1></section>
<section class="talk">
{ex('“예약 들어오면 카톡으로<br>알림 오게 해 주세요.”', '그건 안 돼요.', '템플릿이라서요.')}
{ex('“그럼 그 기능만 추가해 주세요.”', '추가 비용', '있습니다.')}
{ex('“관리는요?”', '월 관리비', '따로입니다.')}
</section>
<section class="mind"><span class="dot"></span>
<p>싸게 해 준다고 해서 맡겼는데,</p><p>기능 하나 넣을 때마다 돈이 나가고,</p><p>결국 원하는 건 못 얻고,</p>
<p class="hit s">이미 낸 돈이 아까워서<br>그냥 쓰고 계시지 않나요?</p></section>
<div class="cut"></div>
<section class="still"><h2 class="s">홈페이지는<br>있는데 일은<br>그대로입니다.</h2>
<ul class="s"><li>예약은 전화로,</li><li>주문은 카톡으로,</li><li>정리는 엑셀로.</li></ul>
<p>홈페이지가 일을 덜어 주는 게 아니라, 그냥 간판으로만 있는 겁니다.</p></section>
<section class="tpl"><h2 class="h2 s">저희는 템플릿을<br>쓰지 않습니다.</h2>
<p class="lead">대표님 가게가 일하는 방식을 먼저 듣고, 거기에 맞춰 디자인과 기능을 만듭니다.</p>
<ul><li>예약이 들어오면 알림이 바로 오고,</li><li>주문과 결제가 홈페이지에서 끝나고,</li><li>손님 휴대폰 홈 화면에는 앱처럼 아이콘이 생깁니다.</li></ul>
<p class="note">(앱 설치 기능은 무료입니다.)</p></section>
<section class="zero"><h2 class="h2 s">그리고 한 번<br>만들면 끝입니다.</h2><span class="k">월 관리비</span><span class="n">$0</span>
<table><tr><td>웹 호스팅</td><td>무료</td></tr><tr><td>유지보수</td><td>무료</td></tr><tr><td>대표님이 직접 고칠 수 있는 관리자 기능</td><td></td></tr></table></section>
<div class="cut"></div>
<section class="cases"><h2 class="h2 s">실제 제작 사례</h2><p class="lead">다양한 업종의 제작 사례는 아래에서 보세요.</p>{cases}</section>
<section class="ai"><div class="pad"><h2 class="h2 s">평범한 사진 한 장이<br>광고영상이 됩니다</h2><p>AI 광고영상도 함께 만듭니다.<br>제품 촬영 없이 사진 한 장으로 브랜드에 맞는 영상을 만듭니다.</p></div>
<div class="cut"></div>
{pair('SOOM', '세럼', 'soom-before.jpg', 'soom-poster.jpg')}
{pair('Pause Glow', '크림', 'glow-before.jpg', 'glow-poster.jpg')}</section>
<section class="end"><div class="ph"></div><div class="box">
<p class="q">“그건 안 돼요” 들으셨던 기능,<br>지금 카톡으로 보내 주세요.</p>
<h2 class="s">저희는<br>가능합니다<span class="p">.</span></h2>{sig.replace('class="sig"', 'class="sig"')}
<div class="ct"><div>www.pause8studio.com<br>카카오톡 ID: cosmic0809<br>전화·문자: 020 488 7198</div><img src="img/kakao-qr.png" alt=""></div>
<img class="lg" src="img/logo-cream.svg" alt="Pause Studio"></div></section>
<script>document.fonts.ready.then(()=>{{const c=[...document.querySelectorAll('.cut')].map(e=>Math.round(e.getBoundingClientRect().top+scrollY));
document.body.dataset.m=JSON.stringify({{h:document.documentElement.scrollHeight,cuts:c,ow:document.documentElement.scrollWidth}});}});</script>
</body></html>"""
(H / 'ad.html').write_text(HTML, encoding='utf8')
print('ok', len(HTML))
