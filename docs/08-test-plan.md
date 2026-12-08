# 08 — Test Plan

| | |
|---|---|
| **Version** | 0.1 |
| **Date** | 2026-11-26 |
| **Depends on** | [01 — Requirements](01-requirements.md), [05 — Components & Interactions](05-components-interactions.md), [07 — Visual Design](07-visual-design.md) |

---

## 1. Scope and approach

The site is tested on three levels:

| Level | What | When | How |
|---|---|---|---|
| **Build-time checks** | Types, templates, content schemas (both languages, no `TODO:` in production), cross-entry rules (≤ 3 featured, skill evidence exists) | Every build | `astro check` + content collections (04 §4.2) |
| **Automated end-to-end** | Behaviour, i18n, accessibility (axe), responsiveness, no-JS and reduced-motion fallbacks, SEO metadata, link integrity | Every push (CI) and locally | Playwright on the **production build** (`astro preview`) |
| **Manual QA** | Things automation cannot judge: real screen readers, real devices, visual polish, German copy quality | Before each release | Checklist in §5 |

**Principles**

- Tests run against the production build, not the dev server, so what is tested is what ships. CSP, minified scripts and hashed assets included.
- Elements are located by **role and accessible name** (`getByRole('button', { name: … })`). Tests read the names from `src/i18n/ui.ts`, so they stay in sync with both languages and prove that accessible names exist.
- Tests assert **behaviour and structure**, never placeholder text, so they keep passing when the owner fills in real content.
- Heavy matrices (9 widths, axe scans) run in Chromium only. Behaviour tests run in all three engines.

## 2. Environments

| Project | Engine | Viewport | Purpose |
|---|---|---|---|
| `chromium` | Chromium | 1280 × 800 | Behaviour, plus all matrix tests (responsive, axe) |
| `firefox` | Firefox | 1280 × 800 | Behaviour (no scroll-driven animations, so static fallbacks are tested). **Runs in CI (Linux).** Locally it is skipped on macOS, because Playwright's Firefox 159 build cannot start on macOS 27 ("Could not find profile folder", reproduced outside any sandbox and with explicit profile paths). Opt in with `PW_FIREFOX=1`. |
| `webkit` | WebKit (≈ Safari) | 1280 × 800 | Behaviour (iPhone/macOS Safari engine) |
| `mobile` | WebKit, iPhone 13 emulation | 390 × 844, touch | Mobile menu and touch behaviour |

## 3. Test cases

IDs map to requirements (01) and interactions (05).

### 3.1 Internationalisation and URLs (`i18n.spec.ts`)

| ID | Case | Req. |
|---|---|---|
| T-I1 | `/en/` and `/de/` render with the matching `<html lang>` and translated navigation | F-01, F-04, F-05 |
| T-I2 | Each page links its alternate language and `x-default` via `hreflang`, with a canonical URL | §9.4 |
| T-I3 | The language switch keeps the current section (`/en/#skills` → `/de/#skills`) | F-02, I-05 |
| T-I4 | On a case study, the switch leads to the same project (`/en/projects/x/` ↔ `/de/projekte/x/`) | F-02 |
| T-I5 | `/` sends a German browser to `/de/` and any other to `/en/` | F-03, I-15 |
| T-I6 | An explicit `/en/` URL is never redirected, even for a German browser | F-03 |
| T-I7 | Unknown URLs show the bilingual 404 with links to both home pages | F-15 |

### 3.2 Navigation and header (`navigation.spec.ts`)

| ID | Case | Req. |
|---|---|---|
| T-N1 | The first Tab press focuses the skip link, and activating it moves focus to `<main>` | F-13 |
| T-N2 | Every nav link targets an existing section | F-10 |
| T-N3 | Scrolling to a section marks its link `aria-current="location"` | F-11, I-03 |
| T-N4 | Section anchors are not hidden under the sticky header | F-14 |
| T-N5 | Header gets its bottom border after scrolling | I-02 |

### 3.3 Mobile menu (`mobile-menu.spec.ts`, `mobile` project)

| ID | Case | Req. |
|---|---|---|
| T-M1 | The menu button opens the panel and sets `aria-expanded="true"` and the "close" label | F-12, I-04 |
| T-M2 | Esc closes the panel and returns focus to the button | F-12 |
| T-M3 | Choosing a link closes the panel and scrolls to the section | F-12 |
| T-M4 | Tapping outside closes the panel | I-04 |

### 3.4 Theme (`theme.spec.ts`)

| ID | Case | Req. |
|---|---|---|
| T-T1 | Dark is the default, even when the OS prefers light | F-80 |
| T-T2 | The toggle switches to light, updates `aria-pressed`, and the choice survives a reload | F-81, I-06 |

### 3.5 Content and interactions (`content.spec.ts`)

