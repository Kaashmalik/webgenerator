import type { APIRoute } from 'astro';
import { posts } from '../../content/posts.ts';
import { site } from '../../site.ts';

const xml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const url = (path: string) => new URL(path, site.origin).href;

export const GET: APIRoute = () => {
  const items = posts.map(
    (post) => `    <item>
      <title>${xml(post.title)}</title>
      <link>${url(`/blog/${post.id}/`)}</link>
      <guid>${url(`/blog/${post.id}/`)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${xml(post.lead)}</description>
    </item>`,
  );
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(site.brand)} blog</title>
    <link>${url('/blog/')}</link>
    <description>Home repair posts for North Texas from Tally Home Repair</description>
    <language>en-us</language>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
