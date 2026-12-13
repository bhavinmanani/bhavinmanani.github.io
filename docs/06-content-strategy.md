# 06 — Content Strategy

| | |
|---|---|
| **Version** | 0.1 (draft for review) |
| **Date** | 2026-11-18 |
| **Depends on** | [01 — Requirements](01-requirements.md), [02 — IA](02-information-architecture.md) |

This document defines **how** content is written and **what** goes where. It contains **no personal facts**. All facts come from the owner-confirmed content inventory. Anything in `‹angle brackets›` is a slot to be filled from confirmed information. In content files, unfilled slots use the `TODO:` marker, which blocks production builds (04 §4.2).

---

## 1. Core message

A recruiter should take away **one sentence** in under 10 seconds:

> **‹Name› is a Web & Data Science student who analyses data, builds web interfaces and tests that they work, open to ‹role type› in Germany or remotely worldwide.**

(Revised 2026-11-19: data analytics and frontend carry **equal weight**, and testing is the supporting strength. Location is phrased generally to cover international remote applications. Role type pending A4.)

Every section supports one part of that sentence:

| Part of the message | Proven by |
|---|---|
| analyses data | Data/Power BI projects (listed first) ⚠️, Skills → Data & Analytics (first group), About pillar "Analyse", degree |
| builds web interfaces | Projects (incl. this site), Skills → Frontend, pillar "Build" |
| tests that they work | Testing sections in project write-ups, this site's test suite, Skills → Testing & QA, pillar "Test", testing research ⚠️ |
| analytical / research ability | Research section ⚠️ |
| open to ‹role› in Germany / remote | Spec card only (one place, see §1.1) |

### 1.1 Say each fact once

Owner feedback: About and the profile card repeated each other. Rule: **every fact has exactly one home** on the home page.

| Fact | Its only home |
|---|---|
| Availability (start date) | Hero status line |
| Role areas, job type, location, languages, degree | Spec card |
| Why this combination, what I enjoy, what I'm learning | About prose |
| How I work (analyse / build / test) | About pillars |
| Tools and where they were used | Skills |
| Dates, organisations | Timeline |

**Location wording:** EN "Germany · open to remote roles worldwide". DE "Deutschland · offen für Remote-Stellen weltweit". No city is needed.

## 2. Voice and tone

| Attribute | Means | Doesn't mean |
|---|---|---|
| **Concrete** | "Wrote end-to-end tests for the navigation and language switch" | "Ensured high quality" |
| **Honest** | "Currently learning test automation with ‹tool›" | Presenting a tutorial as professional experience |
| **Confident, not loud** | Plain statements of what was done | Superlatives, exclamation marks |
| **Human** | First person, short sentences, own words | Corporate third person ("Bhavin is a…") |
| **Technical where it counts** | Correct tool names, specific methods | Buzzword lists |

- **Person:** first person singular ("I", "ich").
- **German address:** the site rarely addresses the reader directly. Where it does (CTAs, contact), it uses **"Sie"**, the expected register for applications in Germany. Neutral forms are preferred where natural ("Kontakt aufnehmen", "Lebenslauf herunterladen").
- **Sentence length:** mostly under 20 words. One idea per sentence.

### 2.1 Phrases to avoid → what to write instead

| Avoid | Why | Instead |
|---|---|---|
| passionate developer / tech enthusiast | Unprovable, used by everyone | Name what you actually build or test |
| results-driven, detail-oriented, team player | CV clichés | Show the result or the detail ("found and fixed ‹x›") |
| expert, proficient, advanced, master | Overclaims at student level | Describe usage: "used in ‹project›", "coursework", "learning" |
| "I love coding", "since I was a child" | Not relevant to a recruiter | The concrete reason a topic interests you |
| "leverage", "cutting-edge", "seamless", "robust" | AI/marketing filler | Plain verbs: built, tested, analysed, compared, documented |
| "various technologies", "and more" | Vague | List the specific ones, or leave them out |
| German: "leidenschaftlich", "motiviert", "teamfähig" as bare claims | Same clichés in German | Same approach: concrete evidence |

### 2.2 Describing experience level honestly

No ratings or percentages (01 F-42). Context words carry the level instead:

