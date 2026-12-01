import type { Locale } from './locale.ts';

export type CaseStudyData = { title: string; description: string; updated: string };

export type CaseStudyEntry = { id: string; data: CaseStudyData };

export type LocalizedCaseStudy<Entry extends CaseStudyEntry> = CaseStudyData & {
  slug: string;
  entry: Entry;
};

const PORTUGUESE_SUFFIX = '.pt-BR';

// Files are named after the project they describe: `<slug>.mdx` in English and `<slug>.pt-BR.mdx`
// in Portuguese. A project without a translation shows the English text in both languages.
export function localizedCaseStudies<Entry extends CaseStudyEntry>(
  entries: readonly Entry[],
  locale: Locale,
): LocalizedCaseStudy<Entry>[] {
  const translations = new Map(
    entries
      .filter((entry) => entry.id.endsWith(PORTUGUESE_SUFFIX))
      .map((entry) => [entry.id.slice(0, -PORTUGUESE_SUFFIX.length), entry]),
  );

  return entries
    .filter((entry) => !entry.id.endsWith(PORTUGUESE_SUFFIX))
    .map((english) => {
      const entry = (locale === 'pt-BR' ? translations.get(english.id) : undefined) ?? english;
      return { ...entry.data, slug: english.id, entry };
    });
}
