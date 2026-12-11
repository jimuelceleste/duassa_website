/**
 * Site-wide settings, edited in the admin panel under "Site settings".
 * Validated at build time so a bad edit fails the build instead of breaking the live site.
 */
import { z } from 'astro/zod';
import raw from '../data/settings.json';

const schema = z.object({
  site_name: z.string().min(1),
  full_name: z.string().min(1),
  tagline: z.string().default(''),
  description: z.string().default(''),
  home_intro: z.string().default(''),
  /** Main photo in the home page header, e.g. a group photo. Leave empty to show no photos. */
  home_photo: z.string().nullish().transform((v) => v ?? ''),
  home_photo_alt: z.string().nullish().transform((v) => v ?? ''),
  /** Smaller photo overlapping the main one. Optional. */
  home_photo_2: z.string().nullish().transform((v) => v ?? ''),
  home_photo_2_alt: z.string().nullish().transform((v) => v ?? ''),
  email: z.string().default(''),
  address: z.string().nullish().transform((v) => v ?? ''),
  /** IANA time zone used to display event times, e.g. America/Edmonton. */
  timezone: z.string().default('UTC'),
  /** Web3Forms access key. Leave empty to show an email link instead of the form. */
  contact_form_access_key: z.string().nullish().transform((v) => v ?? ''),
  social_links: z
    .array(z.object({ label: z.string(), url: z.string() }))
    .nullish()
    .transform((v) => v ?? []),
});

export const settings = schema.parse(raw);
