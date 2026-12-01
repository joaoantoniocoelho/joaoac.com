import { getCollection } from 'astro:content';
import { localizedCaseStudies } from './case-studies.ts';
import type { Locale } from './locale.ts';
import { localizedPosts } from './posts.ts';

export async function postsFor(locale: Locale) {
  return localizedPosts(await getCollection('posts'), locale, false);
}

export type SitePost = Awaited<ReturnType<typeof postsFor>>[number];

export async function caseStudiesFor(locale: Locale) {
  return localizedCaseStudies(await getCollection('caseStudies'), locale);
}

export type SiteCaseStudy = Awaited<ReturnType<typeof caseStudiesFor>>[number];
