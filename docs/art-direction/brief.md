# brief: generate the art of joaoac.com

you are working in the repository of joaoac.com. generate every image listed below, in the style
of `docs/art-direction/reference.webp`, and put each one in place. read `docs/art-direction.md`
first: it explains the direction and the rules. the six posters in the reference are examples of
the style only. do not copy their subjects or their text.

## style, for every image

- black-and-white analog photography of real physical objects, cut out and assembled as a surreal
  collage. high contrast, visible film grain, slight halftone print texture on the objects
- exactly one element in flat orange `#fca052`, named in each item. everything else is grayscale
- a single subject, centered, filling about 70% of the frame, with clean margin on all sides
- a seamless, flat, empty background with no texture, shadow gradient, vignette or horizon: pure
  white `#ffffff` for `light`, pure black `#000000` for `dark`
- no text, letters, numbers, logos, watermarks, frames or borders
- no robots, glowing brains, neon, gradients, circuit boards or 3d render look
- square, at least 1536×1536, except when the item specifies a landscape format

## steps, for every image

1. generate it and save the original outside the repository
2. run `node scripts/art.mjs <original> <name> <light|dark>`. it writes `src/assets/art/<name>.webp`
3. look at the result. the background must have become a flat white or a flat black with no
   visible rectangle, there must be no text in it, and only one element may be orange. if not,
   generate it again

## covers

these are already wired: once `src/assets/art/<name>.webp` exists, the site uses it.

| name                    | tone  | image                                                                                                                                              |
| ----------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `puppet-keyboard`       | light | a human hand seen from above holding an old mechanical keyboard by puppet strings tied to its keys. the strings are orange                         |
| `watching-monitor`      | dark  | an old crt computer monitor, three-quarter view, whose screen shows a close-up human eye looking at the viewer. the iris is orange                 |
| `overflowing-hourglass` | light | an hourglass whose lower bulb is already full and spilling sand over its base, while more keeps falling. the sand is orange                        |
| `empty-typewriter`      | dark  | a vintage typewriter with its keys pressed down by no one, beside an empty wooden chair. the sheet of paper in it is orange                        |
| `sorted-type`           | light | a printer's tray of metal movable type in perfect rows, seen from above at an angle. one single piece of type is orange                            |
| `wrong-key`             | dark  | a heavy open padlock hanging from a broken chain, its key still in the lock. the key is orange                                                     |
| `sieve-clippings`       | dark  | a metal kitchen sieve full of crumpled newspaper clippings, one small blank clipping falling through the mesh. that one is orange                  |
| `single-match`          | light | an open matchbox, almost empty, with one unlit match standing upright in front of it. the match head is orange                                     |
| `giraffe-books`         | light | a tall stack of old hardcover books with a giraffe's neck and head rising out of the top book. a ribbon bookmark is orange                         |
| `rolled-newspaper`      | dark  | a rolled-up newspaper held closed by a rubber band, lying at an angle. the rubber band is orange                                                   |
| `super8-film`           | light | a vintage super 8 movie camera with a short loop of orange photographic film curling out; landscape artwork for a compact card                     |
| `paper-house`           | dark  | a miniature house made from folded blank paper sheets, the little front door is orange                                                             |
| `tin-can-phone`         | dark  | two old dented tin cans on a diagonal, mouths facing each other, joined by one string knotted into a big tangle. the string is orange              |
| `roof-ladder`           | dark  | a small boxy old car with no badge, low three-quarter view, leaning into a corner, a long ladder tied to its roof. the ladder is orange; landscape |

## what not to touch

- the articles and their diagrams in `src/assets/posts/`: the images inside the texts are diagrams,
  not photomontages, and they are not part of this brief
- `src/assets/avatar.png`, `src/assets/ichiro/`, `src/assets/albums/`, `src/assets/books/`,
  `src/assets/films/`, and everything in `public/`
- `digest/` and `porque/`

## done

- `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass in the repository root
- `npm run build`, then look at `/`, `/blog`, the texts, `/projects` and `/links` on a wide and
  on a narrow screen: every poster shows its photomontage, with no rectangle around it
