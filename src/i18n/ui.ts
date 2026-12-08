/**
 * Interface strings (docs/06 §7). English is the source of truth; the German dictionary is
 * typed against it, so a missing or extra key fails `astro check` (docs/04 §3.2).
 * Personal content (headline, projects, …) lives in src/content, not here.
 * German copy: to be reviewed by a fluent speaker before release (docs/01 §11).
 */
export const en = {
  // Meta
  'meta.siteName': 'Bhavin Manani',
  'meta.description':
    'Web & Data Science student: data analysis, web interfaces and test automation. Projects, research and contact.',

  // Skip link & landmarks
  skip: 'Skip to content',
  'nav.label': 'Main',
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.research': 'Research',
  'nav.skills': 'Skills',
  'nav.experience': 'Experience',
  'nav.education': 'Education',
  'nav.contact': 'Contact',
  'nav.home': 'Home',

  // Header controls
  'menu.open': 'Menu',
  'menu.close': 'Close menu',
  'theme.label': 'Dark theme',
  'theme.row': 'Theme',
  'lang.current': 'English (current)',
  'lang.switchTo': 'Deutsch',
  'lang.groupLabel': 'Language',

  // Calls to action
  'cta.projects': 'View projects',
  'cta.contact': 'Contact',
  'cta.cv': 'CV (PDF)',
  'cta.email': 'Send an email',
  'cta.downloadCv': 'Download CV',
  'cta.caseStudy': 'Read case study',

  // Links
  'link.repo': 'Repository',
  'link.demo': 'Live demo',
  'link.newTab': '(opens in a new tab)',

  // Hero
  'hero.stack': 'Core stack',
  'hero.profileLabel': 'Profile summary',
  'hero.profile': 'profile',
  'hero.status': 'status: open',
  'profile.roles': 'Roles',
  'profile.type': 'Type',
  'profile.location': 'Location',
  'profile.languages': 'Languages',
  'profile.studying': 'Studying',

  // Sections: label (mono) and heading
  'about.label': 'About',
  'about.title': 'Where data and the web meet',
  'projects.label': 'Projects',
  'projects.title': 'Selected work',
  'projects.intro': 'Data and web projects, ordered by relevance. Each links to its code.',
  'projects.other': 'Other projects',
  'projects.all': 'All projects',
  'projects.prev': 'Previous project',
  'projects.next': 'Next project',
  'projects.role': 'Role',
  'projects.categories': 'Categories',
  'projects.tech': 'Technologies',
  'projects.links': 'Links',
  'projects.nav': 'More projects',
  'category.data': 'Data analytics',
  'category.web': 'Frontend',
  'category.testing': 'Testing',
  'detail.context': 'Context & problem',
  'detail.contribution': 'My role & contribution',
  'detail.approach': 'Approach & key decisions',
  'detail.testing': 'Testing & quality',
  'detail.outcome': 'Outcome & what I learned',
  'detail.titleSuffix': 'Case study',
  'research.label': 'Research',
  'research.title': 'Research & academic work',
  'research.details': 'Method & details',
  'research.outcome': 'Outcome',
  'research.link': 'Read more',
  'skills.label': 'Skills',
  'skills.title': 'Skills, with context',
  'skills.intro': 'Where each skill was used, instead of a self-rating.',
  'experience.label': 'Experience',
  'experience.title': 'Experience & education',
  'education.label': 'Education',
  'education.title': 'Education',
  'timeline.present': 'present',
  'timeline.ongoing': 'In progress',
  'timeline.work': 'Work',
  'timeline.education': 'Education',
  'timeline.course': 'Course',
  'contact.label': 'Contact',
  'contact.title': 'Get in touch',
  'contact.email': 'Email',
  'contact.methods': 'Contact options',

  // Tags
  'tag.learning': 'Learning',

  // Copy button
  'copy.action': 'Copy',
  'copy.label': 'Copy email address',
  'copy.done': 'Copied',
  'copy.failed': 'Copying failed. Please copy the address manually.',

  // Footer
  'footer.builtWith': 'Built with Astro',
  'footer.source': 'View source on GitHub',
  'footer.updated': 'Last updated',
  'footer.social': 'Social',

  // Breadcrumb
  'breadcrumb.label': 'Breadcrumb',

  // 404
  '404.title': 'Page not found',
  '404.text': "This page doesn't exist (anymore).",
  '404.back': 'Back to the home page',
} as const;

export type UiKey = keyof typeof en;

