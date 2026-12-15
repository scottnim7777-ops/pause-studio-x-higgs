# PAUSE STUDIO 사이트 리뉴얼 — 이어서 작업하는 세션용
세션을 시작하면 **제일 먼저** 브랜치 `claude/charming-euler-bt8uf2`로 `git pull`(최신 파일 받기)을 한다. 다른 PC(집·직장)에서 이어서 하는 경우가 많다. 충돌이 나면 덮어쓰지 말고 사용자에게 알린다.
사용자가 "이어서" 또는 "이어서 하자"라고만 해도 HANDOFF.md 맨 아래 섹션의 '진행 중인 주제'를 먼저 두세 줄로 요약해 보여주고 거기서 이어간다. 사이트 수정과 배포는 사용자가 명시적으로 말하기 전에는 하지 않는다(HANDOFF.md 광고·사이트 내용 전략 항목 참고).
세션을 시작하면 바로: HANDOFF.md → docs/STATE.md → docs/DESIGN_SYSTEM.md 순서로 읽고, HANDOFF.md의 '남은 일'을 순서대로 끝까지 진행한다.
- 브랜치 `claude/charming-euler-bt8uf2`에서만 작업하고, 단계마다 커밋·푸시한다. PR은 만들지 않는다.
- 사용자에게는 한국어로 보고한다. 기준: 고감도, 사람이 만든 듯, AI 티 금지.
- Higgsfield API 키는 저장소 밖 환경변수(HF_API_KEY 등)나 git에 올리지 않는 `.env.local`에서만 읽는다. 키를 출력하거나 커밋하지 않는다.
- 파이썬 준비: pip install numpy opencv-python pillow scipy fonttools brotli onnxruntime / 사이트: cd site && npm ci && npm run build
- **사이트 배포는 반드시 `cd site && npm run deploy`로만 한다**(`vercel deploy`를 직접 치지 않는다). 이 스크립트가 서버 함수 포함 여부를 확인하고 배포 후 `/api/currency`·`/api/status`·`/api/contact`가 정상인지 검증하며, 하나라도 실패하면 오류로 끝난다. 통과한 뒤에도 실제 브라우저(ego-browser)로 상담 신청 1건을 접수해 "접수되었습니다"를 확인한다. 이유: 2026-12-08~10 서버 함수 없이 정적 배포가 올라가 통화가 USD로 고정되고 문의 접수가 죽었음. 배포 없이 운영 점검만: `npm run verify:live`. 세션 시작 때도 한 번 돌려 본다.
