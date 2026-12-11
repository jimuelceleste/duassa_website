/** Choice lists shared by the content schema and the pages. Keep in sync with public/admin/config.yml. */

export const PEOPLE_GROUPS = {
  executive: 'Executive Committee',
  member: 'Members',
  advisor: 'Advisors',
  alumni: 'Alumni',
} as const;

export const POST_TYPES = {
  blog: 'Blog post',
  announcement: 'Announcement',
} as const;

export const RESEARCH_KINDS = {
  project: 'Project',
  publication: 'Publication',
} as const;

export const RESEARCH_STATUSES = {
  ongoing: 'Ongoing',
  completed: 'Completed',
} as const;

/** `z.enum` needs a non-empty tuple of the keys. */
export const keysOf = <T extends Record<string, string>>(obj: T) =>
  Object.keys(obj) as [keyof T & string, ...(keyof T & string)[]];
