# 02 — Information Architecture & Sitemap

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Depends on** | [01 — Requirements](01-requirements.md) |

---

## 1. Structural decision: one-page home + detail pages

| Option | Verdict |
|---|---|
| Many pages (About / Projects / Skills / Contact as separate pages) | ❌ Too much clicking for a recruiter. Several pages would also be nearly empty at early-career content volume. |
| Pure one-pager (everything, including project deep-dives, on one page) | ❌ Featured projects can't be explained properly without making the page very long. Deep-dives can't be linked individually. |
| **One-page home per language + detail pages for featured projects** | ✅ Recruiters get everything in one scroll. Hiring managers can open a case study. Every project has a shareable, indexable URL. |

## 2. Sitemap

```
/                                   → language redirect (see §4)
│
├── /en/                            Home (EN): single page, sections below
│   ├── #about
│   ├── #projects
│   ├── #research
│   ├── #skills
│   ├── #experience
│   ├── #contact
│   └── /en/projects/<slug>/        Project detail (featured projects only)
│
├── /de/                            Startseite (DE): same sections
│   ├── #about … #contact           (same anchor IDs, see §5)
│   └── /de/projekte/<slug>/        Projektdetail
│
├── /404.html                       Bilingual "page not found"
├── /cv/<name>-cv-en.pdf            CV downloads (if provided)
├── /cv/<name>-cv-de.pdf
├── /og/en.png, /og/de.png          Social share images
├── /sitemap-index.xml              Generated, incl. hreflang alternates
└── /robots.txt
```

**Reserved, built only if needed** (see 01 §9.7): `/de/impressum/`, `/de/datenschutz/`, `/en/legal-notice/`, `/en/privacy/`.

## 3. Home page section order

Order follows the questions a recruiter asks, in the order they ask them:

| # | Section | Recruiter's question | Contents |
|---|---|---|---|
| 1 | **Hero** | *Who is this, and are they relevant to my opening?* | Name, role headline, one-sentence summary, availability + location, 4–6 core technologies, CTAs (Projects, Contact, CV), GitHub/LinkedIn icons |
| 2 | **About** | *What kind of person and candidate?* | 2 short paragraphs, what they're looking for, spoken languages, quick facts |
| 3 | **Projects** | *Can they actually build and test things?* | Featured projects (max 3) → other projects (compact) |
| 4 | **Research** | *Can they think analytically?* | Research Lab, TraceSEC, seminar ⚠️ |
| 5 | **Skills** | *Do the keywords match?* | Grouped skills, each linked to where it was used |
| 6 | **Experience & Education** | *What's their background?* | Reverse-chronological timeline |
| 7 | **Contact** | *How do I reach them?* | Email, LinkedIn, GitHub, CV |

**Why Projects come before Skills:** a skills list is a claim and projects are the evidence, so evidence comes first. The keyword scan recruiters do is already covered by the core-technology line in the hero, so moving Skills down costs nothing.

**Why Research has its own section:** keeping research out of the project grid stops the projects from reading like coursework, and lets research be presented in its own terms (question → method → outcome).

**Conditional sections** (from 01 F-51 and the empty-state rule):
- No confirmed research items → the Research section *and* its nav link are not rendered.
- No experience entries → the section is titled "Education" / "Ausbildung" and its nav label changes with it.
- Rule: **a section without real content is never shown.** No "coming soon" or empty states on the public site.

## 4. URL strategy

| Rule | Detail |
|---|---|
| Language prefix on every page | `/en/…`, `/de/…`. Both are first-class. No language is "the default" in the URL. |
| Root `/` | Small static page: a script picks `de` if the browser's preferred language starts with `de`, otherwise `en`. Plain links to both are shown as a fallback without JS. It is `noindex`. The `x-default` hreflang points to `/en/`. |
| Explicit URLs are respected | A recruiter who opens `/en/` on a German browser stays on `/en/`. Language preference never overrides the URL. |
| Localised path segments | `/en/projects/<slug>/` ↔ `/de/projekte/<slug>/`. Slugs are identical in both languages (lowercase, ASCII, hyphens), so mapping between them stays trivial. |
| Trailing slash | Always (`/en/`, not `/en`). One canonical form per page. |
| Shareable recruiter links | `https://<host>/en/` and `https://<host>/de/`. ⚠️ `<host>` is pending the domain decision. With GitHub Pages: `https://bhavinmanani.github.io/en/`. |