| Situation | EN | DE |
|---|---|---|
| Used in a real project | used in ‹project› | eingesetzt in ‹Projekt› |
| Used in university work | coursework · student project | Studienprojekt · im Studium |
| Used in research | research project | Forschungsprojekt |
| Self-study with exercises | currently learning | lerne ich derzeit |
| Professional use | ‹role› at ‹org› | ‹Rolle› bei ‹Organisation› |

## 3. Bilingual approach

- **Adapt, don't translate word for word.** Each language version should read as if it was written in that language. German sentences may be restructured, and English idioms aren't translated literally.
- **Neither language is a copy of the other.** Both are written from the same facts and must contain the same facts. Structural parity is enforced by the content schema (01 F-06).
- **German conventions:**
  - Job and study terms: *Werkstudent/Werkstudententätigkeit*, *Praktikum*, *Abschlussarbeit (Bachelor/Master)*, *Festanstellung*, *Berufseinstieg*.
  - Dates: EN `Oct 2025 – present`, DE `10/2025 – heute`.
  - Quotation marks: „…" in German, "…" in English. En dash with spaces for ranges.
  - Technology names stay in their original form (Cypress, Power BI, JavaScript).
  - Long compounds are allowed (hyphenation is handled in CSS, 03 §4), but shorter words are preferred in buttons and navigation.
- **Review:** the German text is reviewed by a fluent speaker before release (01 §11). ⚠️ The owner's German level (inventory A5) decides whether that's the owner or someone else.

## 4. Section-by-section plan

### 4.1 Hero

| | |
|---|---|
| **Include** | Status line (availability only), name, headline, 1–2 sentence summary, 4–6 core technologies (data tools first), CTAs, spec card facts (§1.1) |
| **Exclude** | Greetings ("Hi, I'm…👋"), taglines without information, more than 6 technologies, photo-only heroes |
| **Length** | Headline ≤ 10 words. Summary ≤ 35 words. |
| **Tone** | Most direct part of the site |
| **CTA** | Primary: *View projects* / *Projekte ansehen*. Secondary: *Contact* / *Kontakt*, *CV (PDF)* / *Lebenslauf (PDF)* |
| **Keywords** | Role names, degree name, core tools |

Headline pattern: two short parallel statements, one for the web side and one for the data side, with the key phrase of each highlighted.
Current draft (to be confirmed by the owner): **"Web interfaces that *work*. Data that *answers questions*."** The "work" part carries the testing angle.

### 4.2 About

| | |
|---|---|
| **Include** | Paragraph 1: why Web & Data Science, and how analysing, building and testing connect for me. Paragraph 2: the kind of problems I like and what I'm going deeper into right now. Then three pillars (Analyse · Build · Test), one sentence each. **No logistics:** role type, location, languages and start date live in the spec card (§1.1). |
| **Exclude** | Life story, hobbies (unless directly relevant), repetition of the skills list, personal data (01 F-63) |
| **Length** | 80–140 words total |
| **CTA** | Inline link to Projects or Contact |
| **Keywords** | Web & Data Science, ‹university›, role types, German/English |

### 4.3 Projects

| | |
|---|---|
| **Include** | Max 3 featured projects with a full write-up. Others as compact entries. This portfolio as one featured project (its process is verifiable). |
| **Exclude** | Course exercises and tutorial follow-alongs presented as projects. Projects without the owner's own contribution. Invented metrics. |
| **Ordering** | By relevance to the primary role, not by date |
| **Length** | Card summary ≤ 25 words. "My role" ≤ 20 words. Detail page 300–700 words. |
| **CTA per card** | *Read case study* / *Fallstudie lesen* · *Repository* · *Live demo* (only if they exist) |
| **Keywords** | Tool names and methods as actually used |

**Project write-up template** (for detail pages, from 02 §7). Answer each question with facts from the inventory and leave out any section with no real answer:

| Section | Answers |
|---|---|
| Context & problem | Why did this project exist? For whom? What was the constraint (course, deadline, team size)? |
| My role & contribution | What exactly did *I* do? (In team projects: say clearly what was mine.) |
| Approach & key decisions | What did I choose, and why over the alternatives? |
| Testing & quality | How did I check it works? What did testing catch? |
| Outcome & what I learned | What came out of it? What would I do differently? |

Numbers (users, coverage, performance) only if they were measured, and with what they measure.

