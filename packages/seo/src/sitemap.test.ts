import { describe, expect, it } from 'vitest';
import { isIndexable, sitemapXml } from './sitemap.ts';

describe('sitemap', () => {
  it('lists only pages whose robots tag allows indexing', () => {
    expect(isIndexable('<meta name="robots" content="index, follow" />')).toBe(true);
    expect(isIndexable('<meta name="robots" content="noindex, nofollow" />')).toBe(false);
    expect(isIndexable('<p>no tag</p>')).toBe(false);
  });
  it('writes nothing when no page may be indexed, so a demo has no sitemap', () => {
    expect(sitemapXml('https://example.com', [])).toBeNull();
  });
  it('writes sorted, unique, absolute and escaped addresses', () => {
    const xml = sitemapXml('https://example.com', ['/services/', '/', '/services/', '/a&b/'])!;
    expect(xml.match(/<loc>/g)).toHaveLength(3);
    expect(xml).toContain('<loc>https://example.com/</loc>');
    expect(xml).toContain('<loc>https://example.com/a&amp;b/</loc>');
    expect(xml.indexOf('example.com/</loc>')).toBeLessThan(xml.indexOf('/services/</loc>'));
  });
});
