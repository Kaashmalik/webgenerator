import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { site } from './src/site.ts';

export default defineConfig({
  site: site.origin,
  output: 'static',
  outDir: process.env['LEAD_LAB'] === '1' ? './.lab-dist' : './dist',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
