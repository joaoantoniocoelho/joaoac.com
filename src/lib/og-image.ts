// Share images (Open Graph): the same poster as the site, drawn at build time with the real
// typefaces. A page with art gets its collage beside the title; one without is type alone.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';
import type { Tone } from './art.ts';
import { punctuate } from './punctuation.ts';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export type OgPoster = {
  title: string;
  tone: Tone;
  // Small line under the title: topics or a status.
  kicker?: string | undefined;
  // File name in src/assets/art, without extension.
  art?: string | undefined;
  // A picture in src/assets that fills the right side edge to edge, instead of art.
  photo?: string | undefined;
};

const PALETTE = {
  light: { background: '#f5f5f7', ink: '#1d1d1f', muted: '#6e6e73' },
  dark: { background: '#000000', ink: '#f5f5f7', muted: '#a1a1a6' },
} as const;
const ACCENT = '#fca052';
const MARGIN = 64;
const ART_BOX = { width: 520, height: OG_HEIGHT };

// Satori reads woff but not woff2, so the share images use the static cuts of the site's two families.
const FONT_FILES = [
  ['Fraunces', 900, '@fontsource/fraunces/files/fraunces-latin-900-normal.woff'],
  ['IBM Plex Sans', 500, '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff'],
  ['IBM Plex Sans', 600, '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff'],
] as const;

type Node = { type: string; props: Record<string, unknown> };

const element = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

let fonts:
  Promise<{ name: string; weight: 500 | 600 | 900; style: 'normal'; data: Buffer }[]> | undefined;

function loadFonts() {
  fonts ??= Promise.all(
    FONT_FILES.map(async ([name, weight, file]) => ({
      name,
      weight,
      style: 'normal' as const,
      data: await readFile(path.join(process.cwd(), 'node_modules', file)),
    })),
  );
  return fonts;
}

// Longer titles get smaller type so every title fills the poster without leaving it.
export function titleSize(title: string, hasArt: boolean): number {
  const steps = hasArt
    ? [
        [16, 104],
        [30, 84],
        [48, 68],
        [70, 56],
      ]
    : [
        [18, 136],
        [34, 112],
        [56, 92],
        [80, 72],
      ];
  return steps.find(([length = 0]) => title.length <= length)?.[1] ?? (hasArt ? 48 : 60);
}

type PlacedArt = { src: string; width: number; height: number };

async function placeArt(name: string, tone: Tone): Promise<PlacedArt | undefined> {
  const file = path.join(process.cwd(), 'src', 'assets', 'art', `${name}.webp`);
  const source = await readFile(file).catch(() => undefined);
  if (!source) return undefined;
  const resized = await sharp(source)
    .resize({ ...ART_BOX, fit: 'inside' })
    .png()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = resized.info;
  // The site blends light art into its paper; here the same multiply is done ahead of time.
  const blended =
    tone === 'light'
      ? await sharp({
          create: { width, height, channels: 3, background: PALETTE.light.background },
        })
          .composite([{ input: resized.data, blend: 'multiply' }])
          .png()
          .toBuffer()
      : resized.data;
  return { src: `data:image/png;base64,${blended.toString('base64')}`, width, height };
}

async function placePhoto(file: string): Promise<PlacedArt> {
  const side = OG_HEIGHT;
  const data = await sharp(path.join(process.cwd(), 'src', 'assets', file))
    .resize({ width: side, height: side, fit: 'cover' })
    .png()
    .toBuffer();
  return { src: `data:image/png;base64,${data.toString('base64')}`, width: side, height: side };
}

function titleNode(title: string, size: number, ink: string): Node {
  const { body, mark } = punctuate(title);
  const words = body.split(/\s+/);
  const last = words.pop() ?? '';
  const accent = element('span', { color: ACCENT }, mark ?? '.');
  return element(
    'div',
    {
      display: 'flex',
      flexWrap: 'wrap',
      columnGap: size * 0.2,
      fontFamily: 'Fraunces',
      fontWeight: 900,
      fontSize: size,
      lineHeight: 0.96,
      letterSpacing: size * -0.035,
      color: ink,
    },
    [
      ...words.map((word) => element('span', {}, word)),
      element('span', { display: 'flex' }, [last, accent]),
    ],
  );
}

export async function posterTree(poster: OgPoster): Promise<Node> {
  const palette = PALETTE[poster.tone];
  const photo = poster.photo ? await placePhoto(poster.photo) : undefined;
  const art = photo ?? (poster.art ? await placeArt(poster.art, poster.tone) : undefined);
  const artWidth = photo ? photo.width : ART_BOX.width;
  const small = { fontFamily: 'IBM Plex Sans', fontSize: 24, color: palette.muted };
  return element(
    'div',
    {
      display: 'flex',
      width: OG_WIDTH,
      height: OG_HEIGHT,
      backgroundColor: palette.background,
    },
    [
      element(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: (art ? OG_WIDTH - artWidth : OG_WIDTH) - MARGIN * 2,
          height: OG_HEIGHT - MARGIN * 2,
          margin: MARGIN,
        },
        [
          element('div', { display: 'flex', justifyContent: 'space-between', ...small }, [
            // The site's own image already has the name as its title.
            poster.photo
              ? element('span', { fontWeight: 500 }, 'joaoac.com')
              : element(
                  'div',
                  {
                    display: 'flex',
                    fontFamily: 'Fraunces',
                    fontWeight: 900,
                    fontSize: 34,
                    letterSpacing: -1,
                    color: palette.ink,
                  },
                  ['joão coelho', element('span', { color: ACCENT }, '.')],
                ),
            poster.photo ? '' : element('span', { fontWeight: 500 }, 'joaoac.com'),
          ]),
          titleNode(poster.title, titleSize(poster.title, Boolean(art)), palette.ink),
          element('div', { display: 'flex', fontWeight: 600, ...small }, poster.kicker ?? ''),
        ],
      ),
      art &&
        element(
          'div',
          {
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            width: artWidth,
            height: OG_HEIGHT,
          },
          { type: 'img', props: { src: art.src, width: art.width, height: art.height } },
        ),
    ],
  );
}

export async function renderPoster(poster: OgPoster): Promise<Uint8Array> {
  const svg = await satori(await posterTree(poster), {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: await loadFonts(),
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } }).render().asPng();
}

// Where the share image of a page lives: /blog/post -> /og/blog/post.png, in English /og/en/blog/post.png.
export function ogImagePath(pagePath: string, locale: 'en' | 'pt-BR'): string {
  const prefix = locale === 'en' ? '/og/en' : '/og';
  return `${prefix}${pagePath}.png`;
}

export const SITE_OG_IMAGE = '/og/site.png';
