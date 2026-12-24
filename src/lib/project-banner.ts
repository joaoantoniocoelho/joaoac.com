import type { ImageMetadata } from 'astro';

// A picture of the product itself, in its own colors: src/assets/projects/<slug>.webp.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.webp', {
  eager: true,
});

export function bannerFor(slug: string): ImageMetadata | undefined {
  return files[`../assets/projects/${slug}.webp`]?.default;
}
