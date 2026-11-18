# 07 — Visual Design (Phase 3)

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Depends on** | [03 — UX/UI Design](03-ux-ui-design.md), [05 — Components & Interactions](05-components-interactions.md) |
| **Prototype** | [`docs/design/prototype/index.html`](design/prototype/index.html), opens directly in a browser |

---

## 1. Approach

Doc 03's rules and tokens were applied to a **static, single-file design prototype** of the English home page, so they could be judged in a real browser at real widths before implementation.

- The prototype is **not production code**. It is disposable and lives in `docs/design/`. Phase 4 builds the real components from docs 03–05, reusing only the validated token values.
- **Placeholder content.** Text with a dashed underline is a slot that will only be filled from the confirmed inventory. Labels like "‹University›" are deliberate.
- **The only real items shown** are the portfolio project itself and the public Selenium/C# learning repository, used to test the "featured" and "learning" card variants.
- Preview options in the URL: `?theme=dark`, `?static` (skip reveal animations), `?menu` (mobile menu opened).

## 2. Desktop design (≥ 1024 px)

![Desktop, light](design/screenshots/desktop-1440-full.png)

| Area | Decision |
|---|---|
| **Large-screen layout** | Content container capped at 1200 px and centred. On 1440/1920 screens only the outer margins grow, so line lengths stay readable. |
| **Navigation** | 64 px sticky header: name · 5 section links · `EN \| DE` · theme toggle · *Contact* (primary button). Active section underlined in accent. Bottom border appears after scrolling. |
| **Hero** | 7/5 split. Left: status line → name → h1 → summary → 3 CTAs → core stack. Right: spec card. Faint 24 px grid behind, fading downward. Everything important is above the fold at 1440 × 900 and 1280 × 800. |
| **Section spacing** | 128 px vertical padding with a 1 px rule between sections. Mono label + h2 + optional intro. 48 px from heading to content. |
| **Project grid** | Featured projects are full-width cards with the screenshot (16:10) beside the text. The whole card is clickable, and repo/demo links stay separately clickable. "Other projects" is a two-column compact list. |
| **Research** | Three columns when there are three items (no orphan card), two columns otherwise. Accent rule on the left edge separates research from projects. |
| **Skills** | Four columns at ≥ 1280 px, each a list of *skill → where it was used*. 2 × 2 between 768 and 1279. |
| **Content hierarchy** | Scan path: status line → h1 → spec card → section labels → card titles. Muted colour is used only for secondary text, never for anything a recruiter must see. |

**Dark theme** (same layout, `?theme=dark`):

![Desktop, dark](design/screenshots/desktop-1440-full-dark.png)

## 3. Tablet design (768–1023 px)

![Tablet 768](design/screenshots/tablet-768-full.png)

| Area | Change from desktop |
|---|---|
| **Layout** | Hero becomes a single column. The spec card moves under the CTAs at full width, and its rows switch to a two-column term/value layout. |
| **Navigation** | Still the inline desktop nav (from 768 px), with tighter link padding and 14 px link text, so it fits next to the language switch, theme toggle and *Contact*. Verified to fit at 768 px with the German labels' length in mind (see §6). |
| **Grids** | Featured cards keep the image beside the text (container query at 640 px card width). Research and the compact project list use 2 columns. Skills are 2 × 2. |
| **Typography** | Fluid scale: h1 ≈ 44 px, h2 ≈ 32 px, body 16–17 px. No breakpoint jumps. |
| **Timeline** | Dates in a left column, rule and nodes between date and content. |

## 4. Mobile design (< 768 px)

| First screen, 320 × 568 (incl. prototype banner) | Menu open, 375 px |
|---|---|
| ![Mobile 320 first screen](design/screenshots/mobile-320-first-screen.png) | ![Mobile menu open](design/screenshots/mobile-375-menu-open.png) |

Full page at 375 px: [mobile-375-full.png](design/screenshots/mobile-375-full.png)

| Area | Decision |
|---|---|
| **Navigation** | Header holds only **name · `EN \| DE` · menu button**. The language switch stays visible (one tap, the most important control for a recruiter). The theme toggle moves into the menu panel. The panel drops down under the header: 48 px rows, theme row, full-width *Contact*. |
| **Typography** | h1 34–35 px, body 16 px (never smaller). The hero summary drops from `--text-lg` to `--text-base` below 480 px. Mono labels 14 px. German hyphenation active. |
| **Cards** | Featured card: screenshot on top, text below, 24 px padding. Compact projects: stacked rows with dividers. Research cards stacked. |
| **Buttons** | Hero CTAs stacked at full width below 480 px. All buttons ≥ 44 px high. Contact rows ≥ 64 px high. |
| **Spacing** | 16 px side gutter at 320, growing fluidly. Section padding 64 px. Hero top padding reduced to 24 px. |
| **Content stacking** | Hero order: status → name → headline → summary → CTAs → core stack → spec card. About: prose, then facts. Timeline: date above each entry. Contact: text + CTAs, then contact rows. |
| **Touch** | Hover effects only on hover-capable devices (no "sticky" hover on touch). Tap targets ≥ 44 × 44 px. No gesture-only interactions. |
| **First screen** | At 320 × 568, status, name, headline, summary and *View projects* are all visible without scrolling (button bottom at 488 px without the prototype banner). |

## 5. Refinements found during review

Testing the prototype exposed issues that doc 03 alone didn't show. Doc 03 has been updated to match.

| # | Found | Fix |
|---|---|---|
| R-1 | At 320 px the header (name + language switch + theme + menu) was wider than the screen, which pushed the menu button off-screen and caused horizontal scrolling. | The theme toggle lives in the mobile menu below 768 px (as doc 02 §6.2 already specified). Header controls are `flex: none`, so they can't be squeezed. |
| R-2 | At 320 × 568 the first CTA fell below the first screen. | Smaller hero top padding, status and CTA spacing below 480 px, and the hero summary at base size. |
| R-3 | Three research cards in a two-column grid left a lone card on the last row at desktop width. | Three columns at ≥ 1024 px when there are three items. |
| R-4 | Large empty gap between the hero and About on desktop. | Hero bottom padding reduced (max 88 px). |
| R-5 | Icon buttons visually shrank in tight flex rows. | `flex: none` on icon buttons and the language switch. |

## 6. Viewport test results

Checked in the browser by comparing `scrollWidth` with `clientWidth` (any difference means horizontal scrolling), plus a check that no element sticks out past the right edge.

| Width | 320 | 375 | 390 | 430 | 768 | 1024 | 1280 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|---|
| Horizontal overflow | none | none | none | none | none | none | none | none | none |
| Layout | mobile | mobile | mobile | mobile | tablet | desktop | desktop | desktop | desktop (centred 1200 px) |

**Still to verify in Phase 4/QA** (the prototype can't cover these yet): German labels in the real nav at 768 px, real content lengths, 200% zoom, landscape phones, Safari/WebKit, reduced motion, keyboard and screen-reader passes. These go into the test plan (`docs/08-test-plan.md`).

## 7. Open visual decisions (owner)

| # | Question | Default if not decided |
|---|---|---|
| V-1 | Profile photo (inventory A6)? If yes, it sits at the top of the spec card (desktop) or beside the name (mobile). | No photo |
| V-2 | Featured projects without a screenshot (e.g. a research-like data project)? | Text-only card variant (no image box). Never a fake image. |
| V-3 | Accent colour: teal `#0B6E69` / `#4FC1B7` | Keep |
| V-4 | Typeface: IBM Plex Sans + Mono | Keep |
