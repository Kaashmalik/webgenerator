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

## Deferred

- **Interior painting page:** no approved photo of indoor painting, and whole-room scope is not confirmed. The one before and after pair is a drywall repair.
- **Lighting compatibility guide:** needs checked facts for each brand, with sources. Until then the Dusk pages ask for the brand and model and promise nothing.
- **New specialist demos:** each needs its own approval, scope and photos.

## Picture gaps

- Garage doors: no before and after pair. The roller close-up is 349 pixels wide.
- Furniture assembly: no before and after pair, and no photo of assembly.
- Interior painting: none.

## How the pages work

- Punch List: `content/services.ts` holds the words, and `topics` in it lists the pages that sit under a service. All nine pages share `pages/services/[service].astro`.
- Every page says what the technician can handle, what is confirmed first, what goes to another trade, and how to ask for an estimate. It links to Projects and Service areas.
- Reading a page selects nothing. A job joins the list only when the visitor ticks it, or on Dusk when they press the quote button.
