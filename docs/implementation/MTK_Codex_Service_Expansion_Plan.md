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
| Painting | Existing Punch List drywall and painting page. The Interior Painting page is built with sample scope; a client must confirm it. |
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

## Free video candidates

**Status, 23 December 2026:** Tally has a video player that starts only when asked, a 4,000 KB limit in the build check, and one self-made clip on the Projects page (`tools/make-repair-reel.mjs`, from approved gallery photos). A clip named `faucet-repair.mp4`, `pressure-washing.mp4` or `interior-painting.mp4` in `apps/demo-punch-list/src/assets/video` appears on its page by itself. Nothing below is downloaded or used yet.

Links only. The titles come from Pexels; nobody has watched the clips for this project.

| Service | Candidate | Where it would go |
| --- | --- | --- |
| Faucets and minor plumbing | [Close-up of plumber repairing faucet](https://www.pexels.com/video/close-up-of-plumber-repairing-faucet-9890448/), chosen by the owner | Punch List general repairs |
| Pressure washing | [Person cleaning the sidewalk with a power spray](https://www.pexels.com/video/person-cleaning-the-sidewalk-with-a-power-spray-6160411/), or [man cleaning the floor with a power spray](https://www.pexels.com/video/man-cleaning-the-floor-with-a-power-spray-6160412/) | Punch List pressure washing |
| Interior painting | [Person painting a wall](https://www.pexels.com/video/person-painting-a-wall-6473930/). Seems to show a spray gun, so check that it suits small home jobs | Deferred interior painting page |
| Small repairs, general | [A person using a screwdriver](https://www.pexels.com/video/a-person-using-a-screwdriver-7859358/). Seems to show technical work, so a weak match | Only if nothing better is found |
| Moving | [A family is moving boxes into a new home](https://www.pexels.com/video/a-family-is-moving-boxes-into-a-new-home-4569388/), or [man carrying boxes of goods](https://www.pexels.com/video/video-of-man-carrying-boxes-of-goods-5043432/) | Future moving demo |
| Still to find | Gutters, garage doors, drywall, furniture assembly, shelves, outdoor lighting, appliance repair | Punch List, Dusk and future demos |

Before a clip is used:

- [ ] Watch it in full: safe work, and no brands, house numbers or legible names.
- [ ] Read the [Pexels license](https://www.pexels.com/license/) and the clip's own page. Do not imply that the people shown work for or endorse a business.
- [ ] Record it in `ASSET_REGISTER.md` and `media/manifest.json`, and name Pexels on the Terms page.
- [ ] Host a short, silent, compressed copy with the site. Do not embed the Pexels player: the demos load nothing from other sites.
- [ ] Show a still picture first, never play by itself for people who ask for less motion, and give it a pause button.
- [ ] Set a video size limit in the build check, and never present a clip as finished work.
