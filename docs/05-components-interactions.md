# 05 — Component & Interaction Specification

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Depends on** | [02 — IA](02-information-architecture.md), [03 — UX/UI](03-ux-ui-design.md), [04 — Architecture](04-technical-architecture.md) |

Component names match the files planned in 04 §5. Visual rules live in 03. This document defines **structure, semantics, behaviour and accessibility**.

---

## Part A: Components

### A.1 Inventory

| Group | Component | Reused in | JS? |
|---|---|---|---|
| Layout | `BaseLayout` | All pages | — |
| | `ProjectLayout` | Project detail pages | — |
| | `SkipLink` | BaseLayout | — |
| | `SiteHeader` (+ `PrimaryNav`) | All pages | enhance |
| | `LanguageSwitch` | Header, mobile menu, footer | enhance |
| | `ThemeToggle` | Header, mobile menu | **yes** |
| | `MobileMenu` | Header (< 768 px) | **yes** |
| | `SiteFooter` | All pages | — |
| UI | `Section` + `SectionHeading` | Every home section | enhance (reveal) |
| | `Button` | Hero, contact, cards, 404 | — |
| | `Tag` | Cards, hero, detail pages | — |
| | `Icon` | Everywhere | — |
| | `ExternalLink` | Cards, contact, footer | — |
| | `SpecCard` | Hero | — |
| | `HeroField` (canvas) | Hero | **yes** (decorative, optional) |
| | `Pillars` | About | enhance (reveal) |
| | `ScrollProgress` | Header | — (CSS scroll-driven) |
| | `ProjectCard` (`featured` / `compact`) | Projects section | — |
| | `ResearchCard` | Research section | — |
| | `SkillGroup` | Skills section | — |
| | `TimelineItem` | Experience section | enhance (reveal) |
| | `ContactRow` | Contact section | — |
| | `CopyButton` [N] | Contact (email row) | **yes** |
| | `Breadcrumb` | Project detail pages | — |
| Sections | `Hero`, `About`, `Projects`, `Research`, `Skills`, `Timeline`, `Contact` | Home page | — |

"enhance" = fully works without JS, and JS adds polish.

### A.2 Layout components

#### `BaseLayout`
- **Props:** `lang`, `title`, `description`, `alternates` (EN/DE URLs), `ogImage?`, `noindex?`
- **Renders:** `<html lang>`, `<head>` (charset, viewport, title, description, canonical, `hreflang` en/de/x-default, Open Graph incl. `og:locale` + `og:locale:alternate`, theme-color, favicon, CSP meta, font preload, JSON-LD [S]), a tiny inline script that applies the saved theme **before first paint** and adds `class="js"` to `<html>`, then `SkipLink` → `SiteHeader` → `<main id="main">` → `SiteFooter`.
- **Rule:** the only place meta tags are produced. Pages pass data and never write `<head>` themselves.

#### `SkipLink`
- First focusable element. `<a href="#main">`, visually hidden until focused, then shown top-left above the header.
- Label: *Skip to content* / *Zum Inhalt springen*.

#### `SiteHeader` / `PrimaryNav`
- `<header>` → site name link (`/<lang>/`) + `<nav aria-label="Main">` (translated) containing a `<ul>` of section links + `LanguageSwitch` + `ThemeToggle` + primary *Contact* button.
- On the home page links are `#anchor`. On detail pages they're `/<lang>/#anchor`.
- Nav items for conditional sections (02 §3) are generated from the same data, so they appear and disappear together with their sections.

#### `LanguageSwitch`
- **Is a link, not a button**, because it navigates to another URL.
- Markup: `<a href="/de/" hreflang="de" lang="de">DE</a>` with an accessible name of *Deutsch*. The current language is a non-link `<span aria-current="true">` with the name *English (current)*.
- Target URL comes from `alternatePath()` (04 §4.1): the home page maps to the other home page, and a detail page maps to the same project in the other language.

#### `ThemeToggle` [S]
- `<button type="button" aria-pressed="true|false">` (pressed = dark) with an accessible label *Dark theme* / *Dunkles Design*. The icon shows the theme you'd switch **to**: a sun in dark mode, a moon in light mode.
- Hidden without JS, since it can't work. The page then stays in the default dark theme.

#### `MobileMenu`
- `<button aria-expanded aria-controls="mobile-nav">` labelled *Menu* / *Menü* (icon + visually hidden text) → `<div id="mobile-nav" hidden>` containing the nav list, theme toggle and *Contact* button.
- Implemented as a **disclosure** (drop-down panel), not a modal dialog. The page behind stays reachable, so no focus trap is needed. See interaction **I-04**.

