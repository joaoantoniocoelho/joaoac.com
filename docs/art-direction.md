# art direction

the site reads like an independent tech magazine: black-and-white photomontage, heavy serif titles,
one orange accent. the approved reference is [`art-direction/reference.webp`](art-direction/reference.webp).
its six posters are examples of the style, not art to reuse.

## foundations

these do not change with the art direction:

- titles in fraunces at weight 900, text in ibm plex sans, everything in lowercase
- the palette in `src/styles/global.css`: paper `#f5f5f7`, ink `#000000`, text `#1d1d1f`, accent `#fca052`
- the accent punctuation: the last `.`, `?` or `!` of a title is orange. `Punct.astro` colors the
  mark a title already ends with and, with `add`, draws a period after a title that has none
- the site has one theme. contrast comes from alternating paper and ink posters, not from a dark mode

## the poster

`src/components/Poster.astro` is the one editorial surface. it carries a title in the real fonts
and a piece of art, on paper (`tone: light`) or ink (`tone: dark`), with a light grain on top.

| where                         | shape                              |
| ----------------------------- | ---------------------------------- |
| home, latest text             | wide, with description and link    |
| home, other texts             | landscape pair, the second flipped |
| blog listing, more texts      | portrait, every other one flipped  |
| article and case study header | wide, holds the `h1`               |
| projects page                 | the first wide, the rest portrait  |
| share images (`/og/...png`)   | 1200×630, same layout              |

rules of composition:

- no two neighbours look the same: alternate `flip` (art above or below the text) and let tone vary
- one subject per poster, large, allowed to touch or cross an edge
- text never sits on top of the art, and no text is baked into an image
- orange appears once in the art and once in the title's punctuation, nowhere else
- nothing decorative is clickable, and nothing clickable is only decorative

## the art

each text and each project has one piece of art, shared by both languages.

- a black-and-white analog photograph, or a collage of photographs, of physical objects
- one surreal move that states the thesis of the text as a metaphor
- one element in orange `#fca052`
- the subject isolated on a seamless background: pure white for `light`, pure black for `dark`
- film grain, halftone and torn paper are welcome on the subject, never on the background
- no text, letters, numbers, logos, frames or borders
- never: robots, glowing brains, neon, gradients, circuit-board backdrops, 3d renders, stock imagery

the background must be pure because the poster blends the art into its own background (multiply on
paper, screen on ink). a grey or textured background shows up as a rectangle.

to choose the metaphor, read the text and write its thesis in one sentence. then look for an
everyday object that fails, or is misused, in the same way. do not repeat an object already in use.

| art                     | for                                          | tone  | metaphor                                                                         |
| ----------------------- | -------------------------------------------- | ----- | -------------------------------------------------------------------------------- |
| `puppet-keyboard`       | i delegated the code, not the responsibility | light | a hand working an old keyboard with puppet strings, the strings in orange        |
| `watching-monitor`      | the agent shouldn't judge its own code       | dark  | a crt monitor whose screen is a human eye, the iris in orange                    |
| `overflowing-hourglass` | ai didn't give me more time                  | light | an hourglass whose lower bulb overflows, the sand in orange                      |
| `empty-typewriter`      | coding in the age of ai (draft)              | dark  | a typewriter typing by itself, the empty chair beside it, the sheet in orange    |
| `sorted-type`           | the art of clean code (draft)                | light | a tray of metal type in perfect order, one piece in orange                       |
| `wrong-key`             | this breach was preventable (draft)          | dark  | an open padlock with the key still hanging from it, the key in orange            |
| `sieve-clippings`       | tech digest                                  | dark  | a kitchen sieve full of newspaper clippings, one orange clipping falling through |
| `single-match`          | por quê?                                     | light | an open matchbox with a single match, its head in orange                         |
| `giraffe-books`         | alturo                                       | light | a stack of books with a giraffe's neck rising from it, an orange bookmark        |

## generating

one prompt generates the whole set. attach `art-direction/reference.webp` as the style reference
and keep only the lines for the images you need.

```text
create a series of editorial photomontages for an independent technology magazine. generate one
separate image per item in the list below, all in the same style as the attached reference.

style, for every image:
- black-and-white analog photography of real physical objects, cut out and assembled as a
  surreal collage. high contrast, visible film grain, slight halftone print texture on the objects
- exactly one element in flat orange (#fca052), described in each item. everything else is
  grayscale
- a single subject, centered, filling about 70% of the frame, with clean margin on all sides
- seamless, flat, empty background with no texture, shadow gradient, vignette or horizon:
  pure white (#ffffff) where the item says "white", pure black (#000000) where it says "black"
- absolutely no text, letters, numbers, logos, watermarks, frames or borders
- no robots, no glowing brains, no neon, no gradients, no circuit boards, no 3d render look
- square format, at least 1536×1536

images:
1. puppet-keyboard (white): a human hand seen from above holding an old mechanical keyboard
   by puppet strings tied to its keys. the strings are orange.
2. watching-monitor (black): an old crt computer monitor, three-quarter view, whose screen shows
   a close-up human eye looking at the viewer. the iris is orange.
3. overflowing-hourglass (white): an hourglass whose lower bulb is already full and spilling
   sand over its base, while more keeps falling. the sand is orange.
4. empty-typewriter (black): a vintage typewriter with its keys pressed down by no one, beside an
   empty wooden chair. the sheet of paper in the typewriter is orange.
5. sorted-type (white): a printer's tray of metal movable type, every piece in perfect rows,
   seen from above at an angle. one single piece of type is orange.
6. wrong-key (black): a heavy open padlock hanging from a broken chain, its key still in the
   lock. the key is orange.
7. sieve-clippings (black): a metal kitchen sieve full of crumpled newspaper clippings, with one
   small clipping falling through the mesh. the falling clipping is orange and blank.
8. single-match (white): an open matchbox, almost empty, with one single unlit match standing
   upright in front of it. the match head is orange.
9. giraffe-books (white): a tall stack of old hardcover books with a giraffe's neck and head
   rising out of the top book. a ribbon bookmark hanging from one book is orange.
```

## adding art

1. generate the image and save it anywhere outside the repository
2. `node scripts/art.mjs <image> <name> <light|dark>` cleans the background and writes
   `src/assets/art/<name>.webp`
3. point to it: `art` and `tone` in the frontmatter of the english post (the translation inherits
   them), or `art` and `tone` in `src/data/projects.ts`
4. `npm run build` and look at the poster on the home page, the page itself and its `/og/` image

while a piece of art does not exist, the poster shows the drawn cover (`PostCover.astro`,
`ProjectCover.astro`) in its place, so a text can ship before its art.

## inside a text

diagrams, screenshots and charts inform, so they stay as they are: flat, labelled in ibm plex sans,
in the palette, one version per language, with alt text. editorial art does not go in the middle
of a text to decorate it. if a section needs an image, it needs a diagram.
