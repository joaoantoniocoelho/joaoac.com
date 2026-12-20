import type { APIRoute, GetStaticPaths } from 'astro';
import { projects } from '../../data/projects.ts';
import { caseStudiesFor, postsFor } from '../../lib/content.ts';
import type { Locale } from '../../lib/locale.ts';
import { ogImagePath, renderPoster, SITE_OG_IMAGE, type OgPoster } from '../../lib/og-image.ts';
import { caseStudyPath } from '../../lib/project-schema.ts';
import { SITE_NAME } from '../../lib/site.ts';
import { topicLabel, ui } from '../../lib/ui.ts';

const LOCALES: Locale[] = ['pt-BR', 'en'];

// "/og/blog/post.png" is the route "blog/post".
const routeOf = (imagePath: string) => imagePath.replace(/^\/og\//, '').replace(/\.png$/, '');

export const getStaticPaths: GetStaticPaths = async () => {
  const pages: { params: { path: string }; props: { poster: OgPoster } }[] = [
    {
      params: { path: routeOf(SITE_OG_IMAGE) },
      props: {
        poster: {
          title: `${SITE_NAME}.`,
          tone: 'dark',
          photo: 'portrait-share.jpg',
          kicker: 'i build software and write about what i learn along the way.',
        },
      },
    },
  ];
  for (const locale of LOCALES) {
    for (const post of await postsFor(locale)) {
      const topics = post.tags.map((tag) => topicLabel(tag, locale)).join(' · ');
      pages.push({
        params: { path: routeOf(ogImagePath(`/blog/${post.slug}`, locale)) },
        props: {
          poster: {
            title: post.title,
            tone: post.tone,
            art: post.art,
            kicker: topics,
          },
        },
      });
    }
    for (const study of await caseStudiesFor(locale)) {
      const project = projects.find((candidate) => candidate.slug === study.slug);
      if (!project) continue;
      pages.push({
        params: { path: routeOf(ogImagePath(caseStudyPath(study.slug), locale)) },
        props: {
          poster: {
            title: project.name,
            tone: project.tone,
            art: project.art,
            kicker:
              project.status === 'live' ? ui[locale].projects.live : ui[locale].projects.comingSoon,
          },
        },
      });
    }
  }
  return pages;
};

export const GET: APIRoute<{ poster: OgPoster }> = async ({ props }) => {
  const png = await renderPoster(props.poster);
  return new Response(Buffer.from(png), { headers: { 'Content-Type': 'image/png' } });
};
