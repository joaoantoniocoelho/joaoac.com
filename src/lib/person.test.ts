import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PERSON_ID, authorJsonLd, personJsonLd, profilePageJsonLd, profileUrl } from './person.ts';

describe('personJsonLd', () => {
  const person = personJsonLd();

  it('uses the public name, with the handle and the full name as aliases', () => {
    assert.equal(person.name, 'João Coelho');
    assert.deepEqual(person.alternateName, ['joaoac_dev', 'João Antonio Stoll Coelho']);
  });

  it('keeps one stable identifier on the canonical host', () => {
    assert.equal(person['@id'], 'https://www.joaoac.com/#person');
    assert.equal(PERSON_ID, person['@id']);
  });

  it('lists every official profile, and only profiles of the person', () => {
    assert.deepEqual(person.sameAs, [
      'https://x.com/joaoac_dev',
      'https://instagram.com/joaoac_dev',
      'https://linkedin.com/in/joaoac',
      'https://github.com/joaoantoniocoelho',
      'https://www.youtube.com/@joaoac_dev',
      'https://www.tiktok.com/@joaoac_dev',
    ]);
  });

  it('says what the person works with', () => {
    assert.ok(person.knowsAbout.includes('Artificial Intelligence'));
    assert.equal(person.worksFor.name, 'ADP');
  });
});

describe('profileUrl', () => {
  it('points at the profile page of each language', () => {
    assert.equal(profileUrl('pt-BR'), 'https://www.joaoac.com/experiences');
    assert.equal(profileUrl('en'), 'https://www.joaoac.com/en/experiences');
  });
});

describe('authorJsonLd', () => {
  it('refers to the same person and links the profile page', () => {
    assert.deepEqual(authorJsonLd('en'), {
      '@type': 'Person',
      '@id': 'https://www.joaoac.com/#person',
      name: 'João Coelho',
      url: 'https://www.joaoac.com/en/experiences',
    });
  });
});

describe('profilePageJsonLd', () => {
  const page = profilePageJsonLd('pt-BR');

  it('describes the profile page in its own language', () => {
    assert.equal(page['@type'], 'ProfilePage');
    assert.equal(page.url, 'https://www.joaoac.com/experiences');
    assert.equal(page.inLanguage, 'pt-BR');
  });

  it('has the person as its main entity', () => {
    assert.equal(page.mainEntity['@id'], PERSON_ID);
    assert.equal(page.mainEntity.name, 'João Coelho');
  });
});
