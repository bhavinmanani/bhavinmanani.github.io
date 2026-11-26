# 04 — Technical Architecture & Technology Decisions

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Depends on** | [01 — Requirements](01-requirements.md) – [03 — UX/UI Design](03-ux-ui-design.md) |

---

## 1. What the requirements demand technically

| Requirement (01) | Technical consequence |
|---|---|
| Separate, fully rendered URL per language (F-01) | Pages must be **pre-rendered HTML per language**. A client-side text swap or a single-page app can't deliver this reliably to recruiters, link previews or search engines. |
| Content stored once, both languages side by side, build fails on missing translation (F-06) | **Typed, schema-validated content files** checked at build time |
| ≤ 15 KB JS, LCP ≤ 2 s (§9.3) | Ship **HTML + CSS first**, JavaScript only for small enhancements |
| Works without JS (§9.5) | Static HTML output, with enhancement scripts on top |
| hreflang, sitemap, per-page meta (§9.4) | Generated at build time from one source |
| Maintainable by the owner (§9.6) | Small number of tools. Syntax close to HTML/CSS/JS, which is what the owner has practised |
| Automated E2E + accessibility tests (§9.8) | Browser-based test runner covering Chromium, Firefox and WebKit |

**Conclusion:** this is a **content site with a little interactivity**, not an application. The architecture should be a **static site generator with components**, not a client-side SPA framework.

## 2. Chosen stack

| Layer | Choice | Necessary? |
|---|---|---|
| Framework / build | **Astro** (static output) | Yes. Core of the solution |
| Language | **TypeScript** (strict, used lightly) + HTML/CSS in `.astro` components | Yes, for content and translation type safety (§3.2) |
| Styling | **Plain modern CSS**: custom properties (tokens), nesting, container queries, scoped component styles | Yes. No CSS framework |
| Client interactivity | **Vanilla TypeScript modules** (menu, theme, active nav, reveal) | Yes, minimal |
| Animation | **CSS transitions + IntersectionObserver** | Yes. No animation library |
| Fonts | **Astro Fonts API** + **Fontsource** packages (self-hosted IBM Plex Sans/Mono, Latin subset) | Yes. Self-hosting, preload and metric-matched fallbacks with no extra code |
| SEO | **@astrojs/sitemap** (official integration) | Yes, for hreflang-aware sitemap |
| E2E + a11y testing | **Playwright** + **@axe-core/playwright** | Yes (§9.8) |
| Quality tooling | **Prettier** (+ Astro plugin), **astro check** (type and template diagnostics) | Yes |
| Hosting | **GitHub Pages**, deployed via **GitHub Actions** | Yes (see §3.8) |
| Package manager / runtime | **npm**, **Node.js** LTS (pinned via `.nvmrc`) | Yes |

Versions are pinned exactly in `package.json`.

### 2.1 Setup notes (Phase 4, 2026-11-21)

| Item | Outcome |
|---|---|
| Node.js | Local Node 22.14 was too old for Astro 7 (needs ≥ 22.23.4). An Astro 6 install was tried first, but `npm audit` reported unpatched critical/high issues in Astro 6.4 that are fixed only in 7.x. The owner approved upgrading: **Node 26.13.1 LTS** installed via Homebrew. `.nvmrc` = `26`, `engines.node` = `>=22.23.4`. |
| Versions | astro 7.4.13 · @astrojs/sitemap 3.7.6 · @astrojs/check 0.9.12 · typescript 6.0.3 · prettier 3.10.1 · prettier-plugin-astro 1.1.2 · @fontsource-variable/ibm-plex-sans 5.3.0 · @fontsource/ibm-plex-mono 5.3.0. `npm audit`: **0 vulnerabilities**. |
| Install scripts | npm 11 blocks dependency install scripts by default. The only one requested (`fsevents`, an optional macOS file watcher) was denied, so installs run no third-party scripts. |
| Fonts | Astro 7's built-in Fonts API with the `local` provider, pointing at the Latin WOFF2 files in the Fontsource packages (2 files total). The `npm` provider with `remote: false` was tried first but fails in Astro 7.4.13 (it emits `file://` URLs the font fetcher can't read). |
| CSP | Astro 7's built-in `security.csp` (configured in `astro.config.mjs`) emits a `<meta>` policy with SHA-256 hashes for every script and `<style>`, plus `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`. Style **attributes** (`style="--i:3"`, used only for animation stagger) are allowed via `style-src-attr 'unsafe-inline'`; scripts stay hash-locked. Verified on a production preview: no violations on any page. |


