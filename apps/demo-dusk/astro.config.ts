import tailwindcss from '@tailwindcss/vite';
import { securityHeaders, sitemap } from '@mtk/seo/astro';
import { defineConfig } from 'astro/config';
import { site } from './src/site.ts';

export default defineConfig({
  site: site.origin,
  output: 'static',
  trailingSlash: 'always',
  // About 25 KB of CSS per page: inline it so the first paint waits for no extra request.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap(site.origin), securityHeaders()],
  vite: { plugins: [tailwindcss()] },
});