| ID | Case | Req. |
|---|---|---|
| T-C1 | At most 3 featured project cards, and each case-study card's title link leads to its page | F-20, F-23 |
| T-C2 | External links open in a new tab with `rel="noopener noreferrer"` and an announced "new tab" text | I-13 |
| T-C3 | Research details expand and collapse with mouse and keyboard | F-31, I-10 |
| T-C4 | Case-study page: breadcrumb, h1, at least one detail section, link back to all projects | §7 (02) |
| T-C5 | Copy button: hidden when no email is configured; when shown it copies and announces | F-61, I-14 |
| T-C6 | Exactly one `<h1>` per page and no skipped heading levels | §9.2 |

### 3.6 Fallbacks (`fallbacks.spec.ts`)

| ID | Case | Req. |
|---|---|---|
| T-F1 | Without JavaScript: all sections visible, nav links visible as a row, theme toggle hidden, dark theme | §9.5 |
| T-F2 | Reduced motion: hero and revealed content fully visible immediately, highlighter fully drawn | I-07, I-16, I-19 |
| T-F3 | The contour background is decorative (`aria-hidden`) and stops animating within ~6 s | I-18, WCAG 2.2.2 |

### 3.7 Responsiveness (`responsive.spec.ts`, Chromium)

| ID | Case | Req. |
|---|---|---|
| T-R1 | No horizontal overflow on home and case-study pages, EN and DE, at 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px | §9.1 |
| T-R2 | At 320 × 568 the primary CTA is inside the first screen | 03 §8.6 |
| T-R3 | Interactive elements are at least 44 px tall at 320 px | §9.1 |
| T-R4 | Nav labels and the header CTA stay on one line, and the header does not overflow, at every width ≥ 768 px in both languages (regression test for a defect found on the live site) | §9.1 |

### 3.8 Accessibility (`a11y.spec.ts`, Chromium)

| ID | Case | Req. |
|---|---|---|
| T-A1 | axe-core (WCAG 2.0/2.1/2.2 A + AA, best practice): 0 violations on home, case study and 404, both languages, both themes, with all reveal content visible | §9.2 |

### 3.9 SEO and integrity (`seo.spec.ts`)

| ID | Case | Req. |
|---|---|---|
| T-S1 | Unique title and meta description per page and language | §9.4 |
| T-S2 | Open Graph image URL resolves (200) and has 1200 × 630 meta | §9.4 |
| T-S3 | `sitemap-index.xml`, the sitemap with hreflang alternates (including localised project paths), and `robots.txt` exist | §9.4 |
| T-S4 | Every internal link on every page returns 200 | §9.6 |
| T-S5 | A Content-Security-Policy is present and the page logs no CSP violations or console errors | 04 §8 |

## 4. Running the tests

```bash
npx playwright install          # once: downloads the test browsers
npm run test                    # all projects
npx playwright test --project=chromium
npx playwright show-report      # HTML report of the last run
```

The test command builds the site with `build:preview` (placeholders allowed) and serves it with `astro preview`. Placeholders don't affect the tests, because they only assert structure and behaviour.

## 5. Manual QA checklist (before release)

- [ ] VoiceOver (macOS + iOS): landmarks, headings, nav, language switch ("DE Deutsch"), menu state, case study
- [ ] NVDA or JAWS on Windows (if available): same path
- [ ] Keyboard only: full page, visible focus everywhere, no traps
- [ ] Real phones: one iOS Safari, one Android Chrome; landscape too
- [ ] 200% browser zoom and the text-spacing bookmarklet: no clipped or overlapping text
- [ ] German copy reviewed by a fluent speaker (01 §11)
- [ ] All `TODO:` replaced: `npm run build` (without preview flag) succeeds
- [ ] Lighthouse (mobile) ≥ 95 in all four categories on the deployed URL
- [ ] Share preview checked on LinkedIn's Post Inspector after deployment

## 6. Results

### First local run (2026-11-26, macOS 27.0.1, Playwright 1.65.1)

| Run | Result |
|---|---|
| Initial | 78 passed, 53 failed, 35 skipped |
| After fixes | **94 passed, 0 failed**, 18 skipped (Chromium-only matrix tests skipped in other engines, by design) |
| Stability (`--repeat-each=3`) | **282 passed, 0 failed, 0 flaky** |

**Defects found by the suite and fixed:**

| Defect | Cause | Fix |
|---|---|---|
| All WebKit pages lost CSS/JS when served over plain HTTP (TLS errors) | CSP `upgrade-insecure-requests` rewrites `http://localhost` asset requests to HTTPS; Chromium exempts localhost, WebKit does not | Directive removed: the site is HTTPS-only on GitHub Pages and loads only same-origin resources, so it added nothing |
| "ResizeObserver loop completed with undelivered notifications" in WebKit | Contour canvas resized synchronously inside its ResizeObserver callback | Resize deferred to the next animation frame and skipped when the size is unchanged |
| Test server exited early | Astro 7 `astro preview` refused to start because of a stale lock file from an earlier preview | Test server started with `--ignore-lock` |

Earlier defects found by manual checks during development (header overflow at 320 px, label-in-name, headline spacing, sitemap alternates and others) are listed in the commits of each step and in 07 §6.

From now on, results are recorded per run in CI: the `test` job in `.github/workflows/ci.yml` runs all four projects (including Firefox on Linux) and uploads the HTML report as the `playwright-report` artifact (kept 14 days).
