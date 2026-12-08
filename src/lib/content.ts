/**
 * Typed access to the content collections, plus the cross-entry rules that a per-file schema
 * cannot express (docs/04 §4.2). Violations throw, which fails the build with a clear message.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { PLACEHOLDER } from './placeholder';

export type Project = CollectionEntry<'projects'>;
export type ResearchItem = CollectionEntry<'research'>;
export type TimelineEntry = CollectionEntry<'timeline'>;
export type SkillGroup = CollectionEntry<'skills'>;

const MAX_FEATURED = 3;

export async function getProfile() {
  const entry = await getEntry('profile', 'main');
  if (!entry) throw new Error('src/content/profile.yaml must contain a "main" entry.');
  return entry.data;
}

export async function getProjects() {
  const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const featured = all.filter((p) => p.data.featured);
  if (featured.length > MAX_FEATURED) {
    throw new Error(`At most ${MAX_FEATURED} projects can be featured (found ${featured.length}).`);
  }
  const learningFeatured = featured.find((p) => p.data.learning);
  if (learningFeatured) {
    throw new Error(`Learning project "${learningFeatured.id}" cannot be featured (docs/01 F-25).`);
  }
  return { all, featured, other: all.filter((p) => !p.data.featured) };
}

/** Projects with enough material for a case-study page (docs/01 F-23), in display order. */
export async function getDetailProjects() {
  const { all } = await getProjects();
  return all.filter((p) => p.data.detail && Object.values(p.data.detail).some(Boolean));
}

/** Only items explicitly confirmed as public are shown (docs/01 F-32). */
export async function getResearch() {
  return (await getCollection('research', (r) => r.data.public)).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

/**
 * Reverse-chronological: ongoing entries first, then by end (or start) date; entries without
 * dates (courses) and placeholder dates last. Within the same key, work comes before education.
 */
export async function getTimeline() {
  const key = (e: TimelineEntry) => {
    const { current, start, end } = e.data;
    if (current || (start && !end)) return '9999';
    const date = end ?? start ?? '0000';
    return date.startsWith(PLACEHOLDER) ? '0000' : date;
  };
  const typeRank = { work: 0, education: 1, course: 2 } as const;
  const entries = await getCollection('timeline');
  return entries.sort(
    (a, b) => key(b).localeCompare(key(a)) || typeRank[a.data.type] - typeRank[b.data.type],
  );
}

export async function getSkills() {
  const groups = (await getCollection('skills')).sort((a, b) => a.data.order - b.data.order);
  const slugs = new Set((await getCollection('projects')).map((p) => p.id));
  for (const group of groups) {
    for (const item of group.data.items) {
      for (const slug of item.evidence ?? []) {
        if (!slugs.has(slug)) {
          const label = typeof item.name === 'string' ? item.name : item.name.en;
          throw new Error(`Skill "${label}" references unknown project "${slug}".`);
        }
      }
    }
  }
  return groups;
}

/** True if a string is still a placeholder (used to highlight it in development). */
export const isPlaceholder = (value: string): boolean => value.includes(PLACEHOLDER);
