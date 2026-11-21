# 01 — Project Requirements (PRD)

| | |
|---|---|
| **Project** | Personal portfolio website, Bhavin Manani |
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Owner** | Bhavin Manani |
| **Status** | Awaiting owner approval |

Priority labels used throughout: **[M]** Must have · **[S]** Should have · **[N]** Nice to have.
Items marked ⚠️ depend on profile details that are not confirmed yet (see the private content inventory). They are requirements on *structure*. The content will be filled in only from confirmed information.

---

## 1. Objective

Build a fast, accessible, bilingual (English/German) portfolio website that tells a recruiter **within ~10 seconds** who Bhavin is, which roles Bhavin is looking for, and what evidence backs it up. The site must also show the development *process* itself: a documented, tested, progressively committed codebase that recruiters and engineers can inspect on GitHub.

## 2. Problem statement

An early-career candidate's CV lists skills, but recruiters can't verify them. A generic template portfolio doesn't help either: it looks like every other student site and can overstate experience. This site has to be **credible**: every claim links to evidence (a repository, a project write-up, a research summary), and the level of experience is described honestly.

## 3. Target audience

| Audience | What they need | Time spent |
|---|---|---|
| **Recruiters / HR (DE and international)** | Role fit, availability, location, languages, contact, CV, all at a glance | 10–60 s, often on a phone |
| **Hiring managers / team leads** | Proof of technical ability: projects, code quality, testing mindset | 2–5 min, laptop |
| **Engineers doing a technical screen** | Repository structure, commit history, tests, documentation | 5–15 min, GitHub |
| **University / research contacts** | Research and seminar work, academic background | Occasional |

**Target employers:** companies in Germany and German-speaking regions, plus **international companies hiring remotely** (English-speaking teams), for student roles (Werkstudent), internships, thesis positions or junior positions. ⚠️ The exact job types are pending (inventory A4).

**Location wording:** kept general so the site works for German and international remote applications: based in Germany, open to remote roles worldwide (owner decision, 2026-11-19).

## 4. Positioning and target job profiles

Working positioning (revised 2026-11-19 after owner review: the first draft read as too frontend-focused):

> **Web & Data Science student who analyses data, builds web interfaces and tests that they work.**

| Tier | Job profiles | How the site supports them |
|---|---|---|
| Co-primary | Data / Analytics · Frontend / Web Developer | Headline covers both ("web interfaces… data…"). Data project listed first. Data & Analytics is the first skills group. "Analyse" is the first About pillar. |
| Supporting strength | QA / Test Automation | Shown as what makes both stronger ("…that work"): this site's own test suite, the testing pillar, testing skills |

The site will **not** list every possible title. One headline, one supporting line.

## 5. Primary and secondary goals

**Primary goal:** turn a recruiter's visit into a contact (email or LinkedIn) or a CV download.

**Secondary goals:**
1. Show verifiable technical ability (projects linked to GitHub).
2. Show analytical and research ability (Research Lab, TraceSEC, seminar ⚠️).
3. Show a professional working process (docs, tests, commit history).
4. Serve German-speaking and English-speaking recruiters equally well.

## 6. Success criteria

| Criterion | Target |
|---|---|
| Role, name, location and availability visible without scrolling | 320 px and wider |
| Path to contact | ≤ 1 click from anywhere (header CTA) |
| Lighthouse (mobile): Performance, Accessibility, Best Practices, SEO | ≥ 95 each |
| WCAG 2.2 conformance | Level AA |
| Horizontal scrolling | None at 320–1920 px |
| Automated tests | Pass in CI on every push to `main` |
| Unverified claims | Zero. Every claim traces back to the content inventory |

---

## 7. Scope

### 7.1 Core sections

Final structure and order are defined in [02 — Information Architecture](02-information-architecture.md).

| Section | Priority | Notes |
|---|---|---|
| Hero (name, role, availability, primary CTAs) | [M] | |
| About (short profile, what Bhavin is looking for, languages) | [M] | |
| Projects (featured + other) | [M] | Includes this portfolio as a documented project |
| Research & academic work | [M] ⚠️ | Research Lab, TraceSEC, seminar. Rendered only from confirmed content |
| Skills (grouped, with evidence) | [M] | No percentage bars or self-ratings |
| Experience & education (timeline) | [M] | The experience part is shown only if entries exist |
| Contact | [M] | |
| Courses / certificates | [S] ⚠️ | Folded into Education. Shown only if any exist |
| Project detail pages (case studies) | [S] | Only for featured projects with enough real content |
| CV download (DE/EN PDF) | [S] ⚠️ | Pending inventory I5 |

