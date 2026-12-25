# 12. Team and delivery playbook

Who does what, who accepts it, and what must be true before the work moves on. The other chapters say *how* to do the work. This one links to them and does not repeat them.

Files: [tracker](templates/ORDER-DELIVERY-TRACKER.md), [specialist review](templates/SPECIALIST-REVIEW.md), [release and handoff](templates/RELEASE-AND-HANDOFF.md). Worked order: [Quillbrook Fence & Deck](examples/PREMIUM-HOME-SERVICE-ORDER.md).

## Rules for roles

- A role is a hat, not a person. One person or one Claude session can wear several.
- **Write the real name** of who did the work and who reviewed it: a person's name, or "Claude, session of 14 January".
- Nobody accepts their own work alone at a gate. If no second reviewer exists, write "self-reviewed".
- A fresh Claude session can review with fresh eyes. It is recorded as Claude, never as a person, a client or a real device.
- Claude never records an approval that nobody gave.

## Who decides

| Decision | Who | How |
| --- | --- | --- |
| Facts, prices, claims, photos of people, logo, direction, publication | Client | In writing, at a gate |
| Scope, budget, design exceptions, deploys, DNS, integrations, paid tools | Project owner | In writing, one yes for one action |
| Layout details, component choice, wording that changes no fact, test design, order of work | The role that owns it | Decide, note it, continue |

