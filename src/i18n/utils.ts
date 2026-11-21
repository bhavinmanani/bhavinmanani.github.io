/**
 * Language and path helpers (docs/04 §4.1). This is the only place that knows how URLs differ
 * between languages, e.g. /en/projects/<slug>/ ↔ /de/projekte/<slug>/.
 */
import { ui, type UiKey } from './ui';

export const languages = { en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

/** A text field stored in both languages (docs/02 §9). */
export type Localized<T = string> = Record<Lang, T>;

/** Localised path segments. Slugs themselves are identical in both languages. */
const segments = {
  projects: { en: 'projects', de: 'projekte' },
} as const satisfies Record<string, Localized>;

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

/** The language of a URL like /de/projekte/foo/. Falls back to the default language. */
export function getLang(url: URL): Lang {
  const first = url.pathname.split('/').filter(Boolean)[0];
  return isLang(first) ? first : defaultLang;
}

/** Returns a translator for one language: t('nav.about'). */
export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key];
}

/** Picks the right language from a localised content field. */
export function localize<T>(field: Localized<T>, lang: Lang): T {
  return field[lang];
}

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');

export const homePath = (lang: Lang): string => `/${lang}/`;

export const projectPath = (lang: Lang, slug: string): string =>
  `/${lang}/${segments.projects[lang]}/${slug}/`;

/**
 * The equivalent URL in another language, used by the language switch and hreflang tags.
 * Unknown paths fall back to that language's home page.
 */
export function alternatePath(url: URL, target: Lang): string {
  const parts = url.pathname.split('/').filter(Boolean);
  const [, section, slug] = parts;
  if (!section) return homePath(target);
  const isProject = Object.values(segments.projects).includes(section as never);
  if (isProject && slug) return projectPath(target, slug);
  return homePath(target);
}