## 3. Decisions with rationale

### 3.1 Astro, as the framework

- **Why:** Astro renders components to plain HTML at build time and ships zero JavaScript by default. It has built-in i18n routing (`/en/`, `/de/`), content collections with schema validation, image optimisation and an official sitemap integration. Those are the exact requirements in §1.
- **Problem solved:** one component and content source → two fully static, SEO-correct language versions with no runtime cost.
- **Learnability:** `.astro` files are HTML with a small script fence on top. The owner's practised skills (HTML, CSS, JavaScript) carry over directly.

| Alternative | Why not chosen |
|---|---|
| **React + Vite (SPA)** | Client-rendered: language URLs would serve an empty shell until JS runs. Per-page meta/hreflang needs extra prerender tooling. Ships a ~45 KB+ runtime for a site with almost no interactive state. Adds a router and an i18n library. |
| **Next.js (static export)** | Solves rendering, but brings React's runtime plus a large framework for a one-page site. More configuration than value here. |
| **Plain HTML/CSS/JS + Vite** | Lightest, but every section would be written twice (EN + DE), or need a hand-made templating step. Breaks "content stored once" (F-06) and "no duplicated code". |
| **Eleventy / Hugo** | Valid static generators. Astro's component model and TypeScript integration fit a frontend-focused portfolio better, and Hugo's Go templates are far from the owner's skill set. |

> **Note on React and the job market:** React is a common requirement in frontend job ads. Using React here would *display* React, but at the cost of a worse architecture for this specific problem. Explaining a justified technology choice in this document is itself a stronger signal than using a framework by default. If React experience should be shown, it belongs in a project where client state actually matters. Astro could also host a React component later without a rewrite.

### 3.2 TypeScript, used lightly

- **Why:** two concrete problems this project has:
  1. **Translation parity.** The German UI dictionary is typed against the English one, so a missing key fails the build instead of showing a blank button.
  2. **Content correctness.** Content schemas (Zod, built into Astro) validate every project, research item and timeline entry, e.g. "every text field has `en` and `de`", "featured projects have a summary", "URLs are valid".
- **Scope:** types in content schemas, i18n helpers and client scripts. Component markup stays HTML. No advanced type-level programming.
- **Alternative:** plain JavaScript with JSDoc comments. Possible, but it loses the build-time guarantee that makes the bilingual requirement safe.
- **Version note:** `@astrojs/check` currently supports TypeScript 5–6, so TypeScript is pinned to 6.x, not the newest 7.x.

### 3.3 Plain CSS, no framework

- **Why:** the design system (03) is small and token-based. Custom properties, native nesting, `clamp()`, container queries and `:focus-visible` cover everything. Astro scopes component styles automatically.
- **Alternatives:** Tailwind CSS (fast, but moves the design system into class strings. The tokens from 03 would be re-expressed as config, and markup gets harder to read in a portfolio meant to be inspected). Sass (nesting and variables are now native CSS).

### 3.4 Vanilla TypeScript for interactivity

Four behaviours need JavaScript: mobile menu toggle, theme toggle, active-section highlighting, scroll reveal. Each is ~20–60 lines with native APIs (`IntersectionObserver`, `matchMedia`, `localStorage`). No framework or library is justified.

### 3.5 No animation library

All animations in 05 are opacity/transform transitions triggered by a class. CSS handles them, and `prefers-reduced-motion` is a single media query.
**Alternatives considered:** GSAP / Motion. Both are excellent for complex timelines, which this site doesn't have, so they would cost tens of KB for no visible benefit.

### 3.6 Playwright + axe for testing

- **Why:** runs the same tests in **Chromium, Firefox and WebKit** (WebKit ≈ Safari, important for iPhone recruiters). Built-in viewport emulation covers the 9-width matrix from 01 §9.1. `@axe-core/playwright` adds automated WCAG checks per page.
- **Fit with the owner's profile:** test automation is a primary target role. A real, CI-integrated test suite in this repository is direct evidence of that skill.
- **Alternative:** **Cypress**, which the owner has practised. A good tool, but its WebKit support is still experimental, and multi-browser/viewport matrices are less direct. ⚠️ *Owner decision:* if showing Cypress specifically matters more than WebKit coverage, the suite can be written in Cypress instead. The test cases (written down in a later testing document) stay the same either way.
- **Unit tests (Vitest):** not planned at first. The only logic worth unit-testing (path mapping between languages) is small and covered by E2E tests. Added if logic grows. [N]

