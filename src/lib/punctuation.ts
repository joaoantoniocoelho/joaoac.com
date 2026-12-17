// The identity's signature: a title ends in a punctuation mark set in the accent color.
// A title that already ends in one keeps it; any other gets a period drawn by CSS, so its text stays as written.
const TERMINAL_MARK = /[.?!]$/;

export type PunctuatedTitle = { body: string; mark: string | undefined };

export function punctuate(title: string): PunctuatedTitle {
  const trimmed = title.trimEnd();
  if (!TERMINAL_MARK.test(trimmed)) return { body: trimmed, mark: undefined };
  return { body: trimmed.slice(0, -1), mark: trimmed.slice(-1) };
}
