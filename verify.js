const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const url = 'file://' + path.join(process.cwd(), 'preview.html');

  // Desktop View
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url);

  await page.waitForTimeout(1000);

  let height = await page.evaluate(() => document.body.scrollHeight);

  for (let i = 0; i < height; i += 500) {
    await page.evaluate((y) => window.scrollTo(0, y), i);
    await page.waitForTimeout(200);
  }

  await page.screenshot({ path: 'desktop_full.png', fullPage: true });

  // Mobile View
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url);
  await page.waitForTimeout(1000);

  height = await page.evaluate(() => document.body.scrollHeight);
  for (let i = 0; i < height; i += 500) {
    await page.evaluate((y) => window.scrollTo(0, y), i);
    await page.waitForTimeout(200);
  }

  await page.screenshot({ path: 'mobile_full.png', fullPage: true });

  await browser.close();
})();
