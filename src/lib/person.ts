import { localizedPath, type Locale } from './locale.ts';
import {
  CONTACT_EMAIL,
  SITE_AUTHOR,
  SITE_AUTHOR_FULL_NAME,
  SITE_HANDLE,
  SITE_URL,
} from './site.ts';
import { SOCIALS } from './socials.ts';

// One identifier for the person everywhere, so search engines merge every mention into one entity.
export const PERSON_ID = `${SITE_URL}/#person`;
// Unprefixed path of the page that describes the person; bylines and author markup point here.
export const PROFILE_PATH = '/experiences';

const LANGUAGE_TAG: Record<Locale, string> = { en: 'en-US', 'pt-BR': 'pt-BR' };

export function profileUrl(locale: Locale): string {
  return `${SITE_URL}${localizedPath(PROFILE_PATH, locale)}`;
}

export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_AUTHOR,
    alternateName: [SITE_HANDLE, SITE_AUTHOR_FULL_NAME],
    jobTitle: 'Senior Software Engineer',
    worksFor: { '@type': 'Organization', name: 'ADP' },
    url: SITE_URL,
    image: `${SITE_URL}/avatar.png`,
    email: CONTACT_EMAIL,
    sameAs: SOCIALS.map((social) => social.href),
    // Only the finished degree: the MBA is still in progress, and alumniOf would overstate it.
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'PUCRS' },
    knowsAbout: [
      'Software Engineering',
      'Artificial Intelligence',
      'AI Agents',
      'Distributed Systems',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Porto Alegre',
      addressRegion: 'RS',
      addressCountry: 'BR',
    },
  };
}

export function authorJsonLd(locale: Locale) {
  return { '@type': 'Person', '@id': PERSON_ID, name: SITE_AUTHOR, url: profileUrl(locale) };
}

export function profilePageJsonLd(locale: Locale) {
  const url = profileUrl(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    inLanguage: LANGUAGE_TAG[locale],
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: personJsonLd(),
  };
}
