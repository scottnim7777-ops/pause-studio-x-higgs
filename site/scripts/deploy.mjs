// 운영 배포 한 번에: 빌드 → 서버 함수 묶기 → 함수가 들어 있는지 확인 → 배포 → 실제 주소 검증
// 실행: cd site && npm run deploy   (이 명령 말고 vercel deploy를 직접 치지 않는다)
// 2026-12-08~10 사고: 서버 함수 없이 정적 파일만 배포돼 /api/* 가 404 → 통화 USD 고정·문의 접수 실패. 다시는 안 나게 아래를 모두 통과해야 끝난다.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCOPE = 'scottnim7777-4767s-projects';
const LIVE = process.env.LIVE_URL || 'https://pause8studio.com';
const run = (cmd) => execSync(cmd, { cwd: SITE, stdio: 'inherit' });
const fail = (msg) => { console.error(`\n✗ 배포 중단/실패: ${msg}`); process.exit(1); };

const VERIFY_ONLY = process.argv.includes('--verify'); // 배포 없이 운영 주소만 점검: npm run verify:live
if (!VERIFY_ONLY) {
run('npm run build');
run('node scripts/vercel.mjs');

// 1) 배포 묶음에 서버 함수가 있어야 함
const fnDir = path.join(SITE, '.vercel/output/functions');
const need = ['index.func', 'en.func', 'admin.func', 'api/contact.func', 'api/currency.func', 'api/health.func', 'api/status.func', 'api/t.func', 'api/mailed.func'];
const missing = need.filter((f) => !fs.existsSync(path.join(fnDir, f)));
if (missing.length) fail(`서버 함수가 묶음에 없음: ${missing.join(', ')}`);

if (process.argv.includes('--dry')) { console.log('✓ 묶음 확인 완료(--dry: 배포 안 함)'); process.exit(0); }
run(`vercel deploy --prebuilt --prod --scope ${SCOPE}`);
}

// 2) 실제 주소가 서버 함수로 응답해야 함(퍼질 때까지 몇 번 재시도)
const get = async (p, init) => { try { const r = await fetch(LIVE + p, { ...init, signal: AbortSignal.timeout(20000) }); return { s: r.status, t: await r.text() }; } catch (e) { return { s: 0, t: String(e) }; } };
let last = '';
for (let i = 0; i < 6; i++) {
  const probes = {
    currency: await get('/api/currency'),
    health: await get('/api/health'),
    status: await get('/api/status'),
    contact: await get('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }),
  };
  const okCur = probes.currency.s === 200 && /"currency":"(NZD|USD)"/.test(probes.currency.t);
  const okStatus = probes.status.s === 200 && /"storage":true/.test(probes.status.t) && /"ok":true/.test(probes.status.t);
  const okContact = probes.contact.s === 400; // 빈 본문은 400(서버가 받았다는 뜻). 404면 함수가 없는 것
  if (probes.health.s === 200 && okCur && okStatus && okContact) {
    console.log('\n✓ 배포 검증 통과 — /api/currency · /api/health · /api/status(저장소 연결, 메일 대기 0) · /api/contact 모두 정상');
    console.log('  마지막으로 한 가지: 실제 브라우저로 상담 신청 1건을 접수해 "접수되었습니다" 화면까지 확인하세요(ego-browser 가능).');
    process.exit(0);
  }
  last = JSON.stringify(Object.fromEntries(Object.entries(probes).map(([k, v]) => [k, v.s])));
  await new Promise((r) => setTimeout(r, 5000));
}
fail(`배포는 됐지만 운영 주소 검증 실패(상태 코드: ${last}). 이전 배포로 되돌리거나 다시 배포하세요(vercel rollback).`);
