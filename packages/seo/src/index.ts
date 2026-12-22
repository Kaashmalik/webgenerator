import type { Site } from '@mtk/site-schema';

export type PageSeo = { title: string; description: string; canonical: string; robots: string; jsonLd: Record<string, unknown>[] };

/** Demos are always noindex, whatever a page asks for. */
export function pageSeo(site: Site, page: { path: string; title?: string; description?: string; noindex?: boolean }): PageSeo {
  const title = page.title ? `${page.title} | ${site.brand}` : site.title;
  const blocked = site.kind === 'demo' || !site.indexable || page.noindex === true;
  const canonical = new URL(page.path, site.origin).href;
  return {
    title,
    description: page.description ?? site.description,
    canonical,
    robots: blocked ? 'noindex, nofollow' : 'index, follow',
    // Structured data states facts about a real business, so a demo or an unverified page has none.
    jsonLd:
      blocked || !site.verification
        ? []
        : [
            {
              '@context': 'https://schema.org',
              '@type': 'HomeAndConstructionBusiness',
              '@id': `${site.origin}/#business`,
              name: site.brand,
              url: site.origin,
              telephone: site.phone.e164,
            },
          ],
  };
}

/** Safe inside a script tag: "</script>" in a value cannot end it. */
export const jsonLdText = (data: unknown): string => JSON.stringify(data).replace(/</g, '\\u003c');

/** Crawling stays allowed on demos: a blocked crawler could never see the noindex rule. */
export function robotsTxt(site: Site): string {
  return `User-agent: *\nAllow: /\n${site.kind === 'client' && site.indexable ? `\nSitemap: ${site.origin}/sitemap-index.xml\n` : ''}`;
}