#### `SiteFooter`
- `<footer>`: name, "Built with Astro · View source" link, social `ExternalLink`s, `LanguageSwitch`, legal links (if required), "Last updated <date>" (`<time datetime>`, build date).

#### `ProjectLayout`
- Wraps `BaseLayout`. Renders `Breadcrumb`, `<article>` with `h1`, summary, tags, links, then the detail sections (each an `h2`, rendered only if present), screenshots via `<Picture>`, and previous/next/all-projects navigation (`<nav aria-label="Projects">`).

### A.3 UI components

| Component | Props | Semantics & rules |
|---|---|---|
| `Section` | `id`, `number`, `label`, `title`, `intro?` | `<section id aria-labelledby>` + `SectionHeading`. `scroll-margin-top` for the sticky header. Children opt into reveal. |
| `SectionHeading` | `number`, `label`, `title`, `intro?`, `level=2` | Mono label (`<p>`, decorative number is `aria-hidden`), `<h2 id>`, optional intro `<p>`. |
| `Button` | `href?`, `variant` (primary/secondary/text), `icon?`, `external?`, `download?` | `href` → `<a>`, otherwise `<button type="button">`. No `<div>` buttons. Min 44 px high. |
| `Tag` | `label`, `variant` (default/learning) | `<span>` in a `<ul>` list when there are several. Not interactive. |
| `Icon` | `name`, `size=20`, `label?` | Inline SVG. `aria-hidden="true"` unless `label` is given (then `role="img"` + `<title>`). |
| `ExternalLink` | `href`, `label`, `icon?` | `target="_blank" rel="noopener noreferrer"`, ↗ icon, visually hidden *(opens in a new tab)* / *(öffnet in neuem Tab)*. |
| `SpecCard` | from `profile` | `<aside aria-label="Profile summary">` holding a `<dl>`: Roles · Type · Location · Languages · Studying. The **only** place these facts appear in the hero/About area. Status dot is decorative. Text carries the meaning. |
| `HeroField` | — | `<canvas aria-hidden="true">`, absolutely positioned behind the hero content. Purely decorative and never focusable. The page is complete without it. |
| `Pillars` | from `profile.pillars` | `<ol>` of three `<li>`, each with an icon (`aria-hidden`), `h3` and one sentence. |
| `ProjectCard` | `project`, `variant` | `<article>` with `h3`. **Featured:** title links to the detail page (if one exists) and is stretched over the card; repo/demo links sit above the stretched layer. **Compact:** a list item `<li><article>…`, with the title linking to the repo when there's no detail page. Tech list is a `<ul>`. "Learning" items get the learning tag. |
| `ResearchCard` | `research` | `<article>` with `h3`. Context meta in `<p>` with `<time>`. Long detail in native `<details><summary>`. |
| `SkillGroup` | `group` | `h3` + `<ul>` of rows: skill name (bold) — context. Evidence references render as links to `#project-<slug>` or detail pages. |
| `TimelineItem` | `entry` | `<li>` inside an `<ol>` (order matters): type label, `h3` title, org, `<time datetime>` start–end ("present" / "heute"), `<ul>` points. |
| `ContactRow` | `icon`, `label`, `value`, `href`, `action?` | `<li>` with the full row as one link (min 56 px high). `CopyButton` sits next to it as a separate control, never nested inside the link. |
| `CopyButton` [N] | `value`, `labels` | `<button type="button">` + a shared `aria-live="polite"` region. Hidden until JS confirms Clipboard API support. |
| `Breadcrumb` | `items` | `<nav aria-label="Breadcrumb"><ol>`, with the last item `aria-current="page"`. |

### A.4 Section components

| Section | Data source | Heading | Notes |
|---|---|---|---|
| `Hero` | `profile` | **`h1`** = headline | Not a `Section` (no number, no reveal). Must render instantly because it holds the LCP element. Status line, summary, CTAs (`Button`×3), core-tech `<ul>`, `SpecCard`. |
| `About` | `profile` | `h2` | Prose (max 68ch) + `Pillars` (Analyse · Build · Test). **No facts that are already in the spec card** (role type, location, languages). |
| `Projects` | `projects` | `h2` | Featured cards first (sorted by `order`), then an "Other projects" `h3` + compact list. Each card has `id="project-<slug>"` as a skills evidence target. |
| `Research` | `research` (public only) | `h2` | Rendered only if ≥ 1 public item. |
| `Skills` | `skills` | `h2` | 4 × `SkillGroup`. |
| `Timeline` | `timeline` | `h2` | Section `id="experience"` either way. Title switches to "Education" if there are no work entries (01 F-51). |
| `Contact` | `profile` | `h2` | Inverse section (deep navy / midnight black). One sentence + `<ul>` of `ContactRow`s + CV button(s). The section overrides the colour tokens locally (text, muted, border, accent → inverse values), so the same components work on it unchanged. |

