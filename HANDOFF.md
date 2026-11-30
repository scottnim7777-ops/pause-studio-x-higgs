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
