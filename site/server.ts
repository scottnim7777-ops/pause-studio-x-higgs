/**
 * PAUSE STUDIO 서버: 정적 파일 + 상담 신청(/api/contact)
 * - 메일: SMTP(SMTP_HOST/PORT/USER/PASS) → 실패하거나 설정이 없으면 FormSubmit으로 대신 보냄(기존 사이트와 같은 방식)
 * - 성공을 확인했을 때만 { ok: true } (화면은 이것을 받아야 '접수 완료'를 보여줌)
 * - 누락 방지(2026-10-12 사용자: 문의가 절대 빠지면 안 됨): 메일을 보내기 전에 먼저 비공개 저장소(Vercel Blob, private)에 신청서·첨부를 저장.
 *   메일이 실패해도 신청 내용은 남고, 화면은 '전송 실패'(메일 앱·복사·카카오톡)를 보여 손님이 다른 길로도 보낼 수 있게 함
 * - SMTP가 있으면 손님에게 '접수되었습니다' 확인 메일도 보냄
 * - 배포: Vercel(scripts/vercel.mjs가 정적 파일 + 이 서버를 함수 하나로 묶음). 그 밖의 Node 환경은 npm start
 * - 보안: TLS 인증서 검증을 끄지 않음, 상담 내용·연락처를 로그에 남기지 않음(저장소는 비공개), 같은 곳에서 짧은 시간에 너무 많이 보내면 거절
 * - 통화: 첫 화면(/)을 줄 때 방문자 공인 IP(또는 배포 환경의 국가 헤더)로 고른다 — 뉴질랜드만 NZD, 그 밖의 나라와 판별 실패는 USD
 *   (src/geo/currency.ts). IP는 판별에만 쓰고 기록하지 않는다. 배포 후 확인: /api/currency
 */
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import { get, list, put } from '@vercel/blob';
import { Readable } from 'node:stream';
import crypto from 'node:crypto';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'node:path';
import fs from 'node:fs';
import { consult } from './src/content/ko';
import { countryOf, detectCurrency, geoHeaders, isNZ, overrideFrom, withCurrency } from './src/geo/currency';
import { append, bump, hasStore, hashAll, hashDel, hashSet, nzDay } from './src/analytics/store';
import { classify, isBot, parseUA } from './src/analytics/classify';
import { report, type Ev } from './src/analytics/report';

const PORT = Number(process.env.PORT || 3000);
// 상담 메일 받는 주소(2026-10-08 사용자: info@pause8studio.com). 배포 환경에서 CONTACT_TO로 바꿀 수 있음
const TO = process.env.CONTACT_TO || 'info@pause8studio.com';
const DIST = path.resolve(process.env.STATIC_DIR || 'dist');
const PROD = process.env.NODE_ENV === 'production';
/** 통화: 믿을 수 있는 국가 헤더(GEO_HEADER, 없으면 Vercel·App Engine만) · ?cur 덮어쓰기는 개발 또는 CURRENCY_OVERRIDE=1일 때만 */
const GEO = geoHeaders();
const ALLOW_CUR_OVERRIDE = !PROD || process.env.CURRENCY_OVERRIDE === '1';
console.log(`통화 판별: ${GEO.length ? `국가 헤더(${GEO.join(', ')}) → ` : ''}뉴질랜드 IP 목록 → 그 밖은 USD${ALLOW_CUR_OVERRIDE ? ' · ?cur 확인용 덮어쓰기 켜짐' : ''}`);
// Vercel 함수는 요청 본문이 4.5MB까지라 첨부 합계 4MB(화면 안내 문구·src/ts/consult.ts와 같음)
const MAX_TOTAL = 4 * 1024 * 1024;

const app = express();
app.disable('x-powered-by');
// 배포 환경의 프록시(로드밸런서) 뒤에서 실제 접속 주소를 알기 위함. 프록시가 없으면 TRUST_PROXY=false
const tp = process.env.TRUST_PROXY ?? '1';
app.set('trust proxy', /^\d+$/.test(tp) ? Number(tp) : tp === 'true' ? true : tp === 'false' ? false : tp);

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

/* ── 메일 보내기 */
const smtpPort = Number(process.env.SMTP_PORT || 587);
const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  })
  : null;
console.log(transporter ? `메일: SMTP(${process.env.SMTP_HOST}:${smtpPort})` : '메일: SMTP 설정 없음 → FormSubmit 사용');

