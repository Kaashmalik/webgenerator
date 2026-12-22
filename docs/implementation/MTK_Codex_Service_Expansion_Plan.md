# MTK Codex service expansion plan

## What the priorities rest on

The owner approved using a private JellyBean report to set the order of this work. The categories below are listed in that order. The order is a starting point for page priorities; sales, completed jobs, geographic coverage and capacity require their own evidence.

The report, its figures, and any customer names, phone numbers or messages stay outside both website repositories, build output, public files, fixtures and deployment artifacts.

## Recommended destinations

| Report category | Destination and implementation priority |
| --- | --- |
| Appliance | MTK Codex appliance repair offering and first dedicated specialty demo candidate. Keep availability gated by the actual operator. |
| Moving | MTK Codex moving-company website offering. Consider a dedicated demo after appliance repair. |
| General handyman service | Punch List services hub. |
| Painting | Existing Punch List drywall and painting page. Add an Interior Painting page when there is enough distinct content and approved scope. |
| General handyman repair | Existing Punch List general repairs page. Merge terminology with general handyman service in navigation and estimate choices. |
| Garage door | High-priority Punch List topic. Add a dedicated page if confirmed scope warrants it. Keep assessment-required handling and route technical repair to a qualified provider. |
| Lights installation | Dusk. Link confirmed permanent, holiday and landscape lighting pages from its services hub. |
| Gutter | Punch List exterior hub. Add a distinct gutter page with separately described cleaning and minor repair where confirmed. |
| Carpet and upholstery cleaning | Dedicated cleaning-industry offering on MTK Codex. |
| Plumbing | Confirmed minor fixture work on Punch List. Whole-trade plumbing belongs in the MTK Codex industry catalog or a specialist site. |
| Junk removal | MTK Codex moving and junk removal grouping with separate service descriptions. |
| Drywall | Existing Punch List drywall and painting page, with a dedicated drywall page only when independently useful. |
| Pressure washing | Punch List exterior hub, photo gallery and a dedicated page if offered. Start copy with driveway and patio surfaces if confirmed. |
| Electrical | Specialist offering in the MTK Codex catalog. Confirm the actual provider and scope before promoting electrical work on a consumer site. |
| Window cleaning | Cleaning-industry catalog. Keep distinct from window repair and track adjustment. |
| Furniture assembly | Existing Punch List furniture assembly page. |
| Roofing | Roofing-industry catalog. Keep separate from gutter work. |
| Carpet installation and repair | Flooring-industry catalog. Keep separate from carpet cleaning. |
| Duct, vent and chimney cleaning | Specialist catalog. List duct or vent cleaning and chimney care separately when their scope is verified. |
| Other services | Maintain an “Other home services” inquiry option. Confirm individual offerings before creating pages. |

## Sequence

1. Inventory the Punch List, Dusk and agency routes, job IDs and available assets. Record a route-to-category map with statuses for existing, proposed and deferred pages. Preserve existing public paths and quote IDs.
2. Finish Punch List first. Refresh the six existing category cards and detail pages. Prioritize gutters and garage doors for dedicated pages, then interior painting and pressure washing where there is verified scope and enough useful material. Keep gates under exterior, sliding windows under doors and windows, and mounting and shelves under the existing page. Link relevant before/after examples from the Projects gallery.
3. Finish Dusk next. Review existing permanent, holiday and landscape lighting pages. Clarify installation scope and compatibility with verified product facts. Keep manufacturer affiliation claims tied to evidence.
4. Update the agency's industry catalog. Publish links for available demos and use a consultation CTA for supported industries awaiting a demo. Preserve existing gallery filters and measure demo interest before building additional sites.
5. Add future specialist demos in this order as a starting proposal. Appliance repair, moving and junk removal, then cleaning. Adjust the order based on confirmed capacity, sales priorities and evidence beyond the report.

## Page and estimate requirements

- Each service detail page should answer what the service covers, when a technician visit makes sense, what customers should expect, and what the technician needs to confirm. Use an original CTA, useful FAQs, relevant photography and links to related pages and service areas.
- Use one title, one clear main heading, and a unique description for each page. Use Astro's existing routes and responsive image pipeline, keep informative alt text, and identify generated images as illustrative. Use stock and generated images as examples rather than completed-job evidence.
- Link Services → service detail → relevant Projects or Areas → estimate. Preselect an existing job only on an explicit quote action. Keep browsing actions independent from quote selection. Preserve shared links, Back/Forward, editable selections and browser-only payload behavior.
- Keep estimates assessment-required where duration is unconfirmed. Avoid unsupported brands, warranties, pricing, emergency coverage and availability claims. Keep local coverage examples clearly labeled.
- Start intake with the service, a short description and ZIP. For a specialist quote, use optional relevant details such as appliance type and symptom, door or track issue, or surface and approximate size. Preserve the one-page experience. Keep photo upload and real submissions tied to their approved milestones.

## Claude Code implementation brief

Work on the local webgenerator repo first. Read the current master implementation plan, the apps, job schemas, SEO helpers, gallery data and asset register. Use this sanitized plan as the source for the service list. Inspect the MTK Codex agency repo only if it is available within the authorized workspace. Write the service-to-page inventory, then implement the Punch List updates with shared templates. Finish the Dusk and agency catalog changes in separate reviewable groups.

Use existing page structure, URLs and approved brand styling. Add a dedicated route only when it serves a distinct purpose and can be completed with confirmed scope and suitable content. Include route, canonical, navigation and redirects in the inventory for any required URL change. Keep the demo sites noindex and their estimate transport browser-only. Keep production routing, DNS, CRM, Crisp and deployment for separately approved work.

Run the existing format, lint, type, build and browser checks. Verify service cards on mobile and desktop, keyboard focus, image loading, navigation, empty and mixed estimate selections, Back/reload, and the preview payload. Record the exact tested revision, commands, browser coverage and screenshots. Keep physical-phone checks in final release QA. Report completed pages, deferred pages with reasons, asset gaps and Git status.
