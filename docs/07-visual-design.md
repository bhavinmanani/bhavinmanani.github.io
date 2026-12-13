# 07 — Visual Design (Phase 3)

| | |
|---|---|
| **Version** | 0.5 (rev. 5: Midnight Cobalt chosen, dark by default) |
| **Date** | 2026-11-21 |
| **Depends on** | [03 — UX/UI Design](03-ux-ui-design.md), [05 — Components & Interactions](05-components-interactions.md) |
| **Prototype** | [`docs/design/prototype/index.html`](design/prototype/index.html), opens directly in a browser |

---

## 1. Approach

Doc 03's rules and tokens were applied to a **static, single-file design prototype** of the English home page, so they could be judged in a real browser at real widths before implementation.

- The prototype is **not production code**. It is disposable and lives in `docs/design/`. Phase 4 builds the real components from docs 03–05, reusing only the validated token values and the background algorithm.
- **Placeholder content.** Text with a dashed underline is a slot that will only be filled from the confirmed inventory. The headline is a draft.
- **The only real items shown** are the portfolio project itself and the public Selenium/C# learning repository. Bachelor projects will be added by the owner later.
- Preview options in the URL: `?theme=dark` · `?static` (skip entrance/reveal) · `?menu` (mobile menu open) · `?still` (freeze background).

## 2. Revision history

| Rev. | Date | Change |
|---|---|---|
| 1 | 2026-11-18 | First prototype: layout, tokens, responsive behaviour |
| 5 | 2026-11-21 | Owner decision: **palette C, Midnight Cobalt**, with **dark mode as the default**. Other palettes and the switcher removed from the prototype (§2.4). |
| 4 | 2026-11-21 | Owner request: 2–3 more colour combinations to choose from. Three alternative palettes added, plus a prototype-only palette switcher (§2.3). |
| 3 | 2026-11-21 | Owner request: add colour, based on colour combinations from two design reels the owner shared. **Warm Ivory + Deep Teal + Coral** applied (see §2.2). |
| 2 | 2026-11-19 | Owner review: (a) more visual appeal, with a background and a few tasteful animations, classic rather than flashy; (b) the profile read as too frontend-focused, so data analytics was raised to equal weight; (c) location generalised for international remote applications; (d) About and the profile card repeated content, so each fact now has one home. |

### 2.1 What changed in rev. 2

| Feedback | Change |
|---|---|
| "No attractive animations and no background" | **Hero contour field**: faint, drifting contour lines in the accent colour, like a density/contour plot, reacting gently to the cursor. Plus a small set of signature motions: hero entrance, highlighter strokes on the headline, sliding nav indicator, scroll progress line, timeline that draws while scrolling, accent rules that draw in, livelier card hovers, menu icon morph. Full spec in 03 §10.1 and 05 I-16 to I-23. |
| Should stay "aesthetic and classic", not many catchy effects | One decorative element (the background), everything else is small and functional. Background motion stops after 5 s (WCAG 2.2.2) and costs 0.6–1.4 ms per frame. No particles, typing effects, parallax or custom cursors. |
| "Looks more frontend-focused than data analytics" | New headline draft covering both sides. Spec card: *Roles: Data analytics · Frontend · QA*. Core stack starts with data tools. Data project listed first. Data & Analytics is the first skills group. About pillars in the order **Analyse · Build · Test**. About heading "Where data and the web meet". |
| Location for international remote jobs | Spec card: *Germany · open to remote roles worldwide*. No city. |
| About and profile repeat each other | The About "quick facts" list was removed. About now holds the story (why, what interests me) and the three pillars. All logistics live only in the spec card (06 §1.1). The hero status line shows only availability. |
| Visual rhythm | Research and Contact sit on a subtly different band colour. Small brand mark (initials) in the header. |

### 2.2 What changed in rev. 3 (colour)

**Combinations reviewed** (from the two reels the owner shared, both about "the one accent colour that makes a design memorable"):

