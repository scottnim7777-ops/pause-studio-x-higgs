# 템플릿으로는 안 되는 일: 문구 초안 (2026-11-30, 사이트에는 적용하지 않음)

사이트 소스에는 넣었다가 되돌렸다. 필요하면 아래 문구로 다시 만들 수 있다. 갈아탄 고객 이야기는 사실만(업종·한마디는 지어 쓰지 않음). 영어 화면 글에는 하이픈·줄표·별표를 쓰지 않는다.

## 한국어

```ts
export const beyond = {
  eyebrow: 'BEYOND TEMPLATES',
  title: ['겉모습만이 아니라,', '일하는 방식이 다릅니다.'],
  lead: '템플릿 사이트는 디자인을 바꿀 수는 있어도, 기능은 정해진 틀 안에서만 움직입니다.\nPAUSE는 템플릿이 아니라 직접 개발하기 때문에, 사장님의 일에 필요한 기능을 처음부터 만듭니다.',
  tplLabel: '템플릿에서는',
  items: [
    { title: '한 번 올리면 모든 판매처에', desc: '자사몰에 상품을 올리면 네이버 스마트스토어, 쿠팡 같은 다른 판매처에도 자동으로 등록됩니다. 가격과 재고도 한 곳에서 고치면 전부 바뀝니다.', tpl: '판매처마다 따로 올리거나, 연동 플러그인을 비용을 내고 붙여야 합니다.' },
    { title: '주문 뒤의 일까지 대신', desc: '주문이 들어오는 순간 송장 입력, 배송 안내 메시지, 정산 엑셀, 회계 정리가 자동으로 만들어집니다.', tpl: '주문 뒤 처리는 대부분 사장님이 직접 하거나, 기능마다 플러그인을 더합니다.' },
    { title: '사장님 방식 그대로의 관리 화면', desc: '직원별 권한, 거래처별 단가, 매출과 재고를 한눈에 보는 화면을 사장님이 일하는 방식에 맞춰 만듭니다.', tpl: '정해진 관리자 화면에 일하는 방식을 맞춰야 합니다.' },
    { title: '앱스토어 없이, 휴대폰에 설치되는 앱', desc: '직원용 주문 접수, 현장 재고 확인, 고객용 예약과 적립까지 휴대폰에 설치해서 쓰는 웹앱으로 만듭니다.', tpl: '앱이 필요하면 웹사이트와 별도로 의뢰하고 따로 비용을 냅니다.' },
    { title: '반복되는 일은 AI가', desc: '문의 첫 답변, 상품 설명과 후기 답변 작성, 메일과 문의 분류를 자동으로 처리하고 필요한 것만 사장님께 알려 드립니다.', tpl: '제공되는 기능 안에서만 쓸 수 있습니다.' },
    { title: '쓰던 프로그램과 그대로 연결', desc: 'POS, ERP, 회계 프로그램, 택배사, 카카오 알림톡, 구글 시트까지 지금 쓰는 도구와 연결합니다.', tpl: '이미 누군가 플러그인을 만들어 둔 도구만 연결됩니다.' },
  ] as { title: string; desc: string; tpl: string }[],
  closeTitle: ['다른 곳에서 "그건 안 돼요"', '라는 말을 들으셨나요?'],
  closeLead: '템플릿 사이트는 구현할 수 없는 기능이 있고, 플러그인을 붙일수록 비용이 쌓입니다. 실제로 그런 이유로 다른 업체에서 PAUSE로 옮겨 오시는 분들이 있습니다. 저희는 직접 개발하기 때문에, 필요한 기능을 처음부터 만듭니다.',
  note: '기능의 범위에 따라 견적이 달라집니다. 무료 상담에서 정확히 안내해 드립니다.',
  cta: '필요한 기능 상담하기',
};
```

## English

```ts
export const beyond = {
  eyebrow: 'BEYOND TEMPLATES',
  title: ['Not just how it looks.', 'How it works for you.'],
  lead: 'A template lets you change the design, but its features only move inside a fixed frame.\nPAUSE writes the code itself instead of using a template, so we build the features your business needs from the start.',
  tplLabel: 'With a template',
  items: [
    { title: 'List once, sell everywhere', desc: 'Add a product to your own store and it is listed on Amazon, eBay and your other sales channels automatically. Change a price or a stock count in one place and every channel follows.', tpl: 'You list each channel by hand, or pay for a connector plugin for each one.' },
    { title: 'The work after the order, done for you', desc: 'The moment an order arrives, shipping details, tracking messages, accounting sheets and reports are created for you.', tpl: 'Most of the work after an order is still yours, or one more plugin.' },
    { title: 'An admin screen that works like your business', desc: 'Staff permissions, prices by customer, and one view of sales and stock, built around how you actually run things.', tpl: 'You adapt your routine to a fixed admin screen.' },
    { title: 'An app on the phone, without the app store', desc: 'A web app your staff or customers install on their phone: order taking, stock checks, bookings and loyalty points.', tpl: 'An app is a separate project with a separate budget.' },
    { title: 'Repeat work handled by AI', desc: 'First replies to enquiries, product descriptions, review responses and email sorting happen automatically, and you step in only when it matters.', tpl: 'You get only the features the plugin happens to offer.' },
    { title: 'Connected to the tools you already use', desc: 'Your POS, accounting software, couriers, SMS and WhatsApp messages, Google Sheets and more.', tpl: 'Only the tools someone has already written a plugin for.' },
  ] as { title: string; desc: string; tpl: string }[],
  closeTitle: ['Told "we cannot do that"', 'somewhere else?'],
  closeLead: 'Templates run out of room. Some features are not possible, and every extra plugin adds a cost. Some of our clients came to PAUSE for exactly that reason. Because we write the code ourselves, we build the feature you need from the start.',
  note: 'Pricing depends on the scope of each feature. We confirm it on your quote after a free consultation.',
  cta: 'Talk about the feature you need',
};
```

