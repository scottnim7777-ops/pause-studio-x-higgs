/**
 * 문구(src/content/ko.ts) → 페이지 본문 HTML
 * 검색엔진·JS 꺼진 환경에서도 내용이 그대로 보이도록 빌드 시점에 HTML로 만든다(scripts/render.ts).
 * 순서(2026-10-08 개편, 2026-12-06 한국어에 새 칸): 히어로 → 다시 만드는 이유 → 포트폴리오 → 앱 설치 → 업종별 전략 → WHY → 추천 대상
 *   → CHAPTER 01 웹사이트(비교 · 요금 · 관리비 $0 · 과정) → CHAPTER 02 AI 광고영상(샘플 · 요금·규격·추가 작업·과정)
 *   → 자주 묻는 질문(탭) → 마무리 선언 → 문의
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as KO from '../content/ko';
import { contentOf, type Content, type Lang } from '../content';
import media from '../content/media.json';
import { signatureOutline, signatureStrokes } from '../assets/signature';

/** 지금 만드는 페이지의 문구·언어(renderBody/renderHead가 정함). 한국어 '/' · 영어 '/en' */
let C: Content = KO;
let LANG: Lang = 'ko';
/** '{ref}' 같은 자리표시를 채움 */
const fill = (tpl: string, v: Record<string, string | number>) => tpl.replace(/\{(\w+)\}/g, (_m, k: string) => String(v[k] ?? ''));
const PUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public');
const exists = (p: string) => fs.existsSync(path.join(PUB, p));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** 문구 안의 '\n' = 의도한 줄바꿈 */
/**
 * 구절 단위 줄바꿈(2026-10-09 사용자: 모바일에서도 '웹사이트 제작부터 AI 영상 제작까지,' 뒤에서 줄이 바뀌는 게 보기 좋음):
 * 쉼표·마침표 뒤에서 나눈 구절을 inline-block으로 묶어, 줄 끝에 다 안 들어가면 구절째 다음 줄로 넘어가게. 괄호 안 쉼표는 나누지 않음
 */
const phr = (line: string) => {
  const len = (x: string) => x.replace(/\s/g, '').length;
  const parts: string[] = [];
  let depth = 0, cur = '';
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    cur += ch;
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if ((ch === ',' || ch === '.') && depth === 0 && line[i + 1] === ' ') {
      const rest = line.slice(i + 2);
      const nextItem = rest.split(/[,.]/)[0];
      // 쉼표는 구절이 충분히 길 때만(나열 '예약, 주문, 결제' · '디자인, 개발'은 나누지 않음). 마침표(문장 끝)는 언제나
      const clause = ch === '.' ? len(cur) >= 4 && len(rest) >= 4 : len(cur) >= 9 && len(nextItem) >= 7 && len(rest) >= 7;
      if (clause) { parts.push(cur); cur = ''; i++; }
    }
  }
  if (cur) parts.push(cur);
  return parts.length > 1 ? parts.map((x) => `<span class="cl">${esc(x)}</span>`).join(' ') : esc(line);
};
const nl = (s: string) => s.split('\n').map(phr).join('<br>');

const arrow = (cls = 'ar') => `<svg class="${cls}" viewBox="0 0 30 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M0 6h28.5M23.5 1l5 5-5 5"/></svg>`;
const smallArrow = `<svg viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 5h13M9 1l4 4-4 4"/></svg>`;
const bubble = `<svg class="kk" viewBox="0 0 20 19" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M10 1.5c4.97 0 9 3.13 9 7s-4.03 7-9 7c-.86 0-1.69-.09-2.47-.27L3.5 17.5l1.06-3.37C2.39 12.86 1 10.83 1 8.5c0-3.87 4.03-7 9-7z"/></svg>`;
const check = `<svg class="ck" viewBox="0 0 14 11" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 5.6 5 9.4 13 1.4"/></svg>`;
/** 제목 줄 나눔. ink = '후'를 말하는 줄(스크롤에 따라 외곽선에서 잉크로 채워짐: '현실로' · '광고가 됩니다.'), 그 앞 줄('전')은 외곽선으로 남음 */
const lines = (arr: string[], ink = -1) => arr.map((l, i) => `<span class="ln" style="--li:${i}"><span>${i === ink ? `<span class="ink" data-ink>${esc(l)}</span>` : ink > i ? `<span class="ol">${esc(l)}</span>` : esc(l)}</span></span>`).join('');
type Dim = [number, number];
const M = media as unknown as Record<string, Record<string, Dim>>;
/** 크기별 사진(media.json의 실제 픽셀 크기) → <picture> WebP + JPEG */
const img = (base: string, alt: string, sizes: string, cls = '', lazy = true) => {
  const m = M[base];
  if (!m) throw new Error(`media.json에 없는 사진: ${base} (python3 site/scripts/media.py 실행)`);
  const tags = Object.keys(m).sort((a, b) => m[a][0] - m[b][0]);
  const set = (ext: string) => tags.map((t) => `${base}-${t}.${ext} ${m[t][0]}w`).join(', ');
  const [w, h] = m[tags[tags.length - 1]];
  return `<picture><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img${cls ? ` class="${cls}"` : ''} src="${base}-${tags[0]}.jpg" srcset="${set('jpg')}" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy" decoding="async"' : ' decoding="async" fetchpriority="high"'}></picture>`;
};
const dim = (base: string, tag: string): Dim => M[base]?.[tag] ?? [1600, 900];
const big = (base: string): Dim => { const m = M[base]; if (!m) return [1600, 900]; const k = Object.keys(m).sort((a, b) => m[b][0] - m[a][0])[0]; return m[k]; };

/** 통화별 글(ko.ts Txt): 문자열은 그대로, { NZD, USD }는 두 표기를 모두 넣고 CSS가 방문자 통화 하나만 보여 준다(빈 글은 넣지 않음) */
const t = (x: KO.Txt) => typeof x === 'string' ? nl(x)
  : (['NZD', 'USD'] as const).filter((c) => x[c]).map((c) => `<span data-c="${c}">${nl(x[c])}</span>`).join('');
/** 가격 앞 통화 표시: 뉴질랜드 NZD $ · 그 외 USD $(2026-10-09 사용자 예시 NZD $1,990 · USD $1,990) */
const SYM: KO.Txt = KO.currencySymbol;
const isNum = (s: string) => /^\d/.test(s);
/** '1,990' → 통화 표시(작게) + 숫자 + 꼬리(부터, /월). 숫자가 아니면('맞춤 견적') 그대로 */
const priceHtml = (s: string, suffix = '') => isNum(s)
  ? `<span class="cur">${t(SYM)}</span>${esc(s)}${suffix ? `<small>${esc(suffix)}</small>` : ''}`
  : `<span class="txt">${esc(s)}</span>${suffix ? `<small>${esc(suffix)}</small>` : ''}`;
/** 서비스·요금 버튼 → 상담 창에서 종류·상품 미리 선택(ko.ts consultPreset) */
const preset = (key: string) => {
  const p = C.consultPreset[key];
  return p ? ` data-type="${esc(p.type)}"${p.field ? ` data-field="${esc(p.field)}" data-value="${esc(p.value || '')}"` : ''}` : '';
};

const consultBtn = (label: string, cls = 'btn btn-solid', key = '') =>
  `<a class="${cls}" href="#contact" data-consult${key ? preset(key) : ''}><span class="lb">${esc(label)}</span>${arrow()}</a>`;
const kakaoBtn = (cls = 'btn btn-line') =>
  `<a class="${cls}" href="${C.chat.url}" target="_blank" rel="noopener"><span class="lb">${bubble}${esc(C.cta.kakao)}</span>${arrow()}<span class="sr">${esc(C.ui.newWindow)}</span></a>`;
/** 자동 재생 영상의 재생·일시정지 버튼(움직임이 5초 넘게 이어지므로 멈출 수 있어야 함) */
/** 자동 재생 영상의 일시정지 버튼은 없음(2026-10-14 사용자: 정지 버튼 필요 없음, 영상은 항상 재생) */
const vctrl = () => '';

/* ───────── 언어 전환(한국어 '/' ↔ English '/en'): 직접 그린 원형 국기(윈도우는 국기 이모지를 글자로 보여 줌) ───────── */
const flagKR = `<svg class="flag" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="fkc"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#fkc)"><rect width="24" height="24" fill="#f4f1ea"/><circle cx="12" cy="12" r="5" fill="#0047A0"/><path d="M7 12a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><g stroke="#161616" stroke-width="1.1"><g transform="translate(4.6 4.6) rotate(-45)"><path d="M-2.3 -1.3h4.6M-2.3 0h4.6M-2.3 1.3h4.6"/></g><g transform="translate(19.4 4.6) rotate(45)"><path d="M-2.3 -1.3h4.6M-2.3 0h4.6M-2.3 1.3h4.6"/></g><g transform="translate(4.6 19.4) rotate(45)"><path d="M-2.3 -1.3h4.6M-2.3 0h4.6M-2.3 1.3h4.6"/></g><g transform="translate(19.4 19.4) rotate(-45)"><path d="M-2.3 -1.3h4.6M-2.3 0h4.6M-2.3 1.3h4.6"/></g></g></g></svg>`;
const flagUS = `<svg class="flag" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="fuc"><circle cx="12" cy="12" r="12"/></clipPath></defs><g clip-path="url(#fuc)"><rect width="24" height="24" fill="#f4f1ea"/>${[0, 2, 4, 6].map((i) => `<rect y="${(i * 24) / 7}" width="24" height="${24 / 7}" fill="#B22234"/>`).join('')}<rect width="12.5" height="13.7" fill="#3C3B6E"/><g fill="#f4f1ea">${[[3, 3], [6.5, 3], [10, 3], [4.7, 6], [8.2, 6], [3, 9], [6.5, 9], [10, 9], [4.7, 12], [8.2, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".75"/>`).join('')}</g></g></svg>`;
const LANGS = [{ code: 'ko', label: 'KO', name: '한국어', flag: flagKR, path: '/' }, { code: 'en', label: 'EN', name: 'English', flag: flagUS, path: '/en' }];
/** variant: 'hd' = PC 머리줄(두 칸 알약) · 'hd-m' = 휴대폰 머리줄(다른 언어 한 칸만) · 'mnav' = 휴대폰 메뉴(큰 두 칸) · 'ft' = 푸터(글자 링크).
 *  주소 끝(#섹션)은 스크립트(ui.ts initLang)가 지금 보는 곳으로 바꿔 줌 */
function langSwitch(variant: string, otherOnly = false) {
  const cur = LANGS.find((l) => l.code === LANG)!;
  const items = (otherOnly ? LANGS.filter((l) => l.code !== LANG) : LANGS).map((l) => {
    const on = l.code === LANG;
    return `<a class="lg-opt${on ? ' on' : ''}" href="${l.path}" lang="${l.code}" hreflang="${l.code}"${on ? ' aria-current="true"' : ''}>${l.flag}<span aria-hidden="true">${variant === 'ft' ? l.name : l.label}</span><span class="sr">${l.name}</span></a>`;
  });
  return `<nav class="lang lang-${variant}" aria-label="${esc(C.ui.switchLang)}" data-lang="${cur.code}">${items.join(variant === 'ft' ? '<i aria-hidden="true">·</i>' : '')}</nav>`;
}

function header() {
  const links = C.nav.map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join('');
  return `<a class="skip" href="#main">${esc(C.ui.skip)}</a>
<header class="hd" data-header>
  <div class="hd-in">
    <a class="hd-logo" href="#top" aria-label="${esc(C.ui.home)}" data-logo>${inlineLogo('hd-svg')}</a>
    <nav class="hd-nav" aria-label="${esc(C.ui.navMain)}">${links}${langSwitch('hd')}<a class="hd-cta" href="#contact">${esc(C.cta.header)}${smallArrow}</a></nav>
    ${langSwitch('hd-m')}
    <button class="hd-menu" type="button" aria-expanded="false" aria-controls="mnav" data-menu><span class="sr">${esc(C.ui.menu)}</span><i></i><i></i></button>
  </div>