---

## Part B: Interactions

Every interaction lists its **purpose**. Interactions without one were left out (see B.3).

### B.1 Interaction specification

| ID | Interaction | Purpose | Behaviour | Reduced motion | Without JS |
|---|---|---|---|---|---|
| **I-01** | Smooth in-page scrolling | Keeps orientation: the user sees *where* they're going | CSS `scroll-behavior: smooth` on `html`. Targets get `scroll-margin-top: header height + 16px`. | Instant jump | Same (CSS only) |
| **I-02** | Header elevation on scroll | Separates header from content once they overlap | IntersectionObserver on a 1 px sentinel at the page top. Adds `data-scrolled` → bottom border appears (150 ms). | Border appears without fade | Border always visible |
| **I-03** | Active section in nav | Shows the user where they are on a long page | IntersectionObserver over sections (`rootMargin: -40% 0px -55% 0px`). The visible section's link gets `aria-current="location"` + an accent bar that slides in (150 ms). Also sets the language switch's hash (I-05). | No slide, bar just appears | No highlight |
| **I-04** | Mobile menu | Gives access to navigation on small screens | **Open:** toggle `hidden`, set `aria-expanded="true"`, panel fades in and moves 8 px down (250 ms), focus stays on the button. **Close** on: button, Esc (focus returns to button), link selection, click outside, viewport ≥ 768 px. Panel max-height `100dvh − header`, scrolls internally on short landscape screens. | Fade only | Menu button hidden. Nav links render as a wrapped row under the header. |
| **I-05** | Language switch | Lets each visitor read in their own language without losing their place | Link to the equivalent page. On the home page, JS keeps the link's hash in sync with the active section, so `/en/#skills` → `/de/#skills`. | — | Goes to the other language's page top |
| **I-06** | Theme toggle [S] | Respects reading preferences and environment | Initial theme: saved choice, otherwise **dark** (default for everyone, F-80), applied in `<head>` before paint, so no flash. The OS setting is deliberately not used. Clicking flips `data-theme` on `<html>`, swaps the icon, updates `aria-pressed` and saves to `localStorage` (try/catch, so it also works where storage is blocked, just without remembering). Colour transitions (150 ms) only start after first paint. | No colour transition | Toggle hidden. Page stays dark (the dark tokens are the CSS default) |
| **I-07** | Section reveal [S] | Shows structure as the user scrolls, so each group reads as one unit | Elements with `data-reveal` start at `opacity: 0; translateY(12px)` **only when `html.js` is present**. IntersectionObserver (threshold 0.15) adds `is-visible` once: 400 ms ease-out. Groups stagger 60 ms per child, max 4 children (no long waits). **Never applied to the hero.** | Shown immediately, no movement | Content always visible |
| **I-08** | Card hover / focus | Signals the card is clickable and what will open | `@media (hover: hover)`: card lifts 2 px, border goes accent, shadow appears, arrow moves 2 px (150 ms). `:focus-within` on the card shows the same border + the link's focus ring. | Colour/border change only, no lift | Same (CSS only) |
| **I-09** | Button micro-interactions | Confirms the press | `:active` scale 0.98 (100 ms). Arrow icons move 2 px on hover. | No scale or move | Same (CSS only) |
| **I-10** | Research details expand | Keeps the section scannable while depth stays available | Native `<details>/<summary>`. Chevron rotates 90° (150 ms). Content expands with a height transition where the browser supports `::details-content`, otherwise instantly. Summary text: *Method & details* / *Methode & Details*. | Instant open, no rotation animation | Works natively |
| **I-11** | Timeline progression | Shows the sequence of entries as one connected path | Part of I-07: as each entry reveals, its node fills with the accent colour (250 ms). | Nodes filled from the start | Nodes filled |
| **I-12** | Project detail navigation | Lets the reader go deeper and come back without getting lost | Featured card → `/<lang>/projects/<slug>/`. Breadcrumb and "← All projects" → `/<lang>/#projects`. Previous/next links follow `order`. Browser back works as normal (real pages). | — | Works (real links) |
| **I-13** | External links | Visitor keeps the portfolio open while checking GitHub/LinkedIn | New tab, visible ↗ icon, announced to screen readers (`ExternalLink`). CV PDF also opens in a new tab and shows type + size. | — | Works |
| **I-14** | Copy email [N] | Saves a step for recruiters who use their own mail client or ATS | Click → `navigator.clipboard.writeText()`. **Success:** label changes to *Copied* / *Kopiert* for 2 s and the live region announces it. **Failure:** the message says copying failed and the address stays visible to copy by hand. | Same (no motion involved) | Button not shown |
| **I-15** | Root language redirect | Sends visitors without a language URL to the right version | `/` checks `navigator.languages`: `de*` → `/de/`, otherwise `/en/` (`location.replace`, no history entry). | — | Two plain links: *English* / *Deutsch* |
| **I-16** | Hero entrance | Guides the eye through the hero in reading order on first load | Children fade and rise 10 px (600 ms, 70 ms stagger). Spec card rows follow. Runs once, done by ~900 ms, so LCP isn't meaningfully delayed. | Shown immediately | Shown immediately |
| **I-17** | Sliding nav indicator | Makes the change of active section visible, not just a colour swap | One bar element moves (`transform`) and resizes to the active link (250 ms). Hidden at the top of the page (hero). | Jumps | No indicator |
| **I-18** | Hero contour field | Visual identity: links the "data" profile to the design. Gives a calm first impression | Canvas, marching squares over a sum of drifting Gaussian blobs (14 px cells, 8 levels). Drifts for 5 s then stops (WCAG 2.2.2). Afterwards moves only while the pointer moves over the hero (fine pointers only), settling 2.5 s after the last move. ~30 fps, < 2 ms per frame at 1920 px (measured 0.6–1.4 ms), paused when off-screen or the tab is hidden, redraws on theme change. | One static frame | Plain background |
| **I-19** | Headline highlight | Puts emphasis on the two key phrases of the positioning | Background-size animation of a translucent accent stroke, 800 ms, staggered. | Shown, no animation | Shown |
| **I-20** | Scroll progress | Shows position on a long one-page site | CSS `animation-timeline: scroll(root)` on a 2 px bar. Not shown where unsupported. | Same (user-driven) | Same (CSS only) |
| **I-21** | Timeline drawing | Turns the timeline into a path you move along | CSS `animation-timeline: view()` scales an accent line over the grey rule. Static grey rule where unsupported. | Same (user-driven) | Static rule |
| **I-22** | Accent rules | Small sign that a section has arrived. Ties sections together visually | Section-label line, skill-group underline and pillar top line scale in on reveal (600 ms). | Shown fully | Shown fully |
| **I-23** | Mobile menu icon | Shows that the button now closes the menu | Three bars morph into an ✕ (250 ms). Accessible name switches *Menu* → *Close menu*. | Instant swap | — |

