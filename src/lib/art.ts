import type { ImageMetadata } from 'astro';

// A poster is either paper (light) or ink (dark); its art is drawn for one of the two.
export type Tone = 'light' | 'dark';

// Editorial art lives in src/assets/art as <name>.webp, prepared by scripts/art.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/art/*.webp', {
  eager: true,
});

// A missing file is not an error: the page falls back to its drawn cover until the art exists.
export function artFor(name: string | undefined): ImageMetadata | undefined {
  if (!name) return undefined;
  return files[`../assets/art/${name}.webp`]?.default;
}
