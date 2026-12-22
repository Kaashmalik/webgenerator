import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { contentSecurityPolicy, inlineScripts, withPolicy } from './csp.ts';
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

/**
 * Adds a Content Security Policy to the built `_headers` file (Cloudflare reads it). Inline scripts are allowed by the
 * SHA-256 of their exact text, worked out from the finished pages, so the policy always matches the build it ships with.
 */
export function securityHeaders(extra: Parameters<typeof contentSecurityPolicy>[1] = {}): AstroIntegration {
  return {
    name: 'mtk-security-headers',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hashes = new Set<string>();
        for (const file of await readdir(root, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          for (const script of inlineScripts(await readFile(`${root}/${file}`, 'utf8')))
            hashes.add(`sha256-${createHash('sha256').update(script).digest('base64')}`);
        }
        const target = `${root}/_headers`;
        const headers = await readFile(target, 'utf8').catch(() => '');
        await writeFile(target, withPolicy(headers, contentSecurityPolicy([...hashes], extra)));
        logger.info(`Content-Security-Policy allows ${hashes.size} inline scripts by hash`);
      },
    },
  };
}
