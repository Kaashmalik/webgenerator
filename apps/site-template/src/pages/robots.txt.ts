import type { APIRoute } from 'astro';
import { robotsTxt } from '@mtk/seo';
import { site } from '../site.ts';

export const GET: APIRoute = () => new Response(robotsTxt(site), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
