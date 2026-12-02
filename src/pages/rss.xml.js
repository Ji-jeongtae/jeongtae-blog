import rss from '@astrojs/rss';
import { getWork, getNotes, SITE } from '../lib';

export async function GET(context) {
  const work = (await getWork()).map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/posts/${p.id}/` }));
  const notes = (await getNotes()).map((n) => ({ title: n.data.title, description: n.data.description ?? '', pubDate: n.data.pubDate, link: `/notes/${n.id}/` }));
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: [...work, ...notes].sort((a, b) => b.pubDate - a.pubDate),
  });
}