</header>
<div class="mnav" id="mnav" hidden>
  <nav class="mnav-links" aria-label="${esc(C.ui.navMobile)}">${C.nav.map((n, i) => `<a href="${n.href}" style="--i:${i}">${esc(n.label)}</a>`).join('')}<a href="#contact" style="--i:${C.nav.length}">${esc(C.cta.header)}</a></nav>
  ${langSwitch('mnav')}
  <div class="ctas">${consultBtn(C.cta.consult)}${kakaoBtn()}</div>
</div>`;
}

/* ───────── 히어로: 작업물 벽 3줄 × 5개(반복을 위해 두 번) — 실제 고객 사이트 화면 ───────── */
const WALL = [
  ['ref01', 'ref03', 'ref11', 'ref07', 'ref13'],
  ['ref08', 'ref02', 'ref12', 'unframe', 'ref05'],
  ['ref14', 'ref04', 'ref15', 'ref06', 'ref10'],
];
const refNo = (i: number) => `Ref. ${String(i + 1).padStart(2, '0')}`;
const workIndex = (id: string) => C.work.items.findIndex((x) => x.id === id);
function wallCard(id: string) {
  const i = workIndex(id);
  const it = C.work.items[i];
  const b = `/media/work/${id}`;
  const [w, h] = dim(b, '880');
  const pic = `<picture><source type="image/webp" srcset="${b}-880.webp"><img src="${b}-880.jpg" alt="" width="${w}" height="${h}" decoding="async"></picture>`;
  const media = it.video && exists(`${b}.mp4`) ? `${pic}<video data-wall-video muted playsinline loop preload="none" data-src="${b}.mp4"></video>` : pic;
  return `<figure class="card"><div class="scr">${media}</div><figcaption>${refNo(i)}<i>${esc(it.category)}</i></figcaption></figure>`;
}
/** 포트폴리오 제목 '웹사이트입니다.'(11차 사용자: 글자 속 화면은 구림 → 다시): 브라우저 주소창 아래 로딩 막대처럼
 *  글 밑에 얇은 선이 빠르게 차오르다 잠깐 멈칫한 뒤 끝까지 차고, 그 순간 흐리던 글이 또렷해짐(약 1.2초, data-mark → .on) */
const realWord = (t: string) => `<span class="load" data-mark>${esc(t)}<i class="ld-bar" aria-hidden="true"></i></span>`;
function hero() {
  const rows = WALL.map((r, i) => `<div class="row r${i}"><div class="track">${[...r, ...r].map(wallCard).join('')}</div></div>`).join('');
  const h = C.hero;
  const svc = h.services.map((s) => `<li><a class="svc-link" href="${s.href}"><span class="ix">${s.index}</span><span class="nm">${esc(s.name)}${smallArrow}</span><span class="d1">${esc(s.lead)}</span><span class="d2">${esc(s.desc)}</span></a></li>`).join('');
  return `<section class="hero" id="top" aria-labelledby="hero-title" data-hero>
  <div class="hero-wall" aria-hidden="true"><div class="stage" data-stage><div class="plane" data-plane>${rows}</div><div class="veil"></div></div></div>
  <div class="hero-in">
    <p class="hero-eb"><span class="rule"></span>${esc(h.eyebrow)}</p>
    <h1 class="hero-title" id="hero-title"><span class="sr">${esc(h.titleLines.join(' '))}</span><span class="tt" aria-hidden="true" data-type-title><span class="l1">${esc(h.titleLinesMobile[0])}</span><span class="l2">${esc(h.titleLinesMobile[1])} </span>${h.titleLinesMobile[2] ? `<span class="l3">${esc(h.titleLinesMobile[2])}</span>` : '' /* 영어처럼 두 줄이면 셋째 줄을 비워 두지 않음(커서가 빈 줄에 서지 않게) */}</span></h1>
    <p class="hero-sub">${esc(h.sub[0])}${h.sub[1] ? `<br> ${esc(h.sub[1])}` : ''}</p>
    <div class="ctas">${consultBtn(C.cta.consult)}${kakaoBtn()}</div>
    <ul class="hero-svc" aria-label="${esc(C.ui.servicesAria)}">${svc}</ul>
  </div>
</section>`;
}

/* ───────── 포트폴리오: 같은 크기 칸, 화면은 자르지 않고(흐린 같은 화면 위에 띄움), 영상은 늘 반복 재생 ───────── */
function work() {
  const w = C.work;
  const items = w.items.map((it, i) => {
    const b = `/media/work/${it.id}`;
    const [iw, ih] = big(b);
    const hasVid = it.video && exists(`${b}.mp4`);
    const vid = hasVid ? `<video class="wk-vid" muted playsinline loop preload="none" data-loop data-src="${b}.mp4" width="${iw}" height="${ih}" aria-hidden="true"></video>` : '';
    // 칸 = 화면 비율 그대로(--ar). 한 줄의 높이를 맞춰 폭을 꽉 채우고(자르지 않음), 모바일은 한 칸씩 크게(아주 긴 세로 화면만 --arm으로 높이 제한)
    // 세로로 긴 화면(택시 앱 0.69)은 칸 폭이 너무 좁아지지 않게 칸 비율만 1.25까지(사진은 잘리지 않고 칸 안에 그대로)
    const ar = iw / ih;
    return `<li class="wk rv" style="--d:${(i % 4) * 0.06}s;--ar:${Math.max(ar, 1.25).toFixed(4)};--arm:${Math.max(ar, 1).toFixed(4)}"><button class="wk-btn" type="button" data-work="${i}" aria-label="${esc(fill(C.ui.workOpen, { ref: refNo(i), cat: it.category }))}">
      <span class="wk-media">${img(b, fill(C.ui.workShot, { ref: refNo(i), cat: it.category }), '(max-width: 767px) 92vw, (max-width: 1279px) 48vw, 36vw', 'wk-img')}${vid}</span>
      <span class="wk-cap"><span class="wk-ref">${refNo(i)}</span><span class="wk-cat">${esc(it.category)}</span>${arrow()}</span>
    </button></li>`;
  }).join('');
  const next = `<li class="wk-next rv"><a class="wk-next-in" href="#contact" data-consult><span class="kicker">${esc(w.next.kicker)}</span><strong>${nl(w.next.title)}</strong><span class="btn-text">${esc(C.cta.free)}${arrow()}</span></a></li>`;
  const data = JSON.stringify(w.items.map((it, i) => {
    const b = `/media/work/${it.id}`;
    const [iw, ih] = dim(b, '1920');
    return { ref: refNo(i), category: it.category, image: `${b}-1920`, w: iw, h: ih, video: it.video && exists(`${b}.mp4`) ? `${b}.mp4` : '' };
  }));
  return `<section class="sec sec-dark work" id="work" aria-labelledby="work-title">
  <div class="wrap">
    <header class="sec-head work-head"><p class="eyebrow rv">${esc(w.eyebrow)}</p><h2 class="h2 rv" id="work-title">${lines(w.title).replace(`>${esc(w.title[1])}<`, `>${realWord(w.title[1])}<`)}</h2><p class="lead rv" style="--d:.1s">${nl(w.lead)}</p></header>
    <ul class="work-grid" data-work-grid>${items}${next}</ul>
  </div>
  <script type="application/json" id="work-data">${data.replace(/</g, '\\u003c')}</script>
</section>`;
}

function lightbox() {
  return `<dialog class="lightbox" id="lightbox" aria-label="${esc(C.ui.lightbox)}">
  <div class="lb-in">
    <div class="lb-top"><span data-lb-count>01 / ${String(C.work.items.length).padStart(2, '0')}</span><button class="lb-close" type="button" data-lb-close><span>${esc(C.ui.lbClose)}</span><i aria-hidden="true"></i></button></div>
    <div class="lb-fig" data-lb-fig></div>
    <div class="lb-bot"><p class="lb-cap" data-lb-cap></p><div class="lb-nav"><button class="prev" type="button" data-lb-prev aria-label="${esc(C.ui.lbPrev)}">${arrow('')}</button><button class="next" type="button" data-lb-next aria-label="${esc(C.ui.lbNext)}">${arrow('')}</button></div></div>
  </div>
</dialog>`;
}

/** 대표 서명(획 순서대로 그려짐). id = 마스크 이름(한 페이지에 두 번 쓰므로 달라야 함), auto = 보이면 스스로 그리기 시작(아니면 다른 코드가 .go를 붙임) */
function signature(id = 'sigm', auto = true) {
  const strokes = signatureStrokes.map((s) => `<path class="st" d="${s.d}" style="--l:${s.l}px;--dur:${s.dur}ms;--off:${s.off}ms;--e:${s.e}"/>`).join('');
  return `<svg class="sig" viewBox="0 0 1363 432" role="img" aria-label="${esc(C.ui.signAria)}"${auto ? ' data-sign' : ''}><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1363" height="432">${strokes}</mask></defs><path d="${signatureOutline}" fill="currentColor" fill-rule="evenodd" mask="url(#${id})"/></svg>`;
}

/** 'WHY PAUSE?' 글자마다 순서(--k). 물음표(.q)는 잠깐 쉬었다가 마지막에 */
const whyLetters = (t: string) => [...t].map((ch, k) => ch === ' ' ? '<i class="sp"></i>' : `<i${ch === '?' ? ' class="q"' : ''} style="--k:${k}">${esc(ch)}</i>`).join('');

function why() {
  const w = C.why;
  const pillars = w.pillars.map((p, i) => `<li class="rv" style="--d:${(i % 3) * 0.1}s;--i:${i % 3}"><span class="idx"><b>0${i + 1}</b></span><h3 class="h3">${esc(p.title)}</h3><p>${esc(p.desc)}</p></li>`).join('');
  return `<section class="sec sec-paper why" id="why" aria-labelledby="why-title">
  <div class="wrap why-grid">
    <header><p class="eyebrow rv">${esc(w.eyebrow)}</p><h2 class="why-title rv" id="why-title"><span class="sr">${esc(w.title)}</span><span class="wy" aria-hidden="true" data-why>${whyLetters(w.title)}</span></h2></header>
    <div class="letter">${w.letter.map((p, i) => `<p class="rv" style="--d:${i * 0.08}s">${esc(p)}</p>`).join('')}
      <div class="sign rv">${signature()}<span>${esc(w.signatureLabel)}</span></div>
    </div>
  </div>
  <div class="wrap"><ul class="pillars" data-steps>${pillars}</ul></div>
</section>`;
}

function who() {
  const w = C.who;
  const items = w.items.map((x, i) => `<li class="rv" style="--d:${(i % 3) * 0.06}s"><span class="idx">${String(i + 1).padStart(2, '0')}</span><p>${esc(x)}</p></li>`).join('');
  return `<section class="sec sec-paper who" id="who" aria-labelledby="who-title">
  <div class="wrap who-grid">
    <header class="sec-head"><p class="eyebrow rv">${esc(w.eyebrow)}</p><h2 class="h2 rv" id="who-title">${lines(w.title)}</h2><p class="lead rv" style="--d:.1s">${nl(w.lead)}</p></header>
    <ol class="who-list" data-steps="0.88" data-stagger>${items}</ol>
  </div>
</section>`;
}

/** 문단 안의 한 구절을 굵게 + 보이면 크림색 형광펜(2026-10-09 사용자: '관리비/유지보수 비용 제로' 강조). 구절이 없으면 빌드를 멈춤 */
const inkPhrase = (html: string, em?: string, cls = 'mark', delay?: string) => {
  if (!em) return html;
  const k = esc(em);
  if (!html.includes(k)) throw new Error(`강조할 구절을 찾지 못함: ${em}`);
  const style = delay ? ` style="--md:${delay}s"` : '';
  return html.replace(k, `<strong class="${cls}" data-mark${style}>${k}</strong>`);
};

