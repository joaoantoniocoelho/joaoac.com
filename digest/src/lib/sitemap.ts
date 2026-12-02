import { archivePath, editionPath, homePath, siteOrigin } from './digest-routes.ts';
import { loadEditionPage, type Fetcher } from './editions.ts';

const LOCALES = ['en', 'pt-BR'] as const;
// Far above what the archive holds; only stops a broken API from paging forever.
const MAX_PAGES = 200;

// Newest first, as the API returns them. Stops at the first page that fails, so the sitemap
// still lists what it could read.
export async function loadEditionDates(apiUrl: string, fetcher?: Fetcher): Promise<string[]> {
  const dates: string[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const loaded = await loadEditionPage(apiUrl, page, fetcher);
    if (!loaded.ok) break;
    dates.push(...loaded.value.editions.map((edition) => edition.date));
    if (!loaded.value.has_more) break;
  }
  return dates;
}

export function sitemapXml(dates: readonly string[]): string {
  const pages = LOCALES.flatMap((locale) => [homePath(locale), archivePath(locale)]);
  const editions = dates.flatMap((date) =>
    LOCALES.map((locale) => ({ path: editionPath(locale, date), date })),
  );
  const urls = [
    ...pages.map((path) => `  <url><loc>${siteOrigin}${path === '/' ? '' : path}</loc></url>`),
    ...editions.map(
      ({ path, date }) => `  <url><loc>${siteOrigin}${path}</loc><lastmod>${date}</lastmod></url>`,
    ),
  ];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}
