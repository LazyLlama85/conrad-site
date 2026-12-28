# Conrad website requirements → where the site answers them

Source: the 2026-27 Conrad Challenge Student Guide, Innovation Stage website requirements and
judging criteria (as summarized in our brief to ourselves). Locations below are pages on the
site: Home `/`, Technology `/technology/`, Validation `/validation/`, Business `/business/`,
Team `/team/`, References `/references/`.

## 1. Required by the rules

| Requirement | Where on the site | Status |
|---|---|---|
| Written for the general public | Plain-language copy throughout. Home "What is HydraSense" and Technology "How it works" explain the science in one sentence a 12-year-old understands. | Done |
| Tells the team's story | Home: the problem band; Team: our story | Placeholder stories (`[STORY: …]`) |
| Mission, vision, values | Team | DRAFT text, team to finalize |
| Model of the innovation, imagery showing its benefits | Home hero prototype; Technology: CAD renders, prototype photos, 3 drawing sheets; every caption states a benefit | Slots ready, media to add |
| Team brand: name, logo, colors, voice, design | `site.config.ts` (name, logo, colors, fonts), header, favicon, OG image | Team name and logo not final |
| Reachable by direct link | Static site on GitHub Pages: https://lazyllama85.github.io/conrad-site/ | Done |
| May hide from search engines | `noindex` switch in `site.config.ts` → meta tag + robots.txt | Done (on by default) |
| References listed | `/references/`, numbered to match the Brief; superscript citations link there | Numbers to match the Brief |

## 2. Judging criteria

| Criterion (weight) | Judges' question | What answers it on the site |
|---|---|---|
| **Innovation (30%)** | Is it unique and impactful? | Home: three pillars and "At a glance"; Technology: spec cards, two modes, sensor table, "What is new, and how we protect it"; Business: comparison table + "Our difference" |
| **Storytelling & Professionalism (20%)** | Would an investor want to learn more? | Home: video right under the hero, then the human problem story; consistent brand across pages; build checks for banned words, em dashes, broken links, alt text, leaked draft notes |
| **Practicality (20%)** | Will it work? | Validation: resistor check, repeatability, charts from raw CSVs with downloads, routine, study, "What we have not proven yet", safety; Technology: prototype photos and wiring diagram |
| **Marketing Strategy (20%)** | Does the team understand key markets? | Business: 3 customer types, early adopters highlighted, market size, competition, go-to-market steps |
| **Finances (10%)** | Costs and funding? | Business: licensing model, module cost ($25 / $9, VERIFY), what funding is for |

## 3. The Brief's 10 sections, mirrored (not copied)

| Brief section | Site location |
|---|---|
| 1. Elevator Pitch | Home: name, one-line promise, short explanation, video, pillars, at a glance |
| 2. Team | Team |
| 3. Opportunity | Home: the problem band |
| 4. Key Metrics (technology, what's proprietary, how it's protected) | Technology, incl. "What is new, and how we protect it" |
| 5. Validation / Progress | Validation; Team → Roadmap |
| 6. Market | Business → Market |
| 7. Competition | Business → Competition |
| 8. Go-To-Market | Business → Go-to-market |
| 9. Business Model | Business → licensing + module cost |
| 10. Fundraising | Business → What funding is for |
| References | `/references/` |

## 4. Our own quality bar

| Item | How it's met | Verified |
|---|---|---|
| Lighthouse 90+ on mobile, all four categories | Static HTML, inlined CSS, system UI font plus one small preloaded web font (wordmark only), lazy media | 100 / 100 / 100 / 100 with `noindex: false` (Dec 12, 2026). With `noindex: true`, SEO reads 63 **by design**, because Lighthouse scores "blocked from search" as an SEO failure. |
| No horizontal scroll at 360 px | Checked at 360, 768, 1440 | Yes |
| Semantic HTML, alt text, focus states, AA contrast | Landmarks, headings, `figure`/`figcaption`, visible focus ring, palette at 7:1 | Lighthouse accessibility 100 |
| Video captions on | `cc_load_policy=1` (YouTube), `texttrack` (Vimeo); upload the caption file | Needs the caption file on YouTube/Vimeo |
| Favicon + Open Graph image | Generated from the config at build | Yes (placeholder mark until the logo is set) |
| Print stylesheet | `src/styles/print.css` | Yes |
| No invented numbers, quotes, partners, awards, citations | Every unconfirmed fact is a yellow placeholder listed in `TODO.md` | Yes |