export const de: Record<UiKey, string> = {
  'meta.siteName': 'Bhavin Manani',
  'meta.description':
    'Studium Web & Data Science: Datenanalyse, Weboberflächen und Testautomatisierung. Projekte, Forschung und Kontakt.',

  skip: 'Zum Inhalt springen',
  'nav.label': 'Hauptnavigation',
  'nav.about': 'Über mich',
  'nav.projects': 'Projekte',
  'nav.research': 'Forschung',
  'nav.skills': 'Kenntnisse',
  'nav.experience': 'Werdegang',
  'nav.education': 'Werdegang',
  'nav.contact': 'Kontakt',
  'nav.home': 'Startseite',

  'menu.open': 'Menü',
  'menu.close': 'Menü schließen',
  'theme.label': 'Dunkles Design',
  'theme.row': 'Design',
  'lang.current': 'Deutsch (aktuell)',
  'lang.switchTo': 'English',
  'lang.groupLabel': 'Sprache',

  'cta.projects': 'Projekte ansehen',
  'cta.contact': 'Kontakt',
  'cta.cv': 'Lebenslauf (PDF)',
  'cta.email': 'E-Mail schreiben',
  'cta.downloadCv': 'Lebenslauf herunterladen',
  'cta.caseStudy': 'Fallstudie lesen',

  'link.repo': 'Repository',
  'link.demo': 'Live-Demo',
  'link.newTab': '(öffnet in neuem Tab)',

  'hero.stack': 'Kern-Stack',
  'hero.profileLabel': 'Profilübersicht',
  'hero.profile': 'profil',
  'hero.status': 'status: offen',
  'profile.roles': 'Bereiche',
  'profile.type': 'Art',
  'profile.location': 'Standort',
  'profile.languages': 'Sprachen',
  'profile.studying': 'Studium',

  'about.label': 'Über mich',
  'about.title': 'Wo Daten und Web zusammenkommen',
  'projects.label': 'Projekte',
  'projects.title': 'Ausgewählte Arbeiten',
  'projects.intro': 'Daten- und Webprojekte, nach Relevanz sortiert. Jedes mit Link zum Code.',
  'projects.other': 'Weitere Projekte',
  'projects.all': 'Alle Projekte',
  'projects.prev': 'Vorheriges Projekt',
  'projects.next': 'Nächstes Projekt',
  'projects.role': 'Rolle',
  'projects.categories': 'Kategorien',
  'projects.tech': 'Technologien',
  'projects.links': 'Links',
  'projects.nav': 'Weitere Projekte',
  'category.data': 'Datenanalyse',
  'category.web': 'Frontend',
  'category.testing': 'Testing',
  'detail.context': 'Kontext & Problem',
  'detail.contribution': 'Meine Rolle & mein Beitrag',
  'detail.approach': 'Vorgehen & wichtige Entscheidungen',
  'detail.testing': 'Tests & Qualität',
  'detail.outcome': 'Ergebnis & Erkenntnisse',
  'detail.titleSuffix': 'Fallstudie',
  'research.label': 'Forschung',
  'research.title': 'Forschung & Studienarbeiten',
  'research.details': 'Methode & Details',
  'research.outcome': 'Ergebnis',
  'research.link': 'Mehr lesen',
  'skills.label': 'Kenntnisse',
  'skills.title': 'Kenntnisse mit Kontext',
  'skills.intro': 'Wo jede Kenntnis eingesetzt wurde, statt einer Selbstbewertung.',
  'experience.label': 'Werdegang',
  'experience.title': 'Erfahrung & Ausbildung',
  'education.label': 'Werdegang',
  'education.title': 'Ausbildung',
  'timeline.present': 'heute',
  'timeline.ongoing': 'laufend',
  'timeline.work': 'Beruf',
  'timeline.education': 'Ausbildung',
  'timeline.course': 'Kurs',
  'contact.label': 'Kontakt',
  'contact.title': 'Kontakt aufnehmen',
  'contact.email': 'E-Mail',
  'contact.methods': 'Kontaktmöglichkeiten',

  'tag.learning': 'Lernprojekt',

  'copy.action': 'Kopieren',
  'copy.label': 'E-Mail-Adresse kopieren',
  'copy.done': 'Kopiert',
  'copy.failed': 'Kopieren fehlgeschlagen. Bitte die Adresse manuell kopieren.',

  'footer.builtWith': 'Erstellt mit Astro',
  'footer.source': 'Quellcode auf GitHub',
  'footer.updated': 'Zuletzt aktualisiert',
  'footer.social': 'Soziale Netzwerke',

  'breadcrumb.label': 'Brotkrumennavigation',

  '404.title': 'Seite nicht gefunden',
  '404.text': 'Diese Seite gibt es nicht (mehr).',
  '404.back': 'Zurück zur Startseite',
};

export const ui = { en, de } as const;
