import { withBase } from '../lib/url';
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { settings } from '../lib/settings';
import { getNews, getPosts } from '../lib/content';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  const news = await getNews();
  const items = [
    ...posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: withBase(`/blog/${post.id}/`),
      categories: post.data.type === 'announcement' ? ['Announcement', ...post.data.tags] : post.data.tags,
    })),
    ...news.map((item) => ({
      title: item.data.title,
      pubDate: item.data.date,
      description: item.data.summary,
      link: withBase(`/news/${item.id}/`),
      categories: ['News'],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
  return rss({
    title: `${settings.full_name} – News`,
    description: settings.description,
    site: new URL(withBase('/'), context.site).toString(),
    items,
  });
}
