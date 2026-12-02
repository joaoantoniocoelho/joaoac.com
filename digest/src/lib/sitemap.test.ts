import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { Fetcher } from './editions.ts';
import { loadEditionDates, sitemapXml } from './sitemap.ts';

const api = 'https://api.example.com';

function pagedApi(pages: Record<number, { dates: string[]; has_more: boolean }>): Fetcher {
  return (url) => {
    const page = Number(new URL(url).searchParams.get('page'));
    const found = pages[page];
    if (!found) return Promise.resolve(new Response('{}', { status: 500 }));
    const body = {
      editions: found.dates.map((date) => ({ date, article_count: 5 })),
      page,
      has_more: found.has_more,
    };
    return Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));
  };
}

describe('sitemap', () => {
  it('reads every archive page until the last one', async () => {
    const fetcher = pagedApi({
      1: { dates: ['2026-11-17', '2026-11-16'], has_more: true },
      2: { dates: ['2026-11-15'], has_more: false },
    });
    assert.deepEqual(await loadEditionDates(api, fetcher), [
      '2026-11-17',
      '2026-11-16',
      '2026-11-15',
    ]);
  });

  it('keeps what it read when a later page fails', async () => {
    const fetcher = pagedApi({ 1: { dates: ['2026-11-17'], has_more: true } });
    assert.deepEqual(await loadEditionDates(api, fetcher), ['2026-11-17']);
  });

  it('lists the home, the archive and each edition in both languages', () => {
    const xml = sitemapXml(['2026-11-17']);
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    assert.deepEqual(locs, [
      'https://digest.joaoac.com',
      'https://digest.joaoac.com/digest',
      'https://digest.joaoac.com/pt-BR',
      'https://digest.joaoac.com/pt-BR/digest',
      'https://digest.joaoac.com/digest/2026-11-17',
      'https://digest.joaoac.com/pt-BR/digest/2026-11-17',
    ]);
    assert.match(xml, /<lastmod>2026-11-17<\/lastmod>/);
  });
});
