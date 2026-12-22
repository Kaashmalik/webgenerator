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
| 5 | MTK Codex connection (Crisp and forms) | Local preparation **approved** at `68de2da`. **Not connected**; the first public release is browser-only: [07-lead-connection.md](07-lead-connection.md) |
| 6 | MTK Codex service page | Built on the local branch `feat/home-service-websites` in the `mtkcodex` repository. **Not published**: [11-service-page.md](11-service-page.md) |
| 7 | Dusk demo | All pages built. Brand compatibility guide and owner approval open: [10-dusk.md](10-dusk.md) |
| 8 | SEO, accessibility, performance | Some automated checks done. Lighthouse and manual checks open |
| 9 | Security and release checks | Not started |
| 10 | Deployment | Not started |
| 11 | Generator and pilot clients | Not started |

Service growth across the demos and the agency catalog follows the [service expansion plan](MTK_Codex_Service_Expansion_Plan.md). Current state: [12-service-map.md](12-service-map.md).

## Rules for every phase

1. Finish, test and record a phase, then stop for owner approval.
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
- [x] Deployment guide for Vercel and Cloudflare.
- [ ] CI run on GitHub. The workflow is written, but cannot run until the owner approves a push.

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

**5b, real connection:** the list below. Not started, needs approval.

Work happens on a branch of the `mtkcodex` repository.

- [ ] Owner creates a free MTK Codex Crisp workspace.
- [ ] Protected webhook for Crisp messages: per-site key compared in constant time, Website ID matched on the server, duplicates ignored, event saved before processing.
- [ ] Protected endpoint for demo quote forms, called by the demo's server and never by the browser.
- [ ] Migration so the inbox accepts the new channel. Its current check allows only `web`, `whatsapp` and `email`.
- [ ] Demo leads tagged `demo`, kept out of reports, digests, sequences and automations. Suggested deletion after 30 days.
- [ ] `packages/connect` targets: `mtkcodex`, `jellybean`, `client-crm`, `email`.

**Exit:** one test chat and one test quote each arrive once, correctly tagged. Wrong key, repeat and oversized requests are refused. Owner approves the migration and deploy.

## Phase 6: MTK Codex service page

- [x] `/services/home-service-websites` in the existing service structure: `services.ts`, guide, depth and SEO entries, showcase section.
- [x] 16 trades listed honestly: two with a demo built, 14 on request.
- [x] Existing contact form, with the service as the source. The demo name is not passed on.
- [x] Price shown as "Request a quote" until the owner approves figures.
- [x] That repository's own checks pass; claims register and master plan updated.

**Status:** built locally, not published. See [11-service-page.md](11-service-page.md).

**Exit:** page and Punch List demo ready to publish together.

## Phase 7: Dusk demo

- [x] Home, roofline lighting, landscape lighting, holiday lighting, repairs and service, gallery, estimate, legal pages.
- [x] Interactive light scene with keyboard control, reduced-motion support and a still image without JavaScript.
- [ ] Compatibility guide. Brand names (Govee, Eufy, Lumary, Enbrighten) only as checked facts, each with source and date.

- [x] Headline contrast on phones and tablets fixed: see the evidence in [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).

**Status:** built locally, not published. See [10-dusk.md](10-dusk.md).

**Exit:** owner approves. It must not look like a recoloured Punch List.

## Phase 8: SEO, accessibility, performance

- [ ] Titles, descriptions, canonicals, sitemap, robots, social images. Structured data only for true facts.
- [ ] Demos stay `noindex`. The service page is indexed.
- [ ] WCAG 2.2 AA: automated checks plus a manual keyboard and contrast pass, including text over photos.
- [ ] Mobile lab targets: LCP under 2.5 s, CLS under 0.1, Lighthouse 95+ on main pages, measured with Crisp loaded.

## Phase 9: security and release checks

- [ ] Code review and security review. No secrets in the browser bundle or in Git.
- [ ] Every item in [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).

## Phase 10: deployment

- [ ] Demos: Vercel previews, then `handyman-demo.mtkcodex.tech` and `lighting-demo.mtkcodex.tech`.
- [ ] Client sites: Cloudflare, in the client's own domain zone. Recheck limits and prices first.
- [ ] Written rollback tested once before launch. Errors and lead delivery checked daily for the first three days.

## Phase 11: generator and pilot clients

- [ ] Command to check, build and preview a site from one config file. It never publishes by itself.
- [ ] Proof: a third trade built from config without copying code. Garage door or appliance repair are good candidates.
- [ ] 2–5 real clients with written permission for facts and photos, including one switch to Jelly Bean or the client's own CRM.
- [ ] Record hours, defects and revisions per site. Two sites a day is a target to test, not a promise.

## How to continue in Claude Code

> Read docs/implementation/MASTER_IMPLEMENTATION_PLAN.md and DECISIONS.md. Start Phase N only. Meet its exit conditions, update the status table, then stop for my approval.
