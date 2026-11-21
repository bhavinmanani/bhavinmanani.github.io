# 03 — UX/UI Design Specification

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Depends on** | [01 — Requirements](01-requirements.md), [02 — Information Architecture](02-information-architecture.md) |

This document sets the design *rules and tokens*. Phase 3 applied them in a browser prototype ([07 — Visual Design](07-visual-design.md)). The refinements found there (07 §5) are already reflected below.

---

## 1. Visual direction: "the engineering notebook"

The profile combines **building** (frontend), **verifying** (testing/QA) and **measuring** (data). The visual language borrows from the tools of those disciplines, a well-kept lab notebook or a clean test report:

- **Typography-led.** Hierarchy comes from type, spacing and alignment, not from colour blocks or effects.
- **Precise details.** Monospace metadata labels, a fine grid in the hero, aligned columns, thin rules.
- **One accent colour**, used sparingly for actions, focus and the current state.
- **Calm surfaces.** Off-white paper in light mode, deep graphite in dark mode. Borders instead of heavy shadows.

**Personality without gimmicks:** the hero's *spec card* (a compact facts panel styled like a test-run summary) and the monospace section labels give the site its own character, and both carry real information.

**Explicitly avoided:** particle systems, typing-effect headlines, gradient blobs, heavy glassmorphism, skill bars, logo soups, custom cursors, scroll-jacking, centred everything, stock imagery, device mock-ups.

**Signature background (rev. 2, after owner review):** the hero shows faint, slowly drifting **contour lines**, the iso-lines of a density field, as in a data-visualisation contour plot. It connects the "data" side of the profile to the visual identity without fake charts or invented numbers. It drifts for 5 s after load, then only moves while the pointer moves over it (§10.1). Reference sites reviewed for inspiration (ideas only, nothing copied): yan-holtz.com (data-viz motif in the background), joshwcomeau.com (small moments of delight), brittanychiang.com (calm layout, sliding nav indicator).

## 2. Design principles

1. **Evidence over adjectives.** Each visual element either informs or helps navigation.
2. **Scan first, read second.** A recruiter must get the gist from headings, labels and the spec card alone.
3. **Consistency is credibility.** One spacing scale, one radius set, one way to show a link, a tag or a date.
4. **Accessible by default.** Contrast, focus and motion rules are part of the tokens, not added afterwards.
5. **Restraint.** If an effect would make a recruiter wait, look for it or re-read something, it goes.

---

## 3. Colour

Semantic tokens: components use roles (`--color-text`), never raw values.

> **Rev. 4 (2026-11-21):** three alternative palettes are under review (07 §2.3). The tokens below (palette A) stay the default until the owner chooses. The chosen palette's tokens will replace this table.

