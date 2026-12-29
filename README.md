# Conrad Challenge 2026-27 team website

Our Innovation Stage website (Health & Nutrition). It is a small static site (Home, Technology, Validation, Business, Team, References),
built with [Astro](https://astro.build) and plain CSS. No UI kit and no chart library: the
charts are SVG drawn at build time from our CSV logs.

Due with the Brief and the Video: **January 7, 2027, 11:59 PM CT.**

## Quick start

You need Node.js 22.23 or newer.

```bash
npm install
```

```bash
npm run dev
```

Opens a live preview at http://localhost:4321 that reloads as you edit. This is **draft
mode**: yellow highlights, shot notes in every empty frame, and setup tips. Only you see it.

```bash
npm run build
```

Builds `dist/`, regenerates `TODO.md` and `MEDIA_SHOTLIST.md`, and runs the checks
(banned words, em dashes, alt text, broken links, video size, noindex). It fails if a check fails.

```bash
npm run preview
```

Builds, then serves `dist/` exactly as it will be deployed: the **public** version. Empty
frames are plain grey boxes, missing text is a small grey label ("Product name"), and no
building notes are in the HTML at all.

```bash
npm run preview:draft
```

The same full build with the draft notes switched on, for screenshots or printing a
to-do copy. Never deploy this one: `npm run build` (what GitHub runs) is always public,
and its checks fail if draft notes ever reach the public HTML.

## Where things live

| You want to… | Edit this | Notes |
|---|---|---|
| Change the team name, product name, tagline or logo | `site.config.ts` | Used everywhere through `{{TEAM_NAME}}`, `{{PRODUCT_NAME}}`, `{{TAGLINE}}`. The HydraSense logo (header, footer, tab icon, link preview) is drawn in `src/lib/brandMark.ts`, colors `logoTop`/`logoBottom`/`logoSense`. To use an image file instead, put it in `src/assets/brand/` and set `logo`. |
| Add the video | `site.config.ts` → `videoUrl` | YouTube or Vimeo link, unlisted is fine. Upload captions on YouTube/Vimeo; the player opens with captions on. |
| Hide from or show to search engines | `site.config.ts` → `noindex` | `true` adds `<meta name="robots" content="noindex">` and a robots.txt that disallows crawling. |
| Change colors or fonts | `site.config.ts` → `colors`, `fonts` | One accent color. Keep text at 4.5:1 contrast on the paper color. |
| Edit any text on the site | `content/site.ts` | Grouped by section. `nav`, `pages` (page titles and leads) and `home` come first. |
| Add, remove or reorder a section | `src/pages/*/index.astro` | One file per page: Home `index.astro`, `technology/`, `validation/`, `business/`, `team/`. Each just lists its sections from `src/components/sections/`. |
| Team members, coach | `content/team.ts` | First names only. No personal emails, school address or social links. The coach card is hidden while `showCoach` is false. |
| Roadmap | `content/roadmap.ts` | `status`: `done`, `now` or `next`. |
| Competition table | `content/competition.ts` | Every claim about another product needs a citation. |
| References | `content/references.ts` | Set `n` to match the Brief's numbers. |
| Photos, renders, drawings, loops | `content/media.ts` + files in `src/assets/media/` | See below. |
| App screens (home page) | `content/app.ts` + images in `public/assets/app/` | Captions and alt text in `content/app.ts`. `npm run app-screens` remakes the nine images from the Stitch export in `design/` (kept for reference, not published). |
| Test data and charts | `data/*.csv` + `content/tests.ts` | See below. |
| Update the "last updated" date | `site.config.ts` → `lastUpdated` | |

You never need to touch `src/` to change content.

### Little markup you can use in any text

| Write | Shows |
|---|---|
| `{{PRODUCT_NAME}}` | the product name from `site.config.ts` |
| `{{data.runSpread}}` | a number computed from `data/` (list at the top of `content/site.ts`) |
| `[^sawka2015]` | a superscript citation linking to `/references` |
| `[VERIFY: 1.5%]` | draft: yellow VERIFY highlight. Public: just "1.5%" |
| `[CHECK: note]` / `[VERIFY]` | draft: a note to the team. Public: hidden |
| `[NUMBER: what it is]` (any other kind) | draft: yellow highlight. Public: a grey "Number" label |
| `**bold**` | **bold** |

Placeholders are any `[CAPS: text]`. In draft mode they show in yellow so nothing unfinished can slip
through, and `TODO.md` lists every one by section. **Before submitting, `TODO.md` should
be empty** (or contain only things you have deliberately chosen to leave).

## Adding media

1. Look up the slot in `MEDIA_SHOTLIST.md`. It tells you what to shoot and the export size.
2. Put the file in `src/assets/media/` (photos, renders, PNG drawings).
   MP4 loops and PDFs go in `public/media/`.
3. In `content/media.ts`, find the slot's `id` and set:
   - `src: 'hero-prototype.jpg'` (or `'/media/hero-loop.mp4'` for a loop)
   - `alt: 'What is in the picture, for someone who can't see it'` (the build fails without it)
   - the `caption` already says what the part does for the wearer; adjust if needed.
4. `npm run dev` and look.

The site makes AVIF/WebP versions at several widths and lazy-loads everything below the
hero. Empty slots show a dashed frame with the id, size and shot note. They never look broken.

- **Video loop instead of a photo (hero):** set `kind: 'video'` and `src: '/media/name.mp4'`.
  Silent, 6-10 s, under 5 MB (the build checks). Loops play only on screen and not at all
  for visitors who turn off motion.
- **Drawing sheets:** export a PNG thumbnail into `src/assets/media/` as `src`, and put the
  full PDF in `public/media/` as `href`. Clicking opens the PDF; PNG-only sheets open in a lightbox.

## Adding test data

Copy the logs into `data/` with these names (or change the names in `content/tests.ts`):

| File | Test |
|---|---|
| `Mike_1.csv`, `Mike_2.csv`, `Mike_3.csv` | wrist to wrist, same person, 3 runs |
| `Mike_One_Wrist.csv` | both electrodes on one wrist |
| `Resistor_100.csv` (optional) | 100 Ω reference resistor |
| `study.csv` | hydration study, columns `person,condition,weight_kg,bioz_ohm` |

Format: lines starting with `%` are comments, column 1 is time in seconds, column 4 is BioZ
in ohms (change in `content/tests.ts` → `columns`). Comma, tab or semicolon separated.

On build, the site:

- averages the **last 30 s** of each log (our routine) and uses that number in the text
  **and** the charts, so they can't disagree;
- draws the three runs overlaid, wrist-to-wrist vs one-wrist, and the steady values with the spread;
- draws the study chart once `study.csv` exists (`condition` is `before`, `after`, or any label
  such as `after_drink`; each is compared with that person's `before`);
- publishes each CSV at `/data/<file>` so judges can download the raw logs;
- **warns** if a computed value is more than 2% off the `loggedOhm` written in
  `content/tests.ts`. Fix the file or update the logged value.

Without the files, the text uses the logged values and the charts show placeholders.

## Deploying

The site is plain static files in `dist/`, so any static host works.

### GitHub Pages (recommended)

This folder is set up to be the root of **its own repository**. A repository gets one Pages
site, so don't deploy it from a repo that already uses Pages for something else.

1. Create a new repository and push this folder's contents to `main`.
2. In the repository: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`: install, build, check, deploy.
   The workflow sets the correct URL and sub-path (`/repo-name/`) automatically.
4. The live link is shown in **Settings → Pages**. Put that link in the Conrad Portal.

### Netlify

Import the repository in Netlify. `netlify.toml` sets the build command and output folder.
If the site lives in a sub-folder of a bigger repo, set Netlify's **Base directory** to that folder.

### Anywhere else

`npm run build`, then upload the contents of `dist/`. If it is served from a sub-path,
build with `BASE_PATH=/sub-path/ SITE_URL=https://host npm run build`.

## Checks

`npm run build` runs `scripts/check.ts` on the output. It fails on:

- the banned words (revolutionize, game-changer, cutting-edge, seamless, unlock, harness,
  empower, leverage, next-generation, "in today's fast-paced world");
- em dashes in visible copy;
- images without alt text, filled media slots without `alt`;
- broken internal links or missing `#anchors`;
- MP4 files over 5 MB;
- a `noindex` switch that doesn't match the meta tag and robots.txt;
- draft notes or building instructions in the public build.

`npm run check -- --external` also opens every external link (references) and reports dead ones.

Placeholders are warnings, not errors, so the site builds while we fill it in.

## Design notes

A product site in a few short pages, like a hardware company's: a home page that pitches in
one screen (headline, video, three pillars, the facts so far beside one real chart of our repeat runs), then one page each for the
technology, the test data, the business and the team. White pages with light grey panels, ink
text, one blue accent taken from the logo, a dark band for the problem. Like most product sites, text uses each
device's own UI font (San Francisco on Apple, Segoe UI on Windows, Roboto on Android), bold
headings, sentence case labels and no monospace or all-caps type. The logo matches the watch app:
a blue drop split by a pulse line, and "Hydra" + "Sense" in Nunito, the only web font. Charts are drawn from the raw CSVs at build time, with axis labels and a
source line. There's no animation beyond hover states, and a print stylesheet so a judge can
print any page cleanly.

Please keep it that way: no stock photos, no gradients or glassy cards, no emoji icons, no
animated counters, no testimonials or logos we don't have.
