import { localizedPath } from './locale.ts';
import { PROFILE_PATH } from './person.ts';
import { LINKS_URL, SITE_AUTHOR, SITE_AUTHOR_FULL_NAME, SITE_HANDLE, SITE_URL } from './site.ts';

type Entry = { title: string; description: string; url: string };
export type LlmsInput = {
  posts: readonly { slug: string; title: string; description: string }[];
  // `url` is missing while the product is not open to the public.
  projects: readonly {
    slug: string;
    name: string;
    url?: string | undefined;
    summary: string;
  }[];
  profiles: readonly string[];
  contactEmail: string;
};

const link = ({ title, description, url }: Entry) => `- [${title}](${url}): ${description}`;
const page = (path: string) => `${SITE_URL}${localizedPath(path, 'en')}`;

// A plain-text summary of the site for language models, following the llms.txt convention.
// English, because that is what the convention's readers expect; each page also exists in Portuguese.
export function llmsTxt({ posts, projects, profiles, contactEmail }: LlmsInput): string {
  const sections = [
    `# ${SITE_AUTHOR}`,
    `> ${SITE_AUTHOR} (${SITE_AUTHOR_FULL_NAME}, online as ${SITE_HANDLE}) is a senior software engineer at ADP, based in Porto Alegre, Brazil. He works on software systems and AI agents, writes about software engineering and AI, and builds his own products.`,
    [
      `This is his personal site. Every page exists in Portuguese at ${SITE_URL} and in English under ${SITE_URL}/en.`,
      'He holds a degree in software engineering from PUCRS and is pursuing an MBA in data science, AI and analytics at USP/Esalq.',
    ].join(' '),
    '## About',
    [
      link({
        title: 'Profile',
        description: 'who he is, where he has worked and what he studied',
        url: page(PROFILE_PATH),
      }),
      link({
        title: 'Links',
        description: 'every place to find him, on one page',
        url: `${LINKS_URL}/en`,
      }),
    ].join('\n'),
    '## Products',
    [
      link({
        title: 'Projects',
        description: 'the products he created, with the decisions behind each one',
        url: page('/projects'),
      }),
      ...projects.flatMap((project) => [
        project.url
          ? link({ title: project.name, description: project.summary, url: project.url })
          : `- ${project.name} (coming soon): ${project.summary}`,
        link({
          title: `${project.name}: how it was built`,
          description: 'case study written by him',
          url: page(`/projects/${project.slug}`),
        }),
      ]),
    ].join('\n'),
    '## Writing',
    [
      link({ title: 'Blog', description: 'all posts', url: page('/blog') }),
      ...posts.map((post) =>
        link({
          title: post.title,
          description: post.description,
          url: page(`/blog/${post.slug}`),
        }),
      ),
    ].join('\n'),
    '## Profiles and contact',
    [...profiles.map((url) => `- ${url}`), `- ${contactEmail}`].join('\n'),
  ];
  return `${sections.join('\n\n')}\n`;
}
