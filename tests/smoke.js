// Smoke test: open the title and every chapter, run each for a few seconds
// with some input, and fail on any page error.  Usage: node tests/smoke.js
const { chromium } = require('playwright');
const path = require('path');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  for (const hash of ['', '#ch2', '#ch3', '#ch4', '#ch5', '#ch6']) {
    const page = await browser.newPage(), errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(url + hash);
    await page.waitForTimeout(300);
    for (const k of [' ', 'd', 'e', 'w', ' ', 'a', 's', 'm', 'm']) { await page.keyboard.press(k); await page.waitForTimeout(150); }
    await page.waitForTimeout(2000);
    const mode = await page.evaluate(() => mode);
    console.log(`${hash || '(title)'}\tmode=${mode}\t${errs.length ? 'FAIL ' + errs.join('; ') : 'ok'}`);
    if (errs.length) failed++;
    await page.close();
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
