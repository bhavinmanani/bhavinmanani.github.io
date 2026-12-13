/** docs/08 §3.6: no-JS, reduced motion and the decorative background. */
import { expect, test } from '@playwright/test';
import { ui } from './helpers';

test.describe('T-F1 without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });

  test('content, navigation row, dark theme, no toggle', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).not.toHaveClass(/\bjs\b/);
    for (const id of ['about', 'projects', 'skills', 'experience', 'contact']) {
      await expect(page.locator(`#${id} h2`)).toBeVisible();
    }
    const reveals = await page
      .locator('[data-reveal], [data-enter]')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
    expect(new Set(reveals)).toEqual(new Set(['1']));
    // The menu cannot work, so the links are shown as a row instead.
    await expect(page.locator('[data-menu-button]')).toBeHidden();
    const nav = page.getByRole('navigation', { name: ui.en['nav.label'] });
    await expect(nav.getByRole('link', { name: ui.en['nav.projects'] })).toBeVisible();
    await expect(page.locator('[data-theme-toggle]').first()).toBeHidden();
  });
});

test.describe('T-F2 reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('content visible immediately, highlighter fully drawn', async ({ page }) => {
    await page.goto('/en/');
    const opacities = await page
      .locator('[data-enter], [data-reveal]')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
    expect(new Set(opacities)).toEqual(new Set(['1']));
    const markers = await page
      .locator('h1 .marker')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundSize));
    expect(markers.length).toBeGreaterThan(0);
    for (const size of markers) expect(size.startsWith('100%')).toBe(true);
  });
});

test('T-F3 background is decorative and stops on its own', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Timing test runs once, in Chromium');
  test.setTimeout(30_000);
  await page.goto('/en/');
  const canvas = page.locator('[data-hero-field]');
  await expect(canvas).toHaveAttribute('aria-hidden', 'true');
  const fingerprint = () =>
    canvas.evaluate((c: HTMLCanvasElement) => {
      const data = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
      let sum = 0;
      for (let i = 3; i < data.length; i += 16) sum = (sum + data[i]! * (i % 997)) % 1e9;
      return sum;
    });
  const early = await fingerprint();
  await page.waitForTimeout(1500);
  expect(await fingerprint(), 'animates during the first seconds').not.toBe(early);
  await page.waitForTimeout(5500); // past the 5 s auto-drift
  const settled = await fingerprint();
  await page.waitForTimeout(1500);
  expect(await fingerprint(), 'still after 5 s without pointer input').toBe(settled);
});
