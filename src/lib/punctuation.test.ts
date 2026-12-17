import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { punctuate } from './punctuation.ts';

describe('punctuate', () => {
  it('splits the mark a title already ends with', () => {
    assert.deepEqual(punctuate('projetos.'), { body: 'projetos', mark: '.' });
    assert.deepEqual(punctuate('por quê?'), { body: 'por quê', mark: '?' });
  });

  it('leaves a title without a final mark as written', () => {
    assert.deepEqual(punctuate('tech digest'), { body: 'tech digest', mark: undefined });
  });

  it('ignores punctuation in the middle of a title', () => {
    assert.deepEqual(punctuate('terceirizei o código, não a responsabilidade'), {
      body: 'terceirizei o código, não a responsabilidade',
      mark: undefined,
    });
  });
});