### 7.2 Out of scope

Blog, CMS or admin panel, user accounts, comments, analytics dashboards, a live GitHub activity feed (see §9.8), chatbots, a third language.

---

## 8. Functional requirements

### 8.1 Bilingual content and URLs

| ID | Requirement | Priority |
|---|---|---|
| F-01 | Every page exists in English and German at its own URL: `/en/…` and `/de/…`. Each is a fully rendered page, not a client-side text swap, so each URL can be sent to a recruiter. | [M] |
| F-02 | A visible language switch in the header (and mobile menu) links to the **equivalent page** in the other language and keeps the current section (`#anchor`). | [M] |
| F-03 | The root URL `/` sends visitors to `/de/` or `/en/` based on browser language, with English as the fallback. Explicit language URLs are **never** redirected. | [M] |
| F-04 | All UI text (navigation, buttons, labels, aria-labels, 404, meta tags) is translated. No mixed-language pages. | [M] |
| F-05 | The `lang` attribute is set per page. A word in another language inside a page (e.g. an English job title on the German page) gets its own `lang`. | [M] |
| F-06 | Content is stored once per item with both language versions side by side, so the two languages can't drift apart structurally. The build fails if a translation is missing. | [M] |

### 8.2 Navigation

| ID | Requirement | Priority |
|---|---|---|
| F-10 | Sticky header with site name (link to top), section links, language switch, contact CTA. | [M] |
| F-11 | The current section is indicated in the navigation while scrolling. | [S] |
| F-12 | Mobile menu (below 768 px): toggle button, keyboard operable, closes on Esc, on link selection, and on resize to desktop. | [M] |
| F-13 | A skip link to the main content is the first focusable element. | [M] |
| F-14 | Anchor targets are not hidden under the sticky header. | [M] |
| F-15 | Bilingual 404 page with links back to both language home pages. | [M] |

### 8.3 Projects

| ID | Requirement | Priority |
|---|---|---|
| F-20 | Clear hierarchy: **featured projects** (large cards, max 3) → **other projects** (compact list) → research/academic work in its own section. | [M] |
| F-21 | Each project shows: title, one-line summary, context/problem, own contribution, technologies, key features or outcomes, and links (repository, live demo) where they exist. | [M] |
| F-22 | Links are shown only when they exist. No dead or placeholder buttons. | [M] |
| F-23 | Featured projects with enough content get a detail page (`/en/projects/<slug>/`, `/de/projekte/<slug>/`). | [S] |
| F-24 | Project filtering by category. **Only if there are more than 6 projects.** Below that, a filter adds clicks without adding value. | [N] |
| F-25 | Learning repositories, if shown at all, are clearly labelled as learning work and kept apart from projects. | [M] |

### 8.4 Research & academic work ⚠️

| ID | Requirement | Priority |
|---|---|---|
| F-30 | Each item: title, context (lab/seminar, period), research question or goal, own role, methods/tools, outcome, link where public. | [M] |
| F-31 | Short summary visible. Longer detail behind an expand control, so the page doesn't read like an academic CV. | [S] |
| F-32 | Nothing confidential is published. Each item's public status is confirmed by the owner before going live. | [M] |

### 8.5 Skills

| ID | Requirement | Priority |
|---|---|---|
| F-40 | Skills grouped by area (e.g. Frontend · Testing & QA · Data & Analytics · Tools & Workflow). | [M] |
| F-41 | Where possible, a skill links to where it was used (project or research item). | [S] |
| F-42 | No proficiency percentages, star ratings or progress bars. An honest qualifier (e.g. "currently learning") is allowed where needed. | [M] |

### 8.6 Experience & education

| ID | Requirement | Priority |
|---|---|---|
| F-50 | Timeline entries in reverse chronological order: role or degree, organisation, location, period, 2–3 concrete points. | [M] |
| F-51 | If there are no experience entries, the section becomes "Education", and the navigation label changes with it. No empty headings. | [M] |