### 3.7 Formatting and checks

- **Prettier** with `prettier-plugin-astro`: consistent formatting, no style debates.
- **`astro check`**: TypeScript and template diagnostics. Runs in CI.
- **ESLint:** left out at first. With strict TypeScript, `astro check` and a small amount of client code, its value is low. Revisit if client code grows.

### 3.8 Hosting: GitHub Pages + GitHub Actions

- **Why:** free, HTTPS, and tied to the GitHub profile recruiters already visit. Deploys straight from the repository through Actions, which adds a visible CI/CD story to the project.
- **URL:** a repository named **`bhavinmanani.github.io`** publishes at the root: `https://bhavinmanani.github.io/en/` and `/de/`. (Any other repository name adds a path prefix, e.g. `…github.io/portfolio/en/`, which is less clean for recruiters.) ⚠️ *Owner decision.*
- **Custom domain later:** possible with a DNS record and one config value (`site`). No code changes.
- **Constraints accepted:** no server-side redirects (root language detection happens on a tiny static page, see 02 §4), and no custom HTTP headers (a basic Content-Security-Policy goes in a `<meta>` tag instead).

| Alternative | Why not chosen |
|---|---|
| Netlify / Vercel | Real redirects, headers and form handling. But a form is out of scope (01 F-62), and GitHub Pages keeps everything in one place. A switch later is easy since the output is static. |
| Self-hosting | Unnecessary operational work. |

---

## 4. Architecture overview

```
 Content (YAML, typed)      UI strings (TS)         Design tokens (CSS)
 src/content/*              src/i18n/ui.ts          src/styles/tokens.css
        │                         │                         │
        └──────────┬──────────────┴────────────┬────────────┘
                   ▼                           ▼
        Sections & UI components (.astro) ── Layouts (SEO head, header, footer)
                   │
                   ▼
        Pages: [lang]/index · en/projects/[slug] · de/projekte/[slug] · 404 · /
                   │   astro build (static)
                   ▼
        dist/en/…  dist/de/…  sitemap  robots  (+ ~10 KB enhancement JS)
                   │   GitHub Actions: check → build → test → deploy
                   ▼
        GitHub Pages
```

### 4.1 Internationalisation design

- Astro i18n config: locales `en` and `de`, **both with URL prefix**. Built-in root redirect turned off (own root page instead, 02 §4).
- `src/i18n/ui.ts`: `en` dictionary is the source of truth, and `de` is typed `Record<keyof typeof en, string>`.
- `src/i18n/utils.ts`: `getLang(url)`, `t(lang)`, `localizedPath(lang, route, slug?)` and `alternatePath(currentUrl)` (used by the language switch and hreflang tags). This is the **only** place that knows `projects` ↔ `projekte`.
- Content text fields are objects `{ en: string; de: string }`, defined by one reusable `localized()` schema helper.

### 4.2 Content model

Stored as YAML in Astro content collections, validated with Zod:

| Collection | File(s) | Key fields |
|---|---|---|
| `profile` | `src/content/profile.yaml` | name, headline·, summary·, status·, location·, languages[], links (email, github, linkedin), cv paths |
| `projects` | `src/content/projects/<slug>.yaml` | order, featured, category, title·, summary·, context·, role·, highlights·[], tech[], links {repo?, demo?}, learning (bool), detail sections·? , images? |
| `research` | `src/content/research/<slug>.yaml` | order, title·, context·, period, question·, role·, methods[], outcome·, public (must be `true` to render), link? |
| `skills` | `src/content/skills.yaml` | groups[] → {title·, items[] → {name, context·?, evidence[] (project/research slugs)}} |
| `timeline` | `src/content/timeline/<id>.yaml` | type (work/education/course), title·, org, location·, start, end?, points·[] |

`·` = localised field `{ en, de }`.

**Validation rules (build fails if broken):**
- Every localised field has non-empty `en` and `de`.
- `evidence` references must point to existing project/research slugs.
- At most 3 projects have `featured: true`.
- Research items render only if `public: true` (01 F-32).
- **Placeholder guard:** in production builds, any text containing the marker `TODO:` fails the build (01 §11). In development it renders with a visible highlight, so gaps are easy to spot.

### 4.3 Error handling