| # | Combination | Verdict for this portfolio |
|---|---|---|
| 1 | Midnight Black + Electric Cobalt Blue + Acid Lime | Striking, but loud and "tech product"-like. Lime is hard to make accessible on light backgrounds. |
| 2 | Pastel Orchid Pink + Deep Eggplant Violet + Signal Orange | Fashion/editorial mood. Doesn't fit a data/QA profile. |
| 3 | Muted Sage Grey + Warm Cream Beige + Deep Burgundy | Elegant but moody. Burgundy reads as luxury or wine. |
| 4 | Midnight Black + Pure White + Vibrant Golden Yellow | Bold, agency-like. Would replace the whole validated palette. |
| 5 | **Warm Ivory + Deep Teal Green + Coral Orange** | ✅ **Chosen.** Almost identical to the validated teal palette, plus coral as the memorable accent. Warm, classic, professional. |
| 6 | Obsidian Black `#080808` + Chrome Silver `#CDCBCA` + Laser Crimson Red `#D41514` | Sci-fi/product launch feel. Red reads as "error" in a testing context. |
| 7 | Electric Cobalt Blue `#0002CC` + Deep Obsidian Black `#01000C` + Vibrant Crimson Red `#BF032F` | Very high energy, poster-like. Too aggressive for long reading. |
| 8 | Cool Steel Grey `#929DA7` + Midnight Charcoal `#17191C` + Vibrant Coral Orange `#FF4B32` | Supports the choice: its charcoal is exactly the site's text colour (`#17191C`) and its accent is coral. The final palette effectively combines #5 and #8. |

Hex codes for #4–#8 come from screenshots the owner saved. The coral is tuned to `#F26B4A` (light) / `#FF8C6E` (dark) instead of the reel's `#FF4B32`, so it sits better next to teal on ivory and stays readable in both themes.

**Applied:**
- **Background:** warm ivory page. Soft teal (top-right) and coral (bottom-left, centre) radial glows behind the hero, fading into the page. Contour lines shade from teal to coral.
- **Coral accents in small doses:** headline highlighter (a thin solid stroke in dark mode), section numbers, gradient (teal → coral) on the nav indicator, scroll progress, section-label rules, pillar top lines and the timeline line.
- **Colour-coding:** coral = data (data tags, "Analyse" icon, Data & Analytics underline), teal = web and testing.
- **Deep-teal Contact section** with ivory text, soft glows and a coral *Send an email* button, a warm, confident close to the page.
- Project screenshot placeholders get a faint teal → coral tint. Text selection is coral-tinted.
- Exact tokens and contrast values: 03 §3.

### 2.3 Palette options (rev. 4)

> **Decided in rev. 5:** palette **C · Midnight Cobalt**. This section is kept as the record of the options that were compared.

All four palettes use the same layout, components, background and motion. Only the colour tokens change. Each has a full light **and** dark theme, and every pair was contrast-checked (all text ≥ 4.5:1, UI ≥ 3:1, 0 failures).

**How to compare:** open the prototype and use the round swatches at the bottom-left (*palette*), or add `?palette=ivory|graphite|cobalt|burgundy` to the URL. Combine with the theme toggle. The choice is remembered in that browser. The switcher is prototype-only and won't exist on the real site.

| | A · Ivory & Coral *(current)* | B · Graphite & Coral | C · Midnight Cobalt | D · Sage & Burgundy |
|---|---|---|---|---|
| **From reel combo** | #5 Warm Ivory + Deep Teal + Coral | #8 Steel Grey + Midnight Charcoal + Vibrant Coral | #4 Midnight Black + Electric Cobalt + Acid Lime | #3 Muted Sage + Warm Cream + Deep Burgundy |
| **Background** | Warm ivory `#F8F5EE` | Cool steel white `#F1F3F5` | Cool white `#F5F6FA` (dark: midnight `#05070D`) | Warm cream `#F6EFE4` |
| **Main colour** (buttons, links) | Deep teal `#0B6E69` | Charcoal `#17191C` | Electric cobalt `#1558C9` | Deep burgundy `#590907` |
| **Accent** (highlights, data) | Coral `#F26B4A` | Coral `#FF4B32` | Acid lime `#D4FF24` (olive `#8DB800` for lines in light mode) | Sage `#A5A79B` + cream `#E8D2B5` button |
| **Contact section** | Deep teal + coral button | Charcoal + coral button | Midnight black (dark: deep navy) + lime button | Burgundy + cream button |
| **Personality** | Warm, calm, balanced: data + design | Minimal, sharp, modern product feel | Bold, techy, energetic. Strongest in dark mode | Classic, elegant, editorial. Most "premium" |
| **Strength for recruiters** | Friendly and professional. Fits data + web equally | Very clean and neutral. Coral stays memorable | Stands out most. Signals frontend/tech | Mature and distinctive. Rare among developer portfolios |
| **Watch-outs** | — | Can feel cold. Charcoal buttons are less "colourful" | Lime is loud. In light mode lime is only a highlighter | Burgundy is less associated with tech. Sage is subtle |

