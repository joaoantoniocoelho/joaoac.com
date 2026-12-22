import assert from 'node:assert/strict';
import { it } from 'node:test';
import { digestUrl } from './site.ts';

it('keeps newsletter attribution when switching between the Portuguese and English sites', () => {
  for (const ref of ['home', 'me']) {
    assert.equal(digestUrl('pt-BR', ref), `https://digest.joaoac.com/?ref=${ref}`);
    assert.equal(digestUrl('en', ref), `https://digest.joaoac.com/en?ref=${ref}`);
  }
  assert.equal(digestUrl('en', 'home', '/digest'), 'https://digest.joaoac.com/en/digest?ref=home');
  assert.equal(digestUrl('pt-BR', 'home', '/digest'), 'https://digest.joaoac.com/digest?ref=home');
});
