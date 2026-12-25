# Site spec: [BUSINESS NAME]

Phases A and B. Guides: [01](../01-intake-and-scope.md), [03](../03-page-and-feature-library.md), [06](../06-architecture-and-build.md).

| Field | Fill in |
| --- | --- |
| Site ID | |
| Domain, and preview address when it exists | |
| Site type now: demo identity, or verified client | |
| Page band and approved number of pages | |
| Build route, and why | |
| Shared code version or commit | |
| Nearest existing sites, from the registry | |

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
| Page band | Premium, 12 content pages |
| Build route | Separate app, with its own layout |
| Nearest existing site | Mendwell, because both start with a problem |
| Journey | Searches "AC not cooling" on a phone at home → sees four problems and the phone number → picks one → gives day, ZIP and phone → hears that the office calls to confirm |
| Feature | Short appointment request |
| Data carried | `?jobs=no-cooling`. Day and part of day go in the note |
| Must never | Show free slots, promise same-day, say "booked" |
| Test | Each problem reaches the preview; a closed day is refused; Back keeps the last problem; the carbon monoxide message shows for "No heat" |
| Preview destination | `preview`. Live: `email`, after Gate 6 |
| Out of scope | Live calendar, payment, financing form, chat |

The matching config is in [06](../06-architecture-and-build.md#configuration-examples).

## Complete when

- [ ] Journey, feature and build route each have a reason.
- [ ] The feature contract has no empty row.
- [ ] Out of scope is written.
- [ ] Gate 1 approved by the client and the project owner: names, dates.
