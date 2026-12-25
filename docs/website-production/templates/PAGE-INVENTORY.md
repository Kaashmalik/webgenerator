# Page inventory: [BUSINESS NAME]

Phase B, kept current until the site ends. Enterprise and multi-location orders keep their routes in [ENTERPRISE-ROUTE-INVENTORY](ENTERPRISE-ROUTE-INVENTORY.md). Guide: [03](../03-page-and-feature-library.md).

Plan from this client's questions, not from another site's list. The rows below are only the standard set.

**Its one job:** the list of routes and their counts. Gate 1, in [SITE-SPEC](SITE-SPEC.md), names its version.

**Version:** [ ]. **Batch:** the launch batch number, `conditional`, or `not counted`.
**Index:** what the live site should do. Every preview is `noindex`.
**Readiness:** `planned`, `drafted`, `approved`, `built`, `tested`.

| Path | Batch | User intent | Owner | Source facts | Assets | CTA | Canonical | Index | Readiness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 1 | | | | | | self | index | planned |
| `/services/` | 1 | | | | | | self | index | planned |
| `/services/[id]/` | 1 | | | | | | self | index | planned |
| `/about/` | 1 | | | | | | self | index | planned |
| `/estimate/` | 1 | | | | | | self | index | planned |
| `/privacy/` | not counted | | | | | | self | index | planned |
| `/terms/` | not counted | | | | | | self | index | planned |
| `/404.html` | not counted | "This page is gone" | | | | Home | self | noindex | planned |

## Counts

By the [counting rule](../01-intake-and-scope.md#counting-rule). Contracted = all batches + conditional.

| Package | Contracted | Batch 1 | Batch 2 | Conditional |
| --- | --- | --- | --- | --- |
| | | | | |

| Conditional route | Built only if | Who decides | Decision date | Result |
| --- | --- | --- | --- | --- |
| | | | | |

**Tracked, not counted:** legal [ ], error [ ], utility [ ], redirects and aliases [ ], preview-only [ ].

## Page types and batches

Growth and Enterprise only. "Sample" is the one page approved before the rest of its type.

| Page type | Routes | Template: own or shared | Sample route | Sample approved: who, date | Batch and phase | QA evidence |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## Home page sections, in order

[1, 2, 3 ... No other site may have the same order. See the [originality test](../02-design-and-brand.md#originality-test).]

## Links

| From | To | Words in the link | Why the visitor wants it |
| --- | --- | --- | --- |
| | | | |

## Old addresses

| Old URL | Decision: redirect or retire | New path | Expected code: 301, 404 or 410 | Seen after launch |
| --- | --- | --- | --- | --- |
| | | | | |

---

## Filled example (made up, HVAC, 12 contracted routes, all in batch 1)

| Path | User intent | Owner | Source facts | Assets | CTA | Canonical | Index | Readiness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Can somebody fix it this week? | Office | F1, F2, F5, F6, F9 | 01, 02 | Request a visit | self | index | drafted |
| `/services/` | Do you do this? | Office | F2, F3 | 03 | Open a service | self | index | drafted |
| `/services/ac-repair/` | It blows warm air | Lead technician | F2, F3 | 04 | Request a visit, `no-cooling` | self | index | drafted |
| `/services/furnace-repair/` | There is no heat | Lead technician | F2, F3 | 05 | Request a visit, `no-heat` | self | index | drafted |
| `/services/heat-pumps/` | Is it broken, or defrosting? | Lead technician | F2 | 06 | Request a visit | self | index | planned |
| `/services/tune-ups/` | What do you do in a tune-up? | Lead technician | F2, F10 | 07, 08 | Request a visit, `tune-up` | self | index | planned |
| `/services/new-system/` | Repair or replace? | Owner | F2, F10 | 10 | Ask for an estimate | self | index | planned |
| `/service-areas/` | Do you come to me? | Office | F5 pending | none | Request a visit | self | index | planned |
| `/pricing/` | Will I pay for the visit? | Owner | F10 pending | none | Call | self | index | planned |
| `/about/` | Who comes to my house? | Owner | F11 pending | 02, 09 | Request a visit | self | index | planned |
| `/faq/` | Small doubts before calling | Office | F9, F10 | none | Request a visit | self | index | planned |
| `/estimate/` | Send it in two minutes | Office | F7, F14 | none | Send | self | index | drafted |

| Package | Contracted | Batch 1 | Batch 2 | Conditional |
| --- | --- | --- | --- | --- |
| Premium | 12 | 12 | 0 | 0 |

The Batch column is left out above, because every row is batch 1. **Not counted:** Privacy, Terms, 404. An example with a conditional route is in the [Quillbrook order](../examples/PREMIUM-HOME-SERVICE-ORDER.md#2-page-plan).

**Home sections:** request rows, three plain facts, what we check in order, repair or replace, the team, area, request again.

| From | To | Words | Why |
| --- | --- | --- | --- |
| `/services/ac-repair/` | `/services/new-system/` | "When a repair stops making sense" | The unit is old and the price is high |
| `/pricing/` | `/estimate/` | "Request a visit" | The money question is answered |

No city pages: the client has nothing different to say about each town, so the hub covers all eight.

## Complete when

- [ ] Each page has its own intent. No two are the same.
- [ ] Each source fact exists in the brief. All are confirmed before Gate 3.
- [ ] Each page has a link in and a link out.
- [ ] The contracted number fits the agreed package, and batches plus conditional add up to it.
- [ ] Each conditional route has a condition, a person and a date.
- [ ] Enterprise: every major page type has an approved sample before its batch.
- [ ] The plan and section order were not copied from another site.
- [ ] Each old URL has a decision and an expected code.
