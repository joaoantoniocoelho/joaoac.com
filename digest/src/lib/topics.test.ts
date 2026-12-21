import assert from 'node:assert/strict';
import { it } from 'node:test';
import { topicLabel } from './topics.ts';

it('localizes topic lists while preserving unknown labels and English editions', () => {
  const value = 'AI agents · Developer tools · PostgreSQL';
  assert.equal(topicLabel(value, 'pt-BR'), 'agentes de IA · ferramentas para devs · PostgreSQL');
  assert.equal(topicLabel(value, 'en'), value);
  assert.equal(topicLabel('constructor', 'pt-BR'), 'constructor');
});