| | Light | Dark |
|---|---|---|
| **A · Ivory & Coral** | ![A light](design/screenshots/palettes/ivory-light-hero.jpg) | ![A dark](design/screenshots/palettes/ivory-dark-hero.jpg) |
| **B · Graphite & Coral** | ![B light](design/screenshots/palettes/graphite-light-hero.jpg) | ![B dark](design/screenshots/palettes/graphite-dark-hero.jpg) |
| **C · Midnight Cobalt** | ![C light](design/screenshots/palettes/cobalt-light-hero.jpg) | ![C dark](design/screenshots/palettes/cobalt-dark-hero.jpg) |
| **D · Sage & Burgundy** | ![D light](design/screenshots/palettes/burgundy-light-hero.jpg) | ![D dark](design/screenshots/palettes/burgundy-dark-hero.jpg) |

Full pages (720 px wide): A [light](design/screenshots/palettes/ivory-light-full.jpg) / [dark](design/screenshots/palettes/ivory-dark-full.jpg) · B [light](design/screenshots/palettes/graphite-light-full.jpg) / [dark](design/screenshots/palettes/graphite-dark-full.jpg) · C [light](design/screenshots/palettes/cobalt-light-full.jpg) / [dark](design/screenshots/palettes/cobalt-dark-full.jpg) · D [light](design/screenshots/palettes/burgundy-light-full.jpg) / [dark](design/screenshots/palettes/burgundy-dark-full.jpg)

**Accessibility adaptations made while building the options:**
- C (light): acid lime is almost invisible on white (1.07:1), so lines and gradients use olive-lime `#8DB800`, lime text uses `#4E6B00` (5.7:1), and bright lime is kept for the highlighter and the contact button (dark text on lime, 16.8:1).
- D: the sage button on burgundy looked like a disabled grey, so it was replaced with the palette's own warm cream `#E8D2B5` (text 11.8:1). The sage highlighter was warmed to olive-sage so it doesn't read as a smudge.
- B: coral text uses `#C2321C` (5.0:1). Bright coral `#FF4B32` is used for decoration and the contact button (dark text, 5.3:1).
- All: in dark mode the highlighter becomes a thin solid underline (translucent colours turn muddy on dark backgrounds).

**Recommendation at the time:** **A (Ivory & Coral)** as the best all-round fit, because it gives data and web equal weight and reads friendly and professional. **D** is the strongest alternative if a more classic, premium feel is wanted. **C** suits a frontend-first impression, especially in dark mode. The owner chose **C**: its tokens now replace 03 §3, and the other palettes and the switcher were removed from the prototype.

### 2.4 Final decision (rev. 5)

| Decision | Detail |
|---|---|
| **Palette** | C · Midnight Cobalt: midnight black, electric cobalt, acid lime. Tokens in 03 §3. |
| **Default theme** | **Dark** for every visitor, including without JavaScript. The OS light/dark setting is deliberately ignored, so everyone first sees the intended look. |
| **Light theme** | Opt-in through the toggle (sun icon in dark mode, moon in light mode), remembered per browser, applied before first paint. |
| **Why C works for the profile** | Dark cobalt reads as "tech" for frontend/QA roles. Lime gives a strong, memorable accent and stays the data colour. In dark mode every accent pair has very high contrast (lime 17.4:1). |

