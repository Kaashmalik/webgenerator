# Decisions

| # | Decision | Why | Status |
| --- | --- | --- | --- |
| 1 | Astro + Tailwind for demos and client sites | Fast static pages, little script | Agreed |
| 2 | Demos on Vercel, client sites on Cloudflare | `mtkcodex.tech` DNS is already on Vercel; Cloudflare serves static files free and suits many client domains | Changed from "Cloudflare for all". **Replaced by 30** |
| 3 | Demos connect to MTK Codex first; Jelly Bean or the client's CRM after a sale | Owner instruction, 22 Dec 2026 | Agreed |
| 4 | New Crisp workspace and new webhook for MTK Codex | It has no Crisp today | Workspace needed from owner |
| 5 | Free images only, matched to common home-service jobs | Owner instruction | Agreed |
| 6 | Samples are guides, never copied | Owner instruction | Agreed |
| 7 | Connection work comes before the service page | The CRM hand-off is part of the sales demo | Proposed |
| 8 | "Request a quote" instead of prices | MTK Codex's own rule: no "from" prices before 10 real quotes | Proposed |
| 9 | Punch List uses direction A, The House | Owner approval after independent review, 22 Dec 2026. B is kept as a reference only | **Approved** |
| 10 | Dusk uses direction A, After Sunset | Owner approval after independent review, 22 Dec 2026. B is kept as a reference only | **Approved** |
| 11 | Delete demo leads after 30 days | Keeps less personal data | **Approved** target, 22 Dec 2026. How: [09-crisp-and-retention.md](09-crisp-and-retention.md) |
| 12 | Plain scripts, no React yet | Both main interactions are small. React can be added when a part needs it | Agreed in Phase 3 |
| 13 | Dusk built as a foundation now, finished in Phase 7 | The Phase 3 brief needs both looks proven on the shared parts | Agreed in Phase 3 |
| 14 | TypeScript 5.9.3, not 7 | Stays on the 5.x line for the Astro checker and lint tools; TypeScript 7 was not tried | Review in Phase 8 |
| 15 | The punch list starts empty | The draft had two jobs ticked, which would have sent jobs the visitor never chose | Agreed in Phase 3 |
| 16 | The estimate has its own page, and the home page links to it | One form to maintain; the list travels with the visitor | Phase 4 |
| 17 | Three numbered parts on one page, not three screens | Errors, list and note stay visible; works better with a keyboard and Back | **Approved** 22 Dec 2026 |
| 18 | Latest choices beat a shared link after the first visit | Owner instruction. Details in [06-punch-list.md](06-punch-list.md) | Phase 4 |
| 19 | One MTK Codex demo Crisp workspace for both demos, **off at launch** | Nobody is assigned to answer chats yet | **Approved** 22 Dec 2026 |
| 20 | No live chat at launch; real sales enquiries go to the MTK Codex contact page | Keeps demos and sales apart | **Approved** 22 Dec 2026 |
| 21 | Public demos stay browser-only in the first release. Demo leads are tested in an isolated staging database with made-up data | Routing into the MTK Codex CRM needs its own approval | **Approved** 22 Dec 2026 |
| 22 | No photo uploads in the first release | See [08-photo-uploads.md](08-photo-uploads.md) | **Approved** 22 Dec 2026 |
| 23 | Rate limit and bot check are required before any real submission | Owner instruction | **Required** |
| 24 | Phone and real Safari checks move to the end, after both demos and the service page | Owner instruction. Still required before publishing | **Approved** 22 Dec 2026 |
| 25 | AI-made pictures supplied by the owner may be used in a demo, with a caption that says so | They must never look like finished work | **Owner supplied** 22 Dec 2026 |
| 26 | Demo links on the service page stay off until both demos are public (`DEMOS_LIVE`) | No dead links | My call; change it at launch |
| 27 | No captions under photos and no "on a real site" asides in either demo. Replaces the caption rule in 25 | Owner instruction: the demos should read like finished sites. The demo bar, footer line, Terms page and noindex stay, so nobody takes them for a real company | **Owner decision** 22 Dec 2026 |
| 28 | The service expansion plan sets the order of new pages. No JellyBean figures are kept in either repository | Owner approved the report for planning only. Rule 4 of the master plan stands, with no exception: no figures, report file, customer records or messages | **Owner decision** 22 Dec 2026 |
| 29 | The handyman demo's brand is Tally Home Repair, not Punch List. "Punch list" stays as the trade term in copy, and folder, package and test names keep `punch-list` | Many real US handyman businesses trade as Punch List (Punch List Pros, PunchList LLC, Punch List Complete LLC); a web search found none called Tally Home Repair | **Owner decision** 22 Dec 2026 |
| 30 | Demos on Cloudflare Pages too, not Vercel. The MTK Codex site stays on Vercel and links to the live demos and their screenshots. Each app has `wrangler.jsonc` (Pages) and `public/_headers`; `vercel.json` removed. Replaces 2 | One host for demos and client sites, so the demos show the speed and setup a client gets. Pages, not Workers: a Pages custom subdomain works with a CNAME in the existing Vercel DNS, so `mtkcodex.tech` does not move | **Owner decision** 22 Dec 2026 |
| 31 | Demo requests go to their own CRM table, `demo_leads`, not a new inbox channel | Reports, digests, sequences and automations never read that table, so nobody has to remember a filter. Proposed 23 December 2026, for the owner to confirm with migration 0042 |
| 32 | Third demo is appliance repair, brand Goodhum, on a shared template with one config file per site. Drawn in code, no photos | Proves the generator. A web search on 23 December 2026 found no business with that name; that is not a trademark check |
| 33 | The form limit is a counter in Cloudflare D1 with a hashed address, plus Turnstile. A missing setting closes the form | Works on Pages and Workers, and is shared between Cloudflare's locations |
| 34 | Goodhum uses six photos: as cards in the home page picker (cropped close), on its repairs cards, on repair pages, in the desktop symptom panel and in the model number guide. Replaces "no photos" in 32 | Owner instruction. The picker had drawings that acted out the fault until the owner asked for photos there too. A site without photos falls back to the drawings | **Owner decision** 24 Dec 2026 |
| 35 | The appliance demo is renamed from Goodhum to Mendwell Appliance Repair: navy, ivory and a brass detail, a drawn logo, no checkerboard. Site folder, custom address and fault IDs stay the same. The Cloudflare project is now `mendwell-appliance-demo` (changed later the same day, owner instruction) | Owner instruction. A web search on 24 December 2026 found no appliance repair company with that name, but MENDWELL trademark filings exist in health and animal care. That is not a trademark check | **Owner decision** 24 Dec 2026 |
| 36 | The Mendwell logo is an appliance door: a solid navy tile with an M and a brass latch, beside the name as live text. An outlined door was compared at header and favicon sizes and not chosen | Owner instruction. The M is clearest on the solid tile. At 16 px the favicon drops the latch | **Owner decision** 24 Dec 2026 |
| 37 | The checker takes several symptoms for one appliance, as checkboxes. Tabs in the advice panel choose which checks to read and never change the selection. Links stay `?jobs=id`, with several ids separated by commas | Owner instruction. Old single-symptom links still work | **Owner decision** 24 Dec 2026 |
| 38 | Client orders follow one list of six gates, each one decision in one record. Scope and design may share a review, as two approvals. Draft shell and reserved image slots may go on while copy and assets are pending. QA and corrections come before the client accepts the preview | Owner instruction after an independent audit. The handbook had two orders of work. List: [gates](../website-production/README.md#gates) | **Owner decision** 25 Dec 2026 |
| 39 | Packages stay Premium up to 25, Growth 26 to 75, Enterprise 76 to 200 or more. Only distinct, approved, public production content routes count, also when marked `noindex`. Legal, error, utility, redirect, alias and preview routes are tracked apart. Contracted, batch and conditional routes are shown separately | Owner instruction. Rule: [counting rule](../website-production/01-intake-and-scope.md#counting-rule) | **Owner decision** 25 Dec 2026 |
| 40 | The owner confirms from their home laptop that this repository is private, before real client material enters the workspace. Claude does not change visibility | Owner instruction. **Confirmation pending:** it was public on 25 December 2026 | **Owner decision** 25 Dec 2026 |
| 41 | Publishing and live integration are separate approvals, and a public site always has a working, approved contact path. A phone-only launch needs the client's approval, the phone as main action, and a recorded change of scope | Owner instruction. A form that is switched off fails every visitor. Rules: [contact path](../website-production/07-qa-release-and-maintenance.md#contact-path) | **Owner decision** 25 Dec 2026 |
| 42 | One very large site and many separate sites are two proofs, tracked apart. Both stay unproven until their exercises have recorded evidence | Owner instruction. One does not show the other | **Owner decision** 25 Dec 2026 |

## Independent review findings (Codex, 22 December 2026)

| Finding | What was done | Proof |
| --- | --- | --- |
| Punch List must keep picked jobs through the quote hand-off | Checkboxes belong to the form, and the list is kept across pages, reload and Back | `job-list.spec.ts` |
| Dusk must not move the time when a color is picked | Colors are CSS only; the script never writes to the slider. A short hint explains why no color shows in daylight | `dusk.spec.ts`, `interactions.test.ts` |
| Phone navigation must stay accessible | Native menu in the shared header | `shared.spec.ts` |
| Check both designs across widths | 360, 768, 1280, 1920 px, homepage and parts page | `shared.spec.ts` |
| Optimize the Dusk hero | 748 KB original; phones now get an AVIF under 150 KB, the largest is 155 KB | `dusk.spec.ts`, `check-build.mjs` |
| Verify font licenses | Archivo and Jost: SIL Open Font License 1.1, commercial use allowed. License file ships with each site | `public/font-license.txt` |
| Demos must be noindex | Config refuses an indexable demo; page tag and Cloudflare `_headers` both set | `schema.test.ts`, `check-build.mjs` |
| Crisp must stay optional | Off by default; no chat code on the page | `schema.test.ts`, `check-build.mjs` |
| Keep demo leads apart from production CRM data | Demo configs cannot name a client CRM; nothing is sent in Phase 3 | `schema.test.ts`, `connect.test.ts` |
