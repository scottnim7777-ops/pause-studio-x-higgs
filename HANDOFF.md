# 인수인계 (2026-10-10, 9차 작업 중단 지점)

새 Claude Code 세션은 이 파일부터 읽고 이어서 진행. 브랜치: `claude/charming-euler-bt8uf2`.
기존 규칙은 docs/STATE.md · docs/DESIGN_SYSTEM.md 참고(API 키 출력 금지, 공개 저장소, 가상 브랜드 표기, PR 만들지 않기, docs/BUSINESS_POLICY_2026-10.md 수정 금지).

## 9차 사용자 요청과 진행 상태
1. WEBSITE 장 제목 코드 효과 — 완료(타이핑 <h2> → Times → 제목 글꼴 → 검사기 상자). `.cw`(page.ts codeWord, main.css, ui.ts initCodeWord)
2. 흔한 템플릿 VS 맞춤 디자인 — 완료(3줄 대결 카드, VS 동그라미+선, 광학 정렬)
3. BEFORE/AFTER 중복 — 완료(아래 설명은 화살표만)
4. $0 높낮이 — 완료(top .1em, 측정으로 바닥 맞춤)
5. 전체 글자 점검 — 일부(제목 글꼴 word-spacing .09em). 남음: 1440/390 전 섹션 줄바꿈·고아줄 점검, 모바일 장 제목 크기 키우기
6. 선언문 효과 — 완료(보일 때마다 다시 타이핑, ui.ts initScrub)
7. '해방되세요' — 완료(빨간 펜: 관리비 줄긋기 + 밑줄, ui.ts initPen)
8. 헤더·푸터 로고 모션 — 완료(‖ 막대 → 고리 → 글씨 → 점, initLogo)
9. AI 광고영상 4편(서로 다른 감독 스타일) — tools/adv31/
   - pause.py(자체 광고, 로고를 투사·모니터·형압 명함에) 완료 → site/public/media/film/pause.mp4
   - mireille.py(파스텔 타블로, 빈 쟁반=v31-b3-empty Nano Banana) 완료
   - soom.py(검은 공간 미니멀) 완료
   - bam.py 재렌더·finish.py 완료(2026-10-10). 렌더 전 `bash tools/fetch-fonts.sh` 필요(Windows는 SUIT ttf 변환을 python으로 직접)
   - 예전 ondo/route/daon/before-1200 파일 삭제 완료
   - 파이썬 패키지: numpy opencv-python pillow scipy fonttools brotli onnxruntime
10. 마무리 완료(2026-10-10): 점검 165/165, 접근성 위반 0, 미리보기 17판. 이전 메모 — tests/smoke.cjs 갱신(film 탭 키 ondo/daon → mireille/bam, 새 효과 검사), a11y, docs(STATE·DESIGN_SYSTEM·README·CONTENT_MAP·higgsfield/COSTS.md: v31 스틸 21×0.12 + Nano Banana 2 크레딧, Kling $0.21), 미리보기 아티팩트 16판, 커밋·푸시, 한국어 보고
- Higgsfield 크레딧: 남은 약 5.6 (사용자: 남은 예산 모두 써도 됨, 추가 충전 없음)

## 10차 사용자 피드백(2026-10-10) — 9개 모두 완료(자세한 모양은 docs/DESIGN_SYSTEM.md 7장 '열 번째 피드백')
1. 헤더·푸터 로고 모션: 멈춤 모양(‖) 빼기. 'PAUSE Studio' 글씨가 나타나는 방식이 성의 없음 → 사이트 무드에 맞게 더 창의적으로
2. '실제로 만든 웹사이트입니다.'(포트폴리오 제목)에 어울리는 효과
3. '이런 대표님께 강력히 추천합니다' 옆 체크(✓) 없애기
4. CHAPTER 01 WEBSITE 코드 효과(<h2> 타이핑·검사기 상자): 만들다 만 것처럼 어색하고 허접함 → 새로
5. '흔한 템플릿 VS 맞춤 디자인' 제목: 허접함 → 새로
6. 총비용 계산하기의 빨간 펜 모양 세 개 없애기(어색함)
7. 질문 탭(웹사이트 · AI 광고영상): 예쁘지만 두 개를 고를 수 있다는 걸 모를 것 같음 → 고를 수 있다는 게 보이게
8. 대표 서신('단순히 시키는 대로만 만들지 않습니다 … 사장님보다 더 사장님 같은 마음으로'): 좋지만 너무 느리고 배경이 시꺼멓기만 함 → 개선
9. 문의 '매달 나가는 웹사이트 관리비, 스트레스에서 해방되세요.' 빨간 펜 효과: 완전 어색하고 허접함 → 새로

## 11차 사용자 피드백(2026-10-10)
- 웹사이트 효과 완료(커밋 62864e2): WEBSITE 코드 해독 등장, 비교 제목 한 줄 대결 배치, 포트폴리오 제목 로딩 막대, '사진만으로' 현상, '모았습니다.' 모임, 효과는 화면 진입 즉시(86%)·재생 시간 단축. 미리보기 같은 주소 4버전.
- **AI 광고영상 4편 다시 만들기 — 콘티 승인 대기**: docs/AD_STORYBOARD_v32.md (한 편 7초, 3컷). 사용자 승인 전 생성 금지.
- Higgsfield 키: 사용자가 새로 발급, 저장소 밖 `.env.local`(git 무시)에만 저장. 출력·커밋 금지.

## 12차(2026-10-12) — 새 사이트 Vercel 배포 · 문의 메일
- 새 사이트 임시 주소: https://pause-studio-three.vercel.app (Vercel 계정 scottnim7777-4767, 프로젝트 `pause-studio`)
  - 배포: `cd site && npm run build && node scripts/vercel.mjs && vercel deploy --prebuilt --prod`