**Learning repositories** (e.g. the public Selenium/C# repository): shown only if the owner wants them, in a small "Learning" group with the learning tag. Never as featured work. They should get a README before being linked (inventory §6).

### 4.4 Research

| | |
|---|---|
| **Include** | Per item: context (lab/seminar · period), research question or goal in plain language, my role, methods/tools, outcome (paper, talk, prototype, findings), public link if allowed |
| **Exclude** | Confidential details, unpublished results without permission, academic jargon a recruiter can't follow, full abstracts |
| **Length** | Visible part ≤ 50 words. Expanded details ≤ 150 words. |
| **Tone** | Explain it the way you would in an interview: problem → what I did → what came out |
| **CTA** | *Paper / Slides / Repository* (only if public) |
| **Keywords** | Topic terms (e.g. software testing, AI in software engineering ⚠️ once confirmed), methods |

⚠️ Items pending: Research Lab, TraceSEC, AI/SE seminar, software testing research (inventory C1–C4).

### 4.5 Skills

| | |
|---|---|
| **Include** | Only skills the owner can discuss confidently in an interview (inventory F1–F4). Each with a short context. |
| **Groups** | Frontend · Testing & QA · Data & Analytics · Tools & Workflow |
| **Exclude** | Ratings, soft-skill adjectives, tools used once in a tutorial with nothing to show, operating systems, MS Office (unless relevant, e.g. Excel for data) |
| **Length** | 4–7 skills per group. Context ≤ 8 words. |
| **Ordering** | Strongest evidence first within each group |
| **Keywords** | Exact tool names, spelled as their makers spell them (JavaScript, TypeScript, Power BI, GitHub Actions) |

### 4.6 Experience & Education

| | |
|---|---|
| **Include** | Work: role, organisation, period, 2–3 concrete points (verbs first). Education: degree, university, period/expected end, focus areas. Courses/certificates (completed only, with issuer + year). |
| **Exclude** | School grades below university level (unless asked for), incomplete courses listed as completed, unrelated detail |
| **Length** | ≤ 3 points per entry, each ≤ 20 words |
| **Keywords** | Role titles, degree name, relevant modules |

### 4.7 Contact

| | |
|---|---|
| **Include** | One sentence on what to get in touch about (role types, availability), email, LinkedIn, GitHub, CV |
| **Exclude** | Phone number, address, "Feel free to reach out!" filler |
| **Length** | Heading + ≤ 30 words |
| **CTA** | *Send an email* / *E-Mail schreiben* (primary), *LinkedIn*, *GitHub*, *Download CV* / *Lebenslauf herunterladen* |

### 4.8 Footer, 404, metadata
- Footer: no new information, only navigation, source link and last-updated date.
- 404: one line per language + links to both home pages. A little personality is allowed. No jokes that need explaining.

## 5. Keywords

Placed naturally in headings, the hero, project write-ups and meta descriptions. **Each term appears where it is true, and only there.** ⚠️ The final list is trimmed to what the inventory confirms.

| Area | EN | DE |
|---|---|---|
| Frontend | frontend development, web development, HTML, CSS, JavaScript, TypeScript, responsive design, accessibility | Frontend-Entwicklung, Webentwicklung, responsives Design, Barrierefreiheit |
| Testing / QA | software testing, test automation, end-to-end testing, quality assurance, ‹Cypress/Playwright/Selenium as used› | Softwaretest, Testautomatisierung, End-to-End-Tests, Qualitätssicherung |
| Data | data analysis, data visualisation, Power BI, SQL ⚠️ | Datenanalyse, Datenvisualisierung |
| Context | Web & Data Science, student, ‹Werkstudent›, internship, ‹city› | Web & Data Science, Studium, Werkstudent, Praktikum, ‹Stadt› |

## 6. SEO metadata templates

| Page | Title (≤ 60 chars) | Description (≤ 155 chars) |
|---|---|---|
| Home EN | `‹Name› — ‹Primary role› & ‹secondary›` | `‹Degree› student building and testing web interfaces. Projects, research and contact. Open to ‹role type› in ‹location›.` |
| Home DE | `‹Name› — ‹Primärrolle› & ‹Sekundär›` | `Studium ‹Studiengang› mit Fokus auf Webentwicklung und Testautomatisierung. Projekte, Forschung und Kontakt. Offen für ‹Rolle› in ‹Ort›.` |
| Project | `‹Project title› — ‹Name›` | Card summary + main technologies |
| 404 | `Page not found / Seite nicht gefunden` | — (noindex) |

The final wording is written only after positioning and facts are confirmed.

## 7. UI microcopy (initial dictionary)

These are interface strings, not personal facts, so they can be fixed now. They become `src/i18n/ui.ts`.

| Key | EN | DE |
|---|---|---|
| `skip` | Skip to content | Zum Inhalt springen |
| `nav.label` | Main | Hauptnavigation |
| `nav.about` | About | Über mich |
| `nav.projects` | Projects | Projekte |
| `nav.research` | Research | Forschung |
| `nav.skills` | Skills | Kenntnisse |
| `nav.experience` | Experience | Werdegang |
| `nav.education` | Education | Werdegang |
| `nav.contact` | Contact | Kontakt |
| `menu.open` / `menu.close` | Open menu / Close menu | Menü öffnen / Menü schließen |
| `theme.dark` | Dark theme | Dunkles Design |
| `lang.current` | English (current) | Deutsch (aktuell) |
| `lang.switchTo` | Deutsch | English |
| `cta.projects` | View projects | Projekte ansehen |
| `cta.contact` | Contact | Kontakt |
| `cta.cv` | CV (PDF) | Lebenslauf (PDF) |
| `cta.email` | Send an email | E-Mail schreiben |
| `cta.caseStudy` | Read case study | Fallstudie lesen |
| `link.repo` | Repository | Repository |
| `link.demo` | Live demo | Live-Demo |
| `link.newTab` | (opens in a new tab) | (öffnet in neuem Tab) |
| `projects.other` | Other projects | Weitere Projekte |
| `projects.all` | All projects | Alle Projekte |
| `projects.prev` / `next` | Previous project / Next project | Vorheriges Projekt / Nächstes Projekt |
| `tag.learning` | Learning | Lernprojekt |
| `research.details` | Method & details | Methode & Details |
| `timeline.present` | present | heute |
| `copy.action` / `done` / `failed` | Copy / Copied / Copying failed. Please copy the address manually. | Kopieren / Kopiert / Kopieren fehlgeschlagen. Bitte die Adresse manuell kopieren. |
| `footer.source` | View source on GitHub | Quellcode auf GitHub |
| `footer.updated` | Last updated | Zuletzt aktualisiert |
| `404.title` | Page not found | Seite nicht gefunden |
| `404.text` | This page doesn't exist (anymore). | Diese Seite gibt es nicht (mehr). |
| `breadcrumb.label` | Breadcrumb | Brotkrumennavigation |
| `breadcrumb.home` | Home | Startseite |

## 8. Content workflow

```
Owner fills the inventory  →  facts marked confirmed / excluded
        ↓
Draft copy written per this strategy (EN + DE) in src/content/*.yaml
        ↓
Owner reviews facts (accuracy)  →  fluent speaker reviews German
        ↓
Production build: schema + placeholder guard pass  →  release
```

**Rule:** if a fact isn't confirmed, the slot stays `TODO:`. The section or item is then left out of the release rather than filled with a guess.

## 9. Content readiness (current)

**2026-12-08:** all content filled from the owner's details, CVs and verified public repositories; the strict production build passes with no placeholders.

| Area | Status | Source |
|---|---|---|
| Positioning, hero, profile card, about, contact | ✅ | Owner's details; German level from owner's own wording (CVs disagree: A1 vs A2) |
| Education | ✅ | CVs (B.Tech. 2017–2021); M.Sc. shown without dates at the owner's request |
| Experience | ✅ | CVs (SmartBridge internship 01–04/2021) |
| Projects | ✅ | Owner's details, CVs, repositories (food ordering: recommender verified as a 2026 extension, not part of the original bachelor's project) |
| Research | ✅ | Owner's details, CVs, repository READMEs; owner to confirm university permission before go-live |
| Skills | ✅ | Owner's own list; learning tools labelled as such |
| Courses | ✅ | CVs (shown without dates or providers) |
| CV download | Hidden | Owner is preparing a combined CV |
| Phone number | Excluded | Not published (01 F-63) |
| German copy | ⚠️ | Review by a fluent speaker before release (01 §11) |