The full list is in [01](01-intake-and-scope.md#approvals). **If a choice is reversible and inside the approved scope, do not stop to ask.**

## Roles

"Accepted by" means that person can send it back.

| Role | Receives | Produces | Reviews | Accepted by |
| --- | --- | --- | --- | --- |
| **Delivery lead / project manager** | Completed brief, order terms | Scope, priorities, milestones, owners, open decisions, one tracker | That every handoff is complete | Project owner |
| **Business analyst / UX planner** | Brief, customer questions, old site | Journey, sitemap, page inventory, conversion goal, one signature feature or "none" | Copy and design against the journey | Delivery lead, client at Gate 1 |
| **Content strategist / copywriter** | Fact record, page inventory, tone | Copy for each route, FAQ, button and form words | Every public claim against its fact number | Client at Gate 3 |
| **Brand / Canva visual designer** | Existing logo, brief, registry | Logo, colors, type, icon, all variants | Logo use in header, footer, favicon, graphics | Client at Gate 2 |
| **UI designer / art director** | Inventory, brand, draft copy | Two directions, states, responsive rules, motion | The built site against the approved direction | Client at Gate 2 |
| **Image producer / photo editor** | Shot list, direction, client photos | Numbered prompts, reviewed and exported assets, alt text | Realism, identity, crops, permission | Art director, client at Gate 3 |
| **Frontend engineer** | Approved direction, copy, assets | Working pages and features, tests | Data contract with the integration engineer | QA reviewer, art director |
| **Backend / integration engineer** | Lead destination, consent text, approved scope | Request path, site attribution, failure handling, settings list without values | That preview sends nothing | QA and security reviewer |
| **SEO / local SEO specialist** | Inventory, confirmed areas, old URLs | SEO map, redirects, index policy, structured data | Titles, links and pages after the build | Delivery lead |
| **Performance / accessibility reviewer** | Release candidate | Baseline and final measurements, findings | Fonts, images, scripts, focus, contrast, targets | Delivery lead |
| **QA / security reviewer** | Release candidate, journeys | Findings with evidence, retest results | Journeys, edge cases, build output, access, secrets | Project owner at Gate 4 |
| **Release / maintenance owner** | Accepted release, approvals | Release, smoke check, rollback, access list, registry row | Target project, domain, index signals | Project owner at Gate 5 |

### What each role must not miss

The standard is linked. The line adds only what is particular to the role.

**Delivery lead.** Keep one tracker, updated the same day. Separate "waiting for the client" from "we can continue". Move anything new after Gate 1 to a [change request](01-intake-and-scope.md#change-requests).

**UX planner.** Start from the customer's questions, not from a page list. Standards: [03](03-page-and-feature-library.md). Propose one feature with its full [contract](03-page-and-feature-library.md#contract-for-every-feature).

**Copywriter.** Natural US English for US orders. Write specific sentences: if a competitor could use the sentence unchanged, rewrite it. Include form hints, errors and the confirmation. Standards: [04](04-content-seo-and-local-seo.md#content-model).

**Brand designer.** Follow the [logo and brand guide](11-logo-and-brand-guide.md). Canva is useful for presentations, social graphics and mockups, with three conditions:
- The approved SVG is the master. Upload it to Canva. Never redraw the logo there.
- Record the design link or export, the owner of the account, and the license of each font, photo and element. Some Canva elements are paid or may not be used in a logo: read the license that day, and ask before paying.
- Mark mockups as mockups. A website layout is approved in the browser, not in Canva.

**UI designer.** Two real directions with the [theme selector](10-theme-selector.md). After the build, compare the site with the approved pictures at the [five widths](07-qa-release-and-maintenance.md#design-acceptance) and list differences.

**Image producer.** Client photos first, wherever staff, finished work or proof matter. Standards, prompts and the review list: [05](05-images-and-media.md). Give the owner prompts, exact file names and the drop folder in one message.

**Frontend engineer.** Astro, TypeScript, tokens and native controls as in [06](06-architecture-and-build.md#conventions). Layout is new for each client; shared code is only what visitors cannot see.

**Integration engineer.** The request path, CRM and Crisp are in [06](06-architecture-and-build.md#requests-crm-and-chat). Test with invented data only. Document the live path before asking for Gate 6.

**SEO specialist.** One intent for each route, confirmed towns only, [city page rule](04-content-seo-and-local-seo.md#city-pages). For a replacement site, list old URLs in phase B, not in launch week.

**Performance and accessibility reviewer.** Use the SPEED, WIDTH and USE checks in [07](07-qa-release-and-maintenance.md#design-acceptance). Write **automated** or **by hand** beside every result: axe finding nothing is not the same as a person using a keyboard.

**QA and security reviewer.** Try to break the main journey: empty choices, double clicks, Back and Forward, a failed send, a wrong link. Then look for secrets, private notes and other clients' names in the built files, and check who can open the preview. Defensive checks on our own sites only.

**Release owner.** Read the target name twice. Fill in [RELEASE-AND-HANDOFF](templates/RELEASE-AND-HANDOFF.md) during the release, not afterwards.

## Handoffs

There are seven handoffs. They use the handbook's phases A to G; there is no second set of names.

| Handoff | Phase | Gate |
| --- | --- | --- |
| 1. Intake and scope | A. Intake | |
| 2. Discovery and content plan | B. Discovery and structure | 1. Scope |
| 3. Creative approval | C. Brand and design | 2. Direction |
| 4. Content and imagery | D. Content and image production | 3. Content and assets |
| 5. Implementation and integration | E. Build | |
| 6. QA, corrections and preview | F. QA and release, first half | 4. Preview |
| 7. Release and handover | F. QA and release, second half, then G. Maintenance | 5. Publish, 6. Live integration |

What each gate decides and where it is recorded: [gates](README.md#gates). Gates 1 and 2 are normally given in one review meeting, as two written approvals.

| Handoff | Owner | Inputs | Outputs | Accept when | Move on when |
| --- | --- | --- | --- | --- | --- |
| **1** | Delivery lead | Returned intake form | Order record, scope, open questions, tracker | Every fact has a status and a website mark; conflicts are listed | The quick start is answered and the one batch of questions was asked |
| **2** | UX planner, with content and SEO | Order record | Sitemap, inventory, journey, page outlines, feature proposal, old URL list | Each page has its own intent and source facts; page count fits the package; the five scope parts are filled in | Structure is ready to design with. Gate 1 can be given now or in the design review |
| **3** | UI and brand designers | Structure, draft copy | Two directions, logo sheet, recommendation | LOGO and THEME checks have results; originality passed | Gate 1 is written in SITE-SPEC and Gate 2 in BRAND-APPROVAL, each with its version |
| **4** | Copywriter and image producer | Approved direction | Copy, SEO map, shot list, prompts, reviewed assets, list of what is missing | No pending claim in final copy; each used asset is approved | Gate 3 is written, with deferred items named. Until then only draft work goes on, as in the table below |
| **5** | Frontend and integration engineers | Direction, copy, assets or reserved slots | First full journey, then all approved routes; live path documented | Repo checks and the site's own checks pass; journeys pass with invented data; baseline recorded; built routes match the inventory | A release candidate commit exists |
| **6** | QA reviewer, with SEO and performance; release owner for the hosted preview | Release candidate | Specialist reviews, fixes, retests, [preview checks](07-qa-release-and-maintenance.md#preview), list of what needs a device or the live site | No open blocker; majors fixed or accepted in writing; preview access proven | Gate 4, only after the corrections: owner, then client |
| **7** | Release owner | Accepted preview, rollback rehearsal, lead checks from staging | Live site, smoke check, rollback, access, registry row | [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md) is complete | Gate 5 before publishing, Gate 6 before real customers' requests |

**A handoff has three parts:** what is delivered (link and version), what is missing, and what the next role must decide. The receiver accepts it or sends it back with a reason. Both go in the tracker.

### What can go on while something is pending

| Waiting for | Continue with | Do not |
| --- | --- | --- |
| A client answer | Discovery, structure, design, with the fact marked pending | Publish or design around that claim |
| Gates 1 and 2 | Fact checking, old URL list, shot list ideas, preview access setup | Start the full build |
| Generated or client photos | Build with a reserved frame in the right ratio, and the alt-text intent written | Use a photo from another site of ours |
| Final copy | Layout with draft copy from confirmed facts, SEO map | Approve the final layout before the longest text is in |
| CRM or chat approval | The form in preview mode, the failure tests, the settings list | Add a live key |
| A real phone | Browser checks and fixes | Write "passed" for the phone |
| Domain access | Preview address, redirect list | Change DNS |
| Gate 3 | Shell, tokens, home and one service page, as a draft, with reserved image slots | Finish pages that depend on unapproved copy |
| G2, G5 or G19 | Everything on this computer, and design previews without client secrets | Share a built client preview |

### By package

Definitions are in [01](01-intake-and-scope.md#packages).

| | Premium, up to 25 | Growth, 26 to 75 | Enterprise, 76 to 200 or more |
| --- | --- | --- | --- |
| Handoffs 4 to 7 | Once | Once, or per batch when a type has more than ten pages | Once for the samples and first launch, then for each batch |
| Before the full batch | Home, one service page and the request | The same, plus one sample of each large type | One approved sample of **every** major type |
| Extra owner | None | Person who keeps content current | Client content owner, and one batch owner on our side |
| Review | Every page | Every page | Every page for facts and copy. Layout: the sample, plus at least two pages of each type at five widths |
| Release | One | One or two | In phases. Each has its own evidence, approval and rollback target |

Enterprise and multi-location orders also follow [13](13-enterprise-architecture.md). The delivery lead runs the batch table in the [tracker](templates/ORDER-DELIVERY-TRACKER.md#batches). A batch whose facts are not confirmed waits, and the others continue.

## Reviews

Each review is one [SPECIALIST-REVIEW](templates/SPECIALIST-REVIEW.md).

| Severity | Meaning | Effect |
| --- | --- | --- |
| **Blocker** | Loses requests, shows a false claim or private data, cannot be used, wrong business, wrong index signal, open preview, or no proven way back | No release, and **no exception** |
| **Major** | A main journey, width or browser is clearly worse | Fix, or the project owner accepts it in writing |
| **Minor** | Visible, but nobody is stopped | Fix or schedule |
| **Note** | An idea | Optional |

A finding is closed only when somebody repeated the steps on the new commit and saw the right result. After a fix, rerun the checks it could affect, not only the one that failed. For shared code, that means the full `corepack pnpm check`.

## Small team version

**One owner and Claude** is enough to deliver. The hats:

| Who | Wears |
| --- | --- |
| **Claude, main session** | Planner, copywriter, both designers, image prompts, both engineers, SEO |
| **Project owner** | Delivery lead, image generation, final acceptance, release approval |
| **Client** | Facts, photos, approvals |
| **Claude, fresh session** | QA, performance and accessibility review, with the brief and the preview but not the build conversation |
| **A person who has not seen the site** | Five-second checks: LOGO-1, LOGO-2, USE-1, USE-2, USE-4. Any friend will do |

**With one more person,** use them where a mistake costs most, in this order: the request form, the originality and design review, the release.

**Do not combine in one head:** writing a claim and confirming it; building the form and being the only one to test it; asking for release and approving it.

## Doing this 100 times

[08](08-scaling-to-100-sites.md) has the registry, isolation, versions and staged updates. For delivery:

- **Standard:** intake form, schemas, file names, shared behavior, tests, evidence.
- **Never standard:** composition, section order, booking experience, look. Each is made for one business.
- **Measure** for each order, from the tracker: days from brief to release, days waiting for the client, hours by phase, items sent back, missing images at Gate 3, findings after launch. Report them in the [monthly report](08-scaling-to-100-sites.md#production-report).
- **Same bug on two sites?** Fix it in shared code with a test, not twice by hand.
- **Automate** a step after it was done the same way on three sites and its check is stable.

## Done when

- [ ] Each role has a real name beside it, also when one name appears many times.
- [ ] Each handoff was accepted or sent back in the tracker.
- [ ] Each review names who did it, and what was not run.
