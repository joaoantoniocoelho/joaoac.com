import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { edgeCacheHeaders } from '../lib/cache-headers.ts';
import { EDITIONS_TAG } from '../lib/revalidate.ts';
import { loadEditionDates, sitemapXml } from '../lib/sitemap.ts';

export const GET: APIRoute = async () => {
  const dates = await loadEditionDates(env.DIGEST_API_URL);
  return new Response(sitemapXml(dates), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      ...edgeCacheHeaders([EDITIONS_TAG]),
    },
  });
};
