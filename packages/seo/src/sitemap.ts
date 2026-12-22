/** Sitemap rules, with no file access, so they can be tested. The build hook in astro.ts feeds them the built pages. */

/** True only when the page's own robots tag allows indexing. A page with no tag is left out: every page here sets one. */
export const isIndexable = (html: string): boolean => /<meta name="robots" content="index, follow"/.test(html);

const escapeXml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

/** A sitemap of absolute page addresses, sorted so the file only changes when the pages do. Null when no page may be indexed. */
export function sitemapXml(origin: string, paths: string[]): string | null {
  if (paths.length === 0) return null;
  const urls = [...new Set(paths)].sort().map((path) => `  <url><loc>${escapeXml(new URL(path, origin).href)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
