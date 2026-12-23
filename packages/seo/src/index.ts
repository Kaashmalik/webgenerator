import type { Site } from '@mtk/site-schema';

export type PageSeo = { title: string; description: string; canonical: string; robots: string; jsonLd: Record<string, unknown>[] };

export type Crumb = { name: string; path: string };

/** The trail from the home page to this one, for search results. The home page comes first, added here. */
export const breadcrumbLd = (site: Site, crumbs: readonly Crumb[]): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: site.brand, path: '/' }, ...crumbs].map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: new URL(crumb.path, site.origin).href,
  })),
});

/** What a page is about, for search results: one service the business offers, or an article it wrote. */
export type About =
  | { type: 'service'; name: string; description: string }
  | { type: 'article'; headline: string; description: string; /** ISO days. */ published?: string; author?: string };

/** Points at the business block by its id, so the page never repeats or contradicts it. */
export function aboutLd(site: Site, path: string, about: About): Record<string, unknown> {
  const business = { '@id': `${site.origin}/#business` };
  const url = new URL(path, site.origin).href;
  if (about.type === 'service')
    return { '@context': 'https://schema.org', '@type': 'Service', name: about.name, description: about.description, url, provider: business };
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: about.headline,
    description: about.description,
    mainEntityOfPage: url,
    image: new URL('/og.jpg', site.origin).href,
    ...(about.published && { datePublished: about.published }),
    author: about.author ? { '@type': 'Person', name: about.author } : business,
    publisher: business,
  };
}

/** Demos are always noindex, whatever a page asks for. */
export function pageSeo(
  site: Site,
  page: { path: string; title?: string; description?: string; noindex?: boolean; crumbs?: readonly Crumb[]; about?: About },
): PageSeo {
  const title = page.title ? `${page.title} | ${site.brand}` : site.title;
  const blocked = site.kind === 'demo' || !site.indexable || page.noindex === true;
  const canonical = new URL(page.path, site.origin).href;
  // Structured data is only for pages search engines may show, and states facts about a real, verified business, so a demo has none.
  const verified = !blocked && Boolean(site.verification);
  const business = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${site.origin}/#business`,
    name: site.brand,
    url: site.origin,
    telephone: site.phone.e164,
  };
  return {
    title,
    description: page.description ?? site.description,
    canonical,
    robots: blocked ? 'noindex, nofollow' : 'index, follow',
    jsonLd: verified
      ? [business, ...(page.crumbs?.length ? [breadcrumbLd(site, page.crumbs)] : []), ...(page.about ? [aboutLd(site, page.path, page.about)] : [])]
      : [],
  };
}

/** Safe inside a script tag: "</script>" in a value cannot end it. */
export const jsonLdText = (data: unknown): string => JSON.stringify(data).replace(/</g, '\\u003c');

/** Crawling stays allowed on demos: a blocked crawler could never see the noindex rule. */
export function robotsTxt(site: Site): string {
  return `User-agent: *\nAllow: /\n${site.kind === 'client' && site.indexable ? `\nSitemap: ${site.origin}/sitemap.xml\n` : ''}`;
}
