# Bhavin Manani · Portfolio

Bilingual (English / German) portfolio website of a Web & Data Science student working across
**data analytics, frontend development and QA**. Built as a documented software project: the
planning, design decisions, tests and commit history are part of what it shows.

> **Status:** Implementation complete; waiting for final personal content. Every unconfirmed
> fact is a `TODO:` placeholder, and the production build refuses to run until all are filled in.

- **English:** `https://bhavinmanani.github.io/en/` · **German:** `https://bhavinmanani.github.io/de/`
  _(live once deployed, see [Deployment](#deployment))_

## Contents

- [Purpose](#purpose)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Folder structure](#folder-structure)
- [Design approach](#design-approach)
- [Accessibility](#accessibility)
- [Responsiveness](#responsiveness)
- [Getting started](#getting-started)
- [Editing content](#editing-content)
- [Testing](#testing)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Screenshots](#screenshots)
- [Future improvements](#future-improvements)

## Purpose

A recruiter should understand in about ten seconds who this is, which roles fit, and how to get
in touch, on a phone, in German or English. Engineers who look closer should find a clean,
tested, documented codebase. Every statement on the site traces back to confirmed information;
nothing is invented.

## Features

- **Two languages, two URLs:** fully rendered `/en/` and `/de/` pages (not a client-side text
  swap), a language switch that keeps your place (`/en/#skills` → `/de/#skills`), localised
  project URLs (`/en/projects/…` ↔ `/de/projekte/…`), and a root page that picks the visitor's
  language.
- **Sections:** hero with profile card, about, projects with case-study pages, research,
  skills with evidence links, experience/education timeline, contact.
- **Dark by default** (Midnight Cobalt palette), light theme as a remembered opt-in, applied
  before first paint.
- **Purposeful motion:** contour-line background (5 s auto-drift, then pointer-driven, so it
  never animates indefinitely), one-time hero entrance, headline highlight, sliding nav
  indicator, scroll progress, timeline drawn by scrolling. All of it respects
  `prefers-reduced-motion`.
- **Works without JavaScript:** all content and navigation stay usable; JS only adds polish
  (about 3 KB gzipped in total).
- **SEO:** canonical URLs, `hreflang` alternates (including localised project paths), sitemap,
  robots.txt, Open Graph images per language, JSON-LD.
- **Security:** Content-Security-Policy with hashed scripts and styles, no third-party requests,
  no cookies, no tracking.
- **Content safety:** typed, schema-validated content with both languages side by side; a
  missing translation or a leftover placeholder fails the build.

## Tech stack

| Area          | Choice                                                         | Why (short)                                                      |
| ------------- | -------------------------------------------------------------- | ---------------------------------------------------------------- |
| Framework     | [Astro 7](https://astro.build) (static output)                 | Pre-rendered HTML per language, zero JS by default, i18n routing |
| Language      | TypeScript (strict, used lightly) + HTML/CSS in `.astro` files | Translation parity and content validation at build time          |
| Styling       | Plain modern CSS: custom properties, container queries         | Small token-based design system; no framework needed             |
| Interactivity | Vanilla TypeScript modules                                     | Four small behaviours, native APIs                               |
| Fonts         | IBM Plex Sans / Mono, self-hosted via the Astro Fonts API      | No third-party requests, preload, metric-matched fallbacks       |
| Testing       | Playwright + axe-core                                          | Chromium, Firefox, WebKit and iPhone; automated WCAG checks      |
| Quality       | Prettier, `astro check`                                        | Consistent formatting, type and template diagnostics             |
| CI / hosting  | GitHub Actions → GitHub Pages                                  | Free HTTPS hosting, deploy only after checks and tests pass      |

Every choice, including the alternatives considered (React/Vite, Next.js, Tailwind, Cypress,
Netlify…), is explained in [docs/04](docs/04-technical-architecture.md).

## Architecture

```
src/content/*.yaml (both languages)   src/i18n/ui.ts (UI strings)   src/styles/tokens.css
                 │                              │                            │
                 └──────── schemas + rules ─────┴─────── components ─────────┘
                                                │
              pages: /[lang]/  ·  /en/projects/[slug]/  ·  /de/projekte/[slug]/  ·  /  ·  404
                                                │   astro build (static)
                                                ▼
                                      dist/ → GitHub Pages
```

- **Content** is YAML in content collections, validated with Zod: every text field needs `en`
  and `de`, URLs and dates are checked, and text containing `TODO:` fails production builds.
  Cross-entry rules (at most three featured projects, skill evidence must point to a real
  project) live in `src/lib/content.ts`.
- **i18n**: `src/i18n/utils.ts` is the only place that knows how URLs differ between languages.
  The German UI dictionary is typed against the English one, so a missing key fails the build.
- **Sections are data-driven**: Research disappears (with its nav link) when no item is public;
  "Experience" becomes "Education" when there are no work entries.

## Folder structure

```
.
├── .github/workflows/ci.yml   # checks → tests → deploy
├── docs/                      # planning and design documentation (01–08), design prototype
├── public/                    # copied as-is: favicon, robots.txt, og/ share images
├── scripts/og/                # template + script that render the share images
├── src/
│   ├── components/
│   │   ├── layout/            # header, footer, language switch, theme toggle, skip link
│   │   ├── sections/          # hero, about, projects, research, skills, timeline, contact
│   │   ├── projects/          # project card, list item, case-study page
│   │   ├── research/          # research card
│   │   └── ui/                # button, tag, icon, section, breadcrumb, text
│   ├── content/               # YAML content (profile, projects, research, skills, timeline)
│   ├── i18n/                  # UI dictionary and language/path helpers
│   ├── layouts/               # base layout (head, SEO, header, footer)
│   ├── lib/                   # content access and rules, navigation, dates
│   ├── pages/                 # routes
│   ├── scripts/               # client behaviour: menu, theme, active nav, reveal, background, copy
│   ├── styles/                # tokens and base styles
│   └── content.config.ts      # content schemas
├── tests/e2e/                 # Playwright specs
├── astro.config.mjs
└── playwright.config.ts
```

## Design approach

"Engineering notebook" meets data visualisation: typography-led layout, monospace metadata, one
signature background (contour lines, like a density plot) and a single accent pair: electric
cobalt for actions, acid lime for highlights and data. The palette was chosen from several
options compared side by side; the design was validated in a browser prototype at nine screen
widths before any production code existed. See [docs/03](docs/03-ux-ui-design.md) and
[docs/07](docs/07-visual-design.md).

## Accessibility

Target: **WCAG 2.2 AA**.

- Semantic landmarks, one `h1` per page, no skipped heading levels, skip link.
- Full keyboard support with a visible focus ring everywhere; the mobile menu closes on Esc and
  returns focus.
- Contrast verified for every token pair in both themes (worst case over background glows:
  5.47:1).
- Accessible names start with the visible label (e.g. "DE Deutsch"), new-tab links say so,
  decorative graphics are hidden from assistive technology.
- `prefers-reduced-motion` turns off all movement; the background never animates for more than
  five seconds on its own.
- axe-core scans in the test suite: 0 violations in both languages and themes.

## Responsiveness

Designed mobile-first and tested at **320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px**:
no horizontal scrolling, the primary call to action inside the first screen at 320 × 568,
touch targets of at least 44 px, long German words handled by hyphenation. Layouts change
structurally (navigation, grids, timeline) rather than just scaling down.

## Getting started

Requirements: **Node.js ≥ 22.23** (see `.nvmrc`; developed with Node 26).

```bash
npm install
npm run dev              # dev server at http://localhost:4321 (placeholders outlined)
```

| Script                  | What it does                                                      |
| ----------------------- | ----------------------------------------------------------------- |
| `npm run dev`           | Dev server with hot reload                                        |
| `npm run build`         | **Production build**: checks + static build; fails on any `TODO:` |
| `npm run build:preview` | Same, but allows placeholders (local preview only)                |
| `npm run preview`       | Serves the built `dist/`                                          |
| `npm run check`         | Type, template and content checks (strict)                        |
| `npm run check:preview` | Same, allowing placeholders                                       |
| `npm test`              | End-to-end and accessibility tests on the production build        |
| `npm run og`            | Re-renders the share images in `public/og/`                       |
| `npm run format`        | Formats the code with Prettier                                    |

## Editing content

All personal content lives in `src/content/`, with English and German side by side:

| File              | Contains                                                         |
| ----------------- | ---------------------------------------------------------------- |
| `profile.yaml`    | Name, headline, availability, profile card facts, about, contact |
| `projects/*.yaml` | One file per project (optional case-study sections)              |
| `research/*.yaml` | One file per research item (`public: true` to show it)           |
| `skills.yaml`     | Skill groups, each skill with where it was used                  |
| `timeline/*.yaml` | Work, education and course entries                               |

Replace every `TODO:` with confirmed information. During `npm run dev` placeholders are outlined
on the page; `npm run build` lists every remaining one by field. A CV can be added as
`public/cv/<name>.pdf` and referenced under `cv:` in `profile.yaml`; the CV buttons appear
automatically.

## Testing

```bash
npx playwright install   # once: downloads the test browsers
npm test                 # all projects
npm run test:report      # HTML report of the last run
```

35 test cases ([docs/08](docs/08-test-plan.md)) cover languages and URLs, navigation, the mobile
menu, theme, content, no-JS and reduced-motion fallbacks, nine screen widths, touch targets,
axe accessibility scans, SEO metadata, link integrity and the CSP. Locally: 94 passed, 0 failed
(282/282 over three repeats). Firefox runs in CI; locally it is skipped on macOS 27, where
Playwright's Firefox build cannot start (`PW_FIREFOX=1` to opt in).

## Deployment

The workflow in `.github/workflows/ci.yml` runs on every push: **quality** (format, checks,
preview build) and **tests** (all browsers). On `main`, a **deploy** job then runs the strict
production build and publishes to GitHub Pages, but only when deployment is switched on.

One-time setup:

1. Create the repository **`bhavinmanani.github.io`** on GitHub (public) and push this project.
2. **Settings → Pages → Build and deployment → Source:** select **GitHub Actions**.
3. When all content is final (`npm run build` succeeds locally), go to **Settings → Secrets and
   variables → Actions → Variables** and add `DEPLOY_ENABLED` = `true`.
4. Push to `main` (or run the workflow manually). The site goes live at
   `https://bhavinmanani.github.io/`.

A custom domain only needs a DNS record, the domain in the Pages settings, and the new URL in
`site` in `astro.config.mjs` (plus `robots.txt` and the share-image template).

## Documentation

| #   | Document                                                        | Purpose                                                 |
| --- | --------------------------------------------------------------- | ------------------------------------------------------- |
| 01  | [Project Requirements (PRD)](docs/01-requirements.md)           | Goals, audience, scope, prioritised requirements        |
| 02  | [Information Architecture](docs/02-information-architecture.md) | Sitemap, URLs, navigation                               |
| 03  | [UX/UI Design Specification](docs/03-ux-ui-design.md)           | Visual direction, tokens, components, responsive rules  |
| 04  | [Technical Architecture](docs/04-technical-architecture.md)     | Stack decisions, alternatives, structure, setup notes   |
| 05  | [Components & Interactions](docs/05-components-interactions.md) | Component inventory, interaction specs, fallbacks       |
| 06  | [Content Strategy](docs/06-content-strategy.md)                 | Messaging, tone, per-section rules, UI microcopy        |
| 07  | [Visual Design](docs/07-visual-design.md)                       | Layouts per device, revisions, palette options, results |
| 08  | [Test Plan](docs/08-test-plan.md)                               | Test cases mapped to requirements, how to run, results  |

## Screenshots

Screenshots of the live site will be added once the final content is in place. Until then, the
validated design prototype screenshots are in
[`docs/design/screenshots/`](docs/design/screenshots/), for example the
[desktop hero](docs/design/screenshots/desktop-1440-hero.jpg) and the
[palette comparison](docs/07-visual-design.md#23-palette-options-rev-4).

## Future improvements

- Real project screenshots on the featured cards (the image slot is planned but intentionally
  not shown without real images).
- Automated Lighthouse checks in CI with performance budgets.
- A third-party contact form only if it becomes clearly useful (currently email + LinkedIn).
- Visual regression snapshots once the content is final.
- Upgrade path for the Playwright Firefox build on macOS 27 once a compatible build ships.
