/** Helpers for reading collections the same way on every page. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { PEOPLE_GROUPS } from './constants';

const isPublished = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

/** Blog posts and announcements, newest first. Drafts are only shown by `npm run dev`. */
export async function getPosts(type?: CollectionEntry<'blog'>['data']['type']) {
  const posts = await getCollection('blog', (entry) => isPublished(entry) && (!type || entry.data.type === type));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** News, newest first. */
export async function getNews() {
  const items = await getCollection('news', isPublished);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Events split into upcoming (soonest first) and past (most recent first), as of build time. */
export async function getEvents() {
  const now = Date.now();
  const events = await getCollection('events', isPublished);
  const endsAt = (e: CollectionEntry<'events'>) => (e.data.end ?? e.data.start).valueOf();
  const upcoming = events
    .filter((e) => endsAt(e) >= now)
    .sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
  const past = events
    .filter((e) => endsAt(e) < now)
    .sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
  return { upcoming, past };
}

export async function getResearch() {
  const items = await getCollection('research', isPublished);
  return items.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      (b.data.year ?? 0) - (a.data.year ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** People grouped in the order of PEOPLE_GROUPS, each group sorted by `order` then name. */
export async function getPeopleByGroup() {
  const people = await getCollection('people');
  return (Object.keys(PEOPLE_GROUPS) as (keyof typeof PEOPLE_GROUPS)[])
    .map((group) => ({
      group,
      label: PEOPLE_GROUPS[group],
      people: people
        .filter((p) => p.data.group === group)
        .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name)),
    }))
    .filter((g) => g.people.length > 0);
}
