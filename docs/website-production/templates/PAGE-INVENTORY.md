# Page inventory: [BUSINESS NAME]

Phase B, kept current until the site ends. Enterprise and multi-location orders keep their routes in [ENTERPRISE-ROUTE-INVENTORY](ENTERPRISE-ROUTE-INVENTORY.md). Guide: [03](../03-page-and-feature-library.md).

Plan from this client's questions, not from another site's list. The rows below are only the standard set.

**Index:** what the live site should do. Every preview is `noindex`.
**Readiness:** `planned`, `drafted`, `approved`, `built`, `tested`.

| Path | User intent | Owner | Source facts | Assets | CTA | Canonical | Index | Readiness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | | | | | | self | index | planned |
| `/services/` | | | | | | self | index | planned |
| `/services/[id]/` | | | | | | self | index | planned |
| `/about/` | | | | | | self | index | planned |
| `/estimate/` | | | | | | self | index | planned |
| `/privacy/` | | | | | | self | index | planned |
| `/terms/` | | | | | | self | index | planned |
| `/404.html` | "This page is gone" | | | | Home | self | noindex | planned |

**Package:** [Premium, Growth or Enterprise]. **Published routes:** [ ]. **Not counted:** Privacy, Terms, 404.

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

| Old URL | New path | Code | Checked after launch |
| --- | --- | --- | --- |
| | | 301 | |

---

## Filled example (made up, HVAC, 12 published routes)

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

**Package:** Premium. **Published routes:** 12.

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
- [ ] The number of published routes fits the agreed package.
- [ ] Enterprise: every major page type has an approved sample before its batch.
- [ ] The plan and section order were not copied from another site.
- [ ] Each old URL has a new path, or a decision to let it go.