**Palette (rev. 3, 2026-11-19): Warm Ivory + Deep Teal + Coral.** Chosen from the colour combinations the owner shared (two "one accent colour" design reels plus the owner's screenshots, eight combinations in total, listed in 07 §2.2). Ivory + teal + coral is the closest match to the already-validated teal palette. Coral adds the "one unexpected colour" that gives the design warmth and character, while black/lime or pink/orange would feel loud for a data/QA profile.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | `#F8F5EE` (warm ivory) | `#0E1413` | Page background |
| `--color-surface` | `#FFFFFF` | `#151D1C` | Cards, panels |
| `--color-surface-muted` | `#F0ECE3` | `#1C2625` | Tags, code, image placeholders |
| `--color-band` | `#F2EEE5` | `#111A19` | Alternating section band (Research) |
| `--color-text` | `#17191C` | `#E8EAE6` | Body and headings |
| `--color-text-muted` | `#545A5D` | `#A3ABA8` | Metadata, secondary text |
| `--color-border` | `#E2DDD2` | `#26302F` | Decorative dividers, card borders |
| `--color-border-strong` | `#7D8288` | `#6B7572` | Input/control borders (≥ 3:1) |
| `--color-accent` | `#0B6E69` (deep teal) | `#4FC1B7` | Primary buttons, links on hover, active nav, focus ring, "web/testing" tint |
| `--color-accent-hover` | `#08524E` | `#7AD3CB` | Hover/pressed state of accent |
| `--color-on-accent` | `#FFFFFF` | `#0B1413` | Text on accent backgrounds, brand mark |
| `--color-pop` | `#F26B4A` (coral) | `#FF8C6E` | **Decoration only** in light mode: highlighter, gradient ends, glows, data tint, primary button on the inverse section |
| `--color-pop-text` | `#B4421E` | `#FF9B80` | Coral used as text (section numbers, data icon) |
| `--color-on-pop` | `#17191C` | `#0E1413` | Text on coral buttons |
| `--color-inverse` | `#0E4B45` | `#123B36` | Deep-teal Contact section background |
| `--color-inverse-text` / `-muted` | `#F8F5EE` / `#B5D0CA` | `#EEF3F0` / `#A9C9C3` | Text on the inverse section |
| `--color-marker` | coral at 24% (highlighter) | solid coral, thin underline | Headline emphasis (dark mode uses a thin solid stroke, because translucent coral turns brown on dark) |
| `--grad-accent` | teal → coral | teal → coral | Nav indicator, scroll progress, section-label rule, pillar top line, timeline progress |
| `--glow-a` / `--glow-b` | teal 14% / coral 13% | teal 12% / coral 10% | Soft radial colour glows behind the hero and in the Contact section |

**Colour roles**
- **Teal** carries actions and structure (buttons, focus, links, active states). It isn't a "default blue", it reads as technical and calm, and it doesn't clash with the green/red pass/fail colours of testing tools.
- **Coral** is the accent people remember: it appears in small doses (highlights, gradient ends, glows, section numbers) and marks **data** content (data tags, the "Analyse" pillar icon, the Data & Analytics skill underline). Teal marks web/testing content. Category tags always carry text, so colour is never the only signal.
- **Inverse section:** Contact sits on deep teal with ivory text and a coral primary button, a strong, warm close to the page.

**Computed contrast** (WCAG formula, light / dark): text on bg **16.2 / 15.4**, muted on bg **6.4 / 7.9**, muted on surface-muted **5.9 / 6.6**, muted on band **6.1 / 7.6**, accent on bg **5.6 / 8.6**, accent on band **5.3 / 8.1**, on-accent on accent **6.1 / 8.6**, strong border on bg **3.6 / 3.9**, coral text on bg **5.2 / 9.1**, inverse text on inverse **9.1 / 11.0**, inverse muted on inverse **6.1 / 6.9**, text on coral button **5.9 / 8.2**, coral button edge on inverse **3.3 / 5.4**. All text pairs ≥ 4.5:1 and UI pairs ≥ 3:1. Light coral on ivory (2.8:1) is used only for decoration, never for text or meaningful UI.

- Colour is never the only signal. Links are underlined, the active nav item has an indicator bar, and states have text or icon cues.

## 4. Typography

| Role | Typeface | Why |
|---|---|---|
| Text & headings | **IBM Plex Sans** (variable, weights 400–600) | Engineered, neutral but not generic, excellent legibility, full German character support, open licence (OFL) |
| Labels, dates, tags, code | **IBM Plex Mono** (400) | Same family, so the mono accents fit without clashing. Carries the "notebook" character |
| Fallback | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` / `ui-monospace, Menlo, Consolas, monospace` | Metric-adjusted fallback to minimise layout shift |

Self-hosted WOFF2, Latin subset (includes ä ö ü ß), `font-display: swap`, only the above-the-fold face preloaded. Maximum 3 font files (01 §9.3). No italics in the UI (saves a file), so emphasis uses weight.

### Type scale (fluid)

| Token | Size (320 px → 1440 px) | Line height | Use |
|---|---|---|---|
| `--text-sm` | 14 px | 1.5 | Mono labels, tags, metadata (never body copy) |
| `--text-base` | 16 → 17 px | 1.6 | Body text |
| `--text-lg` | 18 → 20 px | 1.5 | Lead paragraphs, hero summary |
| `--text-xl` | 20 → 24 px | 1.3 | `h3`: card titles |
| `--text-2xl` | 26 → 36 px | 1.2 | `h2`: section headings |
| `--text-3xl` | 34 → 56 px | 1.1 | `h1`: hero headline |

Implemented with `clamp()`, so sizes adapt continuously with no jumps at breakpoints.

**Text rules:**
- Prose measure 60–72 characters (`max-width: 68ch`).
- Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.
- `h1`/`h2` don't auto-hyphenate (a hyphen in a large headline reads as a mistake). Long words still wrap via `overflow-wrap`.
- `hyphens: auto` (works through the page `lang`) plus `overflow-wrap: break-word`. Important for German compounds such as "Qualitätssicherungsprozesse" at 320 px.
- Mono labels: sentence case, slight letter-spacing (0.02em). No all-caps paragraphs.

## 5. Spacing system

4 px base unit. Components only use these steps.

| Token | px | Typical use |
|---|---|---|
| `--space-1` | 4 | Icon-to-text gap |
| `--space-2` | 8 | Tag padding, tight stacks |
| `--space-3` | 12 | Inside small controls |
| `--space-4` | 16 | Mobile page gutter, card internal gap |
| `--space-5` | 24 | Card padding (mobile), paragraph spacing |
| `--space-6` | 32 | Card padding (desktop), grid gap |
| `--space-7` | 48 | Between heading and section content |
| `--space-8` | 64 | Section padding (mobile) |
| `--space-9` | 96 | Section padding (tablet) |
| `--space-10` | 128 | Section padding (desktop) |

Section vertical padding: `clamp(64px, 10vw, 128px)`.

## 6. Layout system

| Token | Value |
|---|---|
| Container max width | 75rem (1200 px) |
| Page gutter | `clamp(16px, 5vw, 48px)` |
| Grid | 4 columns (< 768) · 8 columns (768–1023) · 12 columns (≥ 1024) |
| Grid gap | 16 px → 32 px |

Breakpoints (min-width, mobile-first):

| Name | Min width | Typical devices |
|---|---|---|
| base | 0 | 320–479 phones |
| `sm` | 480 px | Large phones, landscape phones |
| `md` | 768 px | Tablets portrait → desktop navigation appears |
| `lg` | 1024 px | Tablets landscape, small laptops → multi-column layouts |
| `xl` | 1280 px | Laptops/desktops → full spacing |

- On screens wider than 1440 px the container stays at 1200 px, centred. Line lengths don't grow, and only the outer margins widen.
- Cards use **container queries** so a card adapts to its own width, not the viewport's. The same component then works in a 3-column grid and in a full-width list.

## 7. Shape, elevation, iconography, imagery

- **Radius:** 6 px (buttons, tags, inputs), 10 px (cards, images). No pills except tags.
- **Elevation:** borders by default. One soft shadow token for hover only.
- **Icons:** inline SVG, 20 px, 1.5 px stroke, `currentColor`. UI icons copied from Lucide (ISC licence) and brand icons (GitHub, LinkedIn) from Simple Icons (CC0). Only the icons needed are copied in, with no icon library dependency.
- **Images:** project screenshots only, 10 px radius with a 1 px border, fixed aspect-ratio boxes (no layout shift), muted placeholder background while loading. Optional profile photo ⚠️ (inventory A6).

---

## 8. Components: visual rules

Behaviour is specified in [05 — Components & Interactions](05-components-interactions.md).

### 8.1 Section heading pattern
```
02 · Projects                     ← mono label, muted, --text-sm
Selected work                     ← h2, --text-2xl
Optional one-line intro           ← muted, max 60ch
```
The number makes the structure scannable and matches the navigation order.

### 8.2 Buttons

| Variant | Look | Use |
|---|---|---|
| Primary | Accent background, on-accent text | One per view: *Contact*, main CTA |
| Secondary | Transparent, 1 px strong border, text colour | *View projects*, *Download CV* |
| Text link | Text + arrow icon, underline on hover | *Read case study →*, *Repository ↗* |

- Minimum height 44 px, horizontal padding 20 px, sans 500 weight, `--text-base`.
- Icon buttons (theme toggle, menu): 44 × 44 px hit area, visible label for screen readers.
- External links show a ↗ icon. Download links show the file type and size ("PDF · 140 KB").

### 8.3 Links
Inline links are underlined (1 px, 0.2em offset), switching to the accent colour and a thicker underline on hover. Never shown by colour alone.

### 8.4 Tags
Mono `--text-sm`, `--color-surface-muted` background, 4 × 8 px padding, 6 px radius. Not interactive (no hover state) unless a filter exists. A special **"Learning"** tag variant (outlined) marks learning/coursework items (01 F-25).

### 8.5 Cards

| Card | Layout | Content order |
|---|---|---|
| **Featured project** | Surface, border, 10 px radius, 24/32 px padding. Wide container: screenshot (if any) beside text. Narrow: screenshot above. | Tags → title (h3) → summary → "My role" line → tech list → links |
| **Compact project** | List row with a divider, no card chrome | Title + one-line summary · tech (mono) · repo icon link |
| **Research** | Surface card, accent rule on the left edge (2 px) | Context meta (mono: lab · period) → title → question → outcome → *Details* expand |

The whole featured card is clickable (title link stretched over the card), and secondary links stay individually focusable on top.

### 8.6 Hero
- **Desktop (≥ 1024):** 7/5 column split. Left: mono label (status line), h1 headline, summary, CTA row, core-technology line. Right: **spec card**. A faint 24 px grid pattern sits behind the hero, fading out towards the bottom.
- **Tablet:** single column, spec card full width under the CTAs.
- **Mobile:** single column. h1 at 34 px. Below 480 px: CTAs full width and stacked, hero summary at `--text-base`, reduced top padding (24 px). Name, headline, status, summary and the first CTA all fit in a 320 × 568 viewport (verified in Phase 3, see 07 §4).

**Spec card** (content ⚠️ pending):
```
┌ status ───────────────────────────┐
│ ● Open to: <role types>           │
│   Location   <city, country>      │
│   Languages  <German · English>   │
│   Focus      Frontend · Testing · Data │
│   Studying   <degree, university> │
└───────────────────────────────────┘
```

### 8.7 Skills
Four groups. Each group is a heading plus a list of **skill → context** rows (e.g. *Cypress — end-to-end tests for this website*), not a chip cloud. Layout: 4 columns ≥ 1280 · 2 × 2 from 768 · stacked below.

### 8.8 Timeline
- Vertical 1 px rule with a node per entry.
- **≥ 768:** two columns, with dates (mono, muted) on the left and content on the right.
- **< 768:** dates above the content, rule on the left edge.
- Entry type (work / education / course) shown as a small mono label.

### 8.9 Contact
**Inverse section** (deep teal, ivory text, soft coral/teal glows, coral primary button). Short heading plus one sentence (what to contact about), followed by a list of large contact rows (icon · label · value · action). Each row is at least 56 px high. The email row has a *Copy* button [N].

### 8.10 Navigation
- **Header:** 64 px high, `--color-bg` with a 1 px bottom border that appears once the page scrolls. Slightly translucent with backdrop blur, falling back to solid where unsupported.
- **Active section:** text colour plus a 2 px accent underline bar.
- **Language switch:** `EN | DE` in mono. Current language bold and not a link. The other one is a link.
- **Mobile header (< 768):** name · language switch · menu button only. The theme toggle lives in the menu panel, because at 320 px the header can't hold a fourth control (07 R-1). Header controls never shrink (`flex: none`).
- **Mobile panel:** drops down below the header, full width, links at 48 px row height, theme row, *Contact* button full width at the bottom.

### 8.11a About pillars
Three equal cards (**Analyse · Build · Test**, in that order), each with an icon, a short heading, a number (decorative) and one sentence. Accent line on top draws in on reveal. 3 columns ≥ 1024, stacked below (too cramped at tablet width). Pillars describe *how I work*. They don't repeat facts from the spec card or tools from Skills.

### 8.11b Brand mark
Small accent square with the initials in mono, before the name in the header. Between 768 and 1023 px only the mark is shown (the name stays in the accessible name), so the inline nav fits.

### 8.11 Footer
Muted text, `--text-sm`, top border, two rows (links · meta). Stacked on mobile.

---

## 9. States

| State | Rule |
|---|---|
| **Hover** | Colour/border shift towards accent, max 2 px lift for cards, arrow icons move 2 px. Only on devices that can hover (`@media (hover: hover)`), so touch screens don't get "sticky" hover. |
| **Focus** | `:focus-visible` → 2 px solid accent outline, 2 px offset. On accent buttons the offset ring sits on the page background, so it stays visible. Never removed without a replacement. At least as strong as hover. |
| **Active/pressed** | Buttons scale to 0.98 for 100 ms. |
| **Current** | Active nav item: accent bar. Current language: bold, not a link. |
| **Disabled** | Not used. Unavailable actions are not rendered (01 F-22). |
| **Loading** | Static site, so no data loading states. Fonts: metric-matched fallback. Images: fixed aspect ratio + muted placeholder. |
| **Empty** | Not shown publicly (02 §3). The only "empty" page is the bilingual 404. |
| **No JavaScript** | All content and navigation visible and working. Reveal animations, theme toggle and active-nav highlighting are skipped. |

## 10. Motion tokens

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150 ms | Hover, colour changes |
| `--dur-base` | 250 ms | Menu open/close, card lift |
| `--dur-slow` | 400 ms | Section reveal |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Toggles |

Under `prefers-reduced-motion: reduce`, durations for movement drop to 0, while colour and opacity feedback stays.

### 10.1 Background & signature motion (rev. 2)

| Element | Look | Motion | Reduced motion |
|---|---|---|---|
| **Hero contour field** | 8 iso-lines shading from teal to coral (diagonal gradient), over soft teal/coral radial glows, 12–44% opacity, 1 px, masked to fade towards the edges and bottom, behind the hero only | Drifts for **5 s** after load (tapering to a stop), afterwards moves only while the pointer moves over the hero (a soft bump follows the cursor), then settles within 2.5 s. ~30 fps, paused off-screen. | One static frame |
| **Hero entrance** | Status → name → headline → summary → CTAs → stack, spec card rows after | Fade + 10 px rise, 600 ms, 70 ms stagger, once. Finished within ~900 ms. | Shown immediately |
| **Headline highlight** | Translucent accent "marker" under two key phrases | Draws left→right, 800 ms, after the headline appears | Shown fully, no animation |
| **Sliding nav indicator** | 2 px accent bar under the active link | Slides and resizes between links (250 ms) | Jumps without sliding |
| **Scroll progress** | 2 px accent line along the header's bottom edge | Grows with page scroll (scroll-driven, user-controlled) | Same (user-driven) |
| **Accent rules** | 32 px line after section labels, 40 px under skill-group headings, 2 px top line on pillars | Draw in on reveal (600 ms) | Shown fully |
| **Timeline** | Accent line over the grey rule | Draws downward as the timeline scrolls through view (scroll-driven, where supported; otherwise static) | Same (user-driven) |
| **Status dot** | Accent dot in the status line and spec card | Two soft pulses (4.8 s total), then still | No pulse |
| **Cards** | — | Lift 3 px, accent border, image zooms to 103% on hover | No lift or zoom |

## 11. Responsive behaviour summary

| Element | < 480 | 480–767 | 768–1023 | ≥ 1024 |
|---|---|---|---|---|
| Navigation | Menu button + panel | Menu button + panel | Full inline nav | Full inline nav |
| Hero | 1 col, stacked full-width CTAs | 1 col, inline CTAs | 1 col, spec card full width | 7/5 split |
| Featured projects | 1 col, image on top | 1 col | 1 col, image beside text | 1 col wide cards, image beside text |
| Compact projects | Stacked rows | Stacked rows | 2-col grid | 2-col grid |
| Research | 1 col | 1 col | 2 col | 3 col when exactly 3 items (no orphan card), otherwise 2 col |
| About pillars | Stacked | Stacked | Stacked | 3 col |
| Skills | Stacked groups | Stacked groups | 2 × 2 | 4 col (≥ 1280), 2 × 2 below |
| Header brand | Mark + name | Mark + name | Mark only | Mark + name |
| Timeline | Dates above | Dates above | Dates left column | Dates left column |
| Contact | Stacked | Stacked | Text + rows side by side | Text + rows side by side |

Also covered: landscape phones (short height, so the hero can't assume 100vh), 200% zoom, and long German strings in buttons and nav. German labels are tested as the longest case.

## 12. Accessibility checklist (design level)

- [ ] All colour pairs meet AA in both themes (verified with a checker in Phase 3)
- [ ] Focus visible on every interactive element, in both themes
- [ ] Touch targets ≥ 44 × 44 px
- [ ] Information never conveyed by colour alone
- [ ] Heading levels follow the structure (one `h1` → `h2` sections → `h3` cards)
- [ ] Layout holds at 320 px and at 200% zoom
- [ ] Motion respects `prefers-reduced-motion`
- [ ] External links and downloads announced, both visually and to screen readers
- [ ] Language of each page and of foreign-language phrases marked
