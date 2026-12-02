import { localizedPath, type Locale } from './locale.ts';
import { LINKS_URL, SITE_URL } from './site.ts';

export const TITLE_SUFFIX = ' | João Coelho';

export const HOME_TITLE = {
  en: 'João Coelho — Software Engineer & AI',
  'pt-BR': 'João Coelho — Engenheiro de Software e IA',
} as const;

export const HOME_DESCRIPTION = {
  en: 'João Coelho is a senior software engineer based in Porto Alegre, Brazil, writing about software engineering, AI agents and building digital products.',
  'pt-BR':
    'João Coelho é engenheiro de software em Porto Alegre. Escreve sobre engenharia de software, inteligência artificial e desenvolvimento de produtos digitais.',
} as const;

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path}`;
}

export type Alternate = { hreflang: string; href: string };

export function languageAlternates(path: string): Alternate[] {
  return [
    { hreflang: 'pt-BR', href: absoluteUrl(localizedPath(path, 'pt-BR')) },
    { hreflang: 'en-US', href: absoluteUrl(localizedPath(path, 'en')) },
    { hreflang: 'x-default', href: absoluteUrl(localizedPath(path, 'pt-BR')) },
  ];
}

export function linksUrl(locale: Locale): string {
  return locale === 'en' ? `${LINKS_URL}/en` : LINKS_URL;
}

// The links page answers on two hosts; search engines are pointed at the short one.
export function linksAlternates(): Alternate[] {
  return [
    { hreflang: 'pt-BR', href: linksUrl('pt-BR') },
    { hreflang: 'en-US', href: linksUrl('en') },
    { hreflang: 'x-default', href: linksUrl('pt-BR') },
  ];
}

// Posts are dated by day. Search engines want a full timestamp with an offset, so the day is
// pinned to its start in Brasília, where the posts are written.
export function publishedAt(date: string): string {
  return `${date}T00:00:00-03:00`;
}

export function pageTitle(title: string): string {
  return title.toLowerCase().includes('joão coelho') ? title : `${title}${TITLE_SUFFIX}`;
}

export function ogLocale(locale: Locale): { locale: string; alternate: string } {
  return locale === 'pt-BR'
    ? { locale: 'pt_BR', alternate: 'en_US' }
    : { locale: 'en_US', alternate: 'pt_BR' };
}
