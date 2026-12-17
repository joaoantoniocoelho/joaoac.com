import type { Locale } from './locale.ts';

export type PostData = {
  title: string;
  description: string;
  date: string;
  updated?: string | undefined;
  tags: string[];
  draft: boolean;
  cover?: 'self-review' | 'overflowing-hours' | 'weighed-paths' | undefined;
  art?: string | undefined;
  tone?: 'light' | 'dark' | undefined;
};

export type PostEntry = { id: string; data: PostData };

export type LocalizedPost<Entry extends PostEntry> = Omit<PostData, 'tone'> & {
  tone: 'light' | 'dark';
  slug: string;
  topic: string;
  entry: Entry;
};

const PORTUGUESE_SUFFIX = '.pt-BR';
const DEFAULT_TOPIC = 'engineering';

function isTranslation(entry: PostEntry): boolean {
  return entry.id.endsWith(PORTUGUESE_SUFFIX);
}

// Translations reuse the English publication dates, draft flag, cover and art, so both languages stay in sync.
// A post without a tone of its own keeps the old rule: ai posts are dark, the others light.
function localize<Entry extends PostEntry>(
  english: Entry,
  translation: Entry | undefined,
): LocalizedPost<Entry> {
  const source = translation ?? english;
  const topic = source.data.tags[0] ?? DEFAULT_TOPIC;
  return {
    ...source.data,
    date: english.data.date,
    updated: english.data.updated,
    draft: english.data.draft,
    cover: english.data.cover,
    art: english.data.art,
    tone: english.data.tone ?? (topic === 'ai' ? 'dark' : 'light'),
    slug: english.id,
    topic,
    entry: source,
  };
}

export function localizedPosts<Entry extends PostEntry>(
  entries: readonly Entry[],
  locale: Locale,
  includeDrafts: boolean,
): LocalizedPost<Entry>[] {
  const translations = new Map(
    entries
      .filter(isTranslation)
      .map((entry) => [entry.id.slice(0, -PORTUGUESE_SUFFIX.length), entry]),
  );

  return entries
    .filter((entry) => !isTranslation(entry))
    .map((english) =>
      localize(english, locale === 'pt-BR' ? translations.get(english.id) : undefined),
    )
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPostDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'pt-BR' ? 'pt-BR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
    .format(new Date(`${date}T12:00:00Z`))
    .toLocaleLowerCase(locale);
}

// Every tag counts as a topic to filter by; a post's first tag stays its main topic.
export function topicsOf(posts: readonly { tags: readonly string[] }[]): string[] {
  return Array.from(new Set(posts.flatMap((post) => post.tags)));
}
