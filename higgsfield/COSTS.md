# Higgsfield 비용 기록

- 결제: API 지갑 **10 USD** (사용자 결제, 자동 충전 없음) → 예산 상한.
- 금액은 공식 무료 견적 API(`POST /estimate/{endpoint}`, `node tools/hf.mjs estimate`)로 각 작업의 실제 입력을 다시 넣어 확인한 값(2026-09-29). REST API에는 잔액 조회가 없어 **실제 잔액은 Higgsfield 콘솔에서 확인** 필요.
- 실패·NSFW 작업은 환불 대상이지만 이번 작업은 모두 `completed`.

| 작업 | 엔드포인트 | 설정 | credits | USD |
|---|---|---|---:|---:|
| d1-plate | marketing-studio/image | high · 2k · 16:9 | 4.034 | 0.253 |
| d1-ui | marketing-studio/image | medium · 2k · 16:9 | 1.450 | 0.091 |
| d2-plate | higgsfield-ai/soul/cinema | 1080p · 16:9 | 0.088 | 0.006 |
| d2-ui | marketing-studio/image | medium · 2k | 1.440 | 0.090 |
| d3-plate | marketing-studio/image | high · 2k | 4.028 | 0.252 |
| d3-plate-v2 | marketing-studio/image | high · 2k (안별 보정 1회) | 4.219 | 0.264 |
| d3-ui | marketing-studio/image | medium · 2k | 1.445 | 0.091 |
| d4-plate | marketing-studio/image | high · 2k | 4.024 | 0.252 |
| d4-ui | marketing-studio/image | medium · 2k | 1.433 | 0.090 |
| d5-plate | recraft/v4.1/pro/text-to-image | 2K · 16:9 | 3.360 | 0.210 |
| d5-ui | marketing-studio/image | medium · 2k | 1.434 | 0.090 |
| l1~l5-logo | ideogram/v4.0 | QUALITY · 1:1 × 5 | 8.000 | 0.500 |
| 1차 소계 | | 16건 | 34.955 | ≈ 2.19 |
| v2-d1-korea | higgsfield-ai/soul/cinema | 1080p · 1:1 | 0.088 | 0.006 |
| v2-d1-city | higgsfield-ai/soul/cinema | 1080p · 1:1 | 0.088 | 0.006 |
| v2-d2-dusk | higgsfield-ai/soul/cinema | 1080p · 16:9 | 0.088 | 0.006 |
| v2-d4-ceramic | higgsfield-ai/soul/cinema | 1080p · 16:9 (고리 형태 결함 → 미사용) | 0.088 | 0.006 |
| v2-d4-ceramic-v2 | marketing-studio/image | high · 2k · 16:9 (안별 보정 1회) | 4.026 | 0.252 |
| v4-s1~s4 콘티 스틸 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 4 (화면 초록) | 0.352 | 0.024 |
| v5-s1~s4 a·b 밝은 콘티 스틸 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 8 (장면당 2안, 애플 기기) | 0.704 | 0.048 |
| v6-s1~s4 영화 장면 스틸 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 4 (장면당 1장) | 0.352 | 0.024 |
| v7-c1~c6 7차 콘티 스틸 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 6 (장면당 1장) | 0.528 | 0.036 |
| v8-c1·c3·c7 8차 콘티 스틸 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 3 (장면당 1장) | 0.264 | 0.018 |
| v9 장면 3장 + ChillenQ 제품 시안 2장 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 5 (제품 1장은 세미트레일러로 잘못 나와 재생성) | 0.440 | 0.030 |
| v10 모델 비교(동대문: soul/v2 · grok 2k · soul/cinema) | 3개 엔드포인트 | 1080p/2k × 3 | 1.458 | 0.092 |
| v10 실사 장면 5장 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 5 | 0.440 | 0.030 |
| v11 동대문(실제 가게 사진 참고 편집: qwen-image-3/edit 2k · grok 2k 비교) | 2개 엔드포인트 | 2k × 2 | 2.800 | 0.175 |
| v12 케이크 고화질·동대문(참고 편집 qwen 2k ×2) + Chemilife 장면(soul/cinema) | 2개 엔드포인트 | 3장 | 2.488 | 0.156 |
| v13 컷 1 클로즈업 장면 | higgsfield-ai/soul/cinema | 1080p · 16:9 × 1 | 0.088 | 0.006 |
| v14 가상 카페 ONDO(평범한 사진·카페 장면 soul/cinema ×2, 광고 장면 qwen edit 2k ×1) | 2개 엔드포인트 | 3장 | 1.376 | 0.087 |
| v15 자연스러운 광고 장면(qwen edit 2k ×2) | alibaba/qwen-image-3/edit | 2장 | 2.400 | 0.150 |
| v16 ChillenQ·K-VIBE 자연스러운 구도(soul/cinema, 1건 실패 후 재시도) | higgsfield-ai/soul/cinema | 2장 | 0.176 | 0.012 |
| v18 문제→해결 장면 5장(soul/cinema, 1건 실패 후 재시도) + AI 광고 장면 2장(qwen edit 2k) | 2개 엔드포인트 | 7장 | 2.840 | 0.177 |
| v19 패키지 제품 사진·절제된 광고 장면(qwen edit 2k ×6, 실패 1건 제외) | alibaba/qwen-image-3/edit | 6장 | 7.200 | 0.450 |
| v20 대표님 장면(Blooming 홈베이커·ChillenQ 대표) | higgsfield-ai/soul/cinema | 2장 | 0.176 | 0.012 |
| v21 설계 콘티(밤 어깨 너머·위에서 본 휴대폰 soul/cinema ×2, 아침 매치컷 qwen edit 2k ×1) | 2개 엔드포인트 | 3장 | 1.376 | 0.087 |
| v22 실제 고객 B-roll 6장(qwen edit 2k ×3, soul/cinema ×3) | 2개 엔드포인트 | 6장 | 3.864 | 0.243 |
| **합계** | | 96건 | **68.655** | **≈ 4.34** |

