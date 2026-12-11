/**
 * Content collections: the fields of every module the admin panel edits.
 *
 * The admin forms live in public/admin/config.yml. When you add or rename a
 * field here, make the same change there (and vice versa), otherwise the build
 * will reject entries saved from the admin panel.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PEOPLE_GROUPS, POST_TYPES, RESEARCH_KINDS, RESEARCH_STATUSES, keysOf } from './lib/constants';

const markdown = (base: string) => glob({ pattern: '**/*.md', base: `./src/content/${base}` });

/** Optional text field: the CMS saves empty fields as "" (or null), so treat those as missing. */
const optionalText = z
  .string()
  .nullish()
  .transform((value) => (value ? value.trim() || undefined : undefined));

/** Single editable pages, such as About. */
const pages = defineCollection({
  loader: markdown('pages'),
  schema: z.object({
    title: z.string(),
    description: optionalText,
    hero_image: optionalText,
  }),
});

const people = defineCollection({
  loader: markdown('people'),
  schema: z.object({
    name: z.string(),
    role: optionalText,
    group: z.enum(keysOf(PEOPLE_GROUPS)).default('member'),
    photo: optionalText,
    email: optionalText,
    website: optionalText,
    linkedin: optionalText,
    /** Degree being pursued, e.g. "PhD in Soil Science". */
    program: optionalText,
    /** Department or faculty, e.g. "Renewable Resources". */
    department: optionalText,
    research_focus: optionalText,
    /** "Message to future iskolar": a short quote shown on the profile. */
    message: optionalText,
    /** Who said the message, if it is a quote from someone else. */
    message_author: optionalText,
    /** Academic highlights: presentations, awards, publications. One per item. */
    highlights: z.array(z.string()).nullish().transform((v) => v ?? []),
    /** Lower numbers are shown first within a group. */
    order: z.number().default(100),
  }),
});

const blog = defineCollection({
  loader: markdown('blog'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(keysOf(POST_TYPES)).default('blog'),
    authors: z.array(reference('people')).nullish().transform((v) => v ?? []),
    summary: optionalText,
    cover: optionalText,
    cover_alt: optionalText,
    tags: z.array(z.string()).nullish().transform((v) => v ?? []),
    /** Pinned announcements stay at the top of the home page. */
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** News: achievements and milestones of members, such as scholarships and awards. */
const news = defineCollection({
  loader: markdown('news'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** Show "August 2026" instead of the full date, when only the month is known. */
    month_only: z.boolean().default(false),
    summary: optionalText,
    image: optionalText,
    image_alt: optionalText,
    /** Members the news is about, linked to their People entries. */
    people: z.array(reference('people')).nullish().transform((v) => v ?? []),
    /** Awards or scholarships mentioned, each with an optional "learn more" link. */
    awards: z
      .array(z.object({ name: z.string(), url: optionalText }))
      .nullish()
      .transform((v) => v ?? []),
    draft: z.boolean().default(false),
  }),
});

const events = defineCollection({
  loader: markdown('events'),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().nullish().transform((v) => v ?? undefined),
    location: optionalText,
    online_url: optionalText,
    registration_url: optionalText,
    poster: optionalText,
    summary: optionalText,
    draft: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: markdown('research'),
  schema: z.object({
    title: z.string(),
    kind: z.enum(keysOf(RESEARCH_KINDS)).default('project'),
    status: z.enum(keysOf(RESEARCH_STATUSES)).nullish().transform((v) => v ?? undefined),
    year: z.number().int().nullish().transform((v) => v ?? undefined),
    /** Free-text author list, for publications with authors outside the organization. */
    authors_text: optionalText,
    /** Members of the organization involved, linked to their People entries. */
    members: z.array(reference('people')).nullish().transform((v) => v ?? []),
    venue: optionalText,
    url: optionalText,
    pdf: optionalText,
    doi: optionalText,
    image: optionalText,
    summary: optionalText,
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, people, news, blog, events, research };
