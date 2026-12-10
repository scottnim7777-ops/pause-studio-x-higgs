// 한 번만 실행할 것. 재실행 금지(유료 게시판: 1회 600포인트).
const task = await takeOverTaskSpace(48);
const page = task.page("p1");
const pre = await page.evaluate(() => ({
  url: location.href,
  subject: document.querySelector("input[name=wr_subject]")?.value,
  contentLen: document.querySelector("textarea[name=wr_content]")?.value.length,
  files: [...document.querySelectorAll('input[name="bf_file[]"]')].filter(e => e.files[0]).length,
}));
console.log("PRE", JSON.stringify(pre));
if (!pre.url.includes("write.php") || !pre.subject || pre.files !== 4 || pre.contentLen < 50) {
  console.log("ABORT: state mismatch, nothing submitted");
} else {
  await page.evaluate(() => {
    document.querySelector("input[name=chk_agree]").checked = true;
    window.oEditors.getById["wr_content"].exec("UPDATE_CONTENTS_FIELD", []);
  });
  const sel = 'xpath=//*[(self::input and @value="작성완료") or (self::button and normalize-space(.)="작성완료")]';
  console.log("CLICKING ONCE");
  await page.click(sel);
  await page.waitForTimeout(9000);
  console.log("POST", JSON.stringify({ url: await page.url(), title: await page.title() }));
}