**남은 예산(추정): 약 5.66 USD** (실패 작업은 환불 대상이라 합계에서 제외) (사용자가 영상 단계 전에 충전 예정) · soul/cinema의 num_images=4는 실제로 1장만 반환됨(견적도 1장 기준).

## 영상 단가 — Seedance 2.0 image-to-video (16:9, 무음)
공식 산식: 토큰 = ceil(초 × 가로 × 세로 × 24 / 1024), 1080p 이하 1천 토큰당 $0.014, 4K 1천 토큰당 $0.008.

| 길이 | 720p | 1080p | 4K |
|---|---:|---:|---:|
| 5초 | ≈ $1.51 | $3.40 | $7.78 |
| 6초 | ≈ $1.81 | $4.08 | $9.33 |
| 8초 | ≈ $2.42 | $5.44 | $12.44 |
| 10초 | ≈ $3.02 | $6.80 | $15.55 |

- 남은 약 7.51 USD로는 **1080p 8초(5.44)는 가능, 4K 8초(12.44)는 불가.** 4K는 5초(7.78)도 잔액을 넘음.
- 영상은 사용자가 시안 번호를 고르고 "제작해"라고 한 뒤에만 생성한다.

- 실사 비교(2026-10-06): 같은 프롬프트로 soul/cinema가 가장 실사에 가까움(실제 카메라·렌즈 표현이 효과적). grok 2k는 비싸고($0.08) 간판이 작음, soul/v2는 간판 아래 깨진 글자.
- 참고 사진 편집(2026-10-06): 실제 장소를 맞춰야 할 때는 참고 이미지를 넣는 qwen-image-3/edit가 가장 정확(간판·포스터·네온까지 재현). grok은 사람이 많고 구도가 붐빔.

## 28차 (2026-10-07) — 시네마틱 공간 정지 화면 (보류된 방향)
- soul/cinema 1080p 12장 × $0.006 = **$0.072** (견적 API 기준). 공간 컷 4종 + 세로 1종(재촬영 1) + 섹션용 4종(재촬영 2).
- 사용자가 다음 메시지에서 3차 방향(가로 작업물 벽)으로 돌아가기로 해서 보류. 결과물·합성 시안은 `drafts/v28/` 보관.