Build-time errors are the main safety net, since a static site can't fail at runtime in ways the build didn't allow. Client scripts feature-detect (`'IntersectionObserver' in window`) and wrap `localStorage` in try/catch (private mode), so if an enhancement fails, content stays visible and usable. Link integrity is checked by the E2E suite.

---

## 5. Folder structure

```
.
├── .github/
│   └── workflows/
│       └── ci.yml                 # quality → tests → deploy (one pipeline, see §6)
├── docs/                          # this documentation set (01–06, later testing)
├── public/                        # copied as-is
│   ├── cv/                        # CV PDFs (if provided)
│   ├── og/                        # social share images
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/images/             # optimised by Astro (screenshots, photo)
│   ├── components/
│   │   ├── layout/                # SiteHeader, SiteFooter, LanguageSwitch, ThemeToggle, MobileMenu, SkipLink
│   │   ├── sections/              # Hero, About, Projects, Research, Skills, Timeline, Contact
│   │   └── ui/                    # Button, Tag, Icon, SectionHeading, ProjectCard, ResearchCard, …
│   ├── content/                   # YAML content + content.config.ts (schemas)
│   ├── i18n/                      # ui.ts (strings), utils.ts (lang/path helpers)
│   ├── layouts/                   # BaseLayout (head/SEO), ProjectLayout
│   ├── pages/
│   │   ├── index.astro            # root language redirect
│   │   ├── 404.astro              # bilingual 404
│   │   ├── [lang]/index.astro     # home page, both languages
│   │   ├── en/projects/[slug].astro
│   │   └── de/projekte/[slug].astro   # thin wrappers around ProjectLayout
│   ├── scripts/                   # menu.ts, theme.ts, active-nav.ts, reveal.ts
│   └── styles/                    # tokens.css, base.css (reset, typography), utilities.css
├── tests/
│   └── e2e/                       # navigation, i18n, menu, a11y, responsive specs
├── astro.config.mjs
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── .nvmrc
├── .prettierrc
└── README.md
```

Every folder exists because something lives in it. No empty "future" folders.

## 6. Development workflow

| Topic | Convention |
|---|---|
| Branches | `main` always deployable. Documentation commits go directly to `main`. Implementation happens on short-lived feature branches (`feat/hero-about`) merged through pull requests, so the PR history shows the review process. |
| Commits | [Conventional Commits](https://www.conventionalcommits.org/): `docs:`, `feat:`, `fix:`, `style:`, `refactor:`, `test:`, `chore:`, `ci:`, `perf:`. One meaningful step per commit. |
| CI/CD | One workflow (`.github/workflows/ci.yml`) instead of the two planned files, so a deploy can only follow passing checks: **quality** (Prettier, `astro check`, preview build) and **test** (Playwright in Chromium, Firefox, WebKit, iPhone 13) run on every push and PR. **deploy** runs on `main` only, after both pass, with the strict build (fails on any `TODO:`), and only while the repository variable `DEPLOY_ENABLED` is `true`. Actions are pinned to commit SHAs; permissions are read-only except `pages`/`id-token` in the deploy job. |
| Scripts | `npm run dev` · `npm run build` · `npm run preview` · `npm run check` · `npm run test:e2e` · `npm run format` |

## 7. Performance strategy

- Static HTML, with critical CSS small enough to inline via Astro's automatic stylesheet handling.
- Total client JS target ~5–10 KB (four small modules), loaded as deferred modules.
- Fonts: 2–3 WOFF2 files, Latin subset, primary face preloaded, metric-matched fallback.
- Images via Astro's `<Picture>`: AVIF + WebP, responsive `srcset`, explicit dimensions, `loading="lazy"` below the fold.
- No third-party requests at runtime (no analytics, CDNs or embeds).

## 8. Security & privacy

- No secrets in the repository. The site has no backend and no API keys.
- Content-Security-Policy via Astro's built-in `security.csp` (hashes for inline scripts/styles, self-only sources). See §2.1.
- External links: `rel="noopener noreferrer"`.
- Email is shown as a normal `mailto:` link. Obfuscation hurts accessibility and barely affects spam today.
- No cookies, so no consent banner needed.

## 9. Owner decisions in this document

| # | Decision | Recommendation |
|---|---|---|
| 1 | Astro instead of React SPA | ✅ Astro (§3.1) |
| 2 | Playwright vs. Cypress for the test suite | Playwright (§3.6) |
| 3 | Repository name `bhavinmanani.github.io` for root-level URLs | ✅ Yes (§3.8) |
| 4 | Upgrade local Node.js to current LTS before setup | Required (§2) |