Verified after the switch: dark on first visit with no saved choice; dark with JavaScript removed (toggle hidden); toggle flips both ways and still works when storage is blocked (preview pane), just without remembering; no horizontal overflow at 320, 768 and 1920 px; background cost 1.46 ms per frame at 1920 px; no console errors.

**References reviewed** (ideas only, nothing copied): yan-holtz.com, a data-viz motif as background and a numbered list style · joshwcomeau.com, small moments of delight · brittanychiang.com, calm layout and a nav indicator that responds to scrolling · portfolio-ideas.vercel.app, a broad survey.

## 3. Desktop design (≥ 1024 px)

| Dark (default) | Light (opt-in) |
|---|---|
| ![Desktop hero, dark](design/screenshots/desktop-1440-hero.jpg) | ![Desktop hero, light](design/screenshots/desktop-1440-hero-light.jpg) |

Full page: [dark](design/screenshots/desktop-1440-full.jpg) · [light](design/screenshots/desktop-1440-full-light.jpg)

| Area | Decision |
|---|---|
| **Large-screen layout** | Content capped at 1200 px and centred. On 1440/1920 screens only the margins grow. The contour field spans the full hero width. |
| **Navigation** | 64 px sticky header: brand mark + name · 5 section links with a sliding active indicator · `EN \| DE` · theme toggle · *Contact*. Border and a scroll-progress line appear after scrolling. |
| **Hero** | 7/5 split. Left: availability → name → two-part headline with highlighter strokes → summary → 3 CTAs → core stack. Right: spec card (slightly translucent over the contour lines). |
| **Section spacing** | 128 px vertical padding. Mono label (coral number + teal → coral rule), h2, optional intro. Research on a subtle band. Contact on deep navy (inverse) with a lime button. |
| **Project grid** | Full-width featured cards (screenshot beside text), lifting with an accent border and image zoom on hover. "Other projects" as a two-column compact list. |
| **About** | Story paragraphs, then three pillar cards (Analyse · Build · Test). |
| **Research** | Three columns for three items. Cards lift on hover. |
| **Skills** | Four columns at ≥ 1280 px, data first, each group with an accent underline that draws in. |
| **Content hierarchy** | Scan path: availability → headline (highlighted phrases) → spec card → section labels → card titles. |

## 4. Tablet design (768–1023 px)

![Tablet 768](design/screenshots/tablet-768-full.jpg)

| Area | Change from desktop |
|---|---|
| **Layout** | Hero single column. Spec card full width under the CTAs. |
| **Navigation** | Inline nav with tighter links. **Brand shows the mark only** (name kept for screen readers), so the header fits at 768 px. |
| **Grids** | Featured cards keep image beside text (container query). Research, compact projects and skills in 2 columns. **Pillars stacked** (three columns were too cramped at this width). |
| **Typography** | Fluid scale, no breakpoint jumps. |

## 5. Mobile design (< 768 px)

| First screen, 320 × 568 (incl. prototype banner) | Menu open, 375 px |
|---|---|
| ![Mobile 320 first screen](design/screenshots/mobile-320-first-screen.jpg) | ![Mobile menu open](design/screenshots/mobile-375-menu-open.jpg) |

Full page at 375 px: [mobile-375-full.jpg](design/screenshots/mobile-375-full.jpg)

| Area | Decision |
|---|---|
| **Navigation** | Header: brand · `EN \| DE` · menu button (bars morph into ✕). Theme toggle inside the panel. Panel items fade in one after another (35 ms stagger). |
| **Background** | Contour field also on mobile. It drifts for 5 s on load only (no pointer reaction on touch). |
| **Typography** | h1 34–35 px, body 16 px, mono labels 14 px. No auto-hyphenation in headings. |
| **Cards & buttons** | Stacked. Full-width hero CTAs below 480 px. All targets ≥ 44 px. |
| **First screen** | At 320 × 568: availability, name, headline, summary and *View projects* visible without scrolling. |

## 6. Review findings and fixes

