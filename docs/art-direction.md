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

| where                         | shape                               |
| ----------------------------- | ----------------------------------- |
| home, featured text           | wide, with description and link     |
| home, other texts             | landscape pair, title above the art |
| blog listing, more texts      | portrait, title above the art       |
| article and case study header | wide, holds the `h1`                |
| projects page                 | portrait, all the same size         |
| dono da pista, home, projects | wide, ink tone                      |
| dono da pista, links          | compact, ink tone                   |
| share images (`/og/...png`)   | 1200×630, same layout               |
| links, personal site          | main poster, ink tone               |
| x and videos, home and links  | compact pair, ink and paper         |
| links, newsletter             | compact landscape, ink tone         |

rules of composition:

- posters of the same size read the same way: title above, art below. neighbours differ by tone
  and by their art, not by layout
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

| art                     | for                                          | tone  | metaphor                                                                                            |
| ----------------------- | -------------------------------------------- | ----- | --------------------------------------------------------------------------------------------------- |
| `puppet-keyboard`       | i delegated the code, not the responsibility | light | a hand working an old keyboard with puppet strings, the strings in orange                           |
| `watching-monitor`      | the agent shouldn't judge its own code       | dark  | a crt monitor whose screen is a human eye, the iris in orange                                       |
| `overflowing-hourglass` | ai didn't give me more time                  | light | an hourglass whose lower bulb overflows, the sand in orange                                         |
| `empty-typewriter`      | coding in the age of ai (draft)              | dark  | a typewriter typing by itself, the empty chair beside it, the sheet in orange                       |
| `sorted-type`           | the art of clean code (draft)                | light | a tray of metal type in perfect order, one piece in orange                                          |
| `wrong-key`             | this breach was preventable (draft)          | dark  | an open padlock with the key still hanging from it, the key in orange                               |
| `sieve-clippings`       | tech digest, project page                    | dark  | a kitchen sieve full of newspaper clippings, one orange clipping falling through                    |
| `single-match`          | por quê?                                     | light | an open matchbox with a single match, its head in orange                                            |
| `giraffe-books`         | alturo                                       | light | a stack of books with a giraffe's neck rising from it, an orange bookmark                           |
| `rolled-newspaper`      | not in use                                   | dark  | a rolled newspaper held by a rubber band, the band in orange                                        |
| `super8-film`           | videos, home and links                       | light | a vintage super 8 movie camera with one orange loop of motion-picture film                          |
| `tin-can-phone`         | x, home and links                            | dark  | two old tin cans joined by a string tangled in a knot, the string in orange                         |
| `roof-ladder`           | dono da pista, home, projects and links      | dark  | a small worn-out car cornering like a race car with a ladder tied to its roof, the ladder in orange |
| `paper-house`           | personal site, links                         | dark  | folded blank paper sheets form a house, the little front door is orange                             |

the tech digest banners on the home page and on `/links` do not use this art. they carry the digest's
own identity, in lime instead of orange (`src/components/DigestPoster.astro`), described in
[`digest/AGENTS.md`](../digest/AGENTS.md).

## generating

the art is generated by a coding agent working in this repository. give it
[`art-direction/brief.md`](art-direction/brief.md) as its only prompt: it lists every image of the
site, where each one goes and how to check the result. when a text or a project is added, add its
line to the table above and to the brief.

## adding art

1. generate the image and save it outside the repository
2. `node scripts/art.mjs <image> <name> <light|dark>` cleans the background and writes
   `src/assets/art/<name>.webp`
3. point to it: `art` and `tone` in the frontmatter of the english post (the translation inherits
   them), or `art` and `tone` in `src/data/projects.ts`
4. `npm run build` and look at the poster on the home page, the page itself and its `/og/` image

while a piece of art does not exist, the poster shows the drawn cover (`PostCover.astro`,
`ProjectCover.astro`) in its place, so a text can ship before its art.

## inside a text

images inside a text are diagrams. they explain what the text says, with its own words: the steps
of a flow, the parts of an example, the levels of an idea. a photomontage cannot do that, so
editorial art stays on the covers and never replaces a diagram.

a diagram is a printed plate in the same identity:

- flat paper `#f5f5f7`, or ink `#000000` when the subject is a terminal
- a rule on top with `fig. n` and, when it has one, the title in fraunces 900 with the orange period
- white boxes with a 2.5px ink outline and 16px corners; the step that matters is a black box with
  orange text; at most one orange element
- labels in ibm plex sans, lowercase, short; commands in monospace
- one file per language in `src/assets/posts/<name>.<locale>.png`, 870px wide at 2x, with alt text
  that says everything the diagram says

what also stays out of the photomontage style, because it documents something real: the portrait,
ichiro, the covers of albums, books and films, and the picture of a product at the top of its page.

## the picture of a product

a project whose product is itself an image, like the game dono da pista, can open its page with a
picture of it, in color, above the poster. it lives in `src/assets/projects/<slug>.webp` and its alt
text in `bannerAlt`, in `src/data/projects.ts`. it is shown whole, with nothing written on top, it
does not go through `scripts/art.mjs` and it is never the `art` of a poster.

`GamePoster.astro` is the poster of dono da pista on the home, projects and links pages. it uses
`roof-ladder` like any other piece of art: the pictures of the game in color stay on the page of the
project. the ones in `src/assets/game/` are not in use.
