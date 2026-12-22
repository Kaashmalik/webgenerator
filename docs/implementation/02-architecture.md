# Phase 1: architecture

```
Visitor -> demo site (Astro, static pages)
             |- quote form -> demo server function -> MTK Codex endpoint -> CRM, tagged "demo"
             '- Crisp chat -> Crisp -> MTK Codex webhook -> CRM inbox, tagged "demo"

After a sale: same website, connection setting changed to
             jellybean | client-crm | email
```

## Repository

```
apps/demo-punch-list     Astro site
apps/demo-dusk           Astro site (foundation now, finished in Phase 7)
packages/ui              shared accessible parts, no brand styling
packages/site-schema     Zod rules for one site's facts
packages/seo             titles, robots, sitemap, structured data
packages/connect         sends leads to the chosen destination
packages/interactions    Punch List and Dusk logic, no page code
tools/site-generator     Phase 11
design/directions        Phase 2 homepage directions
docs/implementation      this folder
```

## Lead sent by every site

The exact field names are in `packages/site-schema/src/quote.ts` and explained in [04-foundation.md](04-foundation.md). `submissionId` is the `event_id` below.

| Field | Rule |
| --- | --- |
| `site_id` | Set on the server, never trusted from the browser |
| `event_id` | Unique, used to ignore repeats |
| `kind` | `quote` or `chat` |
| `name`, `phone` or `email` | One contact method required |
| `jobs`, `message`, `zip` | Length limited |
| `landing_page`, `utm_*` | Paths and labels only |
| `consent_text`, `submitted_at` | Stored exactly as shown |
| `is_demo` | True for both demos |

## Choices

- Static pages by default. React only where state is complex; small interactions use plain script.
- Keys live in host environment settings, one per site. Rotating one site's key does not affect others.
- If the CRM is down, the demo server retries, then alerts by email. The visitor is never told a message was sent when it was not.
- Each client site gets its own deployment, keys and Crisp workspace.