| # | Found | Fix |
|---|---|---|
| R-1 | (rev. 1) Header too wide at 320 px; menu button off-screen | Theme toggle in the mobile menu; header controls `flex: none` |
| R-2 | (rev. 1) First CTA below the 320 × 568 first screen | Tighter mobile hero spacing; base-size summary |
| R-3 | (rev. 1) Lone research card on its own row | 3 columns at ≥ 1024 px for 3 items |
| R-4 | (rev. 1) Large gap below the desktop hero | Hero bottom padding reduced |
| R-5 | (rev. 1) Icon buttons shrinking in flex rows | `flex: none` |
| R-6 | (rev. 2) New brand mark made the header 67 px too wide at 768 px | Mark-only brand between 768 and 1023 px |
| R-7 | (rev. 2) Headline auto-hyphenated ("an-swers") | No auto-hyphenation in `h1`/`h2` |
| R-8 | (rev. 2) Highlighter strokes missing under reduced motion | Shown fully, without animation, under reduced motion |
| R-9 | (rev. 2) Contour lines cut off hard at the hero's bottom edge | Second mask layer fades them out towards the bottom |
| R-10 | (rev. 2) Background animation ran indefinitely: violates WCAG 2.2.2 | Auto-drift limited to 5 s, then pointer-driven only, stop guaranteed 2.5 s after the last pointer event. Status-dot pulse cut to 4.8 s. |
| R-11 | (rev. 2) Pillars cramped in 3 columns at 768 px | Stacked below 1024 px |
| R-12 | (rev. 2) A `<span>` was placed directly inside a `<ul>`/`<ol>` (invalid HTML) | Nav indicator and timeline progress line moved outside the lists |

## 7. Test results (rev. 2)

**Horizontal overflow.** `scrollWidth` compared with `clientWidth`, plus a check for elements sticking out past the right edge:

| Width | 320 | 375 | 390 | 430 | 768 | 1023 | 1024 | 1280 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|---|---|
| Overflow | none | none | none | none | none | none | none | none | none | none |

**Motion & performance:**

| Check | Result |
|---|---|
| Background cost per frame (sample + draw) | 0.63 ms at 1280 px, 1.39 ms at 1920 px. Rev. 3 with gradient stroke: 1.07 ms at 1440 px (budget < 2 ms) |
| Background auto-stop | Running at 0.5 s, stopped by 6.5 s after load |
| Pointer restart / stop | Restarts on pointer move, stopped again 3.7 s later |
| Reduced motion (Chrome `--force-prefers-reduced-motion`, no `?static`) | All content visible, highlighter shown, background static. See [reduced-motion-hero.jpg](design/screenshots/reduced-motion-hero.jpg) |
| Console errors | None |

**Rev. 3 palette:** all text pairs ≥ 4.5:1 and UI pairs ≥ 3:1 in both themes. Full list in 03 §3. Overflow re-checked at 320, 768 and 1440 px after the palette change: none. No console errors.

**Rev. 2 colour pairs** (WCAG formula): text on band 15.4 / 14.7, muted on band 6.1 / 7.6, accent on band 5.3 / 8.3, text on highlighter 13.0 / 9.7, brand mark 6.1 / 8.6 (light / dark). All pass AA.

**Still to verify in Phase 4/QA:** German labels in the 768 px nav, real content lengths, 200% zoom, landscape phones, Safari/WebKit (scroll-driven animations degrade to static there if unsupported), Firefox (no scroll-driven animations, so static fallbacks), keyboard and screen-reader passes, real-device frame rate of the background. These go into `docs/08-test-plan.md`.

## 8. Open visual decisions (owner)

| # | Question | Default if not decided |
|---|---|---|
| V-1 | Profile photo (inventory A6)? | No photo |
| V-2 | Featured projects without a screenshot | Text-only card variant, never a fake image |
| V-3 | Palette | ✅ Decided: Midnight Cobalt, dark by default (rev. 5) |
| V-4 | Typeface IBM Plex Sans + Mono | Keep |
| V-5 | Headline draft "Web interfaces that work. Data that answers questions." | Keep as draft until the content phase |
| V-6 | Contour background intensity (currently subtle) | Keep |
