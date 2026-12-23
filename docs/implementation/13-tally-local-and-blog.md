# Tally: team, cities and blog

Added on 23 December 2026 after owner approval. The demo stays `noindex` and sends nothing. Page count: 95.

## What was added

| Part | Address | Words | Pages |
| --- | --- | --- | --- |
| Team | `/team/`, `/team/<name>/` | `content/team.ts` | 7 |
| Job pages | `/services/<job>/` | `content/topics.ts` | 8 |
| Cities | `/service-areas/<city>/` | `content/areas.ts` | 6 |
| Blog | `/blog/`, `/blog/<post>/`, `/blog/rss.xml` | `content/posts.ts` | 13 |

- Guides and posts share `components/Article.astro`. Guides, posts and the team share `components/Filter.astro`.
- `/service-areas/` is now the Dallas–Fort Worth hub. Its sample driving times were removed, because nobody has confirmed any.
- Existing addresses and job ids did not change.

## Rules for these pages

- The six people are invented. The demo banner on every page and the Terms page say the business and its team are made up; the owner had the notes on the profiles removed on 23 December 2026. No licenses, years of experience, ratings or background checks.
- Every city page says a visit is confirmed before booking. The owner had the "illustrative coverage" wording removed on 23 December 2026; the demo banner and Terms page still say the business is made up. No office, ZIP lookup, travel time or local project.
- A city gets a page only when there is something different to say about its homes. A test fails if two city pages share a paragraph.
- Posts carry the day they were really written.

## Needs a decision before real use: Texas plumbing

Texas Occupations Code 1301.002 counts the repair of a fixture as plumbing. The exemptions we read (1301.051 to 1301.053) cover an owner's own homestead, some rural property and a few employees, not a paid handyman. So the toilet page sends that repair to a licensed plumber, and the faucet page says the same. This is our reading, not legal advice. **A real Texas client must confirm it with the State Board of Plumbing Examiners before offering faucet or toilet repairs.** The `faucet` job is still on the list for the demo.

## Sources, read on 23 December 2026

| Fact | Source |
| --- | --- |
| Frisco: about four in five single-family homes built in 2000 or later | [Frisco 2040 Comprehensive Plan, appendices](https://www.friscotexas.gov/DocumentCenter/View/36063/2040-Comp-Plan-Appendices-PDF), our sum of its rows |
| Plano: 80% of homes before 2000, 19% before 1980 (2014 to 2018 data) | [Plano Consolidated Plan 2020 to 2024](https://content.civicplus.com/api/assets/15da0ca8-dfae-4646-a338-e017ae61216b) |
| McKinney: certificate for visible changes, inside not reviewed, advice on brick | [City of McKinney questions](https://www.mckinneytexas.org/faq.aspx?TID=50) |
| Garland: middle year built about 1978 | [Point2Homes, from Census data](https://www.point2homes.com/US/Neighborhood/TX/Garland-Demographics.html). Weakest source here: no city figure was found |
| Mansfield: middle year built 2004, Texas 1992, 78% single-family | [Neilsberg, from Census data 2020 to 2024](https://www.neilsberg.com/insights/topic/mansfield-tx) |
| Fort Worth: Fairmount bungalows, certificate for outside work | [City of Fort Worth, Fairmount](https://fortworthtexas.gov/departments/development-services/historic-preservation/fairmount-southside) |
| Clay that swells and shrinks | [Texas state soil, Water Development Board](https://www.twdb.texas.gov/conservation/education/doc/tx_State_soil.pdf) |
| First freeze November 22, last March 12 | [National Weather Service Fort Worth](https://www.weather.gov/fwd/d32info) |
| Storms and severe weather peak in spring | [National Weather Service climate narrative](https://www.weather.gov/fwd/dfw_narrative) |
| Dye test and flapper advice | [EPA WaterSense](https://www.epa.gov/watersense/fix-leak-week) |
| Paid work that disturbs paint in homes before 1978 | [EPA lead program](https://www.epa.gov/lead/lead-renovation-repair-and-painting-program) |
| Plumbing needs a license | [Texas Occupations Code 1301](https://statutes.capitol.texas.gov/Docs/OC/htm/OC.1301.htm), read on a mirror site |

Most of these were read through search summaries, not page by page. Check each one again before a real client publishes it.

## Local search checklist for a real client

Do these only with details the client has confirmed.

- [ ] Business name, address or service area, phone and hours, the same everywhere they appear
- [ ] Business details for search engines on the site. This code does not exist yet: build it with the first client
- [ ] Google Business Profile claimed and verified by the client
- [ ] One page for each town really served, with real jobs and photos from there
- [ ] Reviews asked for after each job, never written or bought
- [ ] The main directories checked for old addresses and numbers
- [ ] `indexable: true` only at launch, after the release checklist
