import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { projects } from '../data/projects.ts';
import { projectJsonLd, projectsJsonLd } from './project-schema.ts';

const bySlug = (slug: string) => {
  const project = projects.find((candidate) => candidate.slug === slug);
  assert.ok(project, `no project called ${slug}`);
  return project;
};

describe('projectJsonLd', () => {
  it('describes the iphone apps as mobile applications', () => {
    const app = projectJsonLd(bySlug('alturo'), 'en');
    assert.equal(app['@type'], 'MobileApplication');
    assert.equal(app.operatingSystem, 'iOS');
    assert.equal(app.url, 'https://usealturo.app');
  });

  it('describes the digest as a web application', () => {
    assert.equal(projectJsonLd(bySlug('tech-digest'), 'en')['@type'], 'WebApplication');
  });

  it('credits the person as the creator', () => {
    const app = projectJsonLd(bySlug('porque'), 'pt-BR');
    assert.deepEqual(app.author, { '@id': 'https://www.joaoac.com/#person' });
    assert.deepEqual(app.creator, app.author);
  });

  it('keeps one identifier across languages and links the case study of each', () => {
    const english = projectJsonLd(bySlug('porque'), 'en');
    const portuguese = projectJsonLd(bySlug('porque'), 'pt-BR');
    assert.equal(english['@id'], portuguese['@id']);
    assert.equal(english.mainEntityOfPage, 'https://www.joaoac.com/en/projects/porque');
    assert.equal(portuguese.mainEntityOfPage, 'https://www.joaoac.com/projects/porque');
  });

  it('leaves out the address of a product that is not open yet', () => {
    const game = projectJsonLd(bySlug('dono-da-pista'), 'pt-BR');
    assert.ok(!('url' in game));
    assert.equal(game.mainEntityOfPage, 'https://www.joaoac.com/projects/dono-da-pista');
  });

  it('never states a price, a rating or availability', () => {
    for (const project of projects) {
      const keys = Object.keys(projectJsonLd(project, 'en'));
      for (const invented of ['offers', 'aggregateRating', 'review', 'datePublished']) {
        assert.ok(!keys.includes(invented), `${project.slug} states ${invented}`);
      }
    }
  });
});

describe('projectsJsonLd', () => {
  it('lists every project', () => {
    assert.equal(projectsJsonLd(projects, 'en')['@graph'].length, projects.length);
  });
});
