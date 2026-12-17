# joaoac.com

personal site and blog. astro, mdx, plain css. portuguese at the root, english under `/en`.

- `scripts/check` must pass before a change is done
- pushing to `master` deploys to production
- all interface and content text is lowercase; do not rewrite approved article text
- every visual change follows [`docs/art-direction.md`](docs/art-direction.md): fraunces and
  ibm plex sans, the existing palette, the orange punctuation, and `Poster.astro` for anything
  that presents a text or a project
- a new text needs `art` and `tone` in its english frontmatter and a new line in the art table of
  `docs/art-direction.md`. write its metaphor and its prompt line there; the art itself is
  generated outside the repository and prepared with `scripts/art.mjs`
- never bake text into an image, and never use editorial art where a diagram is needed
- `digest/` and `porque/` are separate projects with their own instructions
