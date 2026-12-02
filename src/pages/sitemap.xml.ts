import type { APIRoute } from 'astro';
import { caseStudiesFor, postsFor } from '../lib/content.ts';
import { sitemapXml } from '../lib/feeds.ts';
import { caseStudyPath } from '../lib/project-schema.ts';
import { SITE_LAST_UPDATED, SITE_URL } from '../lib/site.ts';

// /links is left out: its address for search engines is me.joaoac.com.
const PAGES = ['/', '/experiences', '/projects', '/blog'];

export const GET: APIRoute = async () => {
  const posts = await postsFor('en');
  const studies = await caseStudiesFor('en');
  const xml = sitemapXml({
    siteUrl: SITE_URL,
    pages: PAGES,
    pagesUpdated: SITE_LAST_UPDATED,
    posts,
    dated: studies.map((study) => ({
      path: caseStudyPath(study.slug),
      lastModified: study.updated,
    })),
  });
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
