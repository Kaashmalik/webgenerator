# MTK Codex Home Services Website Platform: implementation plan

Version 2.1, 22 December 2026. Combines the original Word plan, the phased playbook and the Phase 0 audit. Where they disagree, this file wins; the reasons are in [DECISIONS.md](DECISIONS.md).

**Goal:** two original, premium demo websites that win US home-service clients, then a generator that turns the same parts into client sites.

## Status

| Phase | Work | Status |
| --- | --- | --- |
| 0 | Audit | Done: [00-audit.md](00-audit.md) |
| 1 | Requirements and architecture | Approved: [01-prd.md](01-prd.md), [02-architecture.md](02-architecture.md) |
| 2 | Homepage directions | Approved: Punch List A and Dusk A: [03-design-directions.md](03-design-directions.md) |
| 3 | Design system and foundation | Approved: [04-foundation.md](04-foundation.md), [05-deployment.md](05-deployment.md) |
| 4 | Punch List demo | **Approved as a local demo milestone**, commit `ad6abe2`. Not public: see the gates in [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md). [06-punch-list.md](06-punch-list.md) |
| 5 | MTK Codex connection (Crisp and forms) | Both sides built, 23 December 2026. **Not connected**: migration 0042, keys, Crisp and the staging test need the owner; the first public release is browser-only: [07-lead-connection.md](07-lead-connection.md) |
| 6 | MTK Codex service page | Built on the local branch `feat/home-service-websites` in the `mtkcodex` repository. **Not published**: [11-service-page.md](11-service-page.md) |
| 7 | Dusk demo | All pages built, with the light kit guide. Owner approval open: [10-dusk.md](10-dusk.md) |
| 8 | SEO, accessibility, performance | **Done except the manual keyboard and contrast pass.** Lighthouse mobile 97 to 100 on performance, 100 on accessibility and best practices |
| 9 | Security and release checks | Review done 23 December 2026. The [release checklist](RELEASE_CHECKLIST.md) is open |
| 10 | Deployment | All three demos on Cloudflare Pages (`tally-home-repair-demo.pages.dev`, `dusk-lighting-demo.pages.dev`, `mendwell-appliance-demo.pages.dev`), 23 December 2026, Mendwell 24 December. Tally is the redesign; Dusk is from `cb416b4`, Mendwell from `c390b76`. Custom addresses and release gates open |
| 11 | Generator and pilot clients | Command and third trade done: [sites/README.md](../../sites/README.md). Pilot clients open |

Service growth across the demos and the agency catalog follows the [service expansion plan](MTK_Codex_Service_Expansion_Plan.md). Current state: [12-service-map.md](12-service-map.md).

**Client orders** follow the [website production handbook](../website-production/README.md). This plan and [DECISIONS.md](DECISIONS.md) win where they disagree.

## Rules for every phase

1. Finish, test and record a phase, then stop for owner approval. This is for the phases of this plan, 0 to 11. A client order stops at the handbook's [six gates](../website-production/README.md#gates) instead, where scope and design may share one review as two approvals (decision 38).
2. Ask first before: push, merge, deploy, DNS change, database migration, paid tool, or use of real customer data.
3. The live MTK Codex site and CRM keep working at all times. Work there happens on a branch.
4. Jelly Bean is a separate company's system. Its design is a pattern to follow. Its code, leads, photos and figures are not used here.
5. No invented reviews, licences, addresses, finished projects or brand partnerships.
6. Images are free only: Unsplash, Pexels, or drawn in code. Each one is listed in [ASSET_REGISTER.md](ASSET_REGISTER.md).
7. The sample themes (Homio, ToolBelt, Amply, Apex) are guides. No layout, text or artwork is copied.

## Phase 3: design system and foundation

- [x] Local Git repository and pnpm workspace, versions pinned.
- [x] Astro, strict TypeScript, Tailwind 4 tokens from the approved designs, self-hosted fonts.
- [x] Shared parts, in each site's own look, at `/parts/`.
- [x] Zod site and quote rules, with good and bad examples tested.
- [x] Artwork, styling, logic and page script in separate files.
- [x] Photo review, retouching and AVIF/WebP pipeline.
- [x] Quote contract and submission interface, sending nothing.
- [x] Deployment guide for Cloudflare (demos and client sites).
- [ ] CI run on GitHub. Every push so far failed before starting, because GitHub reports the account is locked for a billing issue. Only the owner can clear it.

**Acceptance evidence, 22 December 2026, on this computer:**

| Check | Result |
| --- | --- |
| Secrets, format, lint, types | Pass, 0 errors |
| Unit and component tests | 39 pass |
| Browser tests in Chrome: 360, 768, 1280, 1920 px, WCAG 2.2 A/AA, keyboard, touch size, reduced motion, no JavaScript | 43 pass |
| Build checks: noindex, links, no outside requests, approved photos, size limits | Pass |

