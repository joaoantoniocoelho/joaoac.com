import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/site.ts';

const PATHS = ['/', '/privacidade', '/suporte'];

export const GET: APIRoute = () => {
  const urls = PATHS.map((path) => `  <url><loc>${new URL(path, SITE_URL).href}</loc></url>`);
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
