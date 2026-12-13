/** docs/08 §3.8: automated accessibility scan with axe-core (Chromium). */
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { langs, pages, revealAll } from './helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

test.beforeEach(({ browserName }) => {
  test.skip(browserName !== 'chromium', 'axe scans run in Chromium');
});

for (const theme of ['dark', 'light'] as const) {
  for (const lang of langs) {
    for (const kind of ['home', 'caseStudy'] as const) {
      test(`T-A1 [${theme}/${lang}] ${kind}`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
        await page.goto(pages[kind](lang));
        await revealAll(page);
        const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
        const summary = results.violations.map(
          (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
        );
        expect(summary).toEqual([]);
      });
    }
  }

  test(`T-A1 [${theme}] 404`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
    await page.goto('/this-page-does-not-exist/');
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}