**Still open:** Safari, Firefox and real phones not tested; contrast of text over photos needs a person to check (Phase 8); Lighthouse not run.

## Phase 4: Punch List demo

- [x] Phase 3 baseline verified in a separate clone. Local only; GitHub CI is still pending.
- [x] Home, services hub, six service pages, projects, service areas, about, questions, estimate, privacy, terms, 404.
- [x] Shared-link fix: later choices survive reload and Back, with or without session storage.
- [x] Estimate form with the visitor's list, announced error summary and a preview of the payload.
- [x] Sample galleries labelled as samples. No tool or clothing brands.
- [x] Owner approval, 22 December 2026, against `ad6abe22e81784fa4be1d0ee4b10fc79e7ca8cc5`, as a local demo milestone only. The one-page estimate form with three numbered sections stays.
- [ ] Physical phone check, still open. It is a gate for the public demo.
- Photo upload is scoped separately, see Phase 5.

**Evidence, 22 December 2026, on this computer in Chrome 159:** 42 unit and component tests, 76 browser tests, types, lint, secrets, format and build checks all pass. Every page was checked at 360, 768, 1280 and 1920 px for overflow, and against automated WCAG 2.2 A/AA rules at 360 and 1280 px. Safari, Firefox, Edge and real phones were not tested.

**Exit:** met for the local milestone. Opening the demo to the public has its own gates.

## Phase 5: MTK Codex connection

**5a, local preparation:** done with made-up data. Attribution, server route, receiver rules and the isolated lab are in [07-lead-connection.md](07-lead-connection.md), with the acceptance criteria and open decisions. Photo uploads are scoped apart in [08-photo-uploads.md](08-photo-uploads.md).

**5b, real connection:** the list below. The code exists on both sides; connecting needs approval.

Work happens on a branch of the `mtkcodex` repository.

- [ ] Owner creates a free MTK Codex Crisp workspace.
- [x] (Built, not deployed) Protected webhook for Crisp messages: key compared in constant time, Website ID matched on the server, duplicates ignored, event saved before processing.
- [x] (Built, not deployed) Protected endpoint for demo quote forms, called by the demo's server and never by the browser.
- [x] (Written, not applied) Migration 0042: a separate `demo_leads` table instead of a new inbox channel (decision 31).
- [x] Demo leads tagged `demo`, kept out of reports, digests, sequences and automations by living in their own table. Deleted after 30 days by the daily job.
- [x] `packages/connect` targets: `mtkcodex`, `jellybean`, `client-crm` (signed) and `email`. Live sending also needs the shared limit, the bot check and `LEADS_LIVE=yes`.
- [ ] Staging: one test quote and one test chat arrive once, tagged `demo`.

**Exit:** one test chat and one test quote each arrive once, correctly tagged. Wrong key, repeat and oversized requests are refused. Owner approves the migration and deploy.

## Phase 6: MTK Codex service page

- [x] `/services/home-service-websites` in the existing service structure: `services.ts`, guide, depth and SEO entries, showcase section.
- [x] 16 trades listed honestly: two with a demo built, 14 on request.
- [x] Existing contact form, with the service as the source. The demo name is not passed on.
- [x] Price shown as "Request a quote" until the owner approves figures.
- [x] That repository's own checks pass; claims register and master plan updated.

**Status:** live at `www.mtkcodex.tech/services/home-service-websites` and linking to all three demos (checked 23 December 2026). See [11-service-page.md](11-service-page.md).

**Exit:** page and Punch List demo ready to publish together.

## Phase 7: Dusk demo

- [x] Home, roofline lighting, landscape lighting, holiday lighting, repairs and service, gallery, estimate, legal pages.
- [x] Interactive light scene with keyboard control, reduced-motion support and a still image without JavaScript.
- [x] Compatibility guide at `/guides/brands/`: two Govee kits and one eufy kit, read on the makers' own pages on 23 December 2026. Lumary and Enbrighten refused automated reading, so the page says they were not checked.

- [x] Headline contrast on phones and tablets fixed: see the evidence in [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).

**Status:** built locally, not published. See [10-dusk.md](10-dusk.md).

**Exit:** owner approves. It must not look like a recoloured Punch List.

## Phase 8: SEO, accessibility, performance

- [x] Titles, descriptions, canonicals, sitemap, robots, social images. Structured data only for true facts. Keyword-led titles and descriptions for every handyman service page (`serviceSeo`); `og:image` and `twitter:card` on every page from `public/og.jpg`; `sitemap.xml` written after the build from pages marked `index, follow` only (`@mtk/seo/astro`), so demos get none; breadcrumb and business data only on verified, indexable client pages.
- [x] Demos stay `noindex`: page tag plus Cloudflare `_headers`. The service page on the MTK Codex site is indexed (that repository).
- [ ] WCAG 2.2 AA: automated checks pass (axe in every browser test, Lighthouse accessibility 100). The manual keyboard and contrast pass, including text over photos, still needs a person.
- [x] Mobile lab targets without Crisp: see the table. Recheck once Crisp is connected (Phase 5b).