/** 받은 항목 이름 → 메일에 쓸 이름(화면 문구와 같음) */
const F = consult.fields as unknown as Record<string, string | string[]>;
const ORDER: [string, string][] = [
  ['consultType', '상담 종류'],
  // 메일에서 누구인지·어떻게 연락할지가 먼저 보이게(2026-10-12 사용자: 양식을 보기 좋게)
  ...['name', 'phone', 'email', 'company', 'country', 'interest', 'message']
    .map((k): [string, string] => [k, String(F[k])]),
];
const clean = (v: unknown, max = 5000) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v: unknown, max = 120) => clean(v, max).replace(/[\r\n]+/g, ' ');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function compose(body: Record<string, unknown>) {
  const rows: [string, string][] = [];
  for (const [key, label] of ORDER) {
    const v = body[key];
    let val = Array.isArray(v) ? v.map((x) => clean(x, 200)).filter(Boolean).join(', ') : clean(v);
    if (key === 'phone' && val && oneLine(body.phoneCode, 6)) val = `${oneLine(body.phoneCode, 6)} ${val}`; // 국가번호 + 번호
    if (val) rows.push([label, val]);
  }
  const type = oneLine(body.consultType, 60) || '상담';
  const name = oneLine(body.name, 60) || '이름 없음';
  const email = oneLine(body.email, 200);
  const page = oneLine(body._page, 300);
  const company = oneLine(body.company, 60);
  // 영어 페이지(/en)에서 온 문의: 제목에 EN, 맨 위에 '영어로 답장' 표시(2026-10-14)
  const en = oneLine(body.lang, 4) === 'en';
  if (en) rows.unshift(['언어', '영어 (영어로 답장해 주세요)']);
  const at = new Date().toLocaleString('ko-KR', { timeZone: 'Pacific/Auckland', dateStyle: 'long', timeStyle: 'short' });
  rows.push(['받은 시각', `${at} (뉴질랜드)`]);
  if (page) rows.push(['보낸 페이지', page]);
  const text = [`${consult.title}`, '', ...rows.map(([k, v]) => `■ ${k}\n${v}`)].join('\n');
  // 제목 앞 💻(2026-10-12 사용자: 메일함에서 눈에 잘 띄게)
  return { subject: `💻 [PAUSE 상담${en ? ' · EN' : ''}] ${type} · ${name}${company ? ` (${company})` : ''}`, text, rows, en, replyTo: EMAIL_RE.test(email) ? email : undefined };
}

async function viaSmtp(m: ReturnType<typeof compose>, files: Express.Multer.File[]) {
  if (!transporter) return false;
  try {
    await transporter.sendMail({
      from: `"PAUSE Studio 상담" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: TO,
      replyTo: m.replyTo,
      subject: m.subject,
      text: m.text,
      attachments: files.map((f) => ({ filename: f.originalname, content: f.buffer, contentType: f.mimetype })),
    });
    return true;
  } catch (err) {
    console.error('SMTP 전송 실패:', (err as Error).message); // 내용은 남기지 않음
    return false;
  }
}

async function viaFormSubmit(m: ReturnType<typeof compose>, files: Express.Multer.File[]) {
  try {
    const fd = new FormData();
    fd.append('_subject', m.subject);
    fd.append('_template', 'table');
    fd.append('_captcha', 'false');
    if (m.replyTo) fd.append('_replyto', m.replyTo);
    m.rows.forEach(([k, v]) => fd.append(k.replace(/ /g, ' '), v)); // 띄어쓰기가 밑줄로 바뀌지 않게(src/ts/consult.ts와 같음)
    files.forEach((f) => fd.append('attachment', new Blob([new Uint8Array(f.buffer)], { type: f.mimetype }), f.originalname));
    // FormSubmit은 어느 페이지에서 왔는지(Referer)가 없으면 거절하는 경우가 있어 사이트 주소를 붙임
    const site = process.env.SITE_URL || 'https://pause8studio.com';
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(TO)}`, { method: 'POST', body: fd, headers: { Accept: 'application/json', Referer: `${site}/`, Origin: site }, signal: AbortSignal.timeout(30000) });
    const data = await res.json().catch(() => ({})) as { success?: string | boolean; message?: string };
    const ok = res.ok && String(data.success) === 'true';
    if (!ok) console.error('FormSubmit 실패:', res.status, oneLine(data.message, 200));
    return ok;
  } catch (err) {
    console.error('FormSubmit 오류:', (err as Error).message);
    return false;
  }
}

/** 메일보다 먼저 저장(누락 방지). 저장소가 연결되어 있지 않으면(로컬 등) 건너뜀 */
/** 첨부 내려받기 링크: 비공개 저장소의 파일을 /api/file 로 내보냄. 링크마다 서명(HMAC)을 붙여 아는 사람만 열 수 있게, 만료 없음
 *  (2026-10-12 사용자 '첨부만 잘 되게': FormSubmit은 AJAX 전송에서 첨부를 빼고 보냄 → 메일에 링크로) */
const SITE = process.env.SITE_URL || 'https://pause8studio.com';
const sign = (p: string) => crypto.createHmac('sha256', process.env.FILE_LINK_SECRET || process.env.BLOB_READ_WRITE_TOKEN || '').update(p).digest('base64url').slice(0, 32);
const fileLink = (p: string) => `${SITE}/api/file?p=${encodeURIComponent(p)}&s=${sign(p)}`;

/** 메일보다 먼저 저장(누락 방지). 저장소가 연결되어 있지 않으면(로컬 등) 건너뜀. 저장한 첨부의 경로를 돌려줌 */
async function store(id: string, m: ReturnType<typeof compose>, files: Express.Multer.File[]) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { saved: false, paths: [] as string[] };
  try {
    const day = id.slice(0, 10);
    const paths = files.map((f, i) => `inquiries/${day}/${id}/${i + 1}-${f.originalname.replace(/[^\w.\-가-힣]/g, '_').slice(-80)}`);
    await Promise.all(files.map((f, i) => put(paths[i], f.buffer, { access: 'private', contentType: f.mimetype, addRandomSuffix: false })));
    await put(`inquiries/${day}/${id}/inquiry.json`, JSON.stringify({ id, subject: m.subject, replyTo: m.replyTo, rows: m.rows, files: files.map((f) => f.originalname), text: m.text }, null, 2), { access: 'private', contentType: 'application/json', addRandomSuffix: false });
    return { saved: true, paths };
  } catch (err) {
    console.error('신청서 저장 실패:', (err as Error).message);
    return { saved: false, paths: [] as string[] };
  }
}