## 5. Anchor IDs

Anchor IDs are **identical in both languages** (`#projects`, not `#projekte`).

- **Why:** the language switch can carry the current anchor over unchanged (`/en/#skills` → `/de/#skills`), and tests and styles reference one ID per section.
- **Trade-off:** a German URL with a fragment shows an English word (`/de/#projects`). Fragments are rarely shared or seen, so this is accepted.

## 6. Navigation

### 6.1 Primary navigation (header)

| Anchor | EN label | DE label |
|---|---|---|
| `#about` | About | Über mich |
| `#projects` | Projects | Projekte |
| `#research` | Research | Forschung |
| `#skills` | Skills | Kenntnisse |
| `#experience` | Experience *(or "Education")* | Werdegang |
| `#contact` | Contact | Kontakt |

Header layout: **site name (→ top of home)** · nav links · **language switch** · **theme toggle** [S] · *Contact* (styled as the primary button).

- "Werdegang" covers experience and education, so the German label doesn't change when the experience part is empty.
- No "Home" link. The site name does that job.
- On a project detail page, nav links point back to home sections (`/en/#projects`), and the language switch points to the matching detail page.

### 6.2 Mobile navigation (< 768 px)

- Header keeps: site name · language switch · menu button.
- The menu button opens a panel below the header holding the section links, the theme toggle and a full-width *Contact* button.
- The language switch stays outside the menu because it's one of the most important controls for a recruiter, and one tap is better than two.

### 6.3 Footer

- Name · "Built with [stack] — view source on GitHub" link (01 F-72)
- GitHub · LinkedIn · Email icon links
- Language switch (repeated for anyone who scrolled to the end)
- Legal links, if required
- Last-updated date (set automatically at build time, which shows the site is maintained)

## 7. Project detail page structure

```
Breadcrumb:  Home › Projects › <Project title>
H1           Project title
Summary      One-sentence summary · tags · links (Repository / Live demo)
Sections     Context & problem
             My role & contribution
             Approach & key decisions
             Testing & quality        (when relevant: links to the target profile)
             Outcome & what I learned
Media        Screenshots / diagrams (optional)
Footer nav   ← Previous project · All projects · Next project →
```

Each section is rendered only if it has content. A project without enough material for a detail page stays a card on the home page (01 F-23).

## 8. Key user flows

**Recruiter on a phone (most common, ~30 s):**
`/de/` link from application → hero: role, availability, location → *Contact* or *CV* button → done.
Requirement: everything in that path sits in the first viewport at 320 × 568 or is one tap away.

**Hiring manager (~3 min):**
`/en/` → hero → Projects → featured card → detail page → repository on GitHub → back → Contact.

**Engineer screening code (~10 min):**
Footer "View source" → repository README → `docs/` → tests → commit history.

**Visitor arriving at a non-existent URL:**
404 → "Page not found / Seite nicht gefunden" → links to `/en/` and `/de/`.

## 9. Content model (summary)

Content entities the site is built from (field-level detail in 04 and 06):

| Entity | Used in | Count (expected) |
|---|---|---|
| `profile` (name, headline, summary, availability, location, languages, links) | Hero, About, Contact, footer, SEO | 1 |
| `project` (featured flag, order, both languages, links, tags, optional detail body) | Projects, detail pages | ⚠️ |
| `research` (context, question, role, methods, outcome, public flag) | Research | ⚠️ |
| `skillGroup` → `skill` (name, optional evidence links) | Skills | 4 groups |
| `timelineEntry` (type: work / education / course, period, points) | Experience & Education | ⚠️ |
| `ui` strings (nav labels, buttons, aria-labels, meta) | Everywhere | 1 dictionary per language |