## 30차 (2026-10-08) — AI 광고영상 샘플 3편 + BEFORE 화면 사진
- 스틸 soul/cinema 1080p 10장 × 약 $0.006 = **약 $0.06**: 여행(BEFORE·호수·선착장), 꿀(BEFORE·BEFORE 재촬영·흘러내림·병·병 재촬영), BEFORE/AFTER 템플릿 사진 2장(여행·케이크). 재촬영 2건은 결과가 어색해서(BEFORE가 피클처럼 보임, 병 라벨) 새 이름으로 다시 만든 것(같은 이름 재제출 아님).
- 영상 DoP standard(`higgsfield-ai/dop/standard`, 1280×720 · 5.37초) 6개 × $0.563 = **$3.378**: ONDO(김·라떼 붓기), SOUTHERN ROUTE(호수·선착장), DAON(꿀 흘러내림·병).
- 이번 회차 합계 **약 $3.44**, REST 지갑 남은 금액 약 $0.7(사용자 충전 전까지 새 생성 없음). Seedance는 견적 API가 가격을 돌려주지 않아 DoP를 씀.
- 작업 기록 `higgsfield/jobs/v30-*.json`, 입력 `higgsfield/inputs/v30/`, 결과 `higgsfield/raw/v30-*`. 편집은 `tools/ad_edit.py`(사이트 파일 `site/public/media/film/{ondo,route,daon}*`).


## 31차 (2026-10-10) — AI 광고영상 샘플 4편 교체(tools/adv31)
- 스틸 21장 × $0.12 = **$2.52** + Nano Banana 2 크레딧(빈 쟁반 v31-b3-empty 등). 영상은 Kling 1컷 **$0.21**, 나머지 움직임은 `tools/adv31/*.py`가 스틸을 깊이 추정·합성해 직접 렌더(추가 비용 없음).
- 크레딧 남은 약 5.6(사용자: 남은 예산 모두 써도 됨, 추가 충전 없음). 작업 기록 `higgsfield/v31-mcp-log.jsonl`, `v31-steam.json`.

## 32차 (2026-10-10) — AI 광고영상 다시 만들기(한 편씩, 7초)
- SOOM: 기준 정지 화면 qwen-image-3/edit 3장 x $0.075 = $0.225(soul/cinema 2번 생성 실패), 영상 Kling 2.5 Turbo Pro 5초 2컷 x $0.298 = $0.596. 합계 약 $0.82. 편집 tools/adv32/soom.py → drafts/v32/soom.mp4(사용자 확인 대기)
- SOOM UGC(사용자 제공 프롬프트를 세럼에 맞게 변형): 첫 프레임 qwen-image-3/edit $0.075, Seedance 2.0 7초 1080p는 잔액 부족으로 실패(과금 없음) → 720p(소리 포함) 약 $2.1. 편집 tools/adv32/soom_ugc.py → drafts/v32/soom-ugc.mp4
- SOOM 하이라이트(참고 영상 프레임에서 제품만 교체 → Kling 2.5 Pro 5초, 소리 없음): 제품 교체 qwen $0.075 + Kling $0.298. Seedance 720p 5초는 잔액 부족으로 거절(과금 없음). drafts/v32/soom-highlight.mp4
- SOOM 라벨 제품 사진 qwen $0.075, 첫 프레임(라벨 병) qwen $0.075. Kling 5초(머리 넘기기+손톱 탭)는 잔액 부족(403 not_enough_credits)으로 거절 — 이 키 지갑 잔액 0.
- 2026-10-11 API 지갑 10달러 충전 후 Kling 5초(머리 넘기기+손톱 탭) $0.298 → drafts/v32/soom-v2.mp4

