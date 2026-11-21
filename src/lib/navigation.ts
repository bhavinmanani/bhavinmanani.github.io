/**
 * Section navigation (docs/02 §3, §6). Generated from the same data as the sections, so a
 * section and its nav link always appear and disappear together.
 */
import type { UiKey } from '../i18n/ui';
import { getResearch, getTimeline } from './content';

export type SectionId = 'about' | 'projects' | 'research' | 'skills' | 'experience' | 'contact';

export interface NavItem {
  id: SectionId;
  labelKey: UiKey;
}

export async function getNavItems(): Promise<NavItem[]> {
  const hasResearch = (await getResearch()).length > 0;
  const hasWork = (await getTimeline()).some((entry) => entry.data.type === 'work');

  const items: (NavItem | false)[] = [
    { id: 'about', labelKey: 'nav.about' },
    { id: 'projects', labelKey: 'nav.projects' },
    hasResearch && { id: 'research', labelKey: 'nav.research' },
    { id: 'skills', labelKey: 'nav.skills' },
    // "Experience" becomes "Education" when there are no work entries (docs/01 F-51).
    { id: 'experience', labelKey: hasWork ? 'nav.experience' : 'nav.education' },
  ];
  return items.filter((item): item is NavItem => Boolean(item));
}
