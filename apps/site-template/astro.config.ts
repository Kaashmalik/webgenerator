import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { securityHeaders, sitemap } from '@mtk/seo/astro';
import type { AstroIntegration } from 'astro';
import { defineConfig } from 'astro/config';
import { defineSiteFile } from './src/config.ts';

// One template, many sites. SITE names a folder in sites/; tools/site.mjs sets it.
const id = process.env['SITE'] ?? 'demo-appliance';
if (!/^[a-z0-9-]+$/.test(id)) throw new Error('SITE must be the name of a folder in sites/');
const folder = path.resolve(import.meta.dirname, '../../sites', id);
const file = path.join(folder, 'site.config.ts');
if (!existsSync(file)) throw new Error(`No site config at ${file}`);
const { site } = defineSiteFile(
  ((await import(/* @vite-ignore */ new URL(`file:///${file.replaceAll('\\', '/')}`).href)) as { default: Parameters<typeof defineSiteFile>[0] }).default,
);
if (site.id !== id) throw new Error(`Folder "${id}" holds the site "${site.id}". The names must match`);
const turnstile = 'https://challenges.cloudflare.com';

/** The font licenses, and Cloudflare's header rules. Only a client site's real build may be indexed. */
const headers: AstroIntegration = {
  name: 'mtk-headers',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const licenses = ['archivo', 'gabarito', 'jost'].map((font) =>
        readFile(new URL(`./node_modules/@fontsource-variable/${font}/LICENSE`, import.meta.url), 'utf8'),
      );
      await writeFile(fileURLToPath(new URL('font-license.txt', dir)), (await Promise.all(licenses)).join('\n\n'));
      const base = await readFile(new URL('./headers.txt', import.meta.url), 'utf8');
      await writeFile(fileURLToPath(new URL('_headers', dir)), site.indexable ? base : base.replace('/*\n', '/*\n  X-Robots-Tag: noindex, nofollow\n'));
    },
  },
};

export default defineConfig({
  site: site.origin,
  output: 'static',
  outDir: path.join(folder, 'dist'),
  publicDir: path.join(folder, 'public'),
  cacheDir: path.join(folder, '.astro'),
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [headers, sitemap(site.origin), securityHeaders(site.leads.turnstileSiteKey ? { 'script-src': [turnstile], 'frame-src': [turnstile] } : {})],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@site-config': file, '@site-photos': path.join(folder, 'src/assets/photos'), '@site-assets': path.join(folder, 'src/assets') } },
  },
});
