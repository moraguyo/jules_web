import { test, expect } from '@playwright/test';

test('verify layout and animation', async ({ page }) => {
  await page.goto('file://' + process.cwd() + '/preview.html');
  await page.waitForTimeout(2000); // Wait for fetch and initial reveal

  // Scroll down to trigger more reveals
  await page.evaluate(() => window.scrollTo(0, 1000));
  await page.waitForTimeout(1000);

  await page.screenshot({ path: 'v2_check.png', fullPage: true });
});
