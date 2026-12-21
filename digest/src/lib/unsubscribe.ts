import type { Locale } from './copy.ts';

export const VALID_TOKEN = /^[A-Za-z0-9_-]{20,128}$/;

export type UnsubscribeOutcome = 'success' | 'invalid' | 'unavailable';

export function unsubscribeUrl(apiUrl: string, token: string): string {
  return `${apiUrl}/unsubscribe/${encodeURIComponent(token)}`;
}

export function unsubscribeOutcome(status: number): UnsubscribeOutcome {
  if (status === 200) return 'success';
  if (status === 404) return 'invalid';
  return 'unavailable';
}

// The unsubscribe link has no language prefix, so the page follows the reader's saved choice, defaulting to Brazilian Portuguese.
export function preferredLocale(saved: string | null): Locale {
  return saved === 'en' ? 'en' : 'pt-BR';
}
