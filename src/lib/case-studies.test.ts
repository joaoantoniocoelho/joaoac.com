import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { localizedCaseStudies } from './case-studies.ts';

const entry = (id: string, title: string) => ({
  id,
  data: { title, description: `about ${title}`, updated: '2026-12-01' },
});

const entries = [
  entry('alturo', 'reading'),
  entry('alturo.pt-BR', 'leitura'),
  entry('porque', 'questions'),
];

describe('localizedCaseStudies', () => {
  it('returns one study per project, under the project slug', () => {
    const studies = localizedCaseStudies(entries, 'en');
    assert.deepEqual(
      studies.map((study) => [study.slug, study.title]),
      [
        ['alturo', 'reading'],
        ['porque', 'questions'],
      ],
    );
  });

  it('uses the portuguese text when there is one', () => {
    const [alturo] = localizedCaseStudies(entries, 'pt-BR');
    assert.equal(alturo?.title, 'leitura');
    assert.equal(alturo.slug, 'alturo');
    assert.equal(alturo.entry.id, 'alturo.pt-BR');
  });

  it('falls back to english when a translation is missing', () => {
    const studies = localizedCaseStudies(entries, 'pt-BR');
    assert.equal(studies[1]?.title, 'questions');
  });
});
