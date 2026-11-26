# Personal Portfolio — Bhavin Manani

Bilingual (English / German) personal portfolio website.

> **Status:** Planning and design complete (phases 1–3). Implementation in progress (phase 4). The project is being built in documented phases. Requirements, information architecture, design, architecture and content strategy come first, and implementation starts only after they are approved.

## Documentation

| #   | Document                                                        | Purpose                                                              |
| --- | --------------------------------------------------------------- | -------------------------------------------------------------------- |
| 01  | [Project Requirements (PRD)](docs/01-requirements.md)           | Goals, audience, scope, prioritised requirements                     |
| 02  | [Information Architecture](docs/02-information-architecture.md) | Sitemap, URLs, navigation                                            |
| 03  | [UX/UI Design Specification](docs/03-ux-ui-design.md)           | Visual direction, design tokens, responsive rules                    |
| 04  | [Technical Architecture](docs/04-technical-architecture.md)     | Stack decisions and project structure                                |
| 05  | [Components & Interactions](docs/05-components-interactions.md) | Component inventory and interaction behaviour                        |
| 06  | [Content Strategy](docs/06-content-strategy.md)                 | Messaging, tone, per-section content rules                           |
| 07  | [Visual Design](docs/07-visual-design.md)                       | Desktop, tablet and mobile layouts, validated in a browser prototype |

The full README (setup, build, deployment, screenshots) will be written alongside the implementation.

## Development

Requirements: Node.js ≥ 22.23 (see `.nvmrc`).

```bash
npm install
npm run dev       # local dev server
npm run build     # production build: type/content check + static build into dist/
npm run build:preview  # same, but allows TODO: placeholders (local preview only)
npm run preview   # serve the built site
npm run format    # format with Prettier
```

### Tests

```bash
npx playwright install   # once: test browsers
npm test                 # end-to-end + accessibility tests on the production build
npm run test:report      # open the HTML report
```

See [docs/08-test-plan.md](docs/08-test-plan.md) for the test cases and results.

Content lives in `src/content/` (YAML, both languages side by side). Any text still containing
`TODO:` is shown highlighted in development, and **fails the production build**, so unconfirmed
information can never be published.
