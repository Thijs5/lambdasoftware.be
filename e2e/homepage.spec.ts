import { test, expect, type Page } from '@playwright/test';

// Whole-page visual regression: catches any rendering change caused by
// dependency upgrades, config changes, etc. that unit tests wouldn't see.
//
// prefers-reduced-motion is emulated because the page's own terminal
// type-in effect and blinking cursor are skipped entirely in that mode
// (see src/pages/[...lang].astro) — without it, the screenshot would be racy
// against a JS-driven typing animation and an infinite CSS blink.
//
// First run for a given snapshot name/viewport: no baseline exists yet, so
// it creates e2e/homepage.spec.ts-snapshots/<name>-*.png and passes. Commit
// that file — it's the reference every future run compares against.
// Later runs: fail if more than 1% of pixels differ from the baseline.

/** Navigates to the homepage and returns any console/page errors seen. */
async function gotoHomepage(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  return errors;
}

test('homepage renders without visual regressions', async ({ page }) => {
  const consoleErrors = await gotoHomepage(page);

  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });

  expect(consoleErrors, 'page logged console/JS errors').toEqual([]);
});

// Fonts and scripts are self-hosted so visitors' IP addresses aren't shared
// with third parties. (GoatCounter's count is skipped on localhost; see
// analytics.spec.ts.)
test('homepage loads nothing from other origins', async ({ page, baseURL }) => {
  const external: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (url.protocol.startsWith('http') && url.origin !== baseURL) external.push(req.url());
  });

  await gotoHomepage(page);

  expect(external).toEqual([]);
  const loadedFonts = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, ''))
  );
  expect(loadedFonts.sort()).toEqual(['JetBrains Mono', 'Manrope']);
});

test.describe('mobile viewport', () => {
  // Narrower than both CSS breakpoints (44rem / 55rem) in [...lang].astro so a
  // dependency bump that breaks the responsive layout shows up here even
  // when the desktop screenshot looks fine.
  test.use({ viewport: { width: 390, height: 844 } });

  test('homepage renders without visual regressions', async ({ page }) => {
    const consoleErrors = await gotoHomepage(page);

    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });

    expect(consoleErrors, 'page logged console/JS errors').toEqual([]);
  });
});

test('visitors can discuss a project or explore consulting', async ({ page }) => {
  await gotoHomepage(page);
  await page.locator('.hero').getByRole('link', { name: 'Discuss your project' }).click();
  const contact = page.locator('#contact').getByRole('link', { name: 'Discuss your project' });
  await expect(contact).toBeInViewport();
  await expect(contact).toHaveAttribute('href', 'mailto:hello@lambdasoftware.be');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Consulting', exact: true }).click();
  await expect(page).toHaveURL('/#consulting');
  await expect(page.getByRole('heading', { name: 'Consulting for development teams' })).toBeInViewport();
});

test('header compacts on scroll and expands at the top', async ({ page }) => {
  await gotoHomepage(page);
  const header = page.getByRole('banner');
  const visibleHeight = () => header.evaluate(el => el.getBoundingClientRect().bottom);

  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    const expanded = await visibleHeight();
    await page.evaluate(() => window.scrollTo(0, 300));
    await expect.poll(visibleHeight).toBeLessThan(expanded);
    for (const nav of await header.getByRole('navigation').all()) {
      await expect(nav).toBeInViewport({ ratio: 1 });
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(visibleHeight).toBe(expanded);
  }
});

test('headline rotates without shifting and respects reduced motion', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.headline button')).toHaveCount(0);
  const current = page.locator('.rotation .current');
  const heading = page.locator('.intro h1');
  const initial = await heading.boundingBox();
  await expect(current).toHaveText('websites.');
  await page.clock.fastForward(3500);
  await expect(current).toHaveText('custom software.');
  expect(await heading.boundingBox()).toEqual(initial);
  await page.clock.fastForward(3500);
  await expect(current).toHaveText('integrations.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.fastForward(3500);
  await expect(current).toHaveText('integrations.');
});

test('footer shows Tienen and links back to the top', async ({ page }) => {
  await gotoHomepage(page);
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('Tienen, Belgium');
  for (const [name, href] of Object.entries({
    Services: '#services',
    Consulting: '#consulting',
    Contact: '#contact',
    Email: 'mailto:hello@lambdasoftware.be',
    LinkedIn: 'https://be.linkedin.com/in/thijs-dickmans',
  })) {
    await expect(footer.getByRole('link', { name })).toHaveAttribute('href', href);
  }
  await footer.getByRole('link', { name: 'Back to top' }).click();
  await expect(page.locator('.intro h1')).toBeInViewport();
});

test('existing stack bookmarks still reach consulting', async ({ page }) => {
  await page.goto('/#stack');
  await expect(page.getByRole('heading', { name: 'Consulting for development teams' })).toBeInViewport();
});