**Lighthouse, mobile, 22 December 2026, production builds on this computer:**

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Tally home | 99 | 100 | 100 | 69 | 2.1 s | 0 |
| Tally gutters | 98 | 100 | 100 | 69 | 2.3 s | 0 |
| Tally estimate | 100 | 100 | 100 | 69 | 1.7 s | 0.001 |
| Dusk home | 97 | 100 | 100 | 69 | 2.1 s | 0 |

SEO 69 is the demos' deliberate `noindex` ("page is blocked from indexing"); a client build is not blocked. After the run: CSS is inlined into each page (it blocked the first paint by about 150 ms), and the Tally hero photo's `sizes` now matches its frame, so phones fetch the 200 px file instead of 349 px.

**Features taken from a review of US and UK handyman sites (Ace Handyman Services, Taskrabbit, Fantastic Handyman), as ideas only:** visit length on the list (half-day, full-day, more), "What happens on the day" on every service page, a TV size and viewing distance table, and a reviews section that the schema allows only on a verified client site with a link to each original review. Not taken: star ratings, press logos and insurance claims (none are true of a sample business), published prices (owner decision pending).

## Phase 9: security and release checks

- [x] Code review and security review. No secrets in the browser bundle or in Git. (23 Dec 2026: secret scan clean on 206 files and the builds; no visitor HTML rendered, the two raw CSS blocks come from fixed constants, JSON-LD escaped, every new-tab link has `noopener`. Content-Security-Policy from the `securityHeaders()` build hook: own origin only, inline scripts by SHA-256, no framing; `check-build` fails if an inline script is missing from it. Checked live: 34 pages, 0 blocked scripts.)
- [ ] Every item in [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).

## Phase 10: deployment

- [ ] Demos: Cloudflare Pages previews (`pages.dev`), then `handyman-demo`, `lighting-demo` and `appliance-demo.mtkcodex.tech` by CNAME from the Vercel DNS.
- [ ] Client sites: Cloudflare, in the client's own domain zone. Recheck limits and prices first.
- [ ] Written rollback tested once before launch, on the same kind of host the client uses: a Worker, not a demo's Pages project. Errors and lead delivery checked daily for the first three days.

## Phase 11: generator and pilot clients

- [x] Command to check, build and preview a site from one config file: `node tools/site.mjs`. It never publishes.
- [x] Proof: Goodhum, an appliance repair demo built from `sites/demo-appliance/site.config.ts`. A throwaway client site was also built from it (indexable, sitemap, bot check, Worker bundle).
- [ ] Before the first client preview: branded no-send preview, proven access, and checks for that site ([gaps G2, G5, G19](../website-production/06-architecture-and-build.md#gaps)).
- [ ] Two separate scaling proofs, both unproven: [one site with 200 or more pages](../website-production/13-enterprise-architecture.md#proof-one-large-site), and [many sites kept apart](../website-production/08-scaling-to-100-sites.md#proof-many-sites).
- [ ] 2–5 real clients with written permission for facts and photos, including one switch to Jelly Bean or the client's own CRM.
- [ ] Record hours, defects and revisions per site. Two sites a day is a target to test, not a promise.

## How to continue in Claude Code

> Read docs/implementation/MASTER_IMPLEMENTATION_PLAN.md and DECISIONS.md. Start Phase N only. Meet its exit conditions, update the status table, then stop for my approval.

## Premium redesign (started 23 December 2026)

One site at a time. Tally went live on Cloudflare Pages on 23 December 2026 (108 built HTML pages, built again with the same result on 25 December; 104 routes by the [commercial count](../website-production/01-intake-and-scope.md#counting-rule)) and was merged into `main`. The smaller counts below are earlier milestones of 23 December 2026.

- [x] Tally: new look, drag-to-repair photos, tape-measure visit planner, 41 new pages (61 built files at that point), original icon set, room-by-room house, services menu, guide search, self-made repair video
- [x] Backup fonts sized to match on all three demos, so text does not move while a page loads
- [x] Tally: the owner's 22 photos are in, with two new before and after pairs (11 in all)
- [x] Tally: six-person sample team, eight more job pages, a Dallas–Fort Worth hub with six city pages, and a blog of 12 posts with a feed (95 pages at that point). Facts, sources and the open Texas plumbing question: [13-tally-local-and-blog.md](13-tally-local-and-blog.md)
- [ ] Dusk redesign
- [ ] Goodhum redesign
