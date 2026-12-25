# Worked plan: 200 pages for Tamarack Row Exteriors

A roofing, siding, gutter, window and door company with eight branches. **Everything is made up**: the business, towns, people and dates. The name was not searched, and nothing was built. Guide: [13](../13-enterprise-architecture.md).

**Full route list:** [enterprise-200-routes.csv](enterprise-200-routes.csv), **200 routes on 19 layouts**. By the [counting rule](../01-intake-and-scope.md#counting-rule):

| Contracted | Batch 1 | Batch 2 | Batch 3 | Batch 4 | Conditional | Tracked, not counted |
| --- | --- | --- | --- | --- | --- | --- |
| **200** | 25 | 68 | 59 | 48 | 0 | Privacy, Terms, 404 |

All routes are `planned`. A plan is a ceiling: when a batch is frozen, a route whose facts or photos did not arrive becomes conditional, with an owner and a date, or a change request removes it. The 50 deferred pairs below are not contracted routes.

**This plan proves arithmetic, not production.** Building, checking and rolling back a site of this size is [unproven](../13-enterprise-architecture.md#proof-one-large-site).

## Breakdown

| Page type | Routes | Layouts | Path |
| --- | --- | --- | --- |
| Home | 1 | 1 | `/` |
| Services hub | 1 | 1 | `/services/` |
| Audience hub | 2 | 1 | `/residential/`, `/commercial/` |
| Service | 24 | 1 | `/services/roof-repair/` |
| Commercial service | 6 | 1 | `/commercial/apartment-buildings/` |
| Locations hub | 1 | 1 | `/locations/` |
| Location | 8 | 1 | `/locations/marlow-ridge/` |
| Service at a location | 48 | 1 | `/locations/marlow-ridge/roof-repair/` |
| Projects hub | 1 | 1 | `/projects/` |
| Project | 36 | 1 | `/projects/slate-roof-marlow-ridge/` |
| Listing hub | 5 | 1 | `/guides/`, `/checklists/`, `/compare/`, `/team/`, `/questions/` |
| Guide | 30 | 1 | `/guides/repair-or-replace-a-roof/` |
| Checklist | 8 | 1 | `/checklists/fall-gutter-check/` |
| Comparison | 7 | 1 | `/compare/asphalt-or-metal-roof/` |
| Person | 10 | 1 | `/team/carla-mendes/` |
| Question topic | 6 | 1 | `/questions/insurance-claims/` |
| Company page | 3 | 1 | `/about/`, `/how-we-work/`, `/careers/` |
| Pricing | 1 | 1 | `/pricing/` |
| Request | 2 | 1 | `/estimate/`, `/contact/` |
| **Total** | **200** | **19** | |

**Why this matters in a quote:** 48 local pages are one layout, but 48 pieces of research, copy and proof.

## Launch sequence

| Phase | What | Routes | Total live |
| --- | --- | --- | --- |
| **1. Core conversion** | Home, services hub, both audience hubs, 12 main services, locations hub, 3 branches, about, how we work, pricing, estimate, contact | 25 | 25 |
| **2. Confirmed services and locations** | 12 services, 6 commercial, 5 branches, 20 local services, projects hub and 12 projects, team hub and 10 people, careers | 68 | 93 |
| **3. Local depth and proof** | 28 local services, 24 projects, question hub and 6 topics | 59 | 152 |
| **4. Supporting content** | 3 hubs, 30 guides, 8 checklists, 7 comparisons | 48 | 200 |

Phase 1 can win work alone. Until a type is live, no menu or page links to it. In phase 1 the commercial hub therefore explains the work itself and leads to the request.

## What each page type needs

| Page type | Customer need, reason to exist | Facts required | Original content | Images, and reuse |
| --- | --- | --- | --- | --- |
| Home and hubs | "Do they do this, near me?" Leads to the right page | Services, branches | Introduction, honest limits | Own hero. Hubs may reuse approved pictures |
| Service | "Is this my problem, and what happens?" | Scope, exclusions, license if needed | Signs, checks, process, questions | Own detail. An approved shared picture is fine |
| Commercial service | "Can you work around our tenants?" | Access, hours, paperwork | Process for managers | Own. No homeowner pictures |
| Location | "Who comes here, and who answers?" | Coverage, hours, phone, services offered | What this branch does, and does not | Real branch or crew. **No reuse** |
| Service at a location | "What is different about this here?" | [Five points](../13-enterprise-architecture.md#service-and-location-pages) | At least three local facts | Real and local. **No reuse** |
| Project | "Have you done one like mine?" | Real job, permission, date, scope | What was found and decided | Real only. Its photo may appear on its service and location pages |
| Guide, checklist, comparison | "What should I know before I call?" | Sources, technical reviewer | The answer, and when to call | Drawing or approved picture. Reuse is fine if it shows the exact thing |
| Person | "Who will I meet?" | Consent, role, branch | Their own words | Real portrait |
| Question topic | "What about insurance, weather, permits?" | Confirmed policy | Answers from the office | None |
| Company, pricing, request | "Can I trust them, what does it cost, how do I start?" | History, approved prices, who replies | All of it | Real people or none |

| Page type | CTA → destination | Related | Metadata | Canonical and index | Redirect when removed | Owner | Approval |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home and hubs | Get estimate → `/estimate/` | Main children | Brand and service, no town list | Self, index | Never removed | Marketing | Planned |
| Service | Get estimate → `/estimate/?jobs=...` | Branches that offer it, project, guide | Problem and service | Self, index | Nearest service | Service manager | Planned |
| Commercial service | Request a site visit → `/estimate/?jobs=...` | Commercial hub | Kind of building and service | Self, index | Commercial hub | Commercial manager | Planned |
| Location | Request from this branch → `/estimate/?location=...` | Its services, projects, people | Town and main services | Self, index | Branch that took over, or the hub | Branch manager | Planned |
| Service at a location | Same, with the service added | Main service, branch, local project | Service, town and the local point | Self, index. Never canonical to a sister page | Its location page | Branch manager | Planned |
| Project | Get estimate → `/estimate/?jobs=...` | Service and location | What was done, where | Self, index | Projects hub | Marketing | Planned |
| Guide, checklist, comparison | Related service, then estimate | Service or project | The question itself | Self, index | Closest guide | Content editor | Planned |
| Person | Get estimate → `/estimate/` | Branch | Name and role | Self, index | Team hub, the day they leave | Operations | Planned |
| Question topic | Call or estimate | Service | The topic | Self, index | Questions hub | Office | Planned |
| Company, pricing, request | Get estimate, or Send | Locations | Plain | Self, index | Closest page | Office or owner | Planned |

**Ready to publish** has one meaning, in the [inventory template](../templates/ENTERPRISE-ROUTE-INVENTORY.md#5-routes). Today no route has it. `?location=` is a proposal, not a feature.

## Service and location decisions

Eight branches times 24 services makes **192 possible pairs**.

| Decision | Pairs | Example |
| --- | --- | --- |
| Page | 48 | Roof repair at Marlow Ridge: slate roofs, steep access, two real jobs |
| Merge into the location page | 62 | Storm doors at Westering: offered, but nothing local to say |
| Defer | 50 | Siding repair at Linden Bay: the manager has not confirmed it |
| Not offered | 32 | Skylight installation at Westering |
| **Total** | **192** | |

| Branch | Local service pages |
| --- | --- |
| Marlow Ridge | 10 |
| Easthaven | 8 |
| Copper Falls | 7 |
| Linden Bay | 6 |
| Fort Garrick | 6 |
| Saltmere | 5 |
| Upper Quill | 4 |
| Westering | 2 |
| **Total** | **48** |

The numbers are uneven on purpose. Equal numbers for every branch are a sign that a machine chose them.

## Samples before batches

Ten samples are approved before their batches: service, commercial service, location, service at a location, project, guide, checklist, comparison, person and question topic. Hubs, company pages, request pages and single pages are approved one by one.

## If something changes

- **Saltmere closes.** Its location page and 5 local pages, 6 routes, leave the menu, hub and sitemap. Each redirects to the branch that agreed to take the area, or to `/locations/`. Two people move to other branches. Projects stay: the work was real.
- **Upper Quill is renamed.** The internal ID stays. Five paths change, with five redirects.
- **A photo permission is withdrawn.** The project comes down the same day and redirects to `/projects/`.

## Design

One client, so one design: its own twelve choices, checked against [every other site](../02-design-and-brand.md#originality-test). Nineteen layouts share one grid, type and button system, but a project does not look like a service page with other words.

## What was checked

A script made the CSV and counted it: 200 different paths, 19 layouts, phases of 25, 68, 59 and 48. The [proposed inventory check](../13-enterprise-architecture.md#proposed-inventory-check) found no problem in it, with invented branch data. No page, link or journey exists to be tested.