/** 웹사이트 장 큰 글(11차 사용자: 웹사이트 제작이니 코드 같은 애니메이션으로 등장): 화면에 들어오면 위에 <h2>가 쳐지고,
 *  글자 자리마다 코드 기호(< / { } ; = 0 1)가 빠르게 바뀌다가 왼쪽부터 한 자씩 진짜 글자로 맞춰지고, 끝에 </h2>가 닫힘 → 코드 표시는 사라짐.
 *  글자 폭은 진짜 글자가 미리 잡아 두어 흔들리지 않음. 바꾸는 일은 ui.ts initDecode. 움직임 줄이기·JS 없음이면 완성된 글만 */
const decodeWord = (w: string) => `<span class="cd" data-mark data-decode><i class="cd-tag o">&lt;h2&gt;</i>${[...w].map((ch, i) => `<span class="cd-c" style="--i:${i}"><span class="cd-l">${esc(ch)}</span><i class="cd-g"></i></span>`).join('')}<i class="cd-tag c">&lt;/h2&gt;</i></span>`;

/* ───────── 장 첫 화면: 아주 큰 영문 단어가 스크롤에 따라 옆으로 천천히 흐름 ───────── */
function chapter(key: 'website' | 'video') {
  const c = C.chapters[key];
  return `<section class="chapter ch-${key}" id="${key}" aria-labelledby="ch-${key}" data-scrub>
  <div class="wrap">
    <p class="ch-index rv">${esc(c.index)}</p>
    <h2 class="ch-word rv" id="ch-${key}"><span class="sr">${esc(c.ko)}</span><span class="ch-move" aria-hidden="true">${key === 'video' ? `<span class="shot" data-mark><span class="sh-w">${esc(c.word)}</span><i class="sh-vf"></i><i class="sh-cur"></i><i class="sh-flash"></i><i class="sh-rec">REC</i></span>` : decodeWord(c.word)}</span></h2>
    <div class="ch-foot"><p class="ch-ko rv" aria-hidden="true">${esc(c.ko)}</p><p class="ch-lead rv" style="--d:.1s">${inkPhrase(nl(c.lead), c.em, key === 'video' ? 'dev' : 'mark')}</p></div>
  </div>
</section>`;
}

/* ───────── 비교: BEFORE(흔한 템플릿 예시 화면)를 손잡이로 밀어 AFTER(실제 사이트 녹화)와 비교 ───────── */
function mock(m: KO.CompareCase['mock']) {
  const b = m.image;
  const has = exists(`${b}-880.jpg`);
  const pic = has ? `<picture><source type="image/webp" srcset="${b}-880.webp"><img src="${b}-880.jpg" alt="" loading="lazy" decoding="async"></picture>` : '';
  // 사진 주소는 사용자 지정 속성(--img) 대신 칸마다 직접 넣는다: 상대 주소일 때(미리보기 묶음) 일부 브라우저가
  // var() 안의 주소를 CSS 파일 위치 기준으로 풀어 사진이 빠지기 때문
  const thumb = has ? ` style="background-image:url(${b}-880.jpg)"` : '';
  return `<div class="mock" style="--acc:${m.accent}" aria-hidden="true">
    <div class="m-bar"><b>${esc(m.brand)}</b><span class="m-nav">${m.nav.map((n, i) => `<i${i === 0 ? ' class="on"' : ''}>${esc(n)}</i>`).join('')}</span><span class="m-btn">${esc(m.btn)}</span></div>
    <div class="m-hero">${pic}<div class="m-copy"><span class="m-h">${esc(m.title)}</span><span class="m-p">${esc(m.sub)}</span><span class="m-cta">${esc(m.btn)}</span></div></div>
    <div class="m-sec"><span class="m-st">Our Services</span><span class="m-cards">${m.cards.map(([t, d, im]) => `<span class="m-card"><span class="m-thumb"${im && exists(`${im}.jpg`) ? ` style="background-image:url(${im}.jpg)"` : thumb}></span><b>${esc(t)}</b><span>${esc(d)}</span></span>`).join('')}</span></div>
  </div>`;
}
/** 비교 제목(11차 사용자: 효과도 없고 배치도 구림 → 다시): 화면 폭 한 줄에 '흔한 템플릿'(평범한 시스템 글꼴, 흐림) ──── VS ──── '맞춤 디자인'(굵은 제목 글꼴).
 *  들어오면 왼쪽 말이 먼저 놓이고, 가운데 선이 왼쪽에서 오른쪽으로 그어지며 VS가 서고, 오른쪽 말이 선 끝에서 밀려 나오듯 등장(약 1.4초). 휴대폰은 위아래로 */
const cmpTitle = ([ord, art]: string[]) => `<span class="ord">${esc(ord)}</span> <span class="cmp-mid" aria-hidden="true"><i></i><b>VS</b><i></i></span><span class="sr"> VS </span> <span class="art"><span>${esc(art)}</span></span>`;

function compare() {
  const c = C.compare;
  const cases = c.cases.map((cs, i) => {
    const [vw, vh] = dim(cs.media, '880');
    const [bw, bh] = big(cs.media);
    return `<figure class="cmp-case rv"${i ? ' style="--d:.08s"' : ''}>
    <div class="cmp-frame" style="--ar:${bw}/${bh}" data-cmp>
      <div class="cmp-after"><video muted playsinline loop preload="none" data-auto data-src="${cs.media}.mp4" poster="${cs.media}-880.jpg" width="${vw}" height="${vh}" aria-label="${esc(fill(C.ui.compareVideo, { label: cs.label }))}"></video></div>
      <div class="cmp-before">${mock(cs.mock)}</div>
      <span class="cmp-tag b" aria-hidden="true">${esc(c.before)}</span><span class="cmp-tag a" aria-hidden="true">${esc(c.after)}</span>
      <span class="cmp-handle" aria-hidden="true"><i>${smallArrow}${smallArrow}</i></span>
      <input class="cmp-range" type="range" min="0" max="100" value="50" step="1" aria-label="${esc(`${c.handle} · ${cs.label}`)}">
      ${vctrl()}
    </div>
    <figcaption class="cmp-cap"><span class="b"><span class="sr">${esc(c.before)}: </span>${esc(c.beforeSub)}</span><span class="cat">${esc(cs.label)}</span><span class="a"><span class="sr">${esc(c.after)}: </span>${esc(c.afterSub)}</span></figcaption>
  </figure>`;
  }).join('');
  return `<section class="sec sec-paper compare" id="compare" aria-labelledby="compare-title">
  <div class="wrap">
    <div class="cmp-head"><p class="eyebrow rv">${esc(c.eyebrow)}</p><h2 class="cmp-title" id="compare-title" data-mark>${cmpTitle(c.title)}</h2><p class="lead rv">${nl(c.lead)}</p></div>
    ${cases}
  </div>
</section>`;
}

/* ───────── 웹사이트 요금: STARTER · BUSINESS · ENTERPRISE(견적서), 그 플랜만의 기능은 위에 크게(+), 다른 플랜과 같은 기능은 체크 목록으로 또렷하게 ───────── */
function planCard(pl: KO.Plan, i: number) {
  const p = C.pricing;
  const adds = pl.base
    ? `<p class="pl-lab add"><span class="plus" aria-hidden="true">+</span>${esc(pl.addsTitle)}</p><ul class="adds">${pl.adds.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
    : `<p class="pl-lab">${esc(pl.addsTitle)}</p><ul class="chk">${pl.adds.map((x) => `<li>${check}${esc(x)}</li>`).join('')}</ul>`;
  const base = pl.base ? `<div class="pl-base"><p class="pl-lab">${esc(p.baseLabel)}</p><ul class="chk">${pl.base.map((x) => `<li>${check}${esc(x)}</li>`).join('')}</ul></div>` : '';
  return `<article class="plan${pl.featured ? ' featured' : ''} rv" style="--d:${i * 0.08}s" aria-labelledby="plan-${pl.key}">
      ${pl.featured ? `<span class="badge">${esc(p.featuredBadge)}</span>` : ''}<h3 class="plan-name" id="plan-${pl.key}">${esc(pl.name)}</h3><p class="type">${esc(pl.type)}</p>
      <p class="price">${priceHtml(pl.price, pl.suffix)}</p>
      <p class="pl-target"><span>${esc(p.targetLabel)}</span>${nl(pl.target)}</p>
      <div class="pl-body">${adds}${base}</div>
      ${consultBtn(C.cta.free, 'btn btn-solid', pl.key)}
    </article>`;
}
function pricingSec() {
  const p = C.pricing;
  const free = p.free.map((x, i) => `<li><span class="idx">${String(i + 1).padStart(2, '0')}</span><b>${esc(x.title)}</b>${x.note ? `<span class="n">${esc(x.note)}</span>` : ''}</li>`).join('');
  const notes = p.notes.map((n) => `<li>${t(n)}</li>`).join('');
  return `<section class="sec sec-dark pricing" id="pricing" aria-labelledby="pricing-title">
  <div class="wrap">
    <header class="sec-head"><p class="eyebrow rv"><span>${esc(p.eyebrow)}<span class="ko"> · ${esc(p.title)}</span></span></p><h2 class="h2 price-hook rv" id="pricing-title">${lines(p.banner).replace(esc(p.cut[0] + p.cut[1]), `<span class="nobr"><span class="gone" data-sp data-dur="2000"><span class="g-t">${esc(p.cut[0])}</span><span class="g-b" aria-hidden="true">${esc(p.cut[0])}</span></span>${esc(p.cut[1])}</span>`)}</h2><p class="lead rv" style="--d:.12s">${nl(p.bannerLead)}</p><p class="currency rv" style="--d:.15s">${t(C.currencyChip)}</p></header>
    <div class="plans">${p.plans.map(planCard).join('')}</div>
    <div class="free-band rv"><h3 class="fb-title">${esc(p.freeTitle[0])} <br>${esc(p.freeTitle[1])}</h3><ul>${free}</ul></div>
    <div class="pnotes rv"><h3 class="pnotes-title">${esc(p.notesTitle)}</h3><ol>${notes}</ol></div>
  </div>
</section>`;
}

/* ───────── 관리비 $0 + 총비용 계산기 ───────── */
/** 머리줄과 같은 회사 로고를 글 속에 그대로(그려지는 움직임을 위해 인라인) — 링·작은 원·글자에 이름을 붙임 */
function inlineLogo(cls: string) {
  const src = fs.readFileSync(path.join(PUB, 'brand/logo-cream.svg'), 'utf8');
  // 글씨 'Pause Studio'는 한 덩어리 패스 → 글자마다 나눠(속 구멍·i의 점은 그 글자에) 한 자씩 움직일 수 있게. 바닥선 아래는 잘라 둠(글자가 바닥에서 올라옴)
  return src
    .replace(/<svg [^>]*?viewBox="([^"]+)"[^>]*>/, (_m, vb) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">`)
    .replace(/<title>.*?<\/title>/, '')
    .replace(/ps-ring-cut/g, `${cls}-cut`)
    .replace('</defs>', `<clipPath id="${cls}-base"><rect x="80" y="300" width="1540" height="292"/></clipPath></defs>`)
    .replace(/<ellipse /g, '<ellipse pathLength="100" ')
    .replace(/<circle /, '<circle class="lg-dot" ')
    .replace(/<path ([^>]*?)d="([^"]+)"\s*\/>/, (_m, attrs: string, d: string) => `<g class="lg-word" ${attrs.trim()} clip-path="url(#${cls}-base)">${splitLetters(d).map((g, i) => `<path class="lg-l" style="--i:${i}" d="${g}"/>`).join('')}</g>`);
}

