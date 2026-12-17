#!/usr/bin/env node
// Prepares a piece of editorial art for the site: node scripts/art.mjs <image> <name> <light|dark>
// The art is a black-and-white collage on a plain background (see docs/art-direction.md). Posters
// blend it into their own background, which only works when that background is pure white (light)
// or pure black (dark), so the levels are pushed to the end of the scale before saving.
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

const [input, name, tone] = process.argv.slice(2);
if (!input || !name || !['light', 'dark'].includes(tone)) {
  process.stderr.write('usage: node scripts/art.mjs <image> <name> <light|dark>\n');
  process.exit(1);
}

const MAX_SIDE = 1600;
// Anything lighter than this becomes white on light art; anything darker than BLACK_POINT becomes black on dark art.
const WHITE_POINT = 236;
const BLACK_POINT = 20;
const gain = tone === 'light' ? 255 / WHITE_POINT : 255 / (255 - BLACK_POINT);
const offset = tone === 'light' ? 0 : -BLACK_POINT * gain;

const output = path.join(import.meta.dirname, '..', 'src', 'assets', 'art', `${name}.webp`);
const info = await sharp(input)
  .flatten({ background: tone === 'light' ? '#ffffff' : '#000000' })
  .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
  .linear(gain, offset)
  .webp({ quality: 86 })
  .toFile(output);

process.stdout.write(
  `${path.relative(process.cwd(), output)} ${info.width}x${info.height} (${tone})\n`,
);
