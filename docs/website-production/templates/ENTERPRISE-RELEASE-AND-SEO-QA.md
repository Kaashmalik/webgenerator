# Enterprise release and SEO QA: [BUSINESS NAME], batch [NUMBER]

Phase F, one copy for each batch. Guide: [13](../13-enterprise-architecture.md#5-two-levels-of-qa). It adds to [ACCEPTANCE-AND-RELEASE](ACCEPTANCE-AND-RELEASE.md) and [RELEASE-AND-HANDOFF](RELEASE-AND-HANDOFF.md), and does not replace them. **Its one job:** route and layout evidence for one batch.

**Result words:** `passed`, `failed`, `not run`, with the reason.

## Batch

| Field | Fill in |
| --- | --- |
| Batch, phase, commit | |
| Routes added, changed, removed (link to the list) | |
| Page types, and approved sample of each | |
| Branches affected | |
| Preview address, and who can open it | |

## Level 1: every route

| ID | Check | How, today | Pages checked, of total | Result | Evidence |
| --- | --- | --- | --- | --- | --- |
| ROUTE-1 | No path twice; path form correct | Script or spreadsheet on the CSV | | | |
| ROUTE-2 | Built pages equal the approved list: none missing, none extra | Compare the CSV with `dist` | | | |
| ROUTE-3 | No broken internal link | `corepack pnpm test:build`, once it covers this site (G5) | | | |
| ROUTE-4 | Required content present, no filler, no pending claim | Search `dist`; a person reads each page | | | |
| ROUTE-5 | Canonical equals the page's own live address | Script on `dist` | | | |
| ROUTE-6 | Title, description and H1 present; titles and descriptions unique | Script on `dist` | | | |
| ROUTE-7 | Sitemap holds exactly the routes marked `index` | Compare. In a `noindex` preview there is no sitemap: use a local live build | | | |
| ROUTE-8 | Each service at a location is offered there | Inventory against the branch list | | | |
| ROUTE-9 | No paragraph shared between sister pages, apart from approved common text | Script; model in Tally's city-page test | | | |
| ROUTE-10 | Each page has a useful link in and out | Script, and a person for "useful" | | | |
| ROUTE-11 | Removed and old paths give their approved answer: one 301 to a live page, or 404 or 410 | Request each one | | | |

These rows give the detail behind [SEO-1 to SEO-7](../04-content-seo-and-local-seo.md#seo-release-checks) for a batch. In ACCEPTANCE-AND-RELEASE, link to them.

## Level 2: each layout and journey

Two pages of each layout that is used more than once: a short one and a long one. Every page with a layout of its own is tested itself.

| Layout | Pages | Five widths | Images and crops | Keyboard and axe | Lighthouse | Result |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

| Journey | Start | Passed at 390 and 1440 px | Right branch and service shown | Preview shows both |
| --- | --- | --- | --- | --- |
| Home → service → estimate | | | | |
| Location → service → local request | | | | |
| Guide → service or project → estimate | | | | |
| ZIP of another branch; ZIP nobody covers | | | | |
| Closed branch, old link | | | | |

## Branch confirmations

Needed before Gate 4. Gates 3 to 6 for this batch are recorded only in its [ACCEPTANCE-AND-RELEASE](ACCEPTANCE-AND-RELEASE.md), with one Gate 6 row for each new branch.

| What | Who | Date, commit | Conditions |
| --- | --- | --- | --- |
| Local pages of each branch | Branch manager | | |

## After release

| Check | Seen | Time |
| --- | --- | --- |
| Deployment ID, and the previous one for rollback | | |
| Index tag, header and canonical on one page of each type | | |
| Sitemap opens, with the expected number of routes | | |
| One approved test request for each new branch arrives once, in the right place | | |
| Old and removed addresses give their approved code | | |
| Sitemap sent in Search Console, if approved | | |
| 7 and 28 days: indexing, errors, requests by branch | | |

## What went live

| Date | Batch | Commit, deployment ID | Routes added | Changed | Removed, redirect | Total now | Rollback target |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

---

## Filled example (made up)

| ID | Check | How, today | Pages checked, of total | Result | Evidence |
| --- | --- | --- | --- | --- | --- |
| ROUTE-6 | Titles unique | Script on `dist` | 93 of 93 | failed | Two locations share a description. Being rewritten |
| ROUTE-9 | No shared paragraph | Script | 20 of 20 local pages | passed | Output saved |
| ROUTE-11 | Redirects | Request each one | 0 of 14 | not run | Only possible after release |

| Date | Batch | Commit, deployment ID | Routes added | Changed | Removed, redirect | Total now | Rollback target |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 9 Feb 2027 | 1 | `<commit>`, `<id>` | 25 | 0 | 14 old addresses, 301 | 25 | Old site |

## Complete when

- [ ] Every Level 1 check covers **all** routes, or says which were not checked.
- [ ] Every layout and journey in the batch has a Level 2 result.
- [ ] A person read each new page.
- [ ] Branch confirmations, and the gates in ACCEPTANCE-AND-RELEASE, name this batch and commit.
- [ ] "What went live" is filled in, and the inventory says `live` only for those routes.