/** 메일이 나갔다는 표시(문의별 mailed.txt). 이 표시가 없는 문의가 일정 시간 넘게 남으면 /api/status 가 '미전송'으로 알리고,
 *  감시(.github/workflows/watch.yml)가 주인에게 경고 메일을 보냄(2026-10-15 사용자: 문의 메일이 안 가면 알려 줘) */
async function markMailed(id: string) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  try { await put(`inquiries/${id.slice(0, 10)}/${id}/mailed.txt`, '1', { access: 'private', contentType: 'text/plain', addRandomSuffix: false, allowOverwrite: true }); }
  catch (err) { console.error('전송 표시 실패:', (err as Error).message); }
}
/** 최근 이틀 안의 문의 중 메일 전송 표시가 없고 PENDING_MIN분(기본 10)이 지난 것의 개수(개인 정보 없이 개수만) */
async function pendingCount() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { storage: false, pending: 0, total: 0 };
  const now = Date.now(), limit = Number(process.env.PENDING_MIN ?? 10) * 60 * 1000;
  // 이 기능을 켜기 전에 들어온 문의(표시가 없음)는 세지 않음
  const since = Date.parse(process.env.PENDING_SINCE ?? '2026-10-14T14:25:00Z');
  const days = [0, 1].map((d) => new Date(now - d * 86400000).toISOString().slice(0, 10));
  const byId = new Map<string, Set<string>>();
  for (const day of days) {
    let cursor: string | undefined;
    do {
      const r = await list({ prefix: `inquiries/${day}/`, limit: 1000, cursor });
      for (const b of r.blobs) { const [, , id, file] = b.pathname.split('/'); if (id && file) (byId.get(id) ?? byId.set(id, new Set()).get(id)!).add(file); }
      cursor = r.hasMore ? r.cursor : undefined;
    } while (cursor);
  }
  let pending = 0;
  for (const [id, files] of byId) {
    const t = Date.parse(id.replace(/T(\d\d)-(\d\d)-(\d\d)-(\d+)Z.*/, 'T$1:$2:$3.$4Z'));
    if (files.has('inquiry.json') && !files.has('mailed.txt') && Number.isFinite(t) && t > since && now - t > limit) pending++;
  }
  return { storage: true, pending, total: byId.size };
}

