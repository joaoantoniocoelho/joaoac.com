import type { APIRoute } from 'astro';
import { projects } from '../data/projects.ts';
import { postsFor } from '../lib/content.ts';
import { llmsTxt } from '../lib/llms.ts';
import { CONTACT_EMAIL } from '../lib/site.ts';
import { SOCIALS } from '../lib/socials.ts';

export const GET: APIRoute = async () => {
  const posts = await postsFor('en');
  const text = llmsTxt({
    posts,
    projects: projects.map((project) => ({
      slug: project.slug,
      name: project.name,
      url: project.closed ? undefined : project.url,
      summary: project.oneLiner.en,
    })),
    profiles: SOCIALS.map((social) => social.href),
    contactEmail: CONTACT_EMAIL,
  });
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