## 35차 (2026-10-11) — 건강기능식품 가상모델 후보(29세 한국 여성, 단아·귀염상)
- soul/cinema 1080p 3:4, 12건 제출 중 10장 완료 × $0.006 = **$0.06** (실패 2건은 환불). 입력 `higgsfield/inputs/v35/`, 후보 `drafts/v35/model-*.png`, 모아 보기 `drafts/v35/candidates.jpg`.
- 2차 요청("60대 남성이 좋아할 미인상, 건강미"): soul/cinema 6건 중 4장 완료 × $0.006 = **$0.024** (실패 2건 환불). 후보 `drafts/v35/model-C1~C4.png`, 모아 보기 `drafts/v35/sheet3.jpg`.
- 3차("더 예뻐도 됨, C4는 AI 티"): soul/cinema 6장 × $0.006 + C4 실사화 qwen-image-3/edit 1장 $0.075 = **$0.111**. 후보 `drafts/v35/model-D1~D6.png`, `model-C4R.png`, 모아 보기 `drafts/v35/sheet4.jpg`. 35차 누계 약 $0.195.
- 4차(사용자 기준: 복스러운 둥근 얼굴·반달 눈웃음·시원한 미소·단정): soul/cinema 12장 × $0.006 = **$0.072**. 후보 `drafts/v35/candidates2.jpg`(E5·F1~F6). 35차 누계 약 $0.27.
- 모델 비교(같은 프롬프트): soul/v2 4장 $0.013 + grok 2.0 $0.06 + qwen-image-3 t2i $0.075 = **$0.148**. soul/v2는 체형·얼굴이 과장되어 탈락, grok이 가장 예쁘고 자연스러움. `drafts/v35/sheet-cmp.jpg`. 35차 누계 약 $0.42.
- Soul 스타일 시험: soul/standard 720p(Realistic·iPhone) 2장 $0.188 + soul/v2(Nature light·Digital camera) 8장 $0.026 = **$0.214**. 몸매 과장·아마추어 사진 느낌으로 탈락. `drafts/v35/sheet-g.jpg`.
- 실사 강화: soul/cinema 역광·솜털 프롬프트 6장 $0.036(피부는 실사, 얼굴은 수수) + F3 얼굴에 H5 질감 입히기 qwen edit 1장 $0.075(2건 실패 환불) → `drafts/v35/model-F3-real.png`, 비교 `real-f3-cmp.jpg`. 35차 누계 약 $0.75.
- 최종 인물(사용자 선택: G2-iphone 인물 + G3-3 실사 질감): qwen edit 실사화+단아한 니트 2장 $0.15(b 채택 → `drafts/v35/model-G2-real.png`) + 상반신 사면도 1장 $0.075 → `drafts/v35/model-G2-turnaround.png`. 35차 누계 약 $0.97.
- 재작업(화장·볼살·가슴 볼륨 유지 + 필름 질감): qwen edit 3건 중 1장 완료 $0.075(2건 실패 환불) → `model-G2-real2.png`, 로컬 필름 질감 `tools/adv35/filmlook.py` → `model-G2-real2-film.jpg`(무료). 35차 누계 약 $1.05.
- G3-3 스타일(soul/v2 Nature light 1080p)로 G2 특징 묘사 8장 $0.046 → `drafts/v35/sheet-k.jpg`. 35차 누계 약 $1.10.
- 36차 카카오 링크 미리보기 배경: grok-imagine-image-2.0 16:9 2장 × $0.06 = **$0.12** (a 채택, 모니터에 Ref.03 화면 합성·로고·글자는 사이트 파일) → `tools/og/`, `site/public/og.jpg`
| st-f1~f4 (사이트 업종 전략 무대: 김치찌개·제육볶음·계란말이·배달 봉투, 2026-12-06) | higgsfield-ai/soul/cinema | 1080p · 1:1 × 4 | 0.352 | 0.024 |
| ad41-night-a/b, ad41-smile-a/b (광고 상세 v40 사장님 사진 4장, 2026-12-10) | higgsfield-ai/soul/cinema | 1080p · 3:4 × 4 | 0.024 | 0.006 |
