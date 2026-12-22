import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { isIndexable, sitemapXml } from './sitemap.ts';

/**
 * Writes sitemap.xml after the build, from the finished pages, listing only those whose robots tag allows indexing.
 * A demo is noindex everywhere, so it gets no sitemap. robots.txt names this file only for an indexable client site.
 */
export function sitemap(origin: string): AstroIntegration {
  return {
    name: 'mtk-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        const indexable: string[] = [];
        for (const { pathname } of pages) {
          const file = new URL(`${pathname}${pathname === '' || pathname.endsWith('/') ? 'index.html' : ''}`, dir);
          const html = await readFile(file, 'utf8').catch(() => '');
          if (isIndexable(html)) indexable.push(`/${pathname}`);
        }
        const xml = sitemapXml(origin, indexable);
        if (!xml) return logger.info('no indexable pages, so no sitemap');
        await writeFile(fileURLToPath(new URL('sitemap.xml', dir)), xml);
        logger.info(`sitemap.xml lists ${indexable.length} pages`);
      },
    },
  };
}
