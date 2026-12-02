export const SITE_URL = 'https://www.joaoac.com';
// Short address of the links page, which the site also serves at /links.
export const LINKS_URL = 'https://me.joaoac.com';
export const SITE_LAST_UPDATED = '2026-12-01';
export const SITE_NAME = 'joão coelho';
// The public name, the one search results and bylines should show; the full name is only an alias.
export const SITE_AUTHOR = 'João Coelho';
export const SITE_AUTHOR_FULL_NAME = 'João Antonio Stoll Coelho';
export const SITE_HANDLE = 'joaoac';
export const CONTACT_EMAIL = 'joao@joaoac.com';

// The digest has its own site; `ref` tells its analytics which part of this site sent the reader.
export function digestUrl(locale: 'en' | 'pt-BR', ref: string, path = ''): string {
  const prefix = locale === 'pt-BR' ? '/pt-BR' : '';
  return `https://digest.joaoac.com${prefix}${path || (prefix ? '' : '/')}?ref=${ref}`;
}
