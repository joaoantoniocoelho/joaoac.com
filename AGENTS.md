# joaoac.com

personal site and blog. astro, mdx, plain css. portuguese at the root, english under `/en`.

- `scripts/check` must pass before a change is done
- pushing to `master` deploys to production
- all interface and content text is lowercase; do not rewrite approved article text
- every visual change follows [`docs/art-direction.md`](docs/art-direction.md): fraunces and
  ibm plex sans, the existing palette, the orange punctuation, and `Poster.astro` for anything
  that presents a text or a project
- a new text needs `art` and `tone` in its english frontmatter, and a line for each of its images
  in the art table of `docs/art-direction.md` and in `docs/art-direction/brief.md`. the art is
  generated from that brief and prepared with `scripts/art.mjs`
- every image is a photomontage in that style, inside the texts too. the portrait, ichiro and the
  covers of albums, books and films are the exceptions
- never bake text into an image
- `digest/` and `porque/` are separate projects with their own instructions