/** 패스(M/m·l·c·z만 쓰는 로고 글씨)를 하위 패스로 나눠 절대 시작점으로 고친 뒤, 가로 범위가 다른 하위 패스 안에 드는 것(구멍·점)을 그 글자에 묶어 왼쪽부터 돌려줌 */
function splitLetters(d: string): string[] {
  const tk = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) ?? [];
  type Sub = { d: string; x0: number; x1: number };
  const subs: Sub[] = [];
  const N: Record<string, number> = { m: 2, l: 2, c: 6, z: 0 };
  let cx = 0, cy = 0, sx = 0, sy = 0, cmd = '', i = 0;
  let cur: Sub | null = null;
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const lo = cmd.toLowerCase(), rel = cmd === lo;
    if (!(lo in N) || (!cur && lo !== 'm')) throw new Error(`로고 패스를 나누지 못함: ${cmd}`);
    if (lo === 'z') { cur!.d += 'z'; cx = sx; cy = sy; cmd = ''; continue; }
    const a = tk.slice(i, i + N[lo]).map(Number); i += N[lo];
    if (lo === 'm') {
      cx = rel ? cx + a[0] : a[0]; cy = rel ? cy + a[1] : a[1]; sx = cx; sy = cy;
      cur = { d: `M${cx.toFixed(2)},${cy.toFixed(2)}`, x0: cx, x1: cx }; subs.push(cur);
      cmd = rel ? 'l' : 'L';
      continue;
    }
    const s: Sub = cur!;
    s.d += `${cmd}${a.join(',')}`;
    for (let k = 0; k < a.length; k += 2) { const x = rel ? cx + a[k] : a[k]; s.x0 = Math.min(s.x0, x); s.x1 = Math.max(s.x1, x); }
    cx = rel ? cx + a[a.length - 2] : a[a.length - 2]; cy = rel ? cy + a[a.length - 1] : a[a.length - 1];
  }
  const owner = subs.map((s, k) => subs.findIndex((o, j) => j !== k && o.x1 - o.x0 > s.x1 - s.x0 && s.x0 >= o.x0 - 4 && s.x1 <= o.x1 + 4));
  return subs.map((s, k) => ({ s, k })).filter(({ k }) => owner[k] < 0)
    .map(({ s, k }) => ({ x: s.x0, d: s.d + subs.filter((_, j) => owner[j] === k).map((o) => o.d).join('') }))
    .sort((p, q) => p.x - q.x).map((g) => g.d);
}


/** 큰 $0: 빌드 결과는 마지막 모습($0, 홀쭉). JS가 예시 금액에서 세어 내려가는 움직임을 붙인다(ui.ts initLedger) */
function ledger() {
  const l = C.fee.ledger;
  return `<figure class="ledger rv" style="--d:.15s" role="img" aria-label="${esc(l.aria)}" data-ledger data-from="${l.from}">
        <div class="ledger-head" aria-hidden="true"><span>${esc(l.head[0])}</span><span>${esc(l.head[1])}</span></div>
        <p class="ledger-cap" aria-hidden="true"><span class="from"><b class="cf-a">${esc(l.capFrom)}</b><b class="cf-b">${esc(l.capFrom)}</b></span><span class="to">${inlineLogo('cap-logo')}<b>${esc(l.capTo.replace(/^PAUSE Studio\s*/, ''))}</b></span></p>
        <p class="ledger-zero" aria-hidden="true"><span class="ld-fig"><span class="cur">$</span><b data-ledger-num>0</b></span><i class="ld-belt"></i></p>
        <ol class="ledger-months" aria-hidden="true">${l.months.map((m, i) => `<li style="--i:${i}"><span>${m}</span><b>$0</b></li>`).join('')}</ol>
        <p class="ledger-total" aria-hidden="true"><span>${esc(l.totalLabel)}</span><b>$0</b></p>
      </figure>`;
}
/** 입력칸의 연필 표시 */
/** 계산기: 왼쪽(타사 견적, 직접 입력) VS 오른쪽(PAUSE Studio, 상품 선택) — 휴대폰에서도 두 칸이 분명히 구분되게 */
function calc() {
  const c = C.fee.calc;
  const money = (n: number) => `${t(SYM)}${n.toLocaleString('en-US')}`;
  const def = c.plans[0];
  const plans = c.plans.map((pl, i) => `<label class="cp"><input type="radio" name="calcPlan" value="${pl.price}" data-suffix="${esc(pl.suffix || '')}"${i === 0 ? ' checked' : ''}><span>${esc(pl.label)}</span></label>`).join('');
  // 기본값으로 미리 계산해 둠(JS가 없어도 같은 결과): 타사 = 초기 제작비 + 월 관리비 × 12 × 기간
  const d = c.defaults;
  const other0 = d.setup + d.monthly * 12 * d.years, pause0 = def.price, max0 = Math.max(other0, pause0, 1);
  const save0 = Math.max(0, other0 - pause0);
  const unitOf = (n: number) => (n === 1 ? c.unitOne : c.unit);
  const saveLabelFor = (y: number) => c.saveLabel.replace('{n}', `${y}${unitOf(y)}`);
  return `<div class="calc rv" data-calc>
      <div class="calc-intro"><h3 class="h3">${esc(c.title)}</h3><p class="calc-lead">${nl(c.lead)}</p></div>
      <div class="calc-form">
        <div class="calc-vs">
          <fieldset class="calc-side other"><legend><span class="side-tag">${esc(c.otherLabel)}</span><span class="side-hint">${esc(c.inputHint)}</span></legend>
            <label>${esc(c.setupLabel)}<span class="money"><span class="sym">${t(SYM)}</span><i class="caret" aria-hidden="true"></i><input type="text" inputmode="numeric" autocomplete="off" placeholder="${esc(c.placeholder)}" value="${d.setup.toLocaleString('en-US')}" data-c="setup" aria-label="${esc(c.otherLabel)} ${esc(c.setupLabel)}"></span></label>
            <label>${esc(c.monthlyLabel)}<span class="money"><span class="sym">${t(SYM)}</span><i class="caret" aria-hidden="true"></i><input type="text" inputmode="numeric" autocomplete="off" placeholder="${esc(c.placeholder)}" value="${d.monthly.toLocaleString('en-US')}" data-c="monthly" aria-label="${esc(c.otherLabel)} ${esc(c.monthlyLabel)}"></span></label>
          </fieldset>
          <span class="vs" aria-hidden="true">${esc(c.vs)}</span>
          <fieldset class="calc-side pause"><legend><img src="/brand/logo-cream.svg" alt="${esc(c.pauseLabel)}" width="204" height="103"></legend>
            <div class="calc-plans" role="radiogroup" aria-label="${esc(c.pauseLabel)} ${esc(c.planLabel)}">${plans}</div>
            <p class="calc-row"><span>${esc(c.setupLabel)}</span><b class="fixed" data-o="setup">${money(def.price)}</b></p>
            <p class="calc-row"><span>${esc(c.monthlyLabel)}</span><b class="fixed">${money(0)}</b></p>
          </fieldset>
        </div>
        <label class="calc-years"><span>${esc(c.yearsLabel)}</span><input type="range" min="1" max="10" step="1" value="${d.years}" data-c="years"><output data-o="years">${d.years}${esc(c.unit)}</output></label>
        <div class="calc-out">
          <p class="other"><span>${esc(c.otherLabel)} ${esc(c.totalLabel)}</span><strong data-o="other">${money(other0)}</strong><i class="bar" data-bar="other" style="--w:${(other0 / max0).toFixed(4)}"></i></p>
          <p class="pause"><span>${esc(c.pauseLabel)} ${esc(c.totalLabel)}</span><strong data-o="pause">${money(pause0)}</strong><i class="bar" data-bar="pause" style="--w:${(pause0 / max0).toFixed(4)}"></i></p>
        </div>
        <p class="calc-save" data-save${save0 > 0 ? '' : ' hidden'}><span data-save-label="${esc(c.saveLabel)}">${esc(saveLabelFor(d.years))}</span><strong data-o="save">${money(save0)}</strong></p>
        <p class="sr" aria-live="polite" data-calc-live></p>
        <p class="calc-note">${esc(c.note)}</p>
      </div>
    </div>`;
}
function fee() {
  const f = C.fee;
  const extra = f.extra.map((x) => `<li><b>${esc(x.title)}</b><span>${esc(x.desc)}</span></li>`).join('');
  return `<section class="sec sec-black fee" id="fee" aria-labelledby="fee-title">
  <div class="wrap">
    <div class="fee-top">
      <header class="sec-head" style="margin:0"><p class="eyebrow rv">${esc(f.eyebrow)}</p><h2 class="h2 fee-title rv" id="fee-title">${lines(f.title).replace('$0', '<span class="z0">$0</span>').replace(esc(f.cut), `<span class="gone" data-sp data-dur="2000"><span class="g-t">${esc(f.cut)}</span><span class="g-b" aria-hidden="true">${esc(f.cut)}</span></span>`)}</h2><p class="lead rv" style="--d:.1s">${nl(f.lead)}</p></header>
      ${ledger()}
    </div>
    <div class="fee-lists">
      <div class="fl-free rv"><h3>${esc(f.freeTitle)}</h3><ul class="chk">${f.free.map((x) => `<li>${check}${esc(x)}</li>`).join('')}</ul></div>
      <div class="fl-extra rv" style="--d:.1s"><h3>${esc(f.extraTitle)}</h3><ul>${extra}</ul></div>
    </div>
    <div class="fee-notes">${f.notes.map((n) => `<p class="rv">${nl(n)}</p>`).join('')}</div>
    ${calc()}
  </div>
</section>`;
}

function processSec() {
  const p = C.process;
  const steps = p.steps.map((s, i) => `<li class="rv" style="--d:${i * 0.08}s;--i:${i}"><span class="idx">${s.id}</span><h3 class="h3">${esc(s.title)}</h3><p class="hl">${esc(s.highlight)}</p><p class="d">${esc(s.desc)}</p></li>`).join('');
  return `<section class="sec sec-paper process" id="process" aria-labelledby="process-title">
  <div class="wrap">
    <header class="sec-head"><p class="eyebrow rv">${esc(p.eyebrow)}</p><h2 class="h2 rv" id="process-title">${lines(p.title, 1)}</h2><p class="lead rv" style="--d:.1s">${nl(p.subtitle)}</p></header>
    <ol class="steps" data-timeline>${steps}</ol>
  </div>
</section>`;
}

/* ───────── AI 광고영상 샘플: BEFORE 사진 → AFTER 광고영상, 아래 탭으로 넘김 ───────── */
function film() {
  const f = C.film;
  const ready = f.samples.filter((s) => exists(s.video) && exists(s.before));
  const panels = ready.map((s, i) => `<div class="fs-panel" id="fs-${s.key}" role="tabpanel" aria-labelledby="fs-tab-${s.key}" data-fs-panel${i ? ' hidden' : ''}>
      <figure class="fs-before"><div class="media"><img src="${s.before}" alt="${esc(s.beforeAlt)}" loading="lazy" decoding="async" width="1200" height="900"></div><figcaption><b>${esc(f.before)}</b>${esc(f.beforeSub)}</figcaption></figure>
      <svg class="fs-arrow" viewBox="0 0 60 14" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M0 7h58M52 1l6 6-6 6"/></svg>
      <figure class="fs-after"><div class="media"><video muted playsinline loop preload="none" data-auto data-fs-video data-src="${s.video}" poster="${s.poster}" width="1280" height="720" aria-label="${esc(`${s.brand} ${s.type}: ${s.videoLabel}`)}"></video>${vctrl()}</div><figcaption><b>${esc(f.after)}</b>${esc(s.type)}<span class="brand">${esc(s.brand)} · ${esc(s.industry)}</span></figcaption></figure>
    </div>`).join('');
  const tabs = ready.map((s, i) => `<button class="fs-tab" type="button" role="tab" id="fs-tab-${s.key}" aria-controls="fs-${s.key}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''} data-fs-tab="${i}"><span class="idx">${String(i + 1).padStart(2, '0')}</span><b>${esc(s.brand)}</b><span class="d">${esc(s.industry)} · ${esc(s.type)}</span><i class="bar" aria-hidden="true"></i></button>`).join('');
  return `<section class="sec sec-black film" id="film" aria-labelledby="film-title">
  <div class="wrap">
    <div class="film-grid"><header class="sec-head" style="margin:0"><p class="eyebrow rv">${esc(f.eyebrow)}</p><h2 class="h2 rv" id="film-title">${lines(f.title, 1)}</h2></header><p class="lead rv" style="--d:.1s">${nl(f.lead)}</p></div>
    <div class="fs rv" data-fs>
      <div class="fs-stage">${panels}</div>
      <div class="fs-tabs" role="tablist" aria-label="${esc(C.ui.sampleTabs)}" style="--fs-n:${ready.length}">${tabs}</div>
    </div>
  </div>
</section>`;
}

