import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { llmsTxt } from './llms.ts';

const text = llmsTxt({
  posts: [{ slug: 'first-post', title: 'first post', description: 'what it says.' }],
  projects: [
    {
      slug: 'tech-digest',
      name: 'tech digest',
      url: 'https://digest.joaoac.com',
      summary: 'links.',
    },
  ],
  profiles: ['https://linkedin.com/in/joaoac'],
  contactEmail: 'someone@example.com',
});

describe('llms.txt', () => {
  it('opens with the name and a one-paragraph summary', () => {
    const [heading, , summary] = text.split('\n');
    assert.equal(heading, '# João Coelho');
    assert.match(summary ?? '', /^> João Coelho \(João Antonio Stoll Coelho, online as joaoac\)/);
    assert.match(summary ?? '', /ADP.*Porto Alegre/);
  });

  it('links the profile, each product with its case study, and each post', () => {
    assert.match(text, /\[Profile\]\(https:\/\/www\.joaoac\.com\/en\/experiences\)/);
    assert.match(text, /\[tech digest\]\(https:\/\/digest\.joaoac\.com\): links\./);
    assert.match(text, /\(https:\/\/www\.joaoac\.com\/en\/projects\/tech-digest\)/);
    assert.match(
      text,
      /\[first post\]\(https:\/\/www\.joaoac\.com\/en\/blog\/first-post\): what it says\./,
    );
  });

  it('lists the profiles and the contact address', () => {
    assert.match(text, /^- https:\/\/linkedin\.com\/in\/joaoac$/m);
    assert.match(text, /^- someone@example\.com$/m);
  });

  it('names a product that is not open yet without linking its address', () => {
    const closed = { slug: 'game', name: 'game', summary: 'a game.' };
    const withClosed = llmsTxt({
      posts: [],
      projects: [closed],
      profiles: [],
      contactEmail: 'a@b.c',
    });
    assert.match(withClosed, /^- game \(coming soon\): a game\.$/m);
    assert.match(withClosed, /\/en\/projects\/game\)/);
  });
});