/** 손님에게 접수 확인 메일(SMTP가 있을 때만, 실패해도 신청 결과에는 영향 없음) */
async function receipt(m: ReturnType<typeof compose>) {
  if (!transporter || !m.replyTo) return;
  try {
    await transporter.sendMail({
      from: `"PAUSE Studio" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to: m.replyTo,
      replyTo: TO,
      subject: m.en ? '[PAUSE Studio] Your inquiry has been received' : '[PAUSE Studio] 상담 신청이 접수되었습니다',
      text: m.en
        ? ['Hi,', '', 'Thanks for reaching out — we\'ve received your inquiry and will contact you directly using the details you provided.', '', '— What you sent —', ...m.rows.map(([k, v]) => `■ ${k}\n${v}`), '', `For urgent matters: WhatsApp +64 20 488 7198 (wa.me/64204887198) · ${TO}`].join('\n')
        : ['안녕하세요, PAUSE Studio입니다.', '', '보내주신 상담 신청이 잘 접수되었습니다. 내용을 확인한 뒤 남겨주신 연락처로 직접 연락드리겠습니다.', '', '— 보내주신 내용 —', ...m.rows.map(([k, v]) => `■ ${k}\n${v}`), '', `급하신 경우: 카카오톡 cosmic0809 · ${TO}`].join('\n'),
    });
  } catch (err) {
    console.error('접수 확인 메일 실패:', (err as Error).message);
  }
}

/* ── 같은 곳에서 10분에 8번까지 */
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 8;
};

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_TOTAL, files: 10, fields: 60, fieldSize: 20000 } });

app.post('/api/contact', (req, res, next) => {
  if (limited(req.ip || 'unknown')) { res.status(429).json({ ok: false, code: 'rate_limited' }); return; }
  next();
}, upload.array('attachment', 10), async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const files = (req.files as Express.Multer.File[] | undefined) ?? [];
  if (clean(body._hp)) { res.json({ ok: true }); return; } // 자동 입력 프로그램: 조용히 버림
  if (!oneLine(body.name) || !EMAIL_RE.test(oneLine(body.email, 200))) { res.status(400).json({ ok: false, code: 'invalid' }); return; }
  if (files.reduce((a, f) => a + f.size, 0) > MAX_TOTAL) { res.status(413).json({ ok: false, code: 'too_large' }); return; }
  const m = compose(body);
  // 이 문의가 어디서 왔는지(구글광고 등)와 어느 나라에서 왔는지를 메일 맨 위 쪽에 적음(2026-12-15 사용자: 문의 받으면 출처·미국인지 알고 싶음)
  {
    let srcRaw: { ref?: unknown; click?: unknown; utm?: Record<string, unknown> } = {};
    try { srcRaw = JSON.parse(oneLine(body._src, 2000) || '{}'); } catch { /* 깨진 값은 무시 */ }
    const utm = Object.fromEntries(Object.entries(srcRaw.utm ?? {}).map(([k, v]) => [k, oneLine(v, 80)]).filter(([, v]) => v));
    const picked = classify({ ref: oneLine(srcRaw.ref, 300), ownHost: String(req.hostname || '').replace(/^www\./, ''), utm, click: oneLine(srcRaw.click, 12), app: '' });
    const country = GEO.map((h) => countryOf(req.headers[h])).find((x): x is string => Boolean(x))
      ?? (isNZ(req.ip) === true ? 'NZ' : isNZ(req.ip) === false ? '해외(국가 모름)' : '확인 불가');
    const label = picked.ch === 'ad' ? `${picked.src} (광고)` : picked.src;
    m.rows.unshift(['문의 출처', `${label} · ${country}`]);
    m.text = m.text.replace(`${consult.title}\n\n`, `${consult.title}\n\n■ 문의 출처\n${label} · ${country}\n\n`);
  }
  const id = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(3).toString('hex')}`;
  const { saved, paths } = await store(id, m, files);
  // 첨부는 메일에 내려받기 링크로(메일 서비스가 첨부를 빼더라도 받을 수 있게). 받은 시각 앞에 넣음
  if (paths.length) {
    const row: [string, string] = ['첨부 파일', paths.map((p, i) => `${files[i].originalname}\n${fileLink(p)}`).join('\n\n')];
    const at = m.rows.findIndex(([k]) => k === '받은 시각');
    m.rows.splice(at < 0 ? m.rows.length : at, 0, row);
    m.text += `\n\n■ 첨부 파일\n${row[1]}`;
  }
  const ok = (await viaSmtp(m, files)) || (await viaFormSubmit(m, files));
  if (ok) { await receipt(m); if (saved) await markMailed(id); }
  console.log(`상담 신청 ${id}: 저장 ${saved ? '됨' : '안 됨'} · 메일 ${ok ? '전송됨' : '전송 실패'} (${oneLine(body.consultType, 40) || '-'}, 첨부 ${files.length}개)`);
  // 메일이 안 나갔으면 손님 브라우저가 FormSubmit으로 직접 보내도록 정리된 내용을 돌려줌(FormSubmit은 서버에서 보내면 403으로 막음)
  // 실패도 200으로: 앞단 Cloudflare가 5xx 응답 본문을 자기 오류 화면으로 바꿔 relay가 사라지기 때문(2026-10-12 실제로 겪음)
  res.status(200).json(ok ? { ok, id } : { ok, saved, id, relay: { to: TO, subject: m.subject, replyTo: m.replyTo, rows: m.rows } });
});

app.get('/api/health', (_req, res) => { res.json({ ok: true }); });
/** 손님 브라우저가 대신 보낸(relay) 메일이 성공했다는 신호. id는 신청한 사람만 아는 무작위 값 */
app.post('/api/mailed', express.json({ limit: '2kb' }), async (req, res) => {
  const id = String((req.body as { id?: unknown })?.id ?? '');
  if (!/^\d{4}-\d\d-\d\dT[\d-]+Z-[0-9a-f]{6}$/.test(id)) { res.status(400).json({ ok: false }); return; }
  await markMailed(id);
  res.json({ ok: true });
});
/** 감시용: 서버·저장소가 살아 있고 메일이 안 나간 문의가 없는지. 개인 정보 없이 개수만 */
app.get('/api/status', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try { const s = await pendingCount(); res.json({ ok: s.pending === 0, ...s }); }
  catch (err) { console.error('상태 확인 실패:', (err as Error).message); res.json({ ok: false, error: 'storage' }); }
});
app.get('/api/file', async (req, res) => {
  const p = String(req.query.p || ''), s = String(req.query.s || '');
  const want = sign(p);
  if (!p.startsWith('inquiries/') || s.length !== want.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want))) { res.status(404).type('text/plain').send('Not found'); return; }
  try {
    const r = await get(p, { access: 'private' });
    if (!r || r.statusCode !== 200) { res.status(404).type('text/plain').send('Not found'); return; }
    const name = p.split('/').pop()!.replace(/^\d+-/, '');
    res.setHeader('Content-Type', r.blob.contentType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(name)}`);
    res.setHeader('Cache-Control', 'private, no-store');
    Readable.fromWeb(r.stream as Parameters<typeof Readable.fromWeb>[0]).pipe(res);
  } catch (err) {
    console.error('첨부 내려받기 실패:', (err as Error).message);
    res.status(500).type('text/plain').send('Error');
  }
});
/** 배포 후 확인용: 이 접속이 어떤 통화로 보이는지와 판별 근거만(IP 등 개인 정보는 돌려주지 않음) */
app.get('/api/currency', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json(detectCurrency(req.headers, req.ip, GEO));
});

/* ── 방문 통계(2026-11-09 사용자: /admin 에서 나만 보는 방문자 대시보드)
 * 수집: 페이지가 /api/t 로 짧은 기록을 보냄(쿠키 없음, 방문자 표시는 그 브라우저의 무작위 값). IP는 저장하지 않고 나라·도시만
 * 보기: /admin 비밀번호(ADMIN_PASSWORD) → 서명한 쿠키(30일). 관리자로 로그인한 브라우저의 방문은 세지 않음 */
const cookieOf = (req: Request, name: string) => {
  const m = new RegExp(`(?:^|;\\s*)${name}=([^;]+)`).exec(String(req.headers.cookie || ''));
  return m ? decodeURIComponent(m[1]) : '';
};
const ADMIN_PW = process.env.ADMIN_PASSWORD || '';
// 비밀번호를 바꾸면 이전 로그인은 모두 풀림
const ADMIN_KEY = crypto.createHash('sha256').update(`${process.env.ADMIN_SECRET || ''}|${ADMIN_PW}|${process.env.BLOB_READ_WRITE_TOKEN || ''}`).digest();
const adminSig = (exp: string) => crypto.createHmac('sha256', ADMIN_KEY).update(`admin:${exp}`).digest('base64url');
function isAdmin(req: Request) {
  if (!ADMIN_PW) return false;
  const [exp, sig] = cookieOf(req, 'ps_admin').split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const want = adminSig(exp);
  return sig.length === want.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}
const needAdmin = (req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (!isAdmin(req)) { res.status(401).json({ ok: false, code: ADMIN_PW ? 'login' : 'not_configured' }); return; }
  next();
};
const str = (v: unknown, max = 200) => oneLine(v, max);
const hitsT = new Map<string, number[]>();

app.post('/api/t', express.text({ type: '*/*', limit: '8kb' }), async (req, res) => {
  // 기록을 다 쓴 뒤에 답함(Vercel 함수는 답한 뒤의 작업이 멈출 수 있음). sendBeacon이라 방문자 화면은 기다리지 않음
  try {
    const ua = String(req.headers['user-agent'] || '');
    if (isBot(ua) || isAdmin(req)) return;
    const ip = req.ip || 'unknown', now = Date.now();
    const recent = (hitsT.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
    recent.push(now); hitsT.set(ip, recent);
    if (hitsT.size > 5000) hitsT.clear();
    if (recent.length > 200) return;
    const b = JSON.parse(typeof req.body === 'string' ? req.body : '{}') as Record<string, unknown>;
    const k = str(b.k, 8);
    if (!['pv', 'leave', 'goal'].includes(k)) return;
    const s = str(b.s, 24), v = str(b.v, 24);
    if (!/^[a-z0-9]{8,24}$/.test(s) || !/^[a-z0-9]{8,24}$/.test(v)) return;
    let p = str(b.p, 160) || '/';
    if (!p.startsWith('/') || p.startsWith('/admin')) return;
    p = p.replace(/\/+$/, '') || '/';
    const e: Ev = { k: k as Ev['k'], t: now, s, v, p };
    if (k === 'pv') {
      const q = (b.q && typeof b.q === 'object' ? b.q : {}) as Record<string, unknown>;
      const utm = Object.fromEntries(['source', 'medium', 'campaign', 'content', 'term'].map((x) => [x, str(q[x], 80)]).filter(([, x]) => x));
      const ui = parseUA(ua, b.touch === true);
      const cf = Boolean(req.headers['cf-ipcountry']); // Cloudflare를 거친 요청이면 Vercel 위치 헤더는 Cloudflare 서버 위치라 쓰지 않음
      const h = (name: string) => { try { return decodeURIComponent(str(req.headers[name], 80)); } catch { return str(req.headers[name], 80); } };
      const country = (GEO.map((x) => str(req.headers[x], 8).split(',')[0].toUpperCase()).find((x) => /^[A-Z]{2}$/.test(x) && x !== 'XX' && x !== 'T1')) || '';
      // 도시: Cloudflare가 방문자 위치 헤더(cf-ipcity)를 주면 그것. 없으면 Vercel 헤더인데, Cloudflare를 거치면 이것은 방문자와 가까운
      // Cloudflare 서버의 도시라(보통 같은 대도시권) 나라가 같을 때만 '가까운 대도시'로 씀
      const city = () => {
        if (h('cf-ipcity')) return { ct: h('cf-ipcity'), rg: h('cf-region') || undefined };
        const vc = h('x-vercel-ip-country').toUpperCase();
        if (h('x-vercel-ip-city') && (!cf || vc === country)) return { ct: h('x-vercel-ip-city'), rg: h('x-vercel-ip-country-region') || undefined };
        return {};
      };
      const ref = str(b.ref, 300);
      const src = classify({ ref, ownHost: String(req.hostname || '').replace(/^www\./, ''), utm, click: str(b.click, 12), app: ui.app, appChannel: ui.appChannel });
      Object.assign(e, {
        nv: b.nv === true ? 1 : undefined, src: src.src, ch: src.ch, host: src.host || undefined,
        // 앞 페이지 주소는 물음표 뒤(개인 정보가 섞일 수 있음)를 빼고 저장
        ref: src.host ? ref.split(/[?#]/)[0].slice(0, 200) : undefined,
        cmp: src.cmp || undefined, med: src.med || undefined, cnt: src.cnt || undefined, term: src.term || undefined,
        c: country || undefined, ...city(),
        tz: str(b.tz, 40) || undefined, l: str(b.l, 12) || undefined, sw: Number(b.sw) > 0 ? Math.round(Number(b.sw)) : undefined,
        d: ui.device, b: ui.browser, o: ui.os, app: ui.app || undefined,
      });
    } else if (k === 'leave') {
      e.dur = Math.max(0, Math.min(Math.round(Number(b.dur) || 0), 1800));
      e.sc = Math.max(0, Math.min(Math.round(Number(b.sc) || 0), 100));
      if (Array.isArray(b.secs)) e.secs = b.secs.slice(0, 40).map((x) => str(x, 30)).filter((x) => /^[\w-]+$/.test(x));
      if (!e.dur && !e.sc) return;
    } else {
      e.g = str(b.g, 30);
      if (!/^[a-z_]+$/.test(e.g)) return;
    }
    await append(now, JSON.stringify(e));
  } catch (err) {
    console.error('통계 기록 실패:', (err as Error).message);
  } finally {
    res.status(204).end();
  }
});

// Vercel 무료 플랜은 배포당 함수 12개까지라 관리자 주소는 함수 하나(/api/admin?a=login|logout|stats|links)로 받고 여기서 나눔
app.use((req, _res, next) => {
  const a = String(req.query.a || '');
  if (req.path === '/api/admin' && /^(login|logout|stats|links)$/.test(a)) req.url = req.url.replace(/^\/api\/admin\/?/, `/api/admin/${a}`);
  next();
});
app.post('/api/admin/login', express.json({ limit: '2kb' }), async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ADMIN_PW) { res.status(503).json({ ok: false, code: 'not_configured' }); return; }
  // 같은 곳에서 15분에 8번까지(서버가 여러 대여도 저장소에서 같이 셈)
  const tries = await bump(`a:login:${crypto.createHash('sha256').update(req.ip || '').digest('hex').slice(0, 16)}`, 900).catch(() => 0);
  if (tries > 8) { res.status(429).json({ ok: false, code: 'rate_limited' }); return; }
  const given = crypto.createHash('sha256').update(String((req.body as { password?: unknown })?.password ?? '')).digest();
  const want = crypto.createHash('sha256').update(ADMIN_PW).digest();
  await new Promise((r) => setTimeout(r, 400)); // 비밀번호 맞히기 속도를 늦춤
  if (!crypto.timingSafeEqual(given, want)) { res.status(401).json({ ok: false, code: 'wrong' }); return; }
  const exp = String(Date.now() + 30 * 86400000);
  res.setHeader('Set-Cookie', `ps_admin=${exp}.${adminSig(exp)}; Path=/; Max-Age=${30 * 86400}; HttpOnly; SameSite=Strict${PROD ? '; Secure' : ''}`);
  res.json({ ok: true });
});
app.post('/api/admin/logout', (_req, res) => {
  res.setHeader('Set-Cookie', `ps_admin=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict${PROD ? '; Secure' : ''}`);
  res.json({ ok: true });
});

const DAY_RE = /^\d{4}-\d\d-\d\d$/;
app.get('/api/admin/stats', needAdmin, async (req, res) => {
  const today = nzDay(Date.now());
  const to = DAY_RE.test(String(req.query.to)) ? String(req.query.to) : today;
  const from = DAY_RE.test(String(req.query.from)) ? String(req.query.from) : to;
  if (from > to) { res.status(400).json({ ok: false }); return; }
  try { res.json({ ok: true, storage: hasStore, today, ...(await report(from, to)) }); }
  catch (err) { console.error('통계 읽기 실패:', (err as Error).message); res.status(500).json({ ok: false, code: 'storage' }); }
});

/** 추적 링크(광고 글마다 다른 주소) — 대표가 만든 목록을 저장해 두고 다시 복사할 수 있게 */
app.get('/api/admin/links', needAdmin, async (_req, res) => {
  try {
    const all = await hashAll('a:links');
    res.json({ ok: true, links: Object.values(all).map((x) => JSON.parse(x)).sort((a, b) => b.created - a.created) });
  } catch (err) { console.error('링크 읽기 실패:', (err as Error).message); res.status(500).json({ ok: false }); }
});
app.post('/api/admin/links', needAdmin, express.json({ limit: '4kb' }), async (req, res) => {
  const b = (req.body ?? {}) as Record<string, unknown>;
  if (b.remove) { await hashDel('a:links', str(b.remove, 20)); res.json({ ok: true }); return; }
  const url = str(b.url, 600);
  if (!/^https:\/\/[^\s]+$/.test(url)) { res.status(400).json({ ok: false }); return; }
  const link = { id: crypto.randomBytes(5).toString('hex'), name: str(b.name, 80), url, source: str(b.source, 60), campaign: str(b.campaign, 80), content: str(b.content, 80), created: Date.now() };
  await hashSet('a:links', link.id, JSON.stringify(link));
  res.json({ ok: true, link });
});

// 업로드 크기 초과 등
app.use('/api',(err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  void _next;
  if (err instanceof multer.MulterError) {
    res.status(err.code === 'LIMIT_FILE_SIZE' ? 413 : 400).json({ ok: false, code: err.code });
    return;
  }
  console.error('API 오류:', (err as Error)?.message);
  res.status(500).json({ ok: false });
});

/** 첫 화면: 방문자마다 통화가 달라 공용 캐시(CDN)에 저장하지 않게 하고, 처음부터 맞는 통화로 보낸다(바뀌며 깜빡이지 않게) */
function sendPage(req: Request, res: Response, html: string) {
  res.setHeader('Cache-Control', 'private, no-cache');
  const cur = overrideFrom(req.query.cur, ALLOW_CUR_OVERRIDE) ?? detectCurrency(req.headers, req.ip, GEO).currency;
  res.type('html').send(withCurrency(html, cur));
}

/** 관리자 화면: 검색엔진에 안 나오게, 어디에도 저장되지 않게(내용은 로그인 뒤 /api/admin/stats 로만 받음) */
function adminPage(res: Response, html: string) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.type('html').send(html);
}

async function setup(): Promise<Express> {
  if (!PROD) {
    // 개발: Vite가 index.html·스크립트·스타일을 바로 처리(첫 화면만 통화 표시를 넣어 직접 보냄)
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.get(['/', '/index.html', '/en', '/en/', '/en/index.html'], async (req, res, next) => {
      try {
        const en = req.path.startsWith('/en');
        sendPage(req, res, await vite.transformIndexHtml(req.originalUrl, fs.readFileSync(path.resolve(en ? 'en/index.html' : 'index.html'), 'utf8')));
      } catch (err) { next(err); }
    });
    app.get(['/admin', '/admin/'], async (req, res, next) => {
      try { adminPage(res, await vite.transformIndexHtml(req.originalUrl, fs.readFileSync(path.resolve('admin.html'), 'utf8'))); } catch (err) { next(err); }
    });
    app.get(/^\/en\/(web-design-[a-z-]+)\/?$/, (req, res, next) => {
      const f = path.resolve('en', req.params[0], 'index.html');
      if (!fs.existsSync(f)) { next(); return; }
      res.type('html').send(fs.readFileSync(f, 'utf8'));
    });
    app.use(vite.middlewares);
  } else {
    if (!fs.existsSync(path.join(DIST, 'index.html'))) throw new Error(`빌드 결과가 없습니다: ${DIST} (npm run build)`);
    const page = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
    const pageEn = fs.readFileSync(path.join(DIST, 'en/index.html'), 'utf8');
    withCurrency(page, 'NZD'); withCurrency(pageEn, 'NZD'); // 시작할 때 한 번 확인(통화 표시를 넣을 자리가 없으면 바로 알림)
    app.get(['/', '/index.html'], (req, res) => sendPage(req, res, page));
    const pageAdmin = fs.readFileSync(path.join(DIST, 'admin.html'), 'utf8');
    app.get(['/admin', '/admin/'], (_req, res) => adminPage(res, pageAdmin));
    app.get(['/en', '/en/', '/en/index.html'], (req, res) => sendPage(req, res, pageEn));
    // 도시별 안내 페이지(정적, 통화 전환 없음)
    app.get(/^\/en\/(web-design-[a-z-]+)\/?$/, (req, res, next) => {
      const f = path.join(DIST, 'en', req.params[0], 'index.html');
      if (!fs.existsSync(f)) { next(); return; }
      res.setHeader('Cache-Control', 'no-cache');
      res.type('html').send(fs.readFileSync(f, 'utf8'));
    });
    app.use(express.static(DIST, {
      index: false,
      setHeaders(res, file) {
        const rel = path.relative(DIST, file).split(path.sep).join('/');
        if (rel.startsWith('assets/')) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        else if (rel.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
        else res.setHeader('Cache-Control', 'public, max-age=604800');
      },
    }));
    // 예전 주소(/promo-image 등)는 첫 화면으로. 파일 요청(확장자 있음)은 404
    app.use((req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') { res.status(404).end(); return; }
      if (path.extname(req.path)) { res.status(404).type('text/plain').send('Not found'); return; }
      res.redirect(301, '/');
    });
  }
  return app;
}

/** Vercel 함수(scripts/vercel.mjs)는 이 약속을 받아 요청을 넘김. 그 밖에서는 바로 포트를 염 */
export const ready = setup();
if (!process.env.VERCEL) {
  ready.then((a) => a.listen(PORT, '0.0.0.0', () => console.log(`http://localhost:${PORT}`))).catch((err) => { console.error(err); process.exit(1); });
}
