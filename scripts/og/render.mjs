/**
 * Renders the social-share images (public/og/en.png, public/og/de.png) from template.html
 * with headless Chrome. Run after changing name or roles: `npm run og`.
 * Set CHROME_PATH if Chrome is not in the default macOS location.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const template = pathToFileURL(fileURLToPath(new URL('./template.html', import.meta.url)));
const outDir = fileURLToPath(new URL('../../public/og/', import.meta.url));
const profile = mkdtempSync(join(tmpdir(), 'og-chrome-'));

for (const lang of ['en', 'de']) {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${profile}`,
      '--virtual-time-budget=3000',
      '--window-size=1200,630',
      `--screenshot=${join(outDir, `${lang}.png`)}`,
      `${template.href}?lang=${lang}`,
    ],
    { stdio: 'ignore' },
  );
  console.log(`public/og/${lang}.png`);
}
