import { test, expect } from '@playwright/test';

test('visitors can switch languages without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/');
  for (const [lang, path, heading] of [
    ['fr', '/fr/', 'Lambda crée'],
    ['nl', '/nl/', 'Lambda bouwt'],
    ['en', '/', 'Lambda builds'],
  ]) {
    await page.locator(`${lang === 'nl' ? 'footer' : 'header'} a[hreflang="${lang}"]`).click();
    await expect(page).toHaveURL(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toContainText(heading);
    for (const region of ['header', 'footer']) {
      await expect(page.locator(`${region} [aria-current="page"]`)).toHaveAttribute('lang', lang);
    }
    await expect(page.locator('footer [hreflang]')).toHaveText(['English', 'Français', 'Nederlands']);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://lambdasoftware.be' + path);
    for (const width of [320, 380, 390, 450, 705, 800, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(() => document.fonts.ready);
      for (const selector of ['html', '.rotation']) {
        const overflow = await page.locator(selector).evaluate(el => el.scrollWidth - el.clientWidth);
        expect.soft(overflow, `${lang} ${selector} at ${width}px`).toBe(0);
      }
    }
  }
  await page.close();
});