/* ───────── AI 광고영상 요금·규격·추가 작업·과정 ───────── */
function videoPlanCard(pl: KO.VideoPlan, i: number) {
  const specs = pl.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  return `<article class="vplan${pl.featured ? ' featured' : ''} rv" style="--d:${i * 0.08}s" aria-labelledby="vplan-${pl.key}">
      ${pl.badge ? `<span class="badge">${esc(pl.badge)}</span>` : ''}<h3 class="plan-name" id="vplan-${pl.key}">${esc(pl.name)}</h3>
      <p class="tagline">${nl(pl.tagline)}</p>
      <p class="price">${priceHtml(pl.price, pl.suffix)}</p>
      <dl class="specs">${specs}</dl>
      <p class="desc">${nl(pl.desc)}</p>
      ${consultBtn(C.cta.free, 'btn btn-solid', pl.key)}
    </article>`;
}
function videoPricing() {
  const v = C.videoPricing;
  const fm = v.formats;
  // 가로형 = 영상 플레이어, 세로형 = 그 앞에 겹쳐 선 휴대폰 숏폼 화면(같은 바닥선). 그림은 화면 읽기에서 숨기고 설명은 아래 목록으로
  const [fh, fv] = fm.items;
  const ico = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const side = [
    'M12 20s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.7 12 20 12 20z',
    'M4.5 5.5h15v10h-9l-4.5 3.5v-3.5h-1.5z',
    'M13.5 5l7 6.5-7 6.5v-3.8c-4.6 0-7.4 1.2-9.5 4.3.6-5.6 3.6-9 9.5-9.6z',
  ].map(ico).join('');
  const frames = `<span class="frame fr-h"><span class="fr-ratio">${esc(fh.ratio)}</span><i class="fr-play"></i><span class="fr-ctl"><span>0:12</span><span class="fr-bar"><i></i></span><span>0:30</span></span></span>`
    + `<span class="frame fr-v"><i class="fr-island"></i><span class="fr-ratio">${esc(fv.ratio)}</span><span class="fr-side">${side}</span><span class="fr-meta"><span class="fr-who"><i class="fr-avatar"></i><i class="fr-line"></i></span><i class="fr-line"></i><i class="fr-line s"></i></span><span class="fr-bar"><i></i></span></span>`;
  const formats = fm.items.map((x) => `<li class="fmt"><b>${esc(x.name)}<span class="sr"> ${esc(x.ratio)}</span></b><span class="size">${esc(x.size)}</span><span class="use">${esc(x.use)}</span></li>`).join('');
  const mo = v.monthly;
  const rows = v.addons.rows.map(([k, price, unit]) => `<tr><th scope="row">${esc(k)}</th><td>${isNum(price) ? `${t(SYM)}${esc(price)}${unit ? ` <small>${esc(unit)}</small>` : ''}` : esc(price)}</td></tr>`).join('');
  const steps = v.steps.map((s, i) => `<li class="rv" style="--d:${i * 0.06}s;--i:${i % 3}"><span class="idx">${s.id}</span><h4>${esc(s.title)}</h4><p>${esc(s.desc)}</p></li>`).join('');
  const sched = v.schedule.map(([k, d]) => `<div><dt>${esc(k)}</dt><dd>${esc(d)}</dd></div>`).join('');
  return `<section class="sec sec-dark vpricing" id="video-pricing" aria-labelledby="vpricing-title">
  <div class="wrap">
    <header class="sec-head"><p class="eyebrow rv"><span>${esc(v.eyebrow)}<span class="ko"> · ${esc(v.title)}</span></span></p><h2 class="h2 rv" id="vpricing-title">${lines(v.heading).replace(esc(v.frame[0] + v.frame[1]), `<span class="nobr"><span class="vf" data-sp data-dur="1200"><i class="vf-c" aria-hidden="true"></i>${esc(v.frame[0])}</span>${esc(v.frame[1])}</span>`)}</h2><p class="lead rv" style="--d:.12s">${nl(v.lead)}</p><p class="currency rv" style="--d:.15s">${t(C.currencyChip)}</p></header>
    <div class="formats rv">
      <div class="fm-copy"><p class="kicker">${esc(fm.kicker)}</p><h3>${nl(fm.title)}</h3><p>${nl(fm.desc)}</p></div>
      <div class="fm-art"><div class="fm-devices" aria-hidden="true">${frames}</div><ul class="fm-list">${formats}</ul></div>
    </div>
    <div class="vplans">${v.plans.map(videoPlanCard).join('')}</div>
    <div class="v-included rv"><h3>${esc(v.includedTitle)}</h3><ul class="chk">${v.included.map((x) => `<li>${check}${esc(x)}</li>`).join('')}</ul></div>
    <article class="vmonthly rv" aria-labelledby="vplan-monthly">
      <div class="vm-head"><span class="label">${esc(mo.label)}</span><h3 class="plan-name" id="vplan-monthly">${esc(mo.name)}</h3><p class="tagline">${nl(mo.tagline)}</p></div>
      <div class="vm-body"><p class="price">${priceHtml(mo.price, mo.suffix)}</p><ul class="chk">${mo.specs.map((x) => `<li>${check}${esc(x)}</li>`).join('')}</ul><p class="desc">${nl(mo.desc)}</p><p class="note">${nl(mo.note)}</p></div>
      <div class="vm-cta">${consultBtn(C.cta.free, 'btn btn-line', 'monthly')}</div>
    </article>
    <p class="v-revisions rv">${nl(v.revisions)}</p>
    <details class="addons rv" data-acc><summary><span>${esc(v.addons.toggle)}</span><span class="ic" aria-hidden="true"></span></summary><div class="acc-body"><div class="acc-in"><table class="addon-table"><caption class="sr">${esc(v.addons.title)}</caption><tbody>${rows}</tbody></table><p class="addon-note">${esc(v.addons.note)}</p></div></div></details>
    <div class="vflow">
      <div><h3 class="vflow-title rv">${esc(v.stepsTitle)}</h3><ol class="vsteps" data-steps>${steps}</ol></div>
      <div class="vsched rv"><h3 class="vflow-title">${esc(v.scheduleTitle)}</h3><dl>${sched}</dl><p>${nl(v.scheduleNote)}</p></div>
    </div>
    <div class="vnotes rv"><h3 class="pnotes-title">${esc(v.notesTitle)}</h3><ul>${v.notes.map((n) => `<li>${nl(n)}</li>`).join('')}</ul></div>
  </div>
</section>`;
}

/* ───────── 자주 묻는 질문: 웹사이트 / AI 광고영상 탭 ───────── */
function faqSec() {
  const f = C.faq;
  const tabs = f.tabs.map((tb, i) => `<button class="faq-tab" type="button" role="tab" id="faq-tab-${tb.key}" aria-controls="faq-${tb.key}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''} data-faq-tab><span>${esc(tb.label)}</span><small>${esc(fill(C.ui.faqCount, { n: tb.items.length }))}</small></button>`).join('');
  const panels = f.tabs.map((tb, i) => `<div class="faq-list" id="faq-${tb.key}" role="tabpanel" aria-labelledby="faq-tab-${tb.key}" data-faq-panel${i ? ' hidden' : ''}>${tb.items.map((it) => `<details data-acc><summary><span>${esc(it.q)}</span><span class="ic" aria-hidden="true"></span></summary><div class="acc-body"><div class="acc-in"><p>${esc(it.a)}</p></div></div></details>`).join('')}</div>`).join('');
  const all = f.tabs.flatMap((tb) => tb.items);
  return `<section class="sec sec-paper faq" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq-grid">
    <header class="sec-head"><p class="eyebrow rv">${esc(f.eyebrow)}</p><h2 class="h2 rv" id="faq-title">${lines(f.title).replace(esc(f.gather), /* 질문 제목은 PC에서 화면 위에 붙어 따라오므로(sticky) 끝을 38% 높이로 */ `<span class="sr">${esc(f.gather)}</span><span class="gather" aria-hidden="true" data-sp data-dur="1100">${[...f.gather].map((ch, k) => ch === ' ' ? ' ' : `<i style="--k:${k}">${esc(ch)}</i>`).join('')}</span>`)}</h2><div class="faq-pick rv"><p class="faq-hint" id="faq-hint">${esc(f.tabsHint)}</p><div class="faq-tabs" role="tablist" aria-label="${esc(C.ui.faqTabs)}" aria-describedby="faq-hint">${tabs}</div></div></header>
    <div class="faq-panels rv">${panels}</div>
  </div>
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: all.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })) }).replace(/</g, '\\u003c')}</script>
</section>`;
}

/* ───────── 마무리 선언(2026-10-09 사용자: 진심이 느껴지게, 빛 번짐·굵은 밑줄은 AI 티가 남 → 다시):
   편지체(마루 부리)로, 대표가 그 자리에서 직접 치듯 한글 자판 타이핑 → 다짐 문장 → 대표 서명.
   ghost = 완성된 글(자리만 차지해 아래가 밀리지 않게, JS가 없으면 이것이 보임) · type = 타이핑되는 글 ───────── */
function manifesto() {
  const m = C.manifesto;
  const ghost = m.lines.map((l) => `<span class="ln">${esc(l)}</span>`).join('');
  // 배경(10차 사용자: 시꺼멓기만 함): 지금까지 만든 실제 고객 사이트 화면이 비스듬히 아주 천천히 흐름 — '사장님'들의 가게가 글 뒤에 깔림. 글 쪽은 어둡게 덮음
  const bg = [['ref02', 'ref06', 'ref09', 'ref13', 'ref04'], ['ref11', 'ref01', 'ref12', 'ref05', 'chillenq'], ['ref15', 'ref07', 'ref03', 'unframe', 'ref08']]
    .map((r, i) => `<div class="mf-row r${i}"><div class="mf-track">${[...r, ...r].map((id) => { const b = `/media/work/${id}`; const [w, h] = dim(b, '880'); return `<picture><source type="image/webp" srcset="${b}-880.webp"><img src="${b}-880.jpg" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></picture>`; }).join('')}</div></div>`).join('');
  return `<section class="manifesto" id="manifesto" aria-labelledby="mf-title" data-manifesto>
  <div class="mf-bg" aria-hidden="true"><div class="mf-plane">${bg}</div></div>
  <div class="wrap">
    <p class="mf-kicker">${esc(m.kicker)}</p>
    <h2 class="mf-big" id="mf-title"><span class="sr">${esc(m.lines.join(' '))}</span><span class="mf-ghost" aria-hidden="true" data-mf-lines="${esc(JSON.stringify(m.lines))}">${ghost}</span><span class="mf-type" aria-hidden="true" data-mf-type></span></h2>
    <p class="mf-stmt">${nl(m.statement)}</p>
    <div class="mf-sign">${signature('sigm2', false)}<span>${esc(m.sign)}</span></div>
  </div>
</section>`;
}

/** 문의 제목(10차 사용자: 빨간 펜이 완전 어색하고 허접함 → 다시): 짐을 내려놓듯 '웹사이트 관리비,'의 글자가 한 자씩 가라앉으며 흐려지고,
 *  이어서 '해방되세요.'가 한 자씩 가볍게 떠올랐다 내려앉음(숨을 내쉬듯). 글자 단위 움직임이라 화면 읽기용 글은 따로 */
const charSpans = (t: string, cls: string) => `<span class="${cls}" aria-hidden="true">${[...t].map((ch, k) => ch === ' ' ? ' ' : `<i style="--k:${k}">${esc(ch)}</i>`).join('')}</span>`;

