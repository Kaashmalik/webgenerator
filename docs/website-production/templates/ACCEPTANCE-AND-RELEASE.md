# Acceptance and release: [BUSINESS NAME]

Phases D to F. Guide: [07](../07-qa-release-and-maintenance.md). **Its one job:** the evidence for one release, and the only record of Gates 3 to 6. An Enterprise order has one copy for each batch.

**Result words:** `passed`, `failed`, `not run`, `pending`. Write `passed` only if it ran on the release commit and somebody read the result. Give a reason for `not run`, and a person and date for `pending`. **An empty result means pending.**

## Release

| Field | Fill in |
| --- | --- |
| Package, and the batch or phase this release covers | |
| Commit or build artifact | |
| Shared code version | |
| Preview address, and who can open it | |
| Every other hostname the host made | |
| Live address, and the one approved hostname | |
| Host project name: equal in `wrangler.jsonc` and in the registry | |
| Contact path at launch: form, or phone only with change request number | |
| Release person and stand-in | |

## Private preview

On the deployed preview, before Gate 4. Explained in [07](../07-qa-release-and-maintenance.md#preview-checks).

| ID | Check | Result | Who, date, evidence |
| --- | --- | --- | --- |
| PREVIEW-1 | Owner confirmed the repository is private, before client material was saved | | |
| PREVIEW-2 | Client's brand, "Private preview" notice, no "made-up business" | | |
| PREVIEW-3 | Invited person opens three pages | | |
| PREVIEW-4 | Signed-out person is refused: pages, image, `/_astro/` file, share picture, sitemap | | |
| PREVIEW-5 | The same on every other hostname | | |
| PREVIEW-6 | `noindex` in tag and header | | |
| PREVIEW-7 | No sitemap, none named in `robots.txt` | | |
| PREVIEW-8 | Form sent: zero requests to `/api/quote`, the bot check, a CRM or chat | | |
| PREVIEW-9 | No live settings on the host, no keys in the files | | |
| PREVIEW-10 | This site's name in the build check output | | |
| PREVIEW-11 | This site's journeys and widths | | |

## Checks

| Check | Command or method, and the sites it covered | Commit | Result | Evidence |
| --- | --- | --- | --- | --- |
| Full check | `corepack pnpm check` | | | |
| Config, template sites only | `node tools/site.mjs check <id>` | | | |
| Edge, Firefox, WebKit | `PW_BROWSER=...` | | | |
| Links, images, H1, headers | `corepack pnpm test:build`, once it covers this site | | | |
| **Originality of the built site**, all eight rules, every site | Registry and screenshots | | | |
| Keyboard and focus | By hand | | | |
| Contrast over photos | Measured | | | |
| No other brand in the build | Search `dist` | | | |
| iPhone, Safari | Person, device, version | | | |
| Android, Chrome | Person, device, version | | | |

## Design acceptance

IDs are explained in [07](../07-qa-release-and-maintenance.md#design-acceptance), the [logo guide](../11-logo-and-brand-guide.md#checks) and the [theme selector](../10-theme-selector.md#checks). One row for each check that failed or was not run; groups that passed can share a row.

| Checks | Result | Evidence |
| --- | --- | --- |
| LOGO-1 to LOGO-11, on the built site | | |
| THEME-3 to THEME-8, on the built site | | |
| USE-1 to USE-10 | | |
| WIDTH-1 to WIDTH-9 | | |
| SPEED-1 to SPEED-8 | | |

**Screenshots:** home, detail and conversion page at 360, 390, 768, 1024 and 1440 px: [folder].

### Lighthouse, mobile

Conditions: [date, computer, Chrome and Lighthouse version, address, three runs, median].

| Page | Baseline commit | Performance, LCP, shift | Final commit | Performance, LCP, shift | Trade-off, or reason for a drop |
| --- | --- | --- | --- | --- | --- |
| Home | | | | | |
| Detail | | | | | |
| Quote | | | | | |

| Extra: font, video, animation, chat, analytics | Size | Loads when | Decision |
| --- | --- | --- | --- |
| | | | |

## SEO against the inventory

Explained in [04](../04-content-seo-and-local-seo.md#seo-release-checks). Inventory version: [ ]. Artifact: a local live build of [commit].

| ID | Expected, from the inventory | Artifact: seen, result | Deployed: seen, result, time |
| --- | --- | --- | --- |
| SEO-1 | Routes in this release: [ ]; not counted: [ ] | | |
| SEO-2 | Canonical host: [ ] | | |
| SEO-3 | Routes in the sitemap: [ ] | | |
| SEO-4 | `noindex` pages: [ ] | | |
| SEO-5 | Redirected: [ ]; retired with 404 or 410: [ ] | | |
| SEO-6 | Unique titles and descriptions, one H1 | | |
| SEO-7 | Structured data type: [ ] | | |

## Lead delivery

Explained in [07](../07-qa-release-and-maintenance.md#lead-checks). For a phone-only launch write "phone only, CR-[ ]" and test the number instead.

| ID | Check | Staging: result, evidence | Live: result, evidence |
| --- | --- | --- | --- |
| LEAD-1 | Right destination, site and jobs | | |
| LEAD-2 | One accepted request | | |
| LEAD-3 | Duplicate makes one | | not repeated |
| LEAD-4 | Failure is honest, and recovery works | | not repeated |
| LEAD-5 | A person confirms receipt: name, time | | |
| LEAD-6 | Test request deleted | | |

## Rollback rehearsal

On a private target set up like this client's host. Explained in [07](../07-qa-release-and-maintenance.md#rollback).

| ID | Check | Result | IDs, person, minutes, evidence |
| --- | --- | --- | --- |
| ROLL-1 | Versions A and B released | | |
| ROLL-2 | Back to A | | |
| ROLL-3 | Smoke check after going back, with the contact path | | |
| ROLL-4 | What did not come back, and who repairs it | | |

## Journeys

| No. | Journey | 390 px | 1440 px | Keyboard | Evidence |
| --- | --- | --- | --- | --- | --- |
| J1 | | | | | |

Use J1 to J12 from the [guide](../07-qa-release-and-maintenance.md#journeys-to-test), in this client's words.

## Specialist reviews

| Area | Reviewer, real name | Open blockers | Open majors | File |
| --- | --- | --- | --- | --- |
| | | | | |

## Content and assets

- [ ] No pending or sample fact is left
- [ ] Enterprise: the approved sample of each page type is linked, and each new page has its own useful content
- [ ] Copy and assets are the versions named in Gate 3 below
- [ ] Privacy text matches what the site does today

## Open issues

| No. | Issue | Effect on visitors | Blocks release? | Owner | By |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Approvals

Gates 1 and 2 are in [SITE-SPEC](SITE-SPEC.md) and [BRAND-APPROVAL](BRAND-APPROVAL.md). What each gate decides: [gates](../README.md#gates).

| Gate | Exactly what | Version or commit | Who | Date | Conditions |
| --- | --- | --- | --- | --- | --- |
| 3. Content and assets | Copy and SEO map version, asset register version, deferred items by name | | Client | | |
| 4. Preview, after QA | Candidate | | Owner | | |
| 4. Preview, after QA | Candidate | | Client | | |
| 5. Publish | Artifact, address and contact path | | Client and owner | | |
| 6. Live requests | Destination and receiver | | Owner, client | | |
| 6. Chat or other tool | | | Owner, client | | |

**Single actions the owner said yes to.** Not gates. One yes for each.

| Action: preview upload, deploy, DNS change | Target | Who | Date |
| --- | --- | --- | --- |
| | | | |

## Release day

Deploy, smoke check, rollback, access and handover are recorded in [RELEASE-AND-HANDOFF](RELEASE-AND-HANDOFF.md).

---

## Filled example (made up, preview stage)

| Check | Command or method | Commit | Result | Evidence |
| --- | --- | --- | --- | --- |
| Full check | `corepack pnpm check` | `<commit>` | failed | One axe problem on `/pricing/`: contrast 4.1. Fix in progress |
| WebKit | `PW_BROWSER=webkit` | `<commit>` | passed | Output saved |
| iPhone, Safari | | | not run | Waiting for the device, 20 Jan |

| No. | Journey | 390 px | 1440 px | Keyboard | Evidence |
| --- | --- | --- | --- | --- | --- |
| J1 | "No cooling" → day → contact → preview shows all three | passed | passed | passed | `fennimore-hvac.spec.ts` |
| J3 | Change to "No heat", Back, Forward: latest shows | passed | passed | passed | `fennimore-hvac.spec.ts` |

| No. | Issue | Effect | Blocks release? | Owner | By |
| --- | --- | --- | --- | --- | --- |
| 1 | License number pending | About page cannot name it | Yes | Client | 18 Jan |

**Decision:** not ready for Gate 4 or 5. Three blockers: contrast, license, iPhone check. PREVIEW, SEO, LEAD and ROLL checks are all still pending.

## Complete when

- [ ] Each check says `passed`, or has a written exception from the project owner. Preview access, lead routing, private data, index signals and rollback [cannot have one](../07-qa-release-and-maintenance.md#what-ready-means).
- [ ] 15 screenshots, and a Lighthouse baseline and final, are linked.
- [ ] Gates 4 and 5 name this commit. With a form, Gate 6 is approved too. Without one, the phone-only change request is linked.
- [ ] Each [specialist review](SPECIALIST-REVIEW.md) is closed, with no open blocker.
- [ ] RELEASE-AND-HANDOFF is ready to fill in, with its rollback target.
