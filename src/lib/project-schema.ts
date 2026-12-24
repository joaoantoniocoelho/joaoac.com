import type { Project } from '../data/projects.ts';
import { localizedPath, type Locale } from './locale.ts';
import { PERSON_ID } from './person.ts';
import { SITE_URL } from './site.ts';

const LANGUAGE_TAG: Record<Locale, string> = { en: 'en-US', 'pt-BR': 'pt-BR' };

export function caseStudyPath(slug: string): string {
  return `/projects/${slug}`;
}

// The same identifier in both languages: each product is one thing, described twice.
export function projectId(slug: string): string {
  return `${SITE_URL}/projects#${slug}`;
}

// No price, rating or availability on purpose: most of the products are not released, and those fields
// would have to be invented.
export function projectJsonLd(project: Project, locale: Locale) {
  return {
    '@type': project.kind === 'ios' ? 'MobileApplication' : 'WebApplication',
    '@id': projectId(project.slug),
    name: project.name,
    description: project.oneLiner[locale],
    // An address that is not open yet is left out, so search engines are not sent there.
    ...(project.closed ? {} : { url: project.url }),
    operatingSystem: project.kind === 'ios' ? 'iOS' : 'Any',
    inLanguage: LANGUAGE_TAG[locale],
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    mainEntityOfPage: `${SITE_URL}${localizedPath(caseStudyPath(project.slug), locale)}`,
  };
}

export function projectsJsonLd(projects: readonly Project[], locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': projects.map((project) => projectJsonLd(project, locale)),
  };
}
