# Site spec: [BUSINESS NAME]

Phases A and B. Guides: [01](../01-intake-and-scope.md), [03](../03-page-and-feature-library.md), [06](../06-architecture-and-build.md).

| Field | Fill in |
| --- | --- |
| Site ID | |
| Domain, and preview address when it exists | |
| Site type now: demo identity, or verified client | |
| Package and approved number of published routes | |
| Build route, and why | |
| Shared code version or commit | |
| Nearest existing sites, from the registry | |

## Scope in five parts

Each part is quoted on its own line. What to write is in [01](../01-intake-and-scope.md#quote-five-parts-separately).

| Part | Included | Not included | Price line |
| --- | --- | --- | --- |
| 1. Published routes, by page type | | | |
| 2. Distinct layouts and page templates | | | |
| 3. Original copy, photography and generated imagery | | | |
| 4. Custom features and integrations | | | |
| 5. Launch phases and ongoing maintenance | | | |

## Journey

*Arrives from → sees → decides → acts → is told what happens next.*

[One line for the main visitor. One more only if a second group really differs.]

## Signature feature

| Field | Fill in |
| --- | --- |
| Friction it removes | |
| Feature, or "none" and why | |
| Data carried to the form, and how | |
| Without JavaScript | |
| Back and reload | |
| Wrong input | |
| What it must never do | |
| Test scenarios | |

## Request form

| Field | Fill in |
| --- | --- |
| Job IDs and labels | |
| Extra answers, sent in the note | |
| Consent sentence | |
| Message after sending, and confirmed reply time | |
| Destination in preview; destination when live | |

## Pages

See [PAGE-INVENTORY](PAGE-INVENTORY.md). Modules chosen: [ ]. Modules left out, and why: [ ].

## Out of scope

[List it. Change requests are measured against this.]

## Open questions

| Question | Blocks | Who | By |
| --- | --- | --- | --- |
| | | | |

---

## Filled example (made up)

| Field | Value |
| --- | --- |
| Site ID | `fennimore-hvac` |
| Package | Premium, 12 published routes |
| Build route | Separate app, with its own layout |
| Nearest existing site | Mendwell, because both start with a problem |
| Journey | Searches "AC not cooling" on a phone at home → sees four problems and the phone number → picks one → gives day, ZIP and phone → hears that the office calls to confirm |
| Feature | Short appointment request |
| Data carried | `?jobs=no-cooling`. Day and part of day go in the note |
| Must never | Show free slots, promise same-day, say "booked" |
| Test | Each problem reaches the preview; a closed day is refused; Back keeps the last problem; the carbon monoxide message shows for "No heat" |
| Preview destination | `preview`. Live: `email`, after Gate 6 |
| Out of scope | Live calendar, payment, financing form, chat |

| Part | Included | Not included | Price line |
| --- | --- | --- | --- |
| 1. Published routes | 12: home, services hub, 5 services, areas, pricing, about, FAQ, estimate | City pages | Set by the owner |
| 2. Layouts and templates | 6: home, services hub, service template, estimate, about, one shared text layout | | Set by the owner |
| 3. Copy and imagery | Copy for 12 routes, 4 client photos edited, 6 generated illustrations | Photo shoot | Set by the owner |
| 4. Features and integrations | Appointment request; requests by email | Calendar, chat, CRM | Set by the owner |
| 5. Launch and maintenance | One launch, 30 days of defect fixes | Monthly care, quoted if wanted | Set by the owner |

The matching config is in [06](../06-architecture-and-build.md#configuration-examples).

## Complete when

- [ ] Journey, feature and build route each have a reason.
- [ ] The feature contract has no empty row.
- [ ] All five scope parts are filled in, each with its own price line.
- [ ] Out of scope is written.
- [ ] Gate 1 approved by the client and the project owner: names, dates.
