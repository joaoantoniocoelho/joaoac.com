// Audits the built site in dist/, so it runs after `astro build` (see the build script).
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, it } from 'node:test';
import { SITE_URL } from '../src/lib/site.ts';

const DIST = join(import.meta.dirname, '..', 'dist');

type Page = { path: string; html: string; english: boolean; indexable: boolean };

function htmlFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

// dist/blog/post.html is served at /blog/post; dist/index.html at /.
function urlPath(file: string): string {
  const path = `/${relative(DIST, file)}`.replace(/\.html$/, '').replace(/\/index$/, '');
  return path === '' ? '/' : path;
}

const pages: Page[] = htmlFiles(DIST).map((file) => {
  const html = readFileSync(file, 'utf8');
  const path = urlPath(file);
  return {
    path,
    html,
    english: path === '/en' || path.startsWith('/en/'),
    indexable: !/<meta name="robots" content="[^"]*noindex/.test(html),
  };
});
const indexable = pages.filter((page) => page.indexable);

function first(html: string, pattern: RegExp): string | undefined {
  return pattern.exec(html)?.[1];
}

function all(html: string, pattern: RegExp): string[] {
  return Array.from(html.matchAll(pattern), (match) => match[1] ?? '');
}

function canonicalOf(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

function duplicates(values: readonly string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

function jsonLdBlocks(html: string): unknown[] {
  return all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map(
    (block): unknown => JSON.parse(block),
  );
}

function existsInDist(path: string): boolean {
  const clean = path.replace(/[?#].*$/, '');
  if (clean === '/' || clean === '') return true;
  return [clean, `${clean}.html`, join(clean, 'index.html')].some((candidate) =>
    existsSync(join(DIST, candidate)),
  );
}

describe('built pages', () => {
  it('found the build output', () => {
    assert.ok(pages.length > 10, `only ${String(pages.length)} pages in dist/`);
  });

  it('only the 404 pages are kept out of search', () => {
    const hidden = pages.filter((page) => !page.indexable).map((page) => page.path);
    assert.deepEqual(hidden.sort(), ['/404', '/en/404']);
  });

  it('every page has exactly one h1', () => {
    for (const page of pages) {
      assert.equal(all(page.html, /<h1[\s>]()/g).length, 1, page.path);
    }
  });

  it('every page has a title and a description', () => {
    for (const page of pages) {
      assert.ok(first(page.html, /<title>([^<]+)<\/title>/), `${page.path} has no title`);
      assert.ok(
        first(page.html, /<meta name="description" content="([^"]+)"/),
        `${page.path} has no description`,
      );
    }
  });

  it('titles and descriptions are unique within each language', () => {
    for (const english of [true, false]) {
      const group = indexable.filter((page) => page.english === english);
      const titles = group.map((page) => first(page.html, /<title>([^<]+)<\/title>/) ?? '');
      const descriptions = group.map(
        (page) => first(page.html, /<meta name="description" content="([^"]+)"/) ?? '',
      );
      assert.deepEqual(duplicates(titles), []);
      assert.deepEqual(duplicates(descriptions), []);
    }
  });

  it('every page is canonical at its own URL on the canonical host', () => {
    for (const page of indexable) {
      assert.equal(
        first(page.html, /<link rel="canonical" href="([^"]+)"/),
        canonicalOf(page.path),
        page.path,
      );
    }
  });

  it('every page names both languages and a default', () => {
    for (const page of indexable) {
      const unprefixed = page.path.replace(/^\/en(?=\/|$)/, '') || '/';
      const alternates = Object.fromEntries(
        Array.from(
          page.html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
          (match) => [match[1] ?? '', match[2] ?? ''],
        ),
      );
      assert.deepEqual(
        alternates,
        {
          'pt-BR': canonicalOf(unprefixed),
          'en-US': canonicalOf(unprefixed === '/' ? '/en' : `/en${unprefixed}`),
          'x-default': canonicalOf(unprefixed),
        },
        page.path,
      );
    }
  });

  it('the html language matches the URL', () => {
    for (const page of pages) {
      assert.equal(first(page.html, /<html lang="([^"]+)"/), page.english ? 'en' : 'pt-BR');
    }
  });

  // An empty alt counts: it is how a decorative image is hidden from screen readers.
  it('every image has an alt attribute', () => {
    for (const page of pages) {
      const missing = all(page.html, /(<img\b[^>]*>)/g).filter((tag) => !/\salt[\s=>]/.test(tag));
      assert.deepEqual(missing, [], page.path);
    }
  });

  it('every internal link leads to a page or file that exists', () => {
    for (const page of pages) {
      const broken = all(page.html, /<a\b[^>]*\shref="(\/[^"]*)"/g).filter(
        (href) => !href.startsWith('//') && !existsInDist(href),
      );
      assert.deepEqual(broken, [], page.path);
    }
  });

  it('structured data parses and names the person the same way everywhere', () => {
    for (const page of pages) {
      const blocks = jsonLdBlocks(page.html);
      assert.ok(blocks.length > 0, `${page.path} has no structured data`);
      assert.ok(
        page.html.includes(`"@id":"${SITE_URL}/#person","name":"João Coelho"`),
        `${page.path} does not name the person`,
      );
    }
  });
});

describe('sitemap', () => {
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const listed = all(sitemap, /<loc>([^<]+)<\/loc>/g);

  it('lists every indexable page, and nothing else', () => {
    const expected = indexable.map((page) => canonicalOf(page.path));
    assert.deepEqual([...listed].sort(), expected.sort());
  });
});

describe('redirects', () => {
  const redirects = readFileSync(join(DIST, '_redirects'), 'utf8');

  it('sends /about to the profile page in each language', () => {
    assert.match(redirects, /^\/about \/experiences 308$/m);
    assert.match(redirects, /^\/en\/about \/en\/experiences 308$/m);
  });

  it('never redirects to a page that does not exist', () => {
    const targets = all(redirects, /^\S+\s+(\/\S*)\s+\d+$/gm).filter(
      (target) => !target.includes(':splat'),
    );
    assert.deepEqual(
      targets.filter((target) => !existsInDist(target)),
      [],
    );
  });
});
