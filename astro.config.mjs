// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const fontsource = './node_modules';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Production URL (GitHub Pages user site). Change here if a custom domain is added later.
  site: 'https://bhavinmanani.github.io',
  trailingSlash: 'always',

  // Both languages are prefixed (/en/, /de/). The root page (src/pages/index.astro)
  // picks a language itself, so Astro's built-in redirect stays off (docs/02 §4).
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },

  // Self-hosted fonts from the installed Fontsource packages (Latin subset only): no requests to
  // third parties, automatic preload and metric-matched fallbacks (docs/03 §4).
  // Uses the `local` provider with file paths, because the `npm` provider with `remote: false`
  // emits file:// URLs that Astro 7.4's font fetcher cannot read.
  fonts: [
    {
      name: 'IBM Plex Sans',
      cssVariable: '--font-sans',
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            // Variable font: one file covers weights 400–600.
            src: [
              `${fontsource}/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2`,
            ],
            weight: '400 600',
            style: 'normal',
          },
        ],
      },
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            src: [
              `${fontsource}/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2`,
            ],
            weight: 400,
            style: 'normal',
          },
        ],
      },
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],

  // Content-Security-Policy (docs/04 §8): Astro hashes every script and <style> it emits.
  // Style *attributes* only carry fixed custom properties like style="--i:3" (animation
  // stagger), so 'unsafe-inline' is allowed for attributes only; scripts stay hash-locked.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },

  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } },
      // The root page only chooses a language; it is not indexed.
      filter: (page) => page !== 'https://bhavinmanani.github.io/',
      // Project pages use localised segments (/en/projects/ ↔ /de/projekte/), which the
      // plugin cannot pair on its own; add the hreflang alternates explicitly.
      serialize(item) {
        const match = item.url.match(/\/(en\/projects|de\/projekte)\/([^/]+)\/$/);
        if (match) {
          const origin = new URL(item.url).origin;
          item.links = [
            { lang: 'en', url: `${origin}/en/projects/${match[2]}/` },
            { lang: 'de', url: `${origin}/de/projekte/${match[2]}/` },
          ];
        }
        return item;
      },
    }),
  ],
});