- 문의 흐름: ① 비공개 Blob 저장소 `pause-inquiries`에 신청서·첨부 먼저 저장(`inquiries/날짜/아이디/`) ② 서버 SMTP(설정 시) ③ 실패하면 손님 브라우저가 FormSubmit으로 info@pause8studio.com에 직접 전송. 첨부 합계 4MB(Vercel 한도)
  - FormSubmit은 서버에서 보내면 403 → 브라우저 전송만 됨. 첫 사용 확인 메일을 info@로 보냄(2026-10-12 발송) → 사용자 승인 완료(2026-10-12), 브라우저 전송 성공 확인
- 2026-10-12 pause8studio.com 연결 완료(Cloudflare TXT `_vercel` 2줄로 소유 확인 → 예전 다른 계정 프로젝트에서 넘어옴). www → 기본 주소 308. 통화는 cf-ipcountry 먼저
- 실제 상담 창 → 저장 + FormSubmit → '접수 완료' 확인. 서버는 메일 실패도 200으로 응답(Cloudflare가 5xx 본문을 바꿔 relay가 사라짐)
- 문의 메일 제목 `💻 [PAUSE 상담] 종류 · 이름 (회사)`, FormSubmit 표 양식

## 13차(2026-10-14) — 영어판 기획
- 기획서: `docs/EN_PLAN.md` (구현은 Sonnet 세션 예정). `/` 한국어 · `/en` 영어, 국기 SVG 알약 버튼, 효과 단어 짝, 영어 글꼴, 검색·문의 메일까지.
- 2026-10-14 영어판 구현·배포 완료: `/en`, 국기 버튼, 영어 글꼴, 점검(ko 163 · en 19 · a11y 0). 자세한 내용은 `docs/EN_PLAN.md` 맨 아래 '구현 결과'. 영어 문구는 사용자 확인 대기(사실 약속 문구 목록 있음).
- 2026-10-14 2차: 로고 전환(ts/transition.ts), 언어 자동 선택(index.template.html 머리 스크립트: 브라우저 언어 목록에 ko가 없으면 /en, 봇 제외, 선택 기억 ps-lang), 언어 버튼 확대, 영어 베기선 보정, 구글 노출 정리(docs/GOOGLE_LISTING.md). 영어 점검 25.
- 2026-10-15 사이트 감시: `.github/workflows/watch.yml`(30분마다 한·영 첫 화면, /api/health, 사이트맵, 문의 기능, /api/status). 이상이면 30초 뒤 재확인 → 그래도 이상이면 ① GitHub 이슈 `사이트감시` 열기/댓글 ② 점검을 실패로 끝내 GitHub이 저장소 주인에게 메일. info@ 직접 발송은 FormSubmit이 GitHub 서버를 막아 불가(시험 확인). 시험: `gh workflow run watch.yml -f site=https://pause8studio.invalid`(이슈가 열리니 끝나면 닫기).
  - 서버: 문의별 `mailed.txt` 표시, `POST /api/mailed`(손님 브라우저 relay 성공 보고), `GET /api/status`(메일이 안 나간 문의 개수, `PENDING_MIN` 기본 10분, `PENDING_SINCE` 기본 2026-10-14T14:25Z 이전 문의 제외).
  - 한계: 점검 간격 30분, 저장소가 60일 무활동이면 GitHub이 예약 실행을 끌 수 있음.

## 2026-10-22 — 영어 페이지 대상 바꿈 · WhatsApp
- 언어는 나라가 아닌 브라우저 언어로 정함(그대로 유지). 통화만 나라(IP)로 정함.
- 영어 페이지(/en)는 한인이 아닌 현지 전체가 대상. 첫 화면 `First impressions take 50 milliseconds.` / `Look the part. Get chosen.`(사용자 선택). 영어 전체를 원어민 기준으로 다시 씀. 한국어·영어 모두 가능하다는 점은 강점으로 유지.
- 영어 공유 이미지 `og-en-20261022.jpg`: 사용자 카드에서 한글만 지운 `tools/og/bg-en.png` + `tools/og/og-en.html` → `node tools/og/render.mjs og-en.html og-en-20261022.jpg`. 한국어 og-20261013.jpg(사용자 제작)는 덮어쓰지 않음.
- 메신저는 언어별 `chat`(ko.ts 카카오톡 / en.ts WhatsApp wa.me/64204887198, QR `media/whatsapp-qr.png`).
- WhatsApp 프로필 사진: 바탕화면 `PauseStudio/WhatsApp 프로필/`(저장소 밖).
- 배포: 이 세션의 자동 모드는 실제 배포를 막아서 사용자가 `!`로 실행함. 실제 사이트 반영, 감시 점검 '이상 없음' 확인.

