/**
 * Content collections and schemas (docs/04 §4.2, docs/02 §9).
 *
 * Rules enforced at build time:
 * - every localised field has non-empty `en` and `de` text;
 * - placeholder guard: text containing "TODO:" is allowed in `astro dev` and in preview builds
 *   with ALLOW_PLACEHOLDERS=true, but fails a production build. Nothing unconfirmed can ship.
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PLACEHOLDER } from './lib/placeholder';

const allowPlaceholders = import.meta.env.DEV || process.env.ALLOW_PLACEHOLDERS === 'true';

const noPlaceholder = (value: string) => allowPlaceholders || !value.includes(PLACEHOLDER);
const placeholderMessage = `Contains a "${PLACEHOLDER}" placeholder. Fill it from the confirmed content inventory, or build with ALLOW_PLACEHOLDERS=true for a local preview.`;

const text = z.string().trim().min(1).refine(noPlaceholder, { message: placeholderMessage });
/** Like `text`, but keeps leading/trailing spaces (needed between headline parts). */
const rawText = z.string().min(1).refine(noPlaceholder, { message: placeholderMessage });

/** A value stored in both languages. */
const localized = <T extends z.ZodType>(schema: T) => z.object({ en: schema, de: schema });
const lText = localized(text);
const lParagraphs = localized(z.array(text).min(1));

/** A real URL, or a placeholder during development. */
const urlOrPlaceholder = text.refine(
  (value) => value.startsWith(PLACEHOLDER) || /^https:\/\/\S+$/.test(value),
  { message: 'Must be an https:// URL.' },
);

/** "YYYY" or "YYYY-MM", or a placeholder during development. */
const yearMonth = text.refine(
  (value) => value.startsWith(PLACEHOLDER) || /^\d{4}(-(0[1-9]|1[0-2]))?$/.test(value),
  { message: 'Use YYYY or YYYY-MM.' },
);

const profile = defineCollection({
  loader: file('src/content/profile.yaml'),
  schema: z.object({
    name: text,
    /** Headline split into parts; `mark: true` parts get the highlighter (docs/03 §10.1). */
    headline: localized(
      z.array(z.object({ text: rawText, mark: z.boolean().default(false) })).min(1),
    ),
    availability: lText,
    summary: lText,
    roles: lText,
    jobTypes: lText,
    location: lText,
    languages: lText,
    studying: lText,
    coreStack: z.array(text).min(1).max(6),
    about: lParagraphs,
    pillars: z
      .array(
        z.object({
          id: z.enum(['analyse', 'build', 'test']),
          title: lText,
          text: lText,
        }),
      )
      .length(3),
    contactLead: lText,
    links: z.object({
      email: text.refine((value) => value.startsWith(PLACEHOLDER) || /^\S+@\S+\.\S+$/.test(value), {
        message: 'Must be an email address.',
      }),
      github: urlOrPlaceholder,
      linkedin: urlOrPlaceholder,
      source: urlOrPlaceholder,
    }),
    /** CV files in /public/cv/, per language. Omit until the owner provides them. */
    cv: localized(z.string().regex(/^\/cv\/[\w.-]+\.pdf$/)).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int(),
    featured: z.boolean().default(false),
    /** Learning/coursework repositories are labelled and never featured (docs/01 F-25). */
    learning: z.boolean().default(false),
    categories: z.array(z.enum(['data', 'web', 'testing'])).min(1),
    title: lText,
    summary: lText,
    role: lText.optional(),
    tech: z.array(text).min(1),
    links: z
      .object({ repo: urlOrPlaceholder.optional(), demo: urlOrPlaceholder.optional() })
      .default({}),
    /** Case-study sections for the detail page; each is rendered only if present (docs/02 §7). */
    detail: z
      .object({
        context: lParagraphs.optional(),
        contribution: lParagraphs.optional(),
        approach: lParagraphs.optional(),
        testing: lParagraphs.optional(),
        outcome: lParagraphs.optional(),
      })
      .optional(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/research' }),
  schema: z.object({
    order: z.number().int(),
    /** Must be true before an item is shown: confirms it may be published (docs/01 F-32). */
    public: z.boolean(),
    context: lText,
    period: lText,
    title: lText,
    question: lText,
    outcome: lText,
    details: lParagraphs.optional(),
    link: urlOrPlaceholder.optional(),
  }),
});

const timeline = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/timeline' }),
  schema: z.object({
    type: z.enum(['work', 'education', 'course']),
    title: lText,
    /** Optional: e.g. courses whose provider is not shown. */
    org: text.optional(),
    location: lText.optional(),
    /** Dates are optional: omit both for entries shown without dates (e.g. courses). */
    start: yearMonth.optional(),
    /** With a start date, omit to show "present". */
    end: yearMonth.optional(),
    /** Ongoing entry without dates, shown as "In progress" (owner chose not to show dates). */
    current: z.boolean().default(false),
    points: lParagraphs.optional(),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.yaml'),
  schema: z.object({
    order: z.number().int(),
    tone: z.enum(['data', 'web']),
    title: lText,
    items: z
      .array(
        z.object({
          /** Product names stay a plain string; generic terms can be translated. */
          name: z.union([text, lText]),
          context: lText.optional(),
          /** Slugs of projects that show this skill (checked in src/lib/content.ts). */
          evidence: z.array(z.string()).optional(),
        }),
      )
      .min(1),
  }),
});

export const collections = { profile, projects, research, timeline, skills };
