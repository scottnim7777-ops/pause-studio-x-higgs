const task = await takeOverTaskSpace(48);
const page = task.page("p1");
const D = "C:/Users/Administrator/Desktop/PauseStudio/pause-studio x higgs/drafts/";
const files = [D + "v38/pause-ad-thumb.gif", D + "v42/pause-ad-1.jpg", D + "v42/pause-ad-2.jpg", D + "v42/pause-ad-3.jpg"];
const title = "홈페이지 만들고 후회한 사장님만 클릭하세요";
const body = [
  '업체에서 "안 된다"고 들었던 기능, 뭐였나요?',
  "예약 알림, 주문·결제, 재고 연동… 카카오톡으로 한 줄만 보내 주세요.",
  "",
  "카카오톡 ID: cosmic0809",
  "전화·문자: 020 488 7198",
  "www.pause8studio.com",
];
await page.fill("input[name=wr_subject]", title);
await page.evaluate((lines) => {
  const ifr = document.querySelector('iframe[src*="SmartEditor2Skin"]');
  const doc = ifr.contentDocument.querySelector("iframe").contentDocument;
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  doc.body.innerHTML = lines.map(l => l ? `<p>${esc(l)}</p>` : "<p><br></p>").join("");
  window.oEditors.getById["wr_content"].exec("UPDATE_CONTENTS_FIELD", []);
}, body);
for (let i = 0; i < files.length; i++) {
  await page.setInputFiles(`xpath=(//input[@name="bf_file[]"])[${i + 1}]`, files[i]);
}
await page.waitForTimeout(800);
const state = await page.evaluate(() => ({
  subject: document.querySelector("input[name=wr_subject]").value,
  content: document.querySelector("textarea[name=wr_content]").value,
  files: [...document.querySelectorAll('input[name="bf_file[]"]')].map(e => e.files[0] ? e.files[0].name + " " + e.files[0].size : "").filter(Boolean),
  asImg: [...document.querySelectorAll("input[name=as_img]")].find(e => e.checked)?.value,
  agree: document.querySelector("input[name=chk_agree]").checked,
}));
console.log(JSON.stringify(state, null, 1));
await page.evaluate(() => window.scrollTo(0, 0));
await page.screenshot({ path: "C:/Users/Administrator/ego/ref-20261210/filled.png" });