function contactSec() {
  const c = C.contactSection;
  const [u, d] = C.contact.email.split('@');
  const ph = c.phone;
  return `<section class="sec sec-dark contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap contact-grid">
    <div class="ct-main">
      <p class="ct-window rv"><span class="dot" aria-hidden="true"></span>${esc(c.windowLabel)} · ${esc(c.status)}</p>
      <h2 class="ct-title rv" id="contact-title" data-mark><span class="sr">${esc([c.title.lead, c.title.burden, c.title.tail, c.title.free].filter(Boolean).join(' '))}</span><span class="ln" aria-hidden="true"><span>${esc(c.title.lead)}<br class="m-br"> ${charSpans(c.title.burden, 'burden')}</span></span><span class="ln" style="--li:1" aria-hidden="true"><span>${c.title.tail ? `${esc(c.title.tail)} ` : ''}${charSpans(c.title.free, 'free')}</span></span></h2>
      <p class="ct-desc rv" style="--d:.1s">${esc(c.desc[0])}${esc(c.desc[1])}<em>${esc(c.desc[2])}</em>${esc(c.desc[3])}</p>
      <div class="ctas rv" style="--d:.15s">${consultBtn(C.cta.consult)}${kakaoBtn()}</div>
      <p class="ct-note">${esc(c.channelsNote[0])}<em>${esc(c.channelsNote[1])}</em>${esc(c.channelsNote[2])}</p>
    </div>
    <div class="ct-cards">
      <article class="ct-card phone rv"><h3>${esc(ph.title)}</h3>
        <button class="big" type="button" aria-expanded="false" aria-controls="ph-menu" data-phone>${esc(C.contact.phoneLabel)}${arrow()}</button>
        <div class="ph-menu" id="ph-menu" hidden data-phone-menu><a href="${C.contact.telHref}">${esc(ph.call)}</a><a href="${C.contact.smsHref}">${esc(ph.sms)}</a><button type="button" data-phone-copy data-copied="${esc(ph.copied)}">${esc(ph.copy)}</button></div>
        <p class="h">${esc(ph.hint)}</p></article>
      <article class="ct-card kakao rv" style="--d:.08s"><h3>${esc(c.kakao.title)}</h3><p class="big">${esc(C.chat.id)}</p><p class="h">${esc(c.kakao.idLabel)} · ${esc(c.kakao.hint)}</p><a class="btn-text" href="${C.chat.url}" target="_blank" rel="noopener">${esc(C.ui.openChatGo)}${arrow()}<span class="sr">${esc(C.ui.newWindow)}</span></a><img class="qr" src="${C.chat.qr}" alt="${esc(fill(C.ui.qrAlt, { label: c.kakao.qrLabel, id: C.chat.id }))}" width="${C.chat.qrW}" height="${C.chat.qrH}" loading="lazy"></article>
      <article class="ct-card rv" style="--d:.16s"><h3>${esc(c.email.title)}</h3><button class="reveal-btn" type="button" data-email-user="${esc(u)}" data-email-domain="${esc(d)}">${esc(c.email.label)}</button><p class="h">${esc(c.email.hint)}</p></article>
    </div>
  </div>
</section>`;
}

function footer() {
  const f = C.footer;
  const [u, d] = C.contact.email.split('@');
  return `<footer class="ft">
  <div class="wrap">
    <div class="ft-top">
      <a class="ft-logo" href="#top" aria-label="${esc(C.ui.home)}" data-logo data-mark>${inlineLogo('ft-svg')}</a>
      <div class="ft-cols${LANG === 'en' ? ' c4' : ''}">
        <div><h3>Menu</h3><ul>${C.nav.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join('')}<li><a href="#contact">${esc(C.cta.header)}</a></li></ul>${langSwitch('ft')}</div>
        <div><h3>Contact</h3><ul><li><a href="${C.chat.url}" target="_blank" rel="noopener">${esc(C.ui.openChat)}</a></li><li><a href="${C.contact.telHref}">${esc(C.contact.phoneLabel)}</a></li><li>${esc(f.emailLabel)} · <button class="reveal-btn" type="button" style="font-size:inherit" data-email-user="${esc(u)}" data-email-domain="${esc(d)}">${esc(f.emailReveal)}</button></li></ul></div>
        <div><h3>Studio</h3><p>${esc(C.contact.address)}</p><p>${esc(C.contact.nzbn)}</p></div>${LANG === 'en' ? `
        <div><h3>Serving</h3><ul>${[['Los Angeles', 'web-design-los-angeles'], ['New York', 'web-design-new-york'], ['Atlanta', 'web-design-atlanta'], ['Chicago', 'web-design-chicago'], ['Houston', 'web-design-houston'], ['Dallas', 'web-design-dallas'], ['San Francisco', 'web-design-san-francisco'], ['Seattle', 'web-design-seattle'], ['San Diego', 'web-design-san-diego'], ['Miami', 'web-design-miami'], ['Boston', 'web-design-boston'], ['Austin', 'web-design-austin'], ['Washington DC', 'web-design-washington-dc']].map(([n, sl]) => `<li><a href="/en/${sl}">Web design in ${n}</a></li>`).join('')}</ul></div>` : ''}
      </div>
    </div>
    <div class="ft-legal"><p class="ft-legal-h">${esc(f.legalLink)}</p><div class="body">${f.legal.map((l) => `<p>${esc(l)}</p>`).join('')}</div></div><!-- 2026-10-09 사용자: 법적 고지는 늘 펼쳐 둠 -->
    <p class="ft-en" lang="en">${esc(C.meta.aboutEn)}</p>
    <div class="ft-bottom"><span>${esc(f.copyright)}</span><span>${esc(C.contact.address)} · ${esc(C.contact.nzbn)}</span><span><a href="https://www.designrush.com/agency/website-design-development" target="_blank" rel="noopener">Find us on DesignRush</a></span></div>
  </div>
</footer>`;
}

function consultDialog() {
  const c = C.consult;
  const f = c.fields;
  const req = `<span class="req">${esc(c.required)}</span>`;
  const types = c.types.map((x, i) => `<label class="cs-type"><input type="radio" name="consultType" value="${esc(x.value)}"${i === 0 ? ' required' : ''}><b>${esc(x.label)}</b><span>${esc(x.desc)}</span></label>`).join('');
  const chips = (name: string, opts: string[], type = 'checkbox') => `<div class="chips">${opts.map((o) => `<label><input type="${type}" name="${name}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div>`;
  const input = (name: string, label: string, type = 'text', required = false, extra = '') => `<label class="fld"><span>${esc(label)}${required ? req : ''}</span><input type="${type}" name="${name}"${required ? ' required' : ''}${extra}><span class="err" hidden></span></label>`;
  const text = (name: string, label: string, hint = '') => `<label class="fld"><span>${esc(label)}</span><textarea name="${name}"${hint ? ` placeholder="${esc(hint)}"` : ''}></textarea></label>`;
  return `<dialog class="cs" id="consult" aria-labelledby="cs-title">
  <form method="dialog" novalidate data-consult-form>
    <div class="hp" aria-hidden="true"><label>${esc(C.ui.honeypot)}<input type="text" name="_hp" tabindex="-1" autocomplete="off"></label></div>
    <div class="cs-head"><h2 class="cs-title" id="cs-title">${esc(c.title)}</h2><button class="cs-x" type="button" data-cs-close aria-label="${esc(c.buttons.close)}"></button></div>
    <ol class="cs-prog" aria-label="${esc(C.ui.progress)}">${c.steps.map((s, i) => `<li${i === 0 ? ' aria-current="step"' : ''}>${String(i + 1).padStart(2, '0')} ${esc(s)}</li>`).join('')}</ol>
    <div class="cs-body">
      <section class="cs-step" data-step="0"><h3>${esc(C.ui.askType)}</h3><div class="cs-types" role="radiogroup" aria-label="${esc(C.ui.typeAria)}">${types}</div><p class="fld"><span class="err" data-err="type" hidden></span></p></section>
      <section class="cs-step" data-step="1" hidden>
        <div class="grid2">${input('company', f.company)}${input('name', f.name, 'text', true, ' autocomplete="name"')}</div>
        <div class="grid2">${input('email', f.email, 'email', true, ' autocomplete="email"')}<label class="fld"><span>${esc(f.phone)}</span><span class="tel"><select name="phoneCode" aria-label="${esc(f.phoneCode)}">${f.phoneCodes.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select><input type="tel" name="phone" autocomplete="tel-national"></span><span class="err" hidden></span></label></div>
        <fieldset class="fld"><legend>${esc(f.country)}</legend>${chips('country', f.countries, 'radio')}</fieldset>
      </section>
      <section class="cs-step" data-step="2" hidden>
        <div class="cs-detail" data-detail="common">
          <input type="hidden" name="interest">
          ${text('message', f.message, f.messageHint)}
          <label class="fld"><span>${esc(f.files)}</span><input type="file" name="attachment" multiple accept="image/*,.pdf,.doc,.docx,.ppt,.pptx,.zip"><span class="err" data-err="files" hidden></span><span class="h" style="font-size:13px;color:var(--on-paper-3)">${esc(f.filesHint)}</span></label>
        </div>
      </section>
      <section class="cs-step" data-step="3" hidden><h3>${esc(C.ui.confirm)}</h3><dl class="cs-summary" data-summary></dl><p class="cs-privacy">${esc(f.privacy)}</p></section>
      <section class="cs-step cs-state" data-step="done" hidden><span class="cs-ok" aria-hidden="true">${check}</span><h3>${esc(c.success.title)}</h3><p>${esc(c.success.desc)}</p><div class="ctas"><button class="btn btn-solid" type="button" data-cs-close><span class="lb">${esc(c.buttons.done)}</span>${arrow()}</button></div></section>
      <section class="cs-step cs-state" data-step="fail" hidden><h3>${esc(c.failure.title)}</h3><p>${esc(c.failure.desc)}</p><div class="ctas"><a class="btn btn-solid" data-cs-mail href="#"><span class="lb">${esc(c.failure.mail)}</span>${arrow()}</a><button class="btn btn-line" type="button" data-cs-copy><span class="lb">${esc(c.failure.copy)}</span>${arrow()}</button><a class="btn btn-line" href="${C.chat.url}" target="_blank" rel="noopener"><span class="lb">${esc(c.failure.kakao)}</span>${arrow()}</a></div></section>
    </div>
    <div class="cs-foot" data-cs-foot><button class="btn btn-line" type="button" data-cs-prev hidden><span class="lb">${esc(c.buttons.prev)}</span></button><button class="btn btn-solid" type="button" data-cs-next style="margin-left:auto"><span class="lb">${esc(c.buttons.next)}</span>${arrow()}</button><button class="btn btn-solid" type="submit" data-cs-submit hidden style="margin-left:auto"><span class="lb">${esc(c.buttons.submit)}</span>${arrow()}</button></div>
  </form>
</dialog>`;
}

/**
 * 줄바꿈 다듬기(2026-10-08 사용자: 줄바꿈 신경 쓸 것): 한 글자 낱말(쓸·더·웹·월…) 뒤의 공백과 'Full HD MP4'를 붙는 공백으로.
 * 'ㅇㅇ을 쓸 / 곳을'처럼 한 글자만 줄 끝에 남지 않고, 가운뎃점으로 이은 말(갤러리·포트폴리오)은 붙어 있다. 태그 안(속성 값)과 <script>는 건드리지 않는다.
 */
