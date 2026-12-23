# Service map

Each category in the [service expansion plan](MTK_Codex_Service_Expansion_Plan.md), and where it lives. No address or quote job id was changed or removed, so no redirects are needed. **All service scope on the demos is sample copy, pending client confirmation.**

| Category | Destination | Quote job ids | Status |
| --- | --- | --- | --- |
| General handyman service | Punch List `/services/` | all | Existing, improved |
| General handyman repair | Punch List `/services/general-repairs/` | `faucet`, `fan`, `cabinet`, `shelf` | Existing, improved |
| Painting | Punch List `/services/drywall-and-painting/` | `paint` | Existing, improved. Own page **deferred**, see below |
| Drywall | Punch List `/services/drywall-and-painting/` | `drywall` | Existing, improved. Own page **deferred**: it would repeat this one |
| Gutter | Punch List `/services/gutters/`, under Gutters and outside | `gutter-cleaning`, `gutter` | **New page** |
| Garage door | Punch List `/services/garage-doors/`, under Doors and windows | `garage-door`, assessment required | **New page**. Springs, cables and openers go to a specialist |
| Pressure washing | Punch List `/services/pressure-washing/`, under Gutters and outside | `pressure-wash` | **New page** |
| Gates | Punch List `/services/gutters-and-outside/` | `gate` | Existing, improved |
| Sliding windows and doors | Punch List `/services/doors/` | `sliding-window`, `sliding-door`, `door` | Existing, improved |
| Mounting and shelves | Punch List `/services/mounting-and-shelves/` | `tv-mount`, `shelf` | Existing, improved |
| Furniture assembly | Punch List `/services/furniture-assembly/` | `furniture`, `cabinet` | Existing, improved |
| Plumbing | Minor fixtures on Punch List general repairs; the whole trade in the agency catalog | `faucet` | Existing |
| Lights installation | Dusk: permanent `/services/roofline/`, holiday `/services/holidays/`, landscape `/services/path/` and `/services/trees/` | `roofline`, `holidays`, `path`, `trees` | Existing, improved |
| Appliance | Agency catalog, "Appliance repair" | | Listed. Demo **deferred**: first in line for a new demo |
| Moving, junk removal | Agency catalog, "Moving and junk removal" | | **Added**. Demo **deferred**: second in line |
| Carpet and upholstery cleaning, window cleaning | Agency catalog, "Cleaning" | | Listed, wording widened. Demo **deferred**: third in line |
| Duct, vent and chimney cleaning | Agency catalog, "Duct, vent and chimney care" | | **Added**. Demo **deferred**: no confirmed scope |
| Electrical | Agency catalog, "Electrical" | | Listed. Not promoted on Punch List: needs a licensed provider |
| Roofing | Agency catalog, "Roofing and gutters" | | Listed |
| Carpet installation and repair | Agency catalog, "Flooring and tile" | | Listed, wording widened |
| Other services | Agency catalog, "Other home services" | | Listed |

## Tally pages added on 23 December 2026

All words are samples and need a real client's confirmation before use.

- **Job pages** (`content/topics.ts`): drywall repair, interior painting, interior doors, sliding doors and windows, TV mounting, shelves and pictures, faucets, ceiling fans, cabinets and drawers, gates.
- **Added after studying two national handyman sites:** caulking and weatherstripping, grab bars and handrails, a page for each of six rooms (`content/rooms.ts`), and guides that answer common search questions. Ideas only: no wording, artwork or claims were taken.
- **Guides** (`content/guides.ts`): half-day visits, handyman or licensed trade, writing a punch list, sticking doors, wall anchors, water shutoff, seasonal checks, preparing for a visit, handyman cost, drywall, TV height, clogged downspouts, pressure washing, caulk or weatherstripping.
- **Ready-made lists** (`content/lists.ts`): before you sell, moving in, rental turnover, before winter. Nothing is ticked for the visitor.
- **Company pages:** how it works, pricing (how a quote is built, with no invented prices).
- **Also left out on purpose:** star ratings, guarantees, press mentions, insurance claims and ZIP lookup. A made-up business has none of these. A real client adds its own, with proof.
- **Town pages:** first left out, then approved by the owner on 23 December 2026 for six Dallas–Fort Worth cities. Each has its own facts. See [13-tally-local-and-blog.md](13-tally-local-and-blog.md).

## Tally team, job, city and blog pages, 23 December 2026

- **Eight job pages:** beds and wardrobes, desks and shelving units, ceilings and cracks, locks and handles, curtain rods and blinds, fence repair, deck boards, toilets. No job id was added. Five of them (locks, curtains, fence, deck, toilets) have no job to tick, so the page asks for a line in the quote form (`write` in `content/services.ts`).
- **Team, cities and blog:** [13-tally-local-and-blog.md](13-tally-local-and-blog.md).

## Deferred

- **Interior painting photo:** the page exists since 23 December 2026, for single walls, trim and doors. It borrows the outdoor painter photo until an indoor one arrives (`media/incoming/tally/PROMPTS.md`).
- **Lighting compatibility guide:** needs checked facts for each brand, with sources. Until then the Dusk pages ask for the brand and model and promise nothing.
- **New specialist demos:** each needs its own approval, scope and photos.

## Picture gaps

- Garage doors: no before and after pair. The roller close-up is 349 pixels wide.
- Furniture assembly: no before and after pair, and no photo of assembly.
- Interior painting and TV mounting: no matching photo. Prompts are in `media/incoming/tally/PROMPTS.md`.

## How the pages work

- Punch List: `content/services.ts` holds the words, and `topics` in it lists the pages that sit under a service. All 29 pages share `pages/services/[service].astro`.
- Every page says what the technician can handle, what is confirmed first, what goes to another trade, and how to ask for an estimate. It links to Projects and Service areas.
- Reading a page selects nothing. A job joins the list only when the visitor ticks it, or on Dusk when they press the quote button.

## Added 23 December 2026: from a job to an estimate

- **Eight job pages:** trim and baseboards, floor repairs, stairs and railings, tile and grout, window and door screens, pet doors, childproofing, closet and garage storage. They have no job of their own to tick, so no job id was added.
- **Jobs without a tick box:** their link opens `/estimate/?about=<page id>`. The note starts with the name of the job. Any ticked jobs travel in `?jobs=` as before. An unknown id does nothing.
- **Helpful to mention:** the quote form lists what to write for each ticked or named job. The lines come from "What we confirm before the visit" on that job's page.
- **Job finder:** `/services/` searches all 31 job pages by symptom ("drip", "won't close") and by service.
- **Customer pages:** `/for/` with landlords, older homeowners and small businesses. **Contact:** `/contact/`.
- **Left out:** gift cards, financing, memberships, guarantees, reviews, careers and light-fixture wiring. Each needs a real business, a real promise or a licensed trade behind it.