### 8.7 Contact

| ID | Requirement | Priority |
|---|---|---|
| F-60 | Email (as a `mailto:` link), LinkedIn, GitHub. | [M] |
| F-61 | "Copy email address" button with visible and screen-reader confirmation. | [N] |
| F-62 | Contact form. **Not built in v1.** A static site has no backend, and a form would need a third-party service (data processing, consent, spam handling). It is reconsidered only if the owner explicitly wants one. Never a fake form. | [N] |
| F-63 | Personal data limited to what's needed: no phone number, home address or date of birth. | [M] |

### 8.8 GitHub integration

| ID | Requirement | Priority |
|---|---|---|
| F-70 | GitHub profile linked in the hero, contact section and footer. | [M] |
| F-71 | Repository links on each project that has a public repository. Only real repositories, confirmed by the owner. | [M] |
| F-72 | Footer link to this site's own source repository ("View source"). | [M] |
| F-73 | A live GitHub API feed (stars, recent activity) is **excluded**: it relies on a rate-limited external API, needs loading and error states, and shows activity without context. Repository data is curated in the site's content files instead. | — |

### 8.9 Theme

| ID | Requirement | Priority |
|---|---|---|
| F-80 | **Dark theme is the default** for every visitor, regardless of OS setting (owner decision, 2026-11-21). It also applies without JavaScript. Meets contrast requirements. | [M] |
| F-81 | Light theme available through a toggle. The choice is remembered and applied before first paint (no flash). Meets contrast requirements. | [M] |

---

## 9. Non-functional requirements

### 9.1 Responsiveness [M]
- Layouts are designed for, not merely scaled to, phone, tablet, laptop and large screens.
- Verified at **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px**, in portrait and on landscape phones.
- No horizontal scrolling, overlapping or clipped content, or text overflow (long German compound words included → hyphenation/`overflow-wrap`).
- Touch targets at least 44 × 44 px on touch devices (WCAG 2.2 minimum is 24 × 24; 44 is the project standard).
- Body text is never smaller than 16 px.

### 9.2 Accessibility [M]: WCAG 2.2 AA
- Semantic landmarks (`header`, `nav`, `main`, `footer`) and one `h1` per page with no skipped heading levels.
- Fully keyboard operable, logical focus order, **visible focus indicator** on every interactive element.
- Contrast: 4.5:1 for text, 3:1 for large text, UI components and focus indicators, in both themes.
- `prefers-reduced-motion` turns off non-essential motion. Content is never hidden behind animation.
- Meaningful images have alt text. Decorative images use `alt=""`.
- Links that open in a new tab say so (for screen readers and with a visible icon).
- ARIA only where native HTML can't express the state (e.g. `aria-expanded` on the menu toggle).
- Zoom to 200% and text spacing overrides must not break the layout.

### 9.3 Performance [M]
| Metric (mobile, simulated slow 4G) | Budget |
|---|---|
| Largest Contentful Paint | ≤ 2.0 s |
| Cumulative Layout Shift | < 0.05 |
| Total Blocking Time | < 100 ms |
| JavaScript shipped (gzip) | ≤ 15 KB per page |
| Total transfer, home page (excluding CV PDF) | ≤ 500 KB |
| Web fonts | ≤ 3 files, self-hosted, subset |

Images in modern formats (AVIF/WebP) at responsive sizes, lazy-loaded below the fold, with explicit dimensions to avoid layout shift.

### 9.4 SEO [M]
- Unique `<title>` and meta description per page and language.
- `hreflang` alternates (`en`, `de`, `x-default`) and a canonical URL on every page.
- Open Graph and Twitter card metadata per language, with a 1200 × 630 share image.
- `sitemap.xml` (including language alternates) and `robots.txt`.
- JSON-LD `Person` structured data, using confirmed facts only [S].
- Keywords placed naturally in headings and copy. No keyword stuffing (see [06 — Content Strategy](06-content-strategy.md)).

### 9.5 Browser compatibility [M]
Last 2 major versions of Chrome, Edge, Firefox and Safari (macOS and iOS), plus Samsung Internet. Core content and navigation work **without JavaScript**. Only enhancements (theme toggle, active nav, reveal animations) need it.