const glue = (html: string) => html.replace(/(<script[\s\S]*?<\/script>)|(?<=>)([^<]+)(?=<)/g, (m, script, text) => script ? m
  : (LANG === 'en'
    // 영어: 짧은 낱말(a·to·of·in…) 뒤 공백을 붙는 공백으로 — 줄 끝에 한두 글자만 남지 않게
    ? text.replace(/(?<=^|[\s(\u00A0])(a|an|A|I|to|of|in|on|at|by|or|no|is|as|it|we|up|so|if) (?=[^\s])/g, '$1\u00A0')
    : text.replace(/(?<=^|[\s(\u00A0])([가-힣])[ ](?=[^\s])/g, '$1\u00A0'))
    .replace(/Full HD MP4/g, 'Full\u00A0HD\u00A0MP4')
    // 가운뎃점(·) 양옆에서 줄이 바뀌지 않게('갤러리 / ·포트폴리오' 방지): 보이지 않는 단어 이음표(U+2060)
    .replace(/(?<=\S)·(?=\S)/g, '\u2060·\u2060')
    // 띄어 쓴 가운뎃점('릴스 · 틱톡')은 앞말에 붙여 줄 첫머리가 '·'로 시작하지 않게
    .replace(/ · /g, '\u00A0· ')
    // 브랜드 이름(PAUSE / Studio)이 두 줄로 갈라지지 않게(2026-10-09)
    .replace(/PAUSE (Studio|STUDIO)/g, 'PAUSE\u00A0$1')
    // 한국어 전용: 보조 용언(보여 / 주고, 찾고 / 계신, 제안해 / 드립니다)과 꾸밈말('모든 / 순간')이 두 줄로 갈라지지 않게
    .replace(/(?<=[가-힣](?:여|어|아|해|려|워|춰|와|내|줘)) (?=(?:주|드)[가-힣])/g, '\u00A0')
    .replace(/(?<=[가-힣]고) (?=(?:계|있|싶)[가-힣])/g, '\u00A0')
    .replace(/(?<=^|[\s\u00A0(])(모든|어떤|다른|여러) (?=[가-힣])/g, '$1\u00A0')
    .replace(/(?<=\S)\/(?=\S)/g, '/\u2060'));

/** 페이지 전환 막(ts/transition.ts): 검은 막 가운데 머리줄과 같은 로고 */
const transitionOverlay = () => `<div class="pt" aria-hidden="true">${inlineLogo('pt-svg')}</div>`;

/** 스크립트가 읽는 이 페이지 언어의 짧은 글(#ui-text). 스크립트 파일은 하나라 문구는 페이지에 실어 보냄 */
function uiText() {
  const c = C.consult;
  return `<script type="application/json" id="ui-text">${JSON.stringify({
    lang: LANG, menu: C.ui.menu, menuClose: C.ui.menuClose, videoPause: C.ui.videoPause, videoPlay: C.ui.videoPlay,
    workShot: C.ui.workShot, workVideo: C.ui.workVideo, unit: C.fee.calc.unit, unitOne: C.fee.calc.unitOne, autoNote: C.ui.autoNote,
    c: { title: c.title, stepType: c.steps[0], interest: c.fields.interest, errors: c.errors, sending: c.sending, copied: c.failure.copied, sentFrom: C.ui.sentFrom },
  }).replace(/</g, '\\u003c')}</script>`;
}

/* ───────── [새 2026-12-06] 다시 만드는 이유 · 앱 설치 · 업종별 전략 (docs/SITE_COPY_DRAFT_2026-12.md) ───────── */
/** 휴대폰 그림 안에 쓰는 작은 회사 로고(색은 currentColor). id가 겹치지 않게 이름을 바꿈 */
function miniLogo(id: string, anim = false) {
  const svg = fs.readFileSync(path.join(PUB, 'brand/logo-cream.svg'), 'utf8')
    .replace(/<title>.*?<\/title>/, '').replace(/ role="img"[^>]*?aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"')
    .replace(/ps-ring-cut/g, `${id}-cut`).replace(/#FCEED8/g, 'currentColor');
  // anim: 앱이 열릴 때 원 두 개가 그려지고 글자가 올라오는 로고(사이트 첫 화면 로고와 같은 말투)
  return anim ? svg.replace('<svg ', '<svg class="lga" ').replace(/<ellipse /g, '<ellipse pathLength="1" ') : svg;
}
const ICON = '/brand/app-icon-192.png';
/** 업종 전략 무대의 실제 음식·배달 봉투·제품 사진(Higgsfield soul/cinema, 2026-12-06·07) */
const FOOD = ['/media/strategy/kimchi.jpg', '/media/strategy/jeyuk.jpg', '/media/strategy/omelette.jpg']; // 휴대폰 그림 속 가게 앱 아이콘(미리보기 게시가 brand/ 경로를 옮겨 줌)
const MENU_PHOTO: Record<string, string[]> = { food: FOOD, health: ['/media/strategy/omega3.jpg'] };

function rebuildSec() {
  const r = C.rebuild;
  // 업체 대답은 가격 칸의 '베기' 효과(.gone)로 갈라지며 사라지고, 마지막 약속은 형광펜(.mark) — 사이트에 이미 있는 효과 그대로
  const talkDur = 750, talkGap = 850, talkStart = 300;
  const talk = r.talk.map((x, i) => `<li class="rv" style="--d:${i * 0.12}s"><p class="rb-q">“${esc(x.q)}”</p><p class="rb-a"><span class="gone" data-sp data-dur="${talkDur}" data-delay="${talkStart + i * talkGap}"><span class="g-t">“${esc(x.a)}”</span><span class="g-b" aria-hidden="true">“${esc(x.a)}”</span></span></p></li>`).join('');
  const firstDelay = ((talkStart + (r.talk.length - 1) * talkGap + talkDur + 250) / 1000).toFixed(2);
  return `<section class="sec sec-paper rebuild" id="rebuild" aria-labelledby="rebuild-title">
  <div class="wrap rb-grid">
    <header class="sec-head"><p class="eyebrow rv">${esc(r.eyebrow)}</p><h2 class="h2 rv" id="rebuild-title">${lines(r.title)}</h2></header>
    <div class="rb-body">
      <p class="rb-ask rv">${esc(r.ask)}</p>
      <ul class="rb-talk">${talk}</ul>
      <p class="rb-first rv" style="--d:${(r.talk.length * 0.12).toFixed(2)}s">${inkPhrase(esc(r.first), LANG === 'ko' ? '이런 말이 없습니다' : "won't hear that from PAUSE STUDIO", 'mark', firstDelay)}</p>
    </div>
  </div>
</section>`;
}

/** 쿡탑 설치 안내 휴대폰(cooktop drafts/v11/pwa.js phone())을 PAUSE 로고로 옮김. 움직임은 전부 CSS(.pvph) */
function installPhone(kind: 'ios' | 'and') {
  const p = C.app.ph;
  const sbar = '<div class="xsb"><span>9:41</span><span class="xsbr"><i></i><i></i><i></i></span></div>';
  const body = `<div class="xps"><div class="xpsh"><span class="xlg">${miniLogo(`pl-${kind}-a`)}</span><span></span></div><div class="xpsb"><b></b><i></i><i></i></div><div class="xpsg"><i></i><i></i><i></i><i></i></div></div>`;
  const site = sbar + body;
  const late = `<div class="xhm"><div class="xhg">${'<i></i>'.repeat(10)}<span class="xna"><img src="${ICON}" alt=""><em>${esc(p.name)}</em><u class="xgl"></u></span>${'<i></i>'.repeat(5)}</div><div class="xhd"><i></i><i></i><i></i><i></i></div></div>`
    + `<div class="xsp"><span class="xspl">${miniLogo(`pl-${kind}-s`, true)}</span></div>`
    + `<div class="xap">${site}<div class="xnc"><img src="${ICON}" alt=""><div><b>${esc(p.aT)}</b><span>${esc(p.aS)}</span></div><em>${esc(p.aB)}</em></div></div>`
    + `<div class="xbn"><img src="${ICON}" alt=""><div><b>${esc(p.name)}</b><span>${esc(p.nb)}</span></div><em>${esc(p.now)}</em></div>`
    + '<div class="xpf" aria-hidden="true"><i></i></div>';
  if (kind === 'ios') {
    const ic = ['<svg viewBox="0 0 20 20"><rect x="6.5" y="6.5" width="9" height="11" rx="2"/><path d="M4.5 13V4.5a2 2 0 0 1 2-2h6"/></svg>', '<svg viewBox="0 0 20 20"><path d="M6 3h8v14l-4-3-4 3z"/></svg>', '<svg viewBox="0 0 20 20"><circle cx="6" cy="11" r="3"/><circle cx="14" cy="11" r="3"/><path d="M9 11h2"/></svg>', '<svg viewBox="0 0 20 20"><path d="M5 8l5 5 5-5"/></svg>'];
    const ic2 = ['<svg viewBox="0 0 20 20"><path d="M10 3l2.1 4.4 4.8.6-3.5 3.3.9 4.7L10 13.8 5.7 16l.9-4.7L3.1 8l4.8-.6z"/></svg>', '<svg viewBox="0 0 20 20"><rect x="3" y="3" width="14" height="14" rx="3.5"/><path d="M10 6.5v7M6.5 10h7"/></svg>', '<svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/></svg>', '<svg viewBox="0 0 20 20"><path d="M6 7V3h8v4M6 14H4V8h12v6h-2M6 12h8v5H6z"/></svg>'];
    return `<div class="pvph ios" aria-hidden="true"><div class="xscr">${site}`
      + `<div class="xi26"><span class="xgb"><svg viewBox="0 0 20 20"><path d="M12 4 6 10l6 6"/></svg></span><span class="xgp">${esc(p.url)}</span><span class="xgb xgd"><svg viewBox="0 0 20 20"><circle cx="4.5" cy="10" r="1.5"/><circle cx="10" cy="10" r="1.5"/><circle cx="15.5" cy="10" r="1.5"/></svg></span></div>`
      + `<div class="ximn"><ul>${p.im.map((s, i) => `<li${i === 0 ? ' class="xhb"' : ''}><span>${esc(s)}</span>${i === 0 ? '<svg viewBox="0 0 20 20"><path d="M6.5 8H5v9h10V8h-1.5"/><path d="M10 12V2.5M6.8 5.5 10 2.4l3.2 3.1"/></svg>' : '<i></i>'}</li>`).join('')}</ul></div>`
      + `<div class="xsht"><div class="xshh"><img src="${ICON}" alt=""><div><b>${esc(p.name)}</b><span>${esc(p.url)}</span><em>${esc(p.opt)} ›</em></div></div>`
      + '<div class="xppl"><i></i><i></i><i></i><i></i></div><div class="xapps"><i class="a1"></i><i class="a2"></i><i class="a3"></i><i class="a4"></i></div>'
      + `<div class="xl1">${p.sa.map((s, i) => `<span${i === 3 ? ' class="xhm2"' : ''}><i>${ic[i]}</i><em>${esc(s)}</em></span>`).join('')}</div>`
      + `<ul class="xl2">${p.sl.map((s, i) => `<li${i === 1 ? ' class="xha"' : ''}><span>${esc(s)}</span>${ic2[i]}</li>`).join('')}</ul></div>`
      + `<div class="xdlg"><div class="xdlh"><span>${esc(p.cancel)}</span><b>${esc(p.shT)}</b><span class="xad">${esc(p.add)}</span></div><div class="xdlb"><img src="${ICON}" alt=""><div><b>${esc(p.name)}</b><span>${esc(p.url)}</span></div></div><div class="xdlw"><span>${esc(p.wa)}</span><i></i></div></div>`
      + `${late}</div></div>`;
  }
  return `<div class="pvph and" aria-hidden="true"><div class="xscr">${sbar}<div class="xctb"><div class="xadr">${esc(p.url)}</div><svg class="xdots" viewBox="0 0 20 20"><circle cx="10" cy="4" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="10" cy="16" r="1.6"/></svg></div>${body}`
    + `<div class="xamn"><ul>${p.am.map((s, i) => `<li${i === 3 ? ' class="xha"' : ''}>${esc(s)}</li>`).join('')}</ul></div>`
    + `<div class="xadl"><b>${esc(p.aiT)}</b><div class="xdlb"><img src="${ICON}" alt=""><div><b>${esc(p.name)}</b><span>${esc(p.url)}</span></div></div><div class="xadb"><span>${esc(p.cancel)}</span><span class="xad">${esc(p.inst)}</span></div></div>`
    + `${late}</div></div>`;
}

function appSec() {
  const a = C.app;
  // 2026-12-06 사용자: 설치 단계 글 없이 휴대폰 움직임만, 탭 대신 아이폰·안드로이드를 나란히(배치가 어색했음)
  // 2026-12-06 사용자: 두 대를 함께 두면 정신없음 → 탭으로 하나씩, 탭과 휴대폰을 한 세로줄 가운데에
  const panel = (kind: 'ios' | 'and', on: boolean) => `<div class="pwdemo" id="app-${kind}" role="tabpanel" aria-labelledby="app-tab-${kind}" data-demo-panel${on ? '' : ' hidden'}>${installPhone(kind)}</div>`;
  const tab = (kind: 'ios' | 'and', on: boolean) => `<button class="dm-tab" type="button" role="tab" id="app-tab-${kind}" aria-controls="app-${kind}" aria-selected="${on}"${on ? '' : ' tabindex="-1"'} data-demo-tab>${esc(a.os[kind])}</button>`;
  const pts = a.points.map((x, i) => `<li class="rv" style="--d:${i * 0.1}s"><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></li>`).join('');
  return `<section class="sec sec-paper appsec" id="app" aria-labelledby="app-title">
  <div class="wrap app-grid">
    <header class="sec-head"><p class="eyebrow rv">${esc(a.eyebrow)}</p><h2 class="h2 rv" id="app-title">${lines(a.title)}</h2><p class="lead rv" style="--d:.1s">${nl(a.lead)}</p>
      <ul class="app-pts">${pts}</ul></header>
    <div class="app-demo rv" data-demo>
      <div class="app-stack"><div class="dm-tabs" role="tablist" aria-label="${esc(a.os.ios)} · ${esc(a.os.and)}">${tab('ios', true)}${tab('and', false)}</div>${panel('ios', true)}${panel('and', false)}</div>
    </div>
  </div>
</section>`;
}

/** 업종별 전략 무대(장면을 생략하지 않음). 음식점 18초: 우버이츠·도어대시 주문(수수료) → 포장 봉투에 전단지(휴대폰 밖) → 손님 폰: 홈 화면 앱 → 할인 주문 → 완료 → 알림
 *  건강기능식품 14초: 홈 화면 앱 → 신제품 알림(오늘) → 재주문 알림(30일 뒤) → 다시 주문 → 완료. 움직임은 전부 CSS(.sg-stage) */
function strategyStage(c: KO.StrategyCase) {
  const p = c.ph;
  const sbar = '<div class="xsb"><span>9:41</span><span class="xsbr"><i></i><i></i><i></i></span></div>';
  const lock = (title: string, sub: string, cls: string, when = '') => `<div class="sg-lock ${cls}">${when ? `<span class="sg-when">${esc(when)}</span>` : ''}<b class="sg-time">9:41</b><div class="sg-push"><img src="${ICON}" alt=""><div><b>${esc(p.store)}</b><span>${esc(title)}</span><small>${esc(sub)}</small></div><em>${esc(C.app.ph.now)}</em></div></div>`;
  const home = (cls: string) => `<div class="sg-home ${cls}"><div class="sg-hg">${'<i></i>'.repeat(9)}<span class="sg-ic"><img src="${ICON}" alt=""><em>${esc(p.store)}</em></span>${'<i></i>'.repeat(6)}</div></div>`;
  const shop = (cls: string, applied: string) => `<div class="sg-shop ${cls}">${sbar}<div class="sg-sh"><span class="xlg">${miniLogo(`sg-${c.key}-${cls}`)}</span><b>${esc(p.store)}</b></div>`
    + `<ul class="sg-menu">${p.menu.map((m, k) => `<li>${MENU_PHOTO[c.key]?.[k] ? `<img src="${MENU_PHOTO[c.key][k]}" alt="">` : '<i></i>'}<span>${esc(m)}</span><b></b></li>`).join('')}</ul>`
    + `<div class="sg-bar">${applied ? `<span class="sg-off">${esc(applied)}</span>` : ''}<span class="sg-btn">${esc(p.btn)}</span></div><div class="sg-done"><i></i><b>${esc(p.done)}</b></div></div>`;
  const tap = '<div class="sg-tap"><i></i></div>';
  if (c.key === 'food') {
    const payoutLabel = LANG === 'ko' ? '받는 금액' : 'You get';
    const order = (cls: string, brand: string, fee: string, payout: string) => `<div class="sg-tab ${cls}"><div class="sg-tbh"><div class="xsb"><span>9:41</span><span class="xsbr"><i></i><i></i><i></i></span></div><div class="sg-tb"><b>${brand}</b><span>${esc(p.order)}</span></div></div><div class="sg-tbb"><div class="sg-th"><img src="${FOOD[0]}" alt=""><img src="${FOOD[1]}" alt=""></div><p>${esc(p.item)}</p><dl><dt>${esc(p.amountLabel || '')}</dt><dd>$42.00</dd><dt class="fee">${esc(p.feeLabel || '')}</dt><dd class="fee">−${fee}</dd></dl><div class="sg-tbr"><dl><dt class="pay">${payoutLabel}</dt><dd class="pay">${payout}</dd></dl><em>${esc(p.accept)}</em></div></div></div>`;
    return `<div class="sg-stage food" aria-hidden="true">
      ${order('o1', 'Uber Eats', '$12.60', '$29.40')}${order('o2', 'DoorDash', '$11.80', '$30.20')}
      <div class="sg-pack"><img class="sg-bagimg" src="/media/strategy/bag.jpg" alt=""><div class="sg-flyer"><span>${esc(p.card)}</span><b>${esc(p.pct)}</b><i class="xlg">${miniLogo('sg-food-flyer')}</i></div><img class="sg-front" src="/media/strategy/bag-front.png" alt=""></div>
      <div class="pvph sg"><div class="xscr">${home('h1')}<div class="sg-sp"><span class="xspl">${miniLogo(`sg-${c.key}-sp`, true)}</span></div>${shop('s3', p.applied)}${lock(p.push, p.pushS, 's4')}${tap}</div></div>
    </div>`;
  }
  return `<div class="sg-stage health" aria-hidden="true"><div class="pvph sg"><div class="xscr">${home('h1')}${lock(p.push1 ?? '', p.push1S ?? '', 's2', p.when1 || '')}${lock(p.push, p.pushS, 's3', p.when2 || '')}<div class="sg-sp"><span class="xspl">${miniLogo(`sg-${c.key}-sp`, true)}</span></div>${shop('s4', '')}${tap}</div></div></div>`;
}

function strategySec() {
  const s = C.strategy;
  const tabs = s.cases.map((c, i) => `<button class="dm-tab" type="button" role="tab" id="sg-tab-${c.key}" aria-controls="sg-${c.key}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''} data-demo-tab>${esc(c.label)}</button>`).join('');
  const panels = s.cases.map((c, i) => `<div class="sg-panel" id="sg-${c.key}" role="tabpanel" aria-labelledby="sg-tab-${c.key}" data-demo-panel data-cycle="${c.key === 'food' ? 18000 : 14000}"${i ? ' hidden' : ''}>
      ${strategyStage(c)}
      <div class="sg-txt"><h3 class="sg-pain">${nl(c.pain)}</h3><p class="sg-psub">${esc(c.painSub)}</p><p class="sg-head">${esc(c.head)}</p><ol class="sgs">${c.steps.map((x, k) => `<li class="k${k + 1}"><i></i><span>${esc(x)}</span></li>`).join('')}</ol><p class="sg-end">${esc(c.end)}</p></div>
    </div>`).join('');
  return `<section class="sec sec-dark strategy" id="strategy" aria-labelledby="strategy-title">
  <div class="wrap">
    <header class="sec-head"><p class="eyebrow rv">${esc(s.eyebrow)}</p><h2 class="h2 rv" id="strategy-title">${lines(s.title)}</h2></header>
    <div class="sg-demo rv" data-demo>
      <div class="sg-pick"><p class="sg-ex">${esc(s.example)}</p><div class="dm-tabs" role="tablist" aria-label="${esc(s.example)}">${tabs}</div></div>
      ${panels}
    </div>
    <p class="sg-more rv">${esc(s.more)}</p>
  </div>
</section>`;
}

export function renderBody(lang: Lang = 'ko') {
  C = contentOf(lang); LANG = lang;
  return glue([
    header(),
    '<main id="main">',
    // 2026-12-06 새 칸은 한국어부터(영어는 원어민 문구 확정 뒤)
    hero(), rebuildSec(), work(), appSec(), strategySec(), why(), who(),
    chapter('website'), compare(), pricingSec(), fee(), processSec(),
    chapter('video'), film(), videoPricing(),
    faqSec(), manifesto(), contactSec(),
    '</main>',
    footer(), lightbox(), consultDialog(), transitionOverlay(), uiText(),
  ].join('\n'));
}

export function renderHead(lang: Lang = 'ko') {
  C = contentOf(lang); LANG = lang;
  const m = C.meta;
  const ROOT = 'https://pause8studio.com/';
  const alt = { ko: `${ROOT}`, en: `${ROOT}en` };
  const org = `${ROOT}#studio`;
  const ko = lang === 'ko';
  const svc = (name: string, en: string) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: ko ? name : en, alternateName: ko ? en : name, areaServed: ['US', 'NZ', 'KR'] } });
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${m.canonical}#site`, url: m.canonical, name: m.siteName, alternateName: ['퍼즈 스튜디오', 'Pause Studio', 'pausestudio'], inLanguage: lang, publisher: { '@id': org } },
      {
        '@type': 'ProfessionalService', '@id': org, name: 'PAUSE Studio', alternateName: ['퍼즈 스튜디오', 'Pause Studio'],
        description: m.description, url: m.canonical, image: m.ogImage, logo: `${ROOT}icon-512.png`, email: C.contact.email, telephone: '+64-20-488-7198',
        address: { '@type': 'PostalAddress', streetAddress: '75 Victoria Street West', addressLocality: 'Auckland', postalCode: '1010', addressCountry: 'NZ' },
        areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'New Zealand' }, { '@type': 'Country', name: 'South Korea' }],
        knowsLanguage: ['ko', 'en'], priceRange: '$$',
        // 구글 지도·검색이 업종·위치를 이해하도록(2026-10-14): 지도 검색 주소, 다루는 분야, 연락처
        hasMap: 'https://www.google.com/maps/search/?api=1&query=PAUSE+Studio+75+Victoria+Street+West+Auckland',
        // 영어 페이지는 한인 대상이 아닌 현지 전체 대상(2026-10-22) — 한인 브랜딩은 한국어 페이지에만
        knowsAbout: ['Website design', 'Web development', 'AI video ads', 'Short form video ads', ...(ko ? ['Branding for Korean businesses', '웹사이트 제작', 'AI 광고영상 제작', '한인 비즈니스 브랜딩'] : ['Brand design', 'Bilingual website design'])],
        contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: C.contact.email, telephone: '+64-20-488-7198', availableLanguage: ['Korean', 'English'], areaServed: ['NZ', 'US', 'KR'] },
        sameAs: ['https://open.kakao.com/o/s58WfSEi', 'https://wa.me/64204887198'],
        makesOffer: [
          svc('웹사이트 제작', 'Custom website design & development'),
          svc('비즈니스 웹사이트(예약·주문·결제) 제작', 'Business websites with booking, ordering and payments'),
          svc('AI 광고영상 제작', 'AI video ads for social media and websites'),
          svc('AI 업무 자동화', 'AI workflow automation'),
        ],
      },
    ],
  };
  return `<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<meta name="keywords" content="${esc(m.keywords)}">
<link rel="canonical" href="${m.canonical}">
<meta name="google-site-verification" content="${m.googleSiteVerification}">
<meta name="msvalidate.01" content="44402FA7AA92827785BD25907C3E06A5">
<meta property="og:type" content="website"><meta property="og:url" content="${m.canonical}"><meta property="og:title" content="${esc(m.ogTitle)}"><meta property="og:description" content="${esc(m.ogDescription)}"><meta property="og:image" content="${m.ogImage}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(m.ogImageAlt)}"><meta property="og:site_name" content="${esc(m.siteName)}"><meta property="og:locale" content="${m.locale}"><meta property="og:locale:alternate" content="${m.altLocale}">
<link rel="alternate" hreflang="ko" href="${alt.ko}"><link rel="alternate" hreflang="en" href="${alt.en}"><link rel="alternate" hreflang="x-default" href="${alt.ko}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(m.ogTitle)}"><meta name="twitter:description" content="${esc(m.ogDescription)}"><meta name="twitter:image" content="${m.ogImage}">
<meta name="theme-color" content="#0C0C0B">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
}