### B.2 Keyboard behaviour

| Key | Context | Result |
|---|---|---|
| `Tab` / `Shift+Tab` | Anywhere | Logical order: skip link → header → main → footer. Every interactive element shows a focus ring. |
| `Enter` | Links, buttons | Activate |
| `Space` | Buttons, `<summary>` | Activate / toggle |
| `Esc` | Mobile menu open | Close menu, focus returns to menu button |
| `Enter` on skip link | Page top | Focus moves to `<main>` |

No custom shortcuts. No keyboard traps.

### B.3 Interactions deliberately not included

| Considered | Why not |
|---|---|
| Project filter | Fewer than 7 projects expected. A filter adds a click and hides content without helping (01 F-24). Revisit if projects grow. |
| Project modal | Real detail pages are linkable, indexable, work with the back button and need no focus trapping. |
| Page transition animations | Navigation is mostly within one page. Cross-page transitions add JS and delay for no orientation gain. |
| Back-to-top button | The sticky header's site name already does this. |
| Typing effects, counters, parallax, particle systems, custom cursors, cursor spotlight | Decorative only. They delay reading and fail the "purpose" rule. (The contour field, I-18, is the single decorative exception: it has a branding purpose, a strict time limit and a measured performance budget.) |
| Animated skill bars | Self-ratings are excluded entirely (01 F-42). |

### B.4 Script budget

| Module | Covers | Target size (min+gzip) |
|---|---|---|
| inline head script | theme before paint, `html.js` | < 0.5 KB |
| `menu.ts` | I-04 | ~1 KB |
| `theme.ts` | I-06 | ~0.7 KB |
| `active-nav.ts` | I-02, I-03, I-05 | ~1.2 KB |
| `reveal.ts` | I-07, I-11, I-22 | ~0.6 KB |
| `hero-field.ts` | I-18 | ~1.8 KB |
| (in `active-nav.ts`) | I-17 | +0.3 KB |
| `copy.ts` [N] | I-14 | ~0.6 KB |
| **Total** | | **≈ 7 KB** (budget 15 KB, 01 §9.3) |

### B.5 Test hooks

Interactions are tested through **roles and accessible names** (e.g. `getByRole('button', { name: 'Menu' })`), not CSS classes. That keeps tests stable through restyling, and it proves the accessible names exist. Test cases will be listed in a later testing document (`docs/08-test-plan.md`), written before QA.
