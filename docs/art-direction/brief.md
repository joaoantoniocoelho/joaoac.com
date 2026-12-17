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
- square, at least 1536×1536

## steps, for every image

1. generate it and save the original outside the repository
2. run `node scripts/art.mjs <original> <name> <light|dark>`. it writes `src/assets/art/<name>.webp`
3. look at the result. the background must have become a flat white or a flat black with no
   visible rectangle, there must be no text in it, and only one element may be orange. if not,
   generate it again

## covers

these are already wired: once `src/assets/art/<name>.webp` exists, the site uses it.

| name                    | tone  | image                                                                                                                              |
| ----------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `puppet-keyboard`       | light | a human hand seen from above holding an old mechanical keyboard by puppet strings tied to its keys. the strings are orange         |
| `watching-monitor`      | dark  | an old crt computer monitor, three-quarter view, whose screen shows a close-up human eye looking at the viewer. the iris is orange |
| `overflowing-hourglass` | light | an hourglass whose lower bulb is already full and spilling sand over its base, while more keeps falling. the sand is orange        |
| `empty-typewriter`      | dark  | a vintage typewriter with its keys pressed down by no one, beside an empty wooden chair. the sheet of paper in it is orange        |
| `sorted-type`           | light | a printer's tray of metal movable type in perfect rows, seen from above at an angle. one single piece of type is orange            |
| `wrong-key`             | dark  | a heavy open padlock hanging from a broken chain, its key still in the lock. the key is orange                                     |
| `sieve-clippings`       | dark  | a metal kitchen sieve full of crumpled newspaper clippings, one small blank clipping falling through the mesh. that one is orange  |
| `single-match`          | light | an open matchbox, almost empty, with one unlit match standing upright in front of it. the match head is orange                     |
| `giraffe-books`         | light | a tall stack of old hardcover books with a giraffe's neck and head rising out of the top book. a ribbon bookmark is orange         |
| `rolled-newspaper`      | dark  | a rolled-up newspaper held closed by a rubber band, lying at an angle. the rubber band is orange                                   |

## images inside the texts

these replace the diagrams that are in the texts today. for each one, generate the image, then
replace the whole image line in both files with the line given here, and delete the two old png
files. change nothing else in the texts.

### the agent shouldn't judge its own code

files: `src/content/posts/the-agent-shouldnt-judge-its-own-code.mdx` (english) and
`src/content/posts/the-agent-shouldnt-judge-its-own-code.pt-BR.mdx` (portuguese).

`same-sleeve`, dark: two identical hands shaking each other, both coming out of the same jacket
sleeve. the cufflink is orange. replaces `agent-every-role.en.png` and `agent-every-role.pt-BR.png`.

```md
![two identical hands shaking each other, both coming out of the same sleeve: one agent agreeing with itself.](../../assets/art/same-sleeve.webp)
```

```md
![duas mãos idênticas se cumprimentando, saindo da mesma manga: um agente concordando consigo mesmo.](../../assets/art/same-sleeve.webp)
```

`three-turnstiles`, light: three old metal subway turnstiles standing in a row, one behind the
other, seen at an angle. the arm of the last one is orange. replaces `harness-flow.en.png` and
`harness-flow.pt-BR.png`.

```md
![three turnstiles in a row, the last one in orange: the checks a change goes through before it reaches production.](../../assets/art/three-turnstiles.webp)
```

```md
![três catracas em fila, a última em laranja: as verificações pelas quais uma mudança passa antes de chegar à produção.](../../assets/art/three-turnstiles.webp)
```

### i delegated the code, not the responsibility

files: `src/content/posts/i-delegated-the-code-not-the-responsibility.mdx` (english) and
`src/content/posts/i-delegated-the-code-not-the-responsibility.pt-BR.mdx` (portuguese).

`plumb-drawers`, light: an old wooden chest of four drawers, each drawer pulled out a little more
than the one above, with a brass plumb bob hanging on a string down to the bottom drawer. the
string is orange. replaces `understanding-levels.en.png` and `understanding-levels.pt-BR.png`.

```md
![a chest of four drawers with a plumb line lowered to the bottom one: how deep i need to understand depends on the change.](../../assets/art/plumb-drawers.webp)
```

```md
![uma cômoda de quatro gavetas com um prumo descendo até a última: a profundidade do que preciso entender depende da mudança.](../../assets/art/plumb-drawers.webp)
```

`last-box`, dark: an empty metal store shelf holding a single small cardboard box, with two hands
reaching for it from opposite sides. the box is orange. replaces `stock-reservation.en.png` and
`stock-reservation.pt-BR.png`.

```md
![two hands reaching for the only box left on an empty shelf: two purchases competing for the last unit in stock.](../../assets/art/last-box.webp)
```

```md
![duas mãos tentando pegar a única caixa em uma prateleira vazia: duas compras disputando a última unidade do estoque.](../../assets/art/last-box.webp)
```

`relay-baton`, light: one hand passing a relay baton to another hand, close-up, both hands
entering from opposite sides. the baton is orange. replaces `planning-flow.en.png` and
`planning-flow.pt-BR.png`.

```md
![one hand passing a relay baton to another: the work alternating between me and the agents.](../../assets/art/relay-baton.webp)
```

```md
![uma mão passando um bastão de revezamento para outra: o trabalho alternando entre mim e os agentes.](../../assets/art/relay-baton.webp)
```

## what not to touch

- the text of the articles, apart from the image lines above
- `src/assets/avatar.png`, `src/assets/ichiro/`, `src/assets/albums/`, `src/assets/books/`,
  `src/assets/films/`, and everything in `public/`
- `digest/` and `porque/`

## done

- `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` pass in the repository root
- `npm run build`, then look at `/`, `/blog`, both texts, `/projects` and `/links` on a wide and
  on a narrow screen: every poster shows its photomontage, with no rectangle around it
- no file in `src/assets/posts/` is left without a reference
