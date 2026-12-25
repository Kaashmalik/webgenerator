# Enterprise route inventory: [BUSINESS NAME]

Phases B to G, for Enterprise and multi-location orders. It replaces the route table in [PAGE-INVENTORY](PAGE-INVENTORY.md); the home page sections and old addresses stay there. Guide: [13](../13-enterprise-architecture.md).

**Architecture:** [single location, multi-location or franchise]. **Version:** [ ]. **Layouts:** [ ].

By the [counting rule](../01-intake-and-scope.md#counting-rule). Contracted = all batches + conditional.

| Contracted | Batch 1 | Batch 2 | Batch 3 | Batch 4 | Conditional |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

| Conditional route or group | Built only if | Who decides | Decision date | Result |
| --- | --- | --- | --- | --- |
| | | | | |

**Tracked, not counted:** legal [ ], error [ ], utility [ ], redirects and aliases [ ], preview-only [ ]. Deferred service and location pairs are not contracted routes.

## 1. Page types

One row for each type. The routes must add up to the total.

| Page type | Routes | Layout | Customer need, and why it exists | Facts required | Original content | Images; may approved ones be reused? | CTA and destination | Related pages | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | |
| **Total** | | | | | | | | | |

## 2. Rules for each type

| Page type | Title and description pattern | Canonical | Index when live | Redirect when removed | Owner | Sample route, approved by, date |
| --- | --- | --- | --- | --- | --- | --- |
| | | self | | | | |

A pattern is a starting point. Each title and description is still written for its page and must be unique.

## 3. Branches

| ID, never changes | Public name | Status: open, renamed, closed | Coverage confirmed by, date | Phone and hours | Requests go to (role, not address) | Services offered |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## 4. Service and location pairs

**Decision:** `page`, `merge`, `defer`, `not offered`. The five points are in [13](../13-enterprise-architecture.md#service-and-location-pages).

| Service | Location | Offered: who, date | Wanted, and requests received by | Three local facts, with sources | Local proof | Kept current by | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

**Totals:** possible [ ], page [ ], merge [ ], defer [ ], not offered [ ]. They must add up.

## 5. Routes

Keep the full list as a CSV beside this file, one line for each route. Start from the [example](../examples/enterprise-200-routes.csv).

| Column | Rule |
| --- | --- |
| `path` | Unique, lowercase, hyphens, slash at both ends |
| `page_type`, `layout` | As in part 1 |
| `phase` | Launch batch number, or `conditional` |
| `owner` | Role that keeps it true |
| `facts_needed` | Fact numbers from the brief, once known |
| `images`, `cta`, `related` | Asset IDs, action, links |
| `canonical` | `self`, or a reason |
| `index_when_live` | `index` or `noindex` |
| `readiness` | `planned`, `drafted`, `approved`, `built`, `tested`, then `live`. Also `deferred` or `removed` |

**Ready to publish** means: facts confirmed, copy read by a person, images approved, title and description unique, links in and out, service offered there, both QA levels passed, batch approved.

## 6. Redirects

| Old path | New path, or "retired" | Why: replaced site, renamed, closed, merged | Expected code: 301, 404 or 410 | Seen live |
| --- | --- | --- | --- | --- |
| | | | | |

---

## Filled example (made up)

| Page type | Routes | Layout | Customer need, and why it exists | Facts required | Original content | Images; may approved ones be reused? | CTA and destination | Related pages | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Location | 8 | `location` | "Do you come to me, and who answers?" | Branch, coverage, hours, phone | Local introduction, what this branch does and does not do | Real branch or crew. No reuse | Request from this branch, `/estimate/?location=...` | Services offered here | 1 and 2 |

| Service | Location | Offered: who, date | Wanted, and requests received by | Three local facts, with sources | Local proof | Kept current by | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Roof repair | Marlow Ridge | Branch manager, 11 Jan 2027 | Yes, branch office | Old slate roofs, hillside access, town permit page read 12 Jan | Two real jobs, permission | Branch manager | page |
| Window repair | Marlow Ridge | Branch manager, 11 Jan 2027 | Yes, branch office | None that differ | None | Branch manager | merge |
| Roof repair | Westering | Not answered | | | | | defer |

The whole plan: [200-page worked example](../examples/ENTERPRISE-200-PAGE-PLAN.md).

## Complete when

- [ ] Part 1 adds up to the number of lines in the CSV.
- [ ] Every pair has a decision, and the totals add up.
- [ ] Every branch has a person who receives its requests.
- [ ] No route is `approved` with something missing.
- [ ] Each major page type has an approved sample before its batch.
- [ ] Contracted, batch and conditional numbers equal SITE-SPEC.
- [ ] Gate 1, in SITE-SPEC, names this version.
