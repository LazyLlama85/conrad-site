# Conrad website requirements → where the site answers them

Source: the 2026-27 Conrad Challenge Student Guide, Innovation Stage website requirements and
judging criteria (as summarized in our brief to ourselves). Section numbers below are the
`0N` kickers on the page.

## 1. Required by the rules

| Requirement | Where on the site | Status |
|---|---|---|
| Written for the general public | Plain-language copy throughout. "How it works" (03) explains the science in one sentence a 12-year-old understands. | Done |
| Tells the team's story | Problem story (02), Team story (10) | Placeholder stories (`[STORY: …]`) |
| Mission, vision, values | Team (10) | DRAFT text, team to finalize |
| Model of the innovation, imagery showing its benefits | The model (04): CAD renders, prototype photos, 3 drawing sheets; every caption states a benefit | Slots ready, media to add |
| Team brand: name, logo, colors, voice, design | `site.config.ts` (name, logo, colors, fonts), header, favicon, OG image | Names and logo not final |
| Reachable by direct link | Static site, any host; deploy steps in README | Deploy once the repo exists |
| May hide from search engines | `noindex` switch in `site.config.ts` → meta tag + robots.txt | Done (on by default) |
| References listed | `/references`, numbered to match the Brief; superscript citations link there | Numbers to match the Brief |

## 2. Judging criteria

| Criterion (weight) | Judges' question | What answers it on the site |
|---|---|---|
| **Innovation (30%)** | Is it unique and impactful? | Hero datasheet; How it works (03): two modes, sensor table, "What is new, and how we protect it"; Competition (08): comparison table + "Our difference" |
| **Storytelling & Professionalism (20%)** | Would an investor want to learn more? | Human story first in Problem (02); Innovation Video (01) high on the page; consistent brand; build checks for banned words, em dashes, broken links, alt text |
| **Practicality (20%)** | Will it work? | Results (05): resistor check, repeatability, charts from raw CSVs with downloads, routine, study; "What we have not proven yet" box; Safety (06); real prototype photos and wiring diagram (04) |
| **Marketing Strategy (20%)** | Does the team understand key markets? | Market (07): 3 customer types, early adopters highlighted, market size; Competition (08); Go-to-market steps (09) |
| **Finances (10%)** | Costs and funding? | Business (09): licensing model, module cost ($25 / $9, VERIFY), what funding is for |

## 3. The Brief's 10 sections, mirrored (not copied)

| Brief section | Site section |
|---|---|
| 1. Elevator Pitch | Hero: name, one-line promise, two-sentence explanation, datasheet |
| 2. Team | Team (10) |
| 3. Opportunity | The problem (02) |
| 4. Key Metrics (technology, what's proprietary, how it's protected) | How it works (03), incl. "What is new, and how we protect it" |
| 5. Validation / Progress | Results (05), Roadmap (11) |
| 6. Market | Market (07) |
| 7. Competition | Competition (08) |
| 8. Go-To-Market | Business (09) → Go-to-market |
| 9. Business Model | Business (09) → licensing + module cost |
| 10. Fundraising | Business (09) → What funding is for |
| References | `/references` |

## 4. Our own quality bar

| Item | How it's met | Verified |
|---|---|---|
| Lighthouse 90+ on mobile, all four categories | Static HTML, inlined CSS, 2 preloaded fonts, lazy media | 100 / 100 / 100 / 100 with `noindex: false` (Dec 12, 2026). With `noindex: true`, SEO reads 63 **by design**, because Lighthouse scores "blocked from search" as an SEO failure. |
| No horizontal scroll at 360 px | Checked at 360, 768, 1440 | Yes |
| Semantic HTML, alt text, focus states, AA contrast | Landmarks, headings, `figure`/`figcaption`, visible focus ring, palette at 7:1 | Lighthouse accessibility 100 |
| Video captions on | `cc_load_policy=1` (YouTube), `texttrack` (Vimeo); upload the caption file | Needs the caption file on YouTube/Vimeo |
| Favicon + Open Graph image | Generated from the config at build | Yes (placeholder mark until the logo is set) |
| Print stylesheet | `src/styles/print.css` | Yes |
| No invented numbers, quotes, partners, awards, citations | Every unconfirmed fact is a yellow placeholder listed in `TODO.md` | Yes |
