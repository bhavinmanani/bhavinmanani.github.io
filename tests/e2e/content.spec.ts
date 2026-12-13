/** docs/08 §3.5: content and interactions. */
import { expect, test } from '@playwright/test';
import { langs, pages, revealAll, ui } from './helpers';

test('T-C1 featured projects and case-study links', async ({ page }) => {
  await page.goto('/en/');
  const featured = page.locator('#projects .featured > article');
  const count = await featured.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(3);
  const titleLink = page.locator('#project-portfolio h3 a');
  await expect(titleLink).toHaveAttribute('href', pages.caseStudy('en'));
  await titleLink.click();
  await expect(page).toHaveURL(new RegExp(`${pages.caseStudy('en')}$`));
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('T-C2 external links open safely in a new tab and say so', async ({ page }) => {
  for (const path of ['/en/', pages.caseStudy('en')]) {
    await page.goto(path);
    const links = page.locator('a[target="_blank"]');
    const n = await links.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const link = links.nth(i);
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link).toHaveAttribute('rel', /noreferrer/);
      const name = await link.evaluate(
        (a) => (a.getAttribute('aria-label') ?? '') + ' ' + (a.textContent ?? ''),
      );
      expect(name, `link ${i} on ${path}`).toContain(ui.en['link.newTab']);
    }
  }
});

test('T-C3 research details toggle with mouse and keyboard', async ({ page }) => {
  await page.goto('/en/');
  const details = page.locator('#research details').first();
  test.skip((await details.count()) === 0, 'No public research items');
  await revealAll(page);
  const summary = details.locator('summary');
  await summary.click();
  await expect(details).toHaveAttribute('open', '');
  await summary.click();
  await expect(details).not.toHaveAttribute('open', '');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(details).toHaveAttribute('open', '');
});

for (const lang of langs) {
  test(`T-C4 [${lang}] case-study page structure`, async ({ page }) => {
    await page.goto(pages.caseStudy(lang));
    const crumb = page.getByRole('navigation', { name: ui[lang]['breadcrumb.label'] });
    await expect(crumb.getByRole('link', { name: ui[lang]['nav.home'] })).toBeVisible();
    await expect(crumb.locator('[aria-current="page"]')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    expect(await page.locator('main h2').count()).toBeGreaterThan(0);
    await expect(page.getByRole('link', { name: ui[lang]['projects.all'] })).toHaveAttribute(
      'href',
      `/${lang}/#projects`,
    );
  });
}

test('T-C5 copy-email button', async ({ page, browserName, context }) => {
  await page.goto('/en/');
  const button = page.locator('[data-copy]');
  if ((await button.count()) === 0) {
    // No real email configured yet: the button must not exist (no dead controls).
    await expect(button).toHaveCount(0);
    return;
  }
  test.skip(browserName !== 'chromium', 'Clipboard permissions are only scriptable in Chromium');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await expect(button).toBeVisible();
  await button.click();
  await expect(button).toContainText(ui.en['copy.done']);
  await expect(page.locator('#copy-status')).toHaveText(ui.en['copy.done']);
});

for (const path of ['/en/', '/de/', pages.caseStudy('en'), '/this-page-does-not-exist/']) {
  test(`T-C6 one h1 and no skipped heading levels: ${path}`, async ({ page }) => {
    await page.goto(path);
    const levels = await page
      .locator('h1, h2, h3, h4, h5, h6')
      .evaluateAll((hs) => hs.map((h) => Number(h.tagName[1])));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i]! - levels[i - 1]!, `jump before heading ${i}`).toBeLessThanOrEqual(1);
    }
  });
}
