import { test, expect, type Page } from '@playwright/test';

// Analytics is optional: whatever happens to it, the page must keep working.
// GoatCounter itself is always intercepted here, so no test sends real counts.

const COUNT_SCRIPT = '**/count.js';
const COUNT_ENDPOINT = 'https://e2e-test.goatcounter.com/**';

/** count.js ignores localhost by default; opt in so it really tries to count. */
async function allowLocalCounting(page: Page) {
  await page.addInitScript(() => {
    Object.assign(window, { goatcounter: { allow_local: true } });
  });
}

/** Loads the page and checks its content, own script and contact links. */
async function expectWorkingPage(page: Page) {
  const pageErrors: string[] = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  // The terminal type-in is the page's own JS: it hides the rows, then shows
  // them again once the command is typed.
  await page.locator('#term-body').scrollIntoViewIfNeeded();
  await expect(page.locator('.term-cursor')).toBeAttached();
  await expect(page.locator('#term-rows')).toBeVisible({ timeout: 10_000 });

  const emailButton = page.locator('#contact').getByRole('link', { name: 'Discuss your project' });
  await expect(emailButton).toHaveAttribute('href', /^mailto:/);
  // Cancel only the navigation, so no mail client opens.
  await page.evaluate(() =>
    document.addEventListener('click', (e) => e.preventDefault())
  );
  await emailButton.click();

  expect(pageErrors).toEqual([]);
}

test('counts the pageview and contact clicks', async ({ page }) => {
  const counted: (string | null)[] = [];
  await allowLocalCounting(page);
  await page.route(COUNT_ENDPOINT, (route) => {
    counted.push(new URL(route.request().url()).searchParams.get('p'));
    return route.fulfill({ status: 200 });
  });

  await expectWorkingPage(page);
  await page.locator('dl.direct a[href^="mailto:"]').click();
  await page.locator('dl.direct').getByRole('link', { name: /linkedin/i }).click();

  // Sorted: beacons sent in quick succession may arrive out of order.
  await expect
    .poll(() => [...counted].sort())
    .toEqual(['/', 'email-address', 'email-button', 'linkedin']);
});

test('page works when the script is blocked', async ({ page }) => {
  await page.route(COUNT_SCRIPT, (route) => route.abort());
  await expectWorkingPage(page);
});

test('page works when the script never finishes loading', async ({ page }) => {
  await page.route(COUNT_SCRIPT, () => {});
  await expectWorkingPage(page);
});

test('page works when GoatCounter is unreachable', async ({ page }) => {
  let attempts = 0;
  await allowLocalCounting(page);
  await page.route(COUNT_ENDPOINT, (route) => {
    attempts++;
    return route.abort();
  });
  await expectWorkingPage(page);
  expect(attempts).toBeGreaterThan(0);
});

test('page works when GoatCounter returns errors', async ({ page }) => {
  let attempts = 0;
  await allowLocalCounting(page);
  await page.route(COUNT_ENDPOINT, (route) => {
    attempts++;
    return route.fulfill({ status: 503 });
  });
  await expectWorkingPage(page);
  expect(attempts).toBeGreaterThan(0);
});
