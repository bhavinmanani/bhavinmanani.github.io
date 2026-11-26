/** docs/08 §3.2: navigation and header. */
import { expect, test } from '@playwright/test';
import { header, ui } from './helpers';

test('T-N1 skip link is the first stop and moves focus to main', async ({ page, browserName }) => {
  await page.goto('/en/');
  // WebKit on macOS only tabs to links with Option+Tab (system default).
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  const skip = page.getByRole('link', { name: ui.en.skip });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator('#main')).toBeFocused();
});

test('T-N2 every nav link targets an existing section', async ({ page }) => {
  await page.goto('/en/');
  const hrefs = await header(page)
    .locator('[data-nav-list] a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThanOrEqual(4);
  for (const href of hrefs) {
    expect(href).toMatch(/^#/);
    await expect(page.locator(href!)).toHaveCount(1);
  }
});

test('T-N3 active section is marked in the nav', async ({ page }) => {
  await page.goto('/en/');
  await page.locator('#skills').scrollIntoViewIfNeeded();
  await page.evaluate(() =>
    document.getElementById('skills')?.scrollIntoView({ block: 'start', behavior: 'instant' }),
  );
  const link = header(page).getByRole('link', { name: ui.en['nav.skills'] });
  await expect(link).toHaveAttribute('aria-current', 'location');
});

test('T-N4 anchors are not hidden under the sticky header', async ({ page }) => {
  await page.goto('/en/');
  const headerHeight = (await header(page).boundingBox())!.height;
  for (const name of [ui.en['nav.projects'], ui.en['nav.skills']]) {
    await header(page).getByRole('link', { name }).click();
    await page.waitForTimeout(900); // smooth scroll
    const id = name === ui.en['nav.projects'] ? '#projects' : '#skills';
    const heading = page.locator(`${id} h2`);
    const box = (await heading.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(headerHeight);
  }
});

test('T-N5 header gets its border after scrolling', async ({ page }) => {
  await page.goto('/en/');
  await expect(header(page)).not.toHaveAttribute('data-scrolled');
  await page.mouse.wheel(0, 600);
  await expect(header(page)).toHaveAttribute('data-scrolled', '');
});