### 9.6 Maintainability [M]
- Content lives in structured data files, separate from components. Changing a project, skill or date never requires editing markup.
- Components are reusable and named consistently. No duplicated markup between languages.
- Code formatting is automated, and type/content checks run on build.
- Documentation is kept in sync with the implementation.

### 9.7 Privacy & legal [M]
- No tracking, analytics cookies or third-party embeds in v1, so no cookie banner is needed.
- Fonts self-hosted (no requests to Google Fonts).
- ⚠️ **Impressum / Datenschutzerklärung:** German law may require these depending on how the site is classified (a purely private site vs. one used for business purposes). The owner should check this. The structure will provide footer slots for both, so adding them later needs no redesign.

### 9.8 Quality assurance [M]
- Automated end-to-end tests for navigation, the language switch, the mobile menu and links.
- Automated accessibility checks (axe) on every page in both languages.
- Viewport matrix tests at the widths in §9.1.
- A manual QA checklist (keyboard, screen reader smoke test, real devices) before release.
- CI runs build + tests on every push.

---

## 10. Interaction & animation requirements

| ID | Requirement | Priority |
|---|---|---|
| I-01 | Every animation has a purpose: orientation, feedback, or showing a relationship. Decoration alone isn't a reason. | [M] |
| I-02 | UI transitions 150–400 ms. Entrances and reveals up to 600–800 ms. Consistent easing. **No motion that starts automatically runs longer than 5 s** without user input (WCAG 2.2.2 Pause, Stop, Hide). Nothing loops indefinitely. | [M] |
| I-03 | Section reveal on scroll (subtle fade/translate, once per element). Content is visible if JavaScript fails. | [S] |
| I-04 | Hover and focus feedback on cards, buttons and links. Focus feedback is never weaker than hover. | [M] |
| I-05 | Smooth scrolling for in-page navigation, turned off under reduced motion. | [S] |
| I-06 | Animate only `transform` and `opacity`, to avoid layout jank. | [M] |
| I-07 | `prefers-reduced-motion: reduce` turns off reveal, smooth scroll and movement. Colour/opacity feedback stays. | [M] |
| I-08 | A subtle, data-themed **hero background** (animated contour lines) gives the site a recognisable look. Decorative only: never behind body text at a contrast-reducing strength, costs < 2 ms per frame, pauses when off-screen. | [S] |
| I-09 | A small set of signature motions (hero entrance, headline highlight, sliding nav indicator, scroll progress, timeline drawing) adds polish. Each is defined with its purpose in 05. | [S] |

Detailed behaviour: [05 — Components & Interactions](05-components-interactions.md).

## 11. Content requirements [M]

- Every statement comes from information confirmed by the owner. No invented skills, metrics, projects, employers or dates.
- No generic filler ("passionate developer", "tech enthusiast", "results-driven").
- Experience level described honestly ("learning", "coursework", "student project").
- German copy reviewed by a fluent speaker before release.
- Placeholders follow one marker format. The production build fails if any placeholder remains.

Detailed rules: [06 — Content Strategy](06-content-strategy.md).

## 12. Deployment [M]

- Static hosting with HTTPS and the automated deploy from `main` described in [04 — Technical Architecture](04-technical-architecture.md).
- Shareable recruiter URLs: `https://<host>/en/` and `https://<host>/de/`. ⚠️ The host is pending the domain decision (inventory I4).

## 13. Assumptions, constraints and open decisions

| # | Item | Type | Status |
|---|---|---|---|
| 1 | Role positioning as in §4 | Assumption | ⚠️ Owner to confirm |
| 2 | Free GitHub Pages hosting for v1; custom domain possible later without code changes | Proposal | Owner to approve |
| 3 | No contact form in v1 | Decision | Owner to approve |
| 4 | Profile details (education, research, experience, contact) | Dependency | ⚠️ Pending inventory |
| 5 | Impressum / Datenschutz requirement | Legal check | Owner to check |
| 6 | CV PDFs supplied by owner | Dependency | ⚠️ Pending |
| 7 | Single developer, ~1 week, quality over speed | Constraint | — |
