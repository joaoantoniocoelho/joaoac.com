# Tech Digest site

The public site at [digest.joaoac.com](https://digest.joaoac.com): the landing page, the archive of editions and the unsubscribe page. Astro on Cloudflare Workers, Brazilian Portuguese at `/` and English under `/en`.

## The product

- **What it is:** a free email, every day at 7:00 AM Brasília time, with up to five links on what happened in tech.
- **Goal:** whoever opens it knows what happened without spending the day hunting for news. A good edition gets "ainda bem que assino"; a bad one gets "e daí?". The site has one job: get the right person to subscribe.
- **Audience:** Brazilians who work with software (developers, tech leads, founders) and use AI every day.
- **Language:** the email is in Brazilian Portuguese, with translated headlines. Links open in their original language. The site is in both languages, and every English invitation to subscribe says the email is in Portuguese.
- **Who picks:** an AI editor following a written guide. Say so plainly; never claim a person picks each link.
- **What it is not:** a summary of articles, a news portal, a personalized feed.
- **Who makes it:** joão coelho, senior software engineer, who is also a subscriber. X profile: [@techdigestbr](https://x.com/techdigestbr).

The full guides are in the public `tech-digest` repository, in Portuguese. **Read them before writing any text or making any piece:**

- [brand.md](https://github.com/joaoantoniocoelho/tech-digest/blob/master/docs/brand.md): audience, positioning, voice, vocabulary, translation, visual identity
- [content.md](https://github.com/joaoantoniocoelho/tech-digest/blob/master/docs/content.md): where facts come from, recipes for social posts, images, site and email, campaign links, checklist
- [editor.md](https://github.com/joaoantoniocoelho/tech-digest/blob/master/config/editor.md): what gets into an edition

Content for any channel is delivered as a draft. Nothing is published without joão's approval of that piece.

## Writing for the site

All interface text lives in `src/lib/copy.ts`, in `en` and `pt-BR`. Topic labels are in `src/lib/topics.ts`; the same table exists in `tech-digest/app/email.py` (`_TOPICS`), so change both.

1. Write the Portuguese first. It is the default language and the audience's.
2. Write the English as its own sentence with the same promise, not word by word.
3. Everything in lowercase, including the start of a sentence and company names in running text (`openai, google e cloudflare`). Brasília, acronyms, news headlines and the source credited next to a link keep their spelling.
4. Voice: a well-informed colleague. Concrete, short, calm. No emoji, exclamation marks, hype or manufactured urgency.
5. The product speaks to "você" / "you". First person singular is only joão's, in `curatorText` and `heroNote`; do not put opinions in his mouth.
6. Run the tests and look at the page in both languages, on a wide and on a narrow screen.

Limits and promises:

- `homeTitle` up to 60 characters and `homeDescription` up to 160 (tested).
- `answerTitle` has exactly two sentences, each ending in a period (tested; the layout splits them).
- The landing subtitle is `detail`: no tested limit, but keep it to one sentence of about the current length.
- "Up to five links": five is the limit, not a guarantee.
- The signup success message must not promise that the person is already on the list: they still have to confirm by email.
- Never state how many people subscribe, open or click, or that readers liked something. Opens and clicks are not measured.
- An error says what happened and what to do next.

## Visual identity

Black and white with one lime highlight. The idea: among many newspaper clippings, a hand picks the one that matters.

- **Tokens** live in `src/styles/global.css`: accent `#c4fa45`, ink `#080808`, text `#1d1d1f`, secondary `#424245`, muted `#606065`, background `#ffffff`, tile `#f5f5f7`. Use the variables, not the values.
- Lime is a background or a mark, never text on white. Text on lime is always ink. On a black tile (`--tile-dark`, as in the countdown) lime may be text.
- **Type:** Inter Tight for titles (weight 850, `-0.035em`; the landing `h1` is 900, `-0.045em`), IBM Plex Sans for text, the system monospace for the small lime labels. The product name is Inter Tight 900, in lowercase.
- Radius: 14px on tiles, 8px on buttons. Light only: a black tile is contrast inside a light page, not a theme. Motion respects `prefers-reduced-motion`.
- **Assets** in `public/`: `digest.png` (symbol, 180px), `digest.jpg` (1200×630 share image), `selection.webp` (the hand and the clippings, no text).
- Never: robots, glowing brains, gradients, neon, 3d renders, stock imagery. Do not redraw the symbol.

`docs/art-direction.md` at the repository root (orange, Fraunces) is for the personal site and does not apply here. The Tech Digest banners on the personal site use this identity (`src/components/DigestPoster.astro` at the root, with copies of the assets in `public/tech-digest/`).

## Pages

| Page               | Address                                       | Code                                                                                  |
| ------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| Landing and signup | `/`, `/en`                                    | `src/views/Landing.astro`, `src/components/SignupForm.astro`, `src/scripts/signup.ts` |
| Archive            | `/digest`, `/en/digest`                       | `src/views/Archive.astro`                                                             |
| Edition            | `/digest/YYYY-MM-DD`, `/en/digest/YYYY-MM-DD` | `src/views/Edition.astro`, `src/components/ShareDigest.astro`                         |
| Unsubscribe        | `/unsubscribe/<token>`                        | `src/views/Unsubscribe.astro`                                                         |

Campaign links carry `?ref=<source>` (`x`, `linkedin`, `share`, `joaoac`...) and, for a named campaign, UTM parameters (`src/lib/acquisition.ts`).

## Data

The site has no data of its own. Everything comes from the Tech Digest API (`DIGEST_API_URL`, `https://api.digest.joaoac.com`), which lives in the `tech-digest` repository and runs on a VPS. That repository's `AGENTS.md` and `docs/production.md` describe the pipeline, the schedule and how production is operated.

- `POST /subscribe`: signup form, with acquisition attribution. The API then emails a confirmation link to `/confirm/<token>`, a page of the API.
- `GET /digests?page=N` and `GET /digests/<date>`: archive and edition pages (`src/lib/editions.ts`). `title_pt_br` is the translated headline, when there is one. An edition may carry `note`, an authorial note that is kept in the author’s original language; only its label and call to action follow the page locale.
- `/unsubscribe/<token>`: confirmation page and `POST` to the API.
- `POST /api/revalidate` (this site): the API calls it after sending an edition, authenticated with the secret shared as `DIGEST_REVALIDATE_TOKEN`, so cached pages refresh right away.

The emails are in Brazilian Portuguese and are rendered by the API, not here. The email design mirrors this site's tokens, so a visual change here usually needs the matching change in `tech-digest/app/email.py`.

API responses are validated before rendering: fields the API does not send yet must stay optional, so the site and the API can be deployed in any order.

## Commands

Run them inside `digest/`:

```bash
npm ci
npm run dev        # needs .dev.vars, see .dev.vars.example
npm test
npm run typecheck
npm run lint
npm run format
npm run build
```

`scripts/check` at the repository root runs everything for the three projects and must pass before a change is done. Trying the form with `npm run dev` calls the production API: use an address of your own or mock the request.

Merging to `master` deploys to production (Cloudflare Workers Builds, project `tech-digest`).
