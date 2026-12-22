import { describe, expect, it } from 'vitest';
import type { Site } from '@mtk/site-schema';
import { jsonLdText, pageSeo, robotsTxt } from './index.ts';

const base = { brand: 'Example', title: 'Example home page', description: 'Text', origin: 'https://example.com', phone: { display: '', e164: '+12127365000' } };
const demo = { ...base, kind: 'demo', indexable: false } as Site;
const client = { ...base, kind: 'client', indexable: true, verification: { verifiedBy: 'QA', verifiedOn: '2026-12-22', permissionForPhotos: true } } as Site;

describe('page SEO', () => {
  it('keeps demos out of search with no business data', () => {
    expect(pageSeo(demo, { path: '/' })).toMatchObject({ robots: 'noindex, nofollow', jsonLd: [] });
    expect(pageSeo({ ...demo, indexable: true } as Site, { path: '/' }).robots).toBe('noindex, nofollow');
  });
  it('indexes a verified client and respects a page that opts out', () => {
    expect(pageSeo(client, { path: '/about/', title: 'About' })).toMatchObject({
      title: 'About | Example',
      canonical: 'https://example.com/about/',
      robots: 'index, follow',
    });
    expect(pageSeo(client, { path: '/thanks/', noindex: true })).toMatchObject({ robots: 'noindex, nofollow', jsonLd: [] });
  });
  it('lets crawlers read the noindex rule and lists no demo sitemap', () => {
    expect(robotsTxt(demo)).not.toMatch(/Disallow|Sitemap/);
    expect(robotsTxt(client)).toContain('https://example.com/sitemap-index.xml');
  });
  it('cannot be broken out of a script tag', () => {
    expect(jsonLdText({ name: '</script><b>' })).not.toContain('</script>');
  });
});
