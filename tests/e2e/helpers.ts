/** Shared test helpers. UI strings come from the site's own dictionary (docs/08 §1). */
import { expect, type Page } from '@playwright/test';
import { ui } from '../../src/i18n/ui';

export { ui };
export const langs = ['en', 'de'] as const;
export type Lang = (typeof langs)[number];

export const pages = {
  home: (lang: Lang) => `/${lang}/`,
  caseStudy: (lang: Lang) =>
    lang === 'en' ? '/en/projects/portfolio/' : '/de/projekte/portfolio/',
};

/** Reveal everything that normally appears on scroll, so it can be inspected or scanned. */
export async function revealAll(page: Page): Promise<void> {
  await page.evaluate(() => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  });
  // Let reveal transitions (600 ms) finish.
  await page.waitForTimeout(800);
}

/** Fails the test on console errors and CSP violations. */
export function watchConsole(page: Page): () => void {
  const problems: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(msg.text());
  });
  page.on('pageerror', (err) => problems.push(err.message));
  return () => expect(problems, problems.join('\n')).toEqual([]);
}

/** The header element (sticky). */
export const header = (page: Page) => page.locator('[data-site-header]');
