# joaoac.com

personal site and blog. astro, mdx, plain css. portuguese at the root, english under `/en`.

- `scripts/check` must pass before a change is done
- pushing to `master` deploys to production
- all interface and content text is lowercase; do not rewrite approved article text
- every visual change follows [`docs/art-direction.md`](docs/art-direction.md): fraunces and
  ibm plex sans, the existing palette, the orange punctuation, and `Poster.astro` for anything
  that presents a text or a project
- a new text needs `art` and `tone` in its english frontmatter, and a line for its cover in the art
  table of `docs/art-direction.md` and in `docs/art-direction/brief.md`. the cover is generated
  from that brief and prepared with `scripts/art.mjs`
- images inside a text are diagrams that explain the text, drawn as plates in the same identity
  (see "inside a text" in the art direction), one per language. never swap one for editorial art
- never bake text into a piece of editorial art
- `digest/` and `porque/` are separate projects with their own instructions. the tech digest has its
  own brand, voice and audience: read `digest/AGENTS.md` before writing or designing for it