## 2026-10-23 — 미국 노출 작업(SEO)
- 사용자 목표: 미국 거주 한인 + 현지 미국인에게 검색으로 닿기. 주소는 오클랜드 그대로(가짜 미국 주소 금지, 구글 정책 위반).
- 미국 도시 3곳 영어 안내 페이지: `/en/web-design-los-angeles` · `-new-york` · `-atlanta` (`site/scripts/render-cities.ts`, render.ts가 호출, 문구는 도시 배열 한 곳에서). 사이트맵 추가, `/en` 푸터 'Serving' 열에서 링크. 서버(server.ts)·Vercel(vercel.mjs 라우트)에 연결.
- 배포는 사용자가 `!`로 실행해야 반영됨(아직 배포 전일 수 있음). 배포 후 Search Console 색인 요청 4개(`/en` + 도시 3곳)는 사용자가 소유 계정으로 직접(이 PC 크롬의 구글 계정에는 속성이 없음).
- 확인 대기 문구: '미국보다 대략 하루 앞서 있어 통화 시간을 맞춘다', 도시별 한인 지역 언급(Koreatown·Duluth·Suwanee).
- 이어서: 구글 프로필 서비스 지역에 3도시 추가, Clutch·Yelp 등록(소개 글은 영어로 써 줌), 구글 광고 소액 2주 테스트, 후기 확보. 업종별 페이지는 사용자가 반대해 접음.
- 점검: Playwright가 이 PC에 없어 tests/*.cjs는 못 돌림(새 페이지는 화면 글 표기 규칙을 직접 확인).

## 2026-11-09 — 방문 통계 대시보드(/admin)
- 사용자 요청: 광고 글을 올리는데 몇 명이 어디서 무슨 링크로 들어왔는지 모름 → 대표만 보는 /admin.
- 수집: `src/ts/track.ts`(첫 화면·영어·도시 페이지 모두) → `/api/t`. 쿠키 없음, IP 저장 안 함, 로봇(navigator.webdriver 포함)과 로그인한 관리자 기기 제외. 상담 신청 완료는 consult.ts에서 `goal('consult_submit')`.
- 서버: `server.ts`의 '방문 통계' 구역, 분류 `src/analytics/classify.ts`, 집계 `report.ts`, 저장 `store.ts`(Neon Postgres 무료 플랜, DATABASE_URL · Upstash REST도 받음 · 없으면 메모리. 마켓플레이스 Upstash·Redis는 이 계정에 무료 플랜이 없음). 문의 Blob과 일부러 분리(무료 한도 충돌 시 문의 저장이 멈출 수 있어서).
- 화면: `admin.html` + `src/admin/`. 비밀번호 = Vercel 환경 변수 ADMIN_PASSWORD(저장소에 없음, 로컬은 .env.local). 관리자 CSS는 `?inline`으로 넣고 vite 플러그인이 admin.html의 사이트 CSS 링크를 뺌(빼지 않으면 사이트 CSS와 충돌).
- 연령·성별은 웹사이트가 알 수 없어 넣지 않음(광고 관리자 인구 통계로 안내). 도시는 Cloudflare 경유라 '가까운 대도시' 기준.
- 2026-11-09: Neon(pause-analytics, free_v3) 연결·ADMIN_PASSWORD(Production·Preview) 등록 완료, 미리보기 배포에서 저장·로그인·통계 확인. Vercel 무료 플랜 함수 12개 한도 때문에 관리자 API는 /api/admin?a=login|logout|stats|links 하나(지금 함수 11개 — 더 늘리면 배포 실패). 실제 배포(--prod)는 자동 모드가 막아 사용자가 실행.
- 2026-11-09 실제 배포 완료(dpl_GFJ7WWRfX7J2HxA9nUoTc9eeQzBd): 첫 화면 200, /admin 200, 로그인 200, 로그인 없는 통계 401, CSS 파일 이름 일치. 로그인 요청의 필드 이름은 `password`.
- 2026-11-12 화면을 쉽게 다시 짬(사용자: "내용은 많은데 눈에 안 들어와", "직접 접속이 뭐야"): 몇 명 → 어디서 → 내 광고 글 → 나라 → 최근 들어온 사람, 단위는 '명', 나머지는 '더 자세히'에 접음. 실제 배포 완료(dpl_ALRFpWfVFEhGjT7t7FDYqGWs3vwn). 사용자가 `!`로 배포할 때 'Not authorized'가 두 번 났다가 다시 하니 됨. 줄은 절대 경로로 줘야 함(셸 위치가 바뀜).

## 2026-11-28~30 — ChatGPT 입점 · 미국 노출 · 외부 등록 · 광고 전략 (직장에서 이어서)
**상세 기록: `docs/CHATGPT_BUSINESS.md`(입점·Bing·Clutch 진행 로그), `docs/AD_HOOK_STRATEGY.md`(광고 전략), `docs/COPY_BEYOND_TEMPLATES.md`(기능 카드 문구 초안, 사이트 미적용).**

### 완료한 것
- **ChatGPT Business Hub**: Pause Studio(75 Victoria St West, Auckland) 소유권 신청 → 도메인 인증(Cloudflare TXT) → Persona 승인(MyNZBN 로그인 상세 PDF로 통과) → 프로필 입력(카테고리 웹 디자이너+광고·마케팅 대행사, 영어 소개 266자, 웹사이트 pause8studio.com/en 인증, info@ 이메일 인증, 사진 4장, 영업시간 월~금 9~17시 NZ). 파란 체크 확인. ChatGPT 로그인 계정은 **cosmic0602021@gmail.com**(심사 메일도 여기).
- **사이트(배포 완료)**: llms.txt, robots.txt(OAI-SearchBot·ChatGPT-User·Bingbot 허용), 서비스 지역에 한국 추가, IndexNow 키 파일, Bing 인증 meta 태그, 미국 도시 페이지 13곳(LA·NY·애틀랜타 + 시카고·휴스턴·댈러스·샌프란시스코·시애틀·샌디에이고·마이애미·보스턴·오스틴·워싱턴DC). `vite.config.ts`에 새 도시 입력 추가 필수.
- **Bing 웹마스터**: scottnim7777 Google 로그인, meta 방식 인증, 사이트맵 제출, IndexNow 13개 URL 전송.
- **Clutch 무료 프로필**: 생성(심사 중, Unpublished). 유료 Verified($499/년)는 안 함. 서비스 Web Design 60%·Video Production 40%(임의 값).

### 막힌 것 / 남은 일
- **권한 분류기가 계정 생성·DNS 저장·배포를 가끔 거부**. 사용자가 `/permissions`에서 `Bash(ego-browser nodejs:*)` 허용을 추가하겠다고 함(적용 여부 미확인). 거부되면 우회하지 말고 사용자에게 안내. DNS는 Cloudflare 대시보드 UI 또는 사이트 파일(meta) 방식으로 대체.
- 남은 외부 등록: **DesignRush**(`designrush.com/submit/agency`, 이메일·비밀번호 가입, 미완), LinkedIn 회사 페이지, Bing Places, Crunchbase. 무료만(사용자: 돈 안 씀).
- ChatGPT **에이전트 빌더**는 "아직 사용할 수 없음"(업종별 순차 제공). 열리면 게시.
- 온라인 서비스 업체로 **별도 목록 등록**은 중복 위험으로 보류(사용자 결정 대기).
- **실제 고객 후기** 받기(Clutch "Request a Review", 구글). 가짜 후기 금지.
- Cloudflare DNS에 남은 TXT: `openai-business-profile` 1개(필요), `openai-business-claim` 2개(지워도 됨).
- myIR(세무) 로그아웃 확인 못 함 → 사용자에게 직접 로그아웃 부탁함.
- 받은편지함에서 **제가 보내지 않은 미국 업체 대상 영업 메일 십수 통**(Scott Ye 명의, 11/30 새벽)이 보냄. 사용자 지시인지 확인 필요(자동화·다른 세션 가능성). Neon 81%·Vercel 배포 저장공간 75% 경고도 있음.

### 광고·사이트 내용 전략(논의 중, 사이트 수정 금지)
- 사용자 결정: **"이미 만들어진 웹사이트는 수정하지 마. 절대 배포 금지. 확실해지면 사용자가 수정하라고 말함"**. 소스에 넣었던 BEYOND TEMPLATES 섹션은 되돌림(커밋 cb95160), 라이브 사이트에는 없음.
- 핵심 차별: 주문 연동은 템플릿도 됨. 진짜 차이는 **직접 코딩**이라 템플릿 위에서 안 되는 것(판매처 동시 등록 네이버·쿠팡·아마존, 주문 뒤 업무 자동화, 전용 관리 화면, 웹앱, AI, 기존 프로그램 연동)과 플러그인 월 비용이 없다는 것. "맞춤 제작"이라는 말은 쓰지 않음. 디자인 비교 슬라이더는 유지(사용자가 좋다고 함).
- 갈아탄 고객 이야기는 사실만(업종·인용·숫자 지어 쓰지 않음).
- 유튜브 방법론 적용: 광고(썸네일)=약속 1개 → 첫 화면이 약속을 바로 증명 → 기대보다 큰 보상(증거·노력·자신감·사례) → 가격은 그 뒤. 약속 3종(A 능력 주력, B 가격 구조, C 영상)과 첫 화면·측정 계획은 `docs/AD_HOOK_STRATEGY.md`.
- 다음 단계(사용자가 "시작"이라 한 뒤): 구글 검색 광고 문구만 먼저 입력(사이트 변경 없음) → 광고용 첫 화면 구성안 미리보기(배포 없이) → 승인 시 반영·별도 지시로 배포.

### 미국 노출 계획(2026-11-30 확정)
상세는 `docs/US_VISIBILITY_PLAN.md`. 1순위 미국 한인+미국 일반, 후기 보낼 고객 아직 없음(파일럿 3곳으로 첫 후기 확보). 도시 일반 질문은 후기 부족으로 아직 안 나옴(한국어 뉴욕·LA 질문 확인). 외부 프로필 문구는 `docs/DIRECTORY_COPY.md` '차별화 버전'으로 교체 예정, 로고는 logo-cream.svg를 #0C0C0B 배경에 얹은 PNG. DesignRush는 2026-11-30 제출(심사 중, 시간당 $50·고객 ChillenQ/Chemilife/NZ Go Tour는 임시 입력이라 사용자 확인 필요).

### 환경 메모
- ego-browser는 Windows PowerShell에서 .mjs 파일 또는 bash heredoc 사용. 작업 공간 101번 등은 종료됐을 수 있음(새로 만들기). 로그인 필요한 단계(Cloudflare·Bing·Clutch)는 브라우저 프로필 'Scott'에 로그인 유지돼 있음.
- 배포 명령: `cd site && npm run build && node scripts/vercel.mjs && vercel deploy --prebuilt --prod --scope scottnim7777-4767s-projects` (retry 요청이 나오면 한 번 더). **사용자 명시 지시 없이는 배포하지 않는다.**
- 이 PC에는 Playwright가 없어 tests/*.cjs 실행 불가 → 타입 검사(`npm run typecheck`)와 ego-browser 로컬 미리보기(`python -m http.server`로 dist)로 대체.

## 2026-11-30 (직장 PC 세션) — 진행 중인 주제: "AI 검색(ChatGPT)에 잘 나오게 + 웹사이트 내용 전략" (맨 아래 섹션, 집에서 여기부터 이어서)

**사용자 작업 방식(꼭 지킬 것)**: 한국어, 쉬운 말, 영어는 항상 한글 번역 같이(사용자가 영어에 약함). 묻지 말고 결정해서 진행("알아서 ㄱㄱ", "다 하라고"). 단, **사이트 수정·배포는 사용자가 "수정해"/"배포해"라고 하기 전엔 금지**(예외: 2026-11-30 사용자가 `llms.txt` 한 파일 수정은 허용, 배포는 아직 안 함). 광고 같은 문구 금지, "어디에 있든" 같은 스캠 느낌 표현 금지(미국·뉴질랜드·한국·일본처럼 나라 이름으로), 가짜 후기·가짜 주소·지어낸 사례 금지. 이 PC에는 파일 쓰기 때마다 '사실 제시' 훅(Fact-Forcing Gate)이 있어 첫 Write/Edit에서 한 번 거부되면 호출처·중복 여부·사용자 지시 원문을 말한 뒤 재시도하면 통과.

### 1) ChatGPT에서 우리 업체가 나오나 — 측정 결과(2026-11-30, 임시 채팅, 이 PC 위치는 뉴질랜드, 사용자 계정 cosmic)
- 이름으로 검색: 업체 카드 정상(별점 5·1건, 주소, 전화, NZBN, 이메일, 영어·한국어, 타깃 NZ·US). 문제: **영업시간이 "Open 24 hours"로 표시(Business Hub엔 월~금 9~17시)** → 구글 프로필 시간 확인 필요. **로고가 "PAUS"까지만 보이고 잘림**.
- 나옴(1~2번째): "Recommend a good web design studio in Auckland…", "뉴질랜드 오클랜드에서 웹사이트 제작 업체 추천해줘", 식당 한 번 결제 질문, 미국 일회성 가격 웹디자이너, Korean-owned business in LA/New York/Atlanta, Seoul one-time pricing(영어).
- **안 나옴**: "뉴욕에 있는 웹사이트 제작업체 추천해줘", "로스엔젤레스에 있는 웹사이트 제작업체 추천해줘", "미국 LA에서 한인 사업체 홈페이지 제작 업체 추천해줘", "서울에서 월 관리비 없는 홈페이지 제작 업체 추천해줘"(한국어). 경쟁사는 후기 24~201건 + 미국 주소. 우리는 후기 1건, 미국 주소 없음(가짜 주소 금지).
- 결론: 조건(월 관리비 없음·한 번 결제·한인)이 붙은 질문은 이미 나옴. 도시만 있는 일반 질문(특히 한국어)은 후기·한국어 페이지·등록처가 부족해서 안 나옴.
- ChatGPT 카드의 "Best for…"와 글머리는 **우리 사이트 글(`llms.txt`, 페이지 본문)을 ChatGPT가 스스로 요약**한 것. 그래서 프로필만 고치면 반쪽, 사이트 안 AI 안내문도 같은 메시지여야 함.

### 2) 사용자 결정사항
- 1순위 시장: **미국 한인 + 미국 일반**. 후기 부탁할 실제 고객은 **아직 없음** → 파일럿 3곳으로 첫 후기 확보(후기 대가 제공은 구글·Clutch 정책 위반이라 금지, 후기는 조건이 아님).
- 차별점 원칙(사용자 표현): **제작비 한 번 / 추가비용 없음 / 무료 유지보수 / 무료 호스팅 / 자체 제작이라 플러그인 비용 없음.** 문구에서는 "추가 비용 없음"을 **'스튜디오에 내는 추가 비용'으로 한정**(도메인·카드 수수료·외부 유료 서비스는 별도, 사이트 FAQ와 일치).
- "월 플러그인 비용 없음"만 쓰면 혜택이 약해 보임 → 위 4가지를 혜택 문장으로.
- 소개글 톤: **3인칭, 객관적이되 칭찬하는 느낌, 광고 느낌 금지**, 쇼핑몰에 국한하지 않고 자동화·연동·관리 화면·웹앱·AI 등 여러 상황에 적용. 후킹 첫 문장: "businesses that have outgrown templates".
- 일본 고객도 받는다고 이해하고 국가 목록에 포함(US, New Zealand, South Korea, Japan). 사용자 확인 필요하면 빼기.

### 3) 최종 소개글 위치와 상태
- **`docs/DIRECTORY_COPY.md` '차별화 버전(2026-11-30 최종)'** 에 슬로건(38자)·짧은 소개(287자, 한도 295)·긴 소개(952자, 한도 968)·Best for 문장이 있음. 한글 번역은 대화에서 제공(필요하면 다시 요청).
- **`site/public/llms.txt` 수정·커밋·푸시 완료(42a4e79). 배포 안 함**(실제 주소 pause8studio.com/llms.txt는 아직 옛 문구). 배포는 사용자가 "배포해" 한 뒤 사용자가 `!`로 실행. Vercel 배포 저장공간 75% 경고가 있어 **웹사이트 전략 문구까지 확정한 뒤 한 번에 배포**를 권장해 둠.
- 사이트 화면·디자인은 수정하지 않았음. 보이는 사이트는 그대로.

### 4) 외부 등록 현황
- **DesignRush**: 계정 info@pause8studio.com(비밀번호는 사용자가 알고 있음, 문서에 기록 안 함), 4단계 제출 완료 → "profile under review"(심사 메일은 info@로). 입력값 중 **제가 임의로 넣은 것(사용자 확인·수정 필요)**: 대표 이름 Scott Ye, 시간당 단가 $50, Featured Clients = ChillenQ / Chemilife / NZ Go Tour(고객 작업이 아니라 본인 사업일 수 있음 → 확인), 직원 49명 미만, 최소 예산 $1,000~$10,000, 설립 2026. 서비스 7개·업종 10개·고객 규모(Startups, Small Businesses) 선택, 위치 Global. 로고는 PS 모노그램(icon-512.png) → **사이트 로고로 교체 예정**. 소개글(슬로건·짧은 소개·개요)은 **옛 버전으로 입력돼 있어 최종본으로 교체 필요**. 5단계(포트폴리오·팀·클라이언트·수상)는 선택, 미작성.
- **ChatGPT Business Hub**: 인증·프로필 완료(소개글은 옛 버전). 새 소개글로 교체 시 재검토 가능성 있음. 로고 잘림·영업시간 문제 확인.
- Clutch: 무료 프로필 심사 중. Bing 웹마스터: 등록·사이트맵·IndexNow 완료.
- 남은 등록: Sortlist, GoodFirms, Expertise.com, LinkedIn 회사 페이지, Bing Places, Crunchbase, Facebook 페이지, Apple Business Connect(Yelp는 미국 사업장 필요해서 건너뜀).

### 5) 로고 작업(미완)
- 사용자 지시: **pause8studio.com에 쓰는 로고로 통일.** 사이트 로고 = `site/public/brand/logo-cream.svg`(크림 #FCEED8, 투명 배경, 가로형). 흰 배경 디렉터리에서 안 보이므로 **사이트 배경색 #0C0C0B 위에 얹은 PNG**를 만들어 사용(정사각형 여유 포함). 이 PC엔 SVG→PNG 변환 도구가 없음(Pillow만 있음) → ego-browser로 HTML을 열어 스크린샷 후 Pillow로 자르기 계획. 적용: Business Hub, DesignRush, Clutch, 구글 프로필.

### 6) 문서 위치(전부 저장소에 있음)
- `docs/US_VISIBILITY_PLAN.md`: 미국 노출 계획, 후기 없을 때 방법, **매주 돌릴 질문 20개 측정표**, 단계별 목표.
- `docs/AD_HOOK_STRATEGY.md`(광고 후킹: 약속→바로 증명→기대보다 큰 보상), `docs/COPY_BEYOND_TEMPLATES.md`(템플릿으로 안 되는 6가지 카드 문구, 사이트 미적용), `docs/CHATGPT_BUSINESS.md`, `docs/DIRECTORY_COPY.md`.

### 7) 웹사이트 내용 전략 — 제안만 했고 사용자 응답 대기 중("ㅇㅇ" 하면 문구 초안을 문서로만 작성)
1. 첫 화면: 광고 약속(예: "Websites that do what templates can't.")을 바로 증명(템플릿 관리자의 "지원되지 않음" vs 실제 되는 장면 반복).
2. 바로 아래 "속이 다르다" 섹션: 업종별 상황 카드(여행사 견적 자동화, 식당 예약↔주방 연결, 병원 접수·알림, 여러 판매처 동시 등록, 직원용 설치형 앱), "템플릿에서는 → PAUSE에서는" 두 줄. 디자인 비교 슬라이더는 유지.
3. 가격 계산기 앞에 '우리의 4가지 원칙'(제작비 한 번·추가 비용 없음·호스팅/유지보수 무료·플러그인 비용 없음).
4. 플랜 의미 재작성(STARTER 디자인·소개 / BUSINESS 예약·주문·결제 / ENTERPRISE 자동화·웹앱·연동, ENTERPRISE를 위로).
5. 신뢰 증거: 대표 직접 제작, 가격 공개, 정책(수정 2회·계약 기능 오류 무제한), 포트폴리오 사례(문제→해결→결과, 사실만), 갈아탄 고객 이야기는 사실만.
6. 사이트 안 검색 글: 미국 도시 13곳 한국어판 + 질문형 글 6편(비용·업체 고르는 법·템플릿 vs 직접 코딩·월 관리비·한인 체크리스트·영한 사이트 병행). 한국어 도시 질문에서 밀리는 문제 해결용.
- 순서: ① 문구 초안(문서만) → ② 사용자가 고른 것만 "수정해" 뒤 반영 → ③ 마지막에 배포 한 번.

### 8) 다음에 할 일(순서대로)
1. 사용자에게 웹사이트 전략 "ㅇㅇ" 확인 → 1~4번 문구 초안(한국어·영어, 한글 번역 포함)을 `docs/`에 작성(사이트 미수정).
2. 로고 PNG 만들기 → Business Hub·DesignRush·Clutch·구글 프로필에 **최종 소개글 + 로고** 적용. 구글 프로필 영업시간(24시간 표시) 확인.
3. DesignRush 임의 입력값(이름·단가·클라이언트) 사용자 확인 후 수정, 심사 결과 메일 확인.
4. 남은 외부 등록(위 4번), LinkedIn 1주차 게시물 7편 게시(`docs/LINKEDIN_POSTS_WEEK1.md`).
5. 파일럿 고객 3곳(미국 한인 소상공인) 가격 사용자와 결정 → 첫 후기 확보. 후기 요청 문구(영어·한국어) 작성.
6. 매주 질문 20개 측정(`docs/US_VISIBILITY_PLAN.md`) + /admin에서 `utm_source=chatgpt.com` 유입 확인.
7. 사용자가 "배포해" 하면 `llms.txt`(와 그때까지 확정된 사이트 변경)를 한 번에 배포.

### 9) 환경·주의 메모(이 PC)
- ego-browser 스크립트: `C:/Users/rjsro/ego/chatgpt-check-20261130/round-NN.mjs`(라운드마다 새 파일, 실행은 `ego-browser nodejs -e "await import('file:///…')"`). 유저 공간 id 0(케미라이프) 클레임해서 탭 p23(ChatGPT)로 작업. **p8(롤 핑 문제 해결 ChatGPT 탭)을 실수로 이동시켰다가 복구함**(다른 탭 건드리지 말 것). 공간은 닫지 않음.
- ChatGPT 테스트로 계정에 대화 기록이 몇 개 생김("Pause Studio Business Info" 등) — 필요 없으면 사용자가 삭제.
- 미해결 이전 이슈: 받은편지함에 제가 보내지 않은 미국 업체 대상 영업 메일 십수 통(Scott Ye 명의, 11/30 새벽) 출처 확인 필요, myIR 로그아웃 확인, Neon 81%·Vercel 저장공간 75% 경고.
- 문서에 비밀번호·키는 적지 않는다.


## 2026-11-30 (집 PC, 재부팅 직전 저장) — 진행 중인 주제: "AI 검색 노출 + 외부 프로필 통일" (맨 아래 섹션, 여기부터 이어서)
**사이트 수정·배포는 하지 않았음(사용자 지시: 확실해지면 사용자가 말함). 아래는 모두 외부 서비스 작업.** 자세한 로그는 `docs/CHATGPT_BUSINESS.md` 맨 아래 "2026-11-30 AI 검색 노출 작업".

### 이번에 끝낸 것 (최종 소개글 `docs/DIRECTORY_COPY.md` '차별화 버전' + 새 로고 `drafts/v37/pause-logo-1200.png`)
- ChatGPT Business Hub: 소개글(287자) 교체, 사진 첫 번째를 새 로고로(5장). 
- Clutch: 슬로건·설명·로고 교체, 공개 프로필에서 확인. 프로필 상태 Published.
- Google 비즈니스 프로필: 옛 설명("선결제 없음…")을 최종 소개글로 교체, 영업시간 24시간 → 월~금 9~17시, 보조 카테고리(소프트웨어 회사·영상 제작 업체·마케팅 대행업체), 웹사이트를 `https://pause8studio.com/en`으로, 로고·표지 사진 업로드. 전부 Google 검토 대기(최대 10분+). **재개하면 구글에서 "Pause Studio" 검색 → 프로필 수정으로 반영 여부 확인.**

### 중단 지점 (Bing Places, 미완)
- Bing Places(bing.com/forbusiness)에 scottnim7777 Google 로그인으로 들어감. "Google 비즈니스 프로필에서 가져오기"는 **구글 목록을 보기·수정·생성·삭제할 권한을 요구해서 취소**(Chemilife 프로필도 같은 계정이라 위험). 대신 수동 생성으로 진행.
- 수동 생성 1단계(이름 Pause Studio, 카테고리 웹 디자이너) 까지 입력. 추가 카테고리 입력칸은 한글 입력 때문에 엉뚱한 항목(3D 인쇄 서비스 등)이 선택되므로 **추가 카테고리는 비워 두고 진행**(또는 마케팅 대행사 하나만, 반드시 칩 내용 확인).
- 2단계 입력값(복사해서 쓰기): 주소1 `75 Victoria Street West` / 도시 `Auckland` / 우편번호 `1010` / 국가 `뉴질랜드`(드롭다운은 한글 이름, 선택 확인) / 전화 `+64 20 488 7198` / 웹사이트 `https://pause8studio.com/en`. 3단계 후 우편·전화 확인 요청이 오면 사용자가 인증. 브라우저 탭이 한 번 멈췄고(renderer hung) 로그인이 풀렸으니 새 탭에서 다시 로그인.
- 로그인 방법: bing.com/forbusiness → 로그인 → "Google 계정으로 계속하기" → scottnim7777 선택 → 계속(기본 정보만 요구하는 화면).

### 남은 외부 등록 (무료만, 사용자: 돈 안 씀)
Bing Places 마무리, LinkedIn 회사 페이지, Crunchbase, Sortlist, GoodFirms, Expertise.com, Facebook 페이지, Apple Business Connect. DesignRush는 직장 PC에서 제출됨(심사 중). 계정 생성은 권한 분류기가 막는 경우가 있음. 막히면 우회하지 말고 사용자에게 "Google로 계속" 클릭을 부탁하고, 이후 입력은 제가 이어서 함.

### 그 밖의 대기 항목
- 직장 PC 문서(`docs/US_VISIBILITY_PLAN.md`, HANDOFF 2026-11-30 직장 섹션)의 다음 할 일: 파일럿 고객 3곳·후기 확보, 매주 질문 20개 측정, `llms.txt` 배포(사용자가 "배포해" 한 뒤 `!`로 직접 실행).
- 웹사이트 내용 전략(`docs/AD_HOOK_STRATEGY.md`, `docs/COPY_BEYOND_TEMPLATES.md`)은 사용자 "ㅇㅇ" 확인 대기. 사이트 소스 수정·배포 금지.
- 제가 보내지 않은 미국 업체 영업 메일 십수 통 출처 확인, myIR 로그아웃 확인, Neon 81%·Vercel 저장공간 75% 경고는 계속 미해결.
- ego-browser 작업 공간은 재부팅하면 사라짐(새 공간 만들기). Chrome 프로필 'Scott'(Profile 2)에 로그인 상태 유지됨.

## 2026-12-06 (집 PC) — 진행 중인 주제: "코리아포스트 세일중 게시판 광고 다시 만들기" (맨 아래 섹션, 여기부터 이어서)
**사이트 수정·배포는 하지 않았음.** 기록: `docs/KOREAPOST_AD_2026-12.md`, 파일: `drafts/v38/`(build.py=상세 이미지, render.sh=캡처, build_gif.py=썸네일 GIF). 기준은 메모리 `ad-copy-principles`에도 저장.

### 배경
- 기존 광고(https://www.nzkoreapost.com/bbs/board.php?bo_table=market_sale&wr_id=79426, 11/29쯤, 7일 조회 153·문의 0). 제목·내용·이미지 모두 후킹 안 됨.
- 사용자가 11/29에 말한 핵심: 우리 사이트는 좋은데 "다른 업체는 싼데 왜 여기 비싸?"로 끝난다. 템플릿(워드프레스·쇼피파이) 업체는 "그건 안 돼요" 하거나 플러그인 비용이 커진다. 우리는 자체 개발이라 업무 자동화, 네이버↔자사몰 동시 등록, 웹앱 등 템플릿이 못 하는 기능을 다 만든다. "맞춤 제작"이라는 말은 와닿지 않으니 확실히 보여줘야 한다. 홍보는 후킹 방식(docs/AD_HOOK_STRATEGY.md: 약속 하나 → 바로 증명 → 기대보다 큰 보상)으로, 두서없이 하지 말 것.

### 오늘 사용자 피드백 (1~4차 시안 모두 반려, 순서대로)
1. 로고 없음 / AI 티(프리텐다드·굵은 고딕+주황·둥근 카드) / 제목 "직접 코딩합니다"는 고객이 모름("템플릿도 코딩 아냐?") / GIF가 기존보다 퇴화.
2. 게시판 목록 GIF는 약 50px, 대부분 폰 → 작은 글씨 절대 안 보임. 핵심 요소 하나, 눈에 띄는 고퀄 애니메이션이어야 함("와 GIF마저 고퀄이네").
3. 다른 업체 말고 우리를 써야 할 이유가 납득돼야 함. 제목에서 임팩트 없으면 글에 안 들어옴. 정보 과잉·글 줄줄이 = 피곤, 독자는 읽을 이유가 없음. 이미지가 허접·정리 안 됨·안 예쁘면 업체 자체를 거름.
4. "택시 호출 앱까지 만드는 곳입니다" 같은 문구 별로, 중구난방. 모션 허접.
5. **월 관리비 $0은 포인트가 아님**: "0원?" 하고 싸게 하려던 사람이 들어와서 처음 제작비가 비싸 나간다. 장점 정도로만.
6. **타겟 = 완벽한 기능을 원하고 가격은 상관없는 대표.**

### 다음에 할 일
- 타겟·포인트(템플릿이 못 하는 기능을 만든다, 가격·$0 앞세우지 않음)로 제목·GIF·상세 이미지를 다시 만든다. 시안 전 메인 한 줄을 사용자와 먼저 맞추는 게 좋음(오늘 4번 헛짚음).
- 지금 `drafts/v38/`의 결과물(4차: $150→$0 GIF, "월 관리비 $0" 상세 5장)은 방향이 틀려서 쓰지 않음. 쓸 만한 것: 사이트 서체·로고·서명·실제 작업 화면을 쓰는 build.py 틀, 5x5 묶음 캡처로 고퀄 GIF를 뽑는 build_gif.py 방식, 0→로고 원 매치컷 기법.
- 게시판: 새 글 권장(1회 $6), 첫 첨부 GIF가 목록 썸네일. GIF 1.3MB — 업로드 한도 미확인.

- (2026-12-06 추가) 6차 시안으로 진행. **GIF 확정**(3a2f984, 1.3배속). 상세 이미지(속마음 흐름 긴 한 장)·제목은 사용자 검토 남음. 기준은 메모리 ad-copy-principles.

## 2026-12-06 (집 PC, 오후~저녁) — 진행 중인 주제: "pause8studio.com 내용 개선(한국어 먼저, 배포 전)" (맨 아래 섹션, 여기부터 이어서)
**배포 안 함. 사용자가 "배포해"라고 하기 전엔 배포 금지.** 전략: `docs/SITE_STRATEGY_2026-12.md`, 문구 초안: `docs/SITE_COPY_DRAFT_2026-12.md`(일부는 이후 대화로 바뀜 — 실제 문구는 `site/src/content/ko.ts`가 기준). 마지막 커밋 5b70e4c.

### 지금 사이트(한국어만 반영, /en은 일부러 막아 둠 — page.ts `LANG === 'ko'`)
순서: 첫 화면 → [새] 다시 만드는 이유(rebuildSec) → 포트폴리오 → [새] 앱 설치(appSec) → [새] 업종별 전략(strategySec) → WHY PAUSE → 이런 대표님께 → 웹사이트(비교·요금·$0·과정) → AI 영상 → FAQ → 마무리 → 상담
- 첫 화면: 제목은 그대로(사용자: 바꾼 안 반려). 설명 한 줄 "웹사이트부터 AI 광고영상까지.", 아래 서비스 두 칸 숨김(글 많아 숨막힘). 한국어 제목 띄어쓰기 .09em→.2em.
- 다시 만드는 이유: "저희 고객 대부분은 다른 업체에서 이미 홈페이지를 만들었던 대표님들입니다"(사실) → "왜 다시 만드셨을까요?"(크게) → 대화 3개, 업체 대답은 가격 칸의 베기 효과(.gone)로 하나씩 읽힌 뒤 차례로(data-delay 1400+i×1900ms, ui.ts play에 delay 추가) → "PAUSE STUDIO에는 이 말이 없습니다."(밝은 칸용 연한 형광펜).
- 앱 설치: 쿡탑(github scottnim7777-ops/cooktop drafts/v11 pwa.js·ui.css)의 설치 휴대폰 애니메이션을 PAUSE 로고로 옮김(main.css .pvph, 키프레임 pw 접두어). 설치 단계 글·iOS 안내 글 없음(움직임만). 아이폰/안드로이드 탭으로 하나씩, 탭+휴대폰 세로 가운데. 앱이 열릴 때 로고 그려짐(.lga). 안드로이드 방문자는 안드로이드 탭부터.
- 업종별 전략: 제목 "개발만 하지 않습니다. 업종에 맞는 수익 증대 전략을 제시해 드립니다." "예시 업종" 표시, 음식점↔건강기능식품 자동 순환(data-cycle 18000/14000). 글은 공감 먼저: "배달 플랫폼 수수료, 너무 많이 나가시죠?" / "한 번 사고 끝나는 손님, 아깝지 않으세요?" → 전략 단계 → 결과. 전단지는 대표님이 넣는 것(우리는 전략 제안만). "상담은 무료" 문구 금지.
  - 음식점 무대(18초): 우버이츠·도어대시 주문 태블릿(수수료 −$12.60 예시) → 실제 배달 봉투 사진 앞에 전단지 크게 → 봉투 속으로 → 손님 폰 홈 화면 앱 → 로고 → 앱 할인 10% 주문 → 완료 → 잠금 화면 알림. 사진: site/public/media/strategy(Higgsfield soul/cinema 4장, $0.024, COSTS.md 기록).
  - 건강기능식품(14초): 홈 화면 앱 → 신제품 알림(오늘) → 재주문 알림(30일 뒤) → 로고 → 다시 주문 → 완료.
- 대표 편지에 "홈페이지는 결국 매출을 위해…" 문단, 이런 대표님께 항목 교체, 모든 플랜 "앱 설치 기능(홈 화면 아이콘·알림) 무료", FAQ 앱 질문 4개.

### 확인 방법
- `cd site && npm run build` 후 `npx tsx server.ts` → http://localhost:3000 (localhost는 IP가 NZ가 아니라 USD로 보임 → `?cur=NZD`). 이 PC는 메모리가 부족해 백그라운드 서버가 자주 꺼짐 → 사용자가 `! cd site && npx tsx server.ts`로 직접 켬.
- 미리보기 게시(artifact)는 이 계정에서 안 열림(클로드 계정 바뀜). scripts/artifact.py는 모듈 스크립트를 전부 넣도록 고침(예전엔 첫 개만 넣어 움직임이 다 꺼졌음).
- 헤드리스 크롬은 창 최소 폭 485px, file://에선 모듈 JS가 안 돎 → CSS 애니메이션은 getAnimations로 시간을 멈춰 캡처해 확인.

### 다음 할 일
1. 사용자가 브라우저에서 확인: 대답 차례 베기, 업종 자동 순환, 실제 움직임.
2. 한국어 확정 → 영어(/en) 원어민 문구로 옮기고 켜기(en.ts에 초안 있음).
3. 사용자가 "배포해" 하면 배포(llms.txt 변경도 함께).
