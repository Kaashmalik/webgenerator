# Website production handbook

How MTK Codex takes one approved client order from first call to a live, maintained website. The main market is US home services. The same process works for other local businesses, professional services and B2B: see [adapting to other businesses](examples/OTHER-BUSINESSES.md).

Written 25 December 2026 against commit `c390b76` on `feat/premium-redesign`. Revised the same day against `b632905`, after an independent audit.

**Labels used in every file**

| Label | Meaning |
| --- | --- |
| **Exists** | Read in the code or run on that date |
| **Gap** | Needed for client work and not in the repo. Numbered G1 to G19 in [06](06-architecture-and-build.md#gaps) |
| **Proposed** | Our recommendation. Nobody has approved or built it yet |

Preview, launch and scaling checks use three words instead: **implemented** (the code does it, and we read or ran it), **proposed** (not built), **unverified** (it may work, but nobody has recorded evidence).

The [master plan](../implementation/MASTER_IMPLEMENTATION_PLAN.md) and [decisions](../implementation/DECISIONS.md) still rule. If this handbook disagrees with them, they win, and this handbook gets fixed.

## The first rule

**No two sites look alike.** Each one gets its own structure, theme, page plan and design, compared with every site we have made. Shared code stays invisible. How it is checked: [originality test](02-design-and-brand.md#originality-test).

## Start here

1. Read this page to the end.
2. Read the master plan's "Rules for every phase" and the decisions table.
3. Open the order's folder. If there is none, [start a new order](#start-a-new-order).
4. Read only the chapter for the phase you are in.
5. Do that phase, collect its evidence, and stop at its gate.

<a id="start-a-new-order"></a>

## Start a new order

**You type `webgenerator new order`.** Claude replies with the complete intake form from [CLIENT-BRIEF](templates/CLIENT-BRIEF.md#intake-form), quick start first, unchanged and ready to copy. It then stops and waits for your answers: no discovery, no design, no files. The order record in Part 2 of that file is separate and is not part of the reply. You fill the form in.

**You return the completed form.** Claude then:

1. **Summarizes** what is confirmed and flags answers that conflict. It keeps two lists: approved for the website, and private. Private contact details never reach a page, config, image prompt or commit.
2. **Asks one focused batch of follow-up questions**, only about missing details that affect service scope, design, customer journey or public claims.
3. **Marks every other unknown as Pending** and continues with what is known.
4. **Follows the phases below.** It produces discovery, the sitemap, page details and two original design directions, and shows them together. One review meeting can cover both, but it ends in two recorded approvals: scope (Gate 1) and design (Gate 2). After that come the page copy and numbered image prompts for your image model.
5. **Saves filled records only in the confirmed private client workspace.** Until you confirm one, everything stays in the conversation, and Claude says that nothing has been saved.

The order is ready for discovery when the quick start is answered and the batch of questions has been asked. Pending items do not block discovery. They do block any public claim that depends on them.

The rules Claude follows are in [CLAUDE-NEW-ORDER-PROMPT.md](CLAUDE-NEW-ORDER-PROMPT.md). The root `CLAUDE.md` makes the phrase work in every session.

## Before the first paid order

Intake, discovery, scope and design can start now. The items below block what the last column says. Details and the full list are in [06](06-architecture-and-build.md#gaps).

| Item | State, 25 December 2026 | Blocks |
| --- | --- | --- |
| **Repository privacy (G1)** | **Decided, not confirmed.** The owner makes `github.com/Kaashmalik/webgenerator` private from their home laptop and confirms it in writing. It was public when checked on this date. Claude never changes visibility. One order can still get its own private repository if ownership or access needs it | Any real client material in the workspace |
| **Branded preview that sends nothing (G2)** | **Not built.** The config allows a form that sends nothing only on `kind: 'demo'`, and that prints "is a made-up business" on every page | Sharing a built preview with a client |
| **Hosted preview access (G19)** | **Unverified.** Nobody has shown that a signed-out visitor is refused | Same |
| **Checks for the client's site (G5)** | **Not built.** The build and browser checks list the three demos | Gate 4 |
| **Build route (G3)** | **Recommended:** a separate app for every client. The shared template changes only words, colors and font, so a second site on it would look like Mendwell | Phase E |

## Documents

| File | Use it for |
| --- | --- |
| [01 Intake and scope](01-intake-and-scope.md) | Questions, facts, packages, scope in five parts, approvals, change requests |
| [02 Design and brand](02-design-and-brand.md) | Directions, originality test, layout, component and motion standards |
| [03 Pages and features](03-page-and-feature-library.md) | Page requirements, route inventory, signature features |
| [04 Content, SEO, local SEO](04-content-seo-and-local-seo.md) | Copy, metadata, city pages, structured data, indexing |
| [05 Images and media](05-images-and-media.md) | Shot list, prompts, review, provenance, exports |
| [06 Architecture and build](06-architecture-and-build.md) | Code layout, build routes, forms and CRM, gaps |
| [07 QA, release, maintenance](07-qa-release-and-maintenance.md) | What "ready" means, checks, deploy, rollback |
| [08 Scaling to 100 sites](08-scaling-to-100-sites.md) | Registry, versions, staged updates, isolation |
| [09 Demo patterns](09-demo-patterns.md) | What to reuse from Tally, Mendwell and Dusk |
| [10 Theme selector](10-theme-selector.md) | From how customers decide to two directions; THEME checks |
| [11 Logo and brand guide](11-logo-and-brand-guide.md) | Logo rules, files, logo sheet; LOGO checks |
| [12 Team and delivery playbook](12-team-and-delivery-playbook.md) | Roles, handoffs, reviews, small team version |
| [13 Enterprise architecture](13-enterprise-architecture.md) | Only for Enterprise or multi-location orders: structure, local pages, two QA levels, phased release |
| [New order prompt](CLAUDE-NEW-ORDER-PROMPT.md) | The rules behind "webgenerator new order", and a prompt to paste with a finished brief |

## Templates

Copy the first twelve into the order's folder at phase A, once the private workspace is confirmed. Add the two Enterprise templates only for an Enterprise or multi-location order.

Each record has one job. If two files seem to say the same thing, the file whose job it is wins. Fill a record in when its phase starts, not before.

| Template | Its one job | Filled in phase | Holds the approval for |
| --- | --- | --- | --- |
| [ORDER-DELIVERY-TRACKER](templates/ORDER-DELIVERY-TRACKER.md) | Links and statuses | A to G | None, it links to them |
| [CLIENT-BRIEF](templates/CLIENT-BRIEF.md) | Facts, with source and permission | A | None. The client confirms the fact summary |
| [SITE-SPEC](templates/SITE-SPEC.md) | Quote and scope | A and B | **Gate 1** |
| [PAGE-INVENTORY](templates/PAGE-INVENTORY.md) | Routes and their counts | B, then kept current | None. Gate 1 names its version |
| [DESIGN-DIRECTION](templates/DESIGN-DIRECTION.md) | Working concepts and comparison | C | None |
| [BRAND-APPROVAL](templates/BRAND-APPROVAL.md) | The signed design decision | C | **Gate 2** |
| [PROMPTS](templates/PROMPTS.md) | Shot list and prompts | D | None |
| [ASSET-REGISTER](templates/ASSET-REGISTER.md) | Source, permission and decision for each asset | D | None. Gate 3 names its version |
| [SEO-AND-LOCAL-SEO-MAP](templates/SEO-AND-LOCAL-SEO-MAP.md) | Titles, descriptions, intent, index policy | B and D | None. Gate 3 names its version |
| [SPECIALIST-REVIEW](templates/SPECIALIST-REVIEW.md), one copy for each review | Findings and retests | D, E and F | None. Closed before Gate 4 |
| [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md) | Evidence for one release | D to F | **Gates 3, 4, 5 and 6** |
| [RELEASE-AND-HANDOFF](templates/RELEASE-AND-HANDOFF.md) | What happened on release day, and after | F and G | None |
| [ENTERPRISE-ROUTE-INVENTORY](templates/ENTERPRISE-ROUTE-INVENTORY.md), Enterprise or multi-location only | Routes, branches and pairs, in place of the route table | B, then kept current | Sample pages, not a gate |
| [ENTERPRISE-RELEASE-AND-SEO-QA](templates/ENTERPRISE-RELEASE-AND-SEO-QA.md), one for each batch | Route and layout evidence for one batch | F | None. That batch's ACCEPTANCE-AND-RELEASE holds the gates |

The private [registry](08-scaling-to-100-sites.md#registry) is not an order file. It keeps the chosen fingerprint of every site, for comparison.

Examples: [one order from brief to launch checklist](examples/PREMIUM-HOME-SERVICE-ORDER.md), [a 200-page Enterprise plan](examples/ENTERPRISE-200-PAGE-PLAN.md), [a new HVAC site](examples/HVAC-SITE.md), [an outdoor lighting installer](examples/LIGHTING-INSTALLER-SITE.md) and [other businesses](examples/OTHER-BUSINESSES.md).

**Order folder:** the private client workspace the owner confirms for that order. **Proposed default:** `mtk-orders/<site-id>/`, beside this repository and not inside it.

## Who does what

| Role | Who | Decides |
| --- | --- | --- |
| Project owner | MTK Codex | Scope, price, deploys, DNS, integrations, exceptions |
| Client | One named person | Facts, copy, photos, direction, publication |
| Claude | The session running the order | Everything reversible inside approved scope |
| Reviewer | A person, not the builder | Whether evidence is real |

The twelve delivery roles, and how one or two people cover them, are in the [playbook](12-team-and-delivery-playbook.md#roles).

## Workflow

| Phase | Input | Output | Done by | Verified by | Gate |
| --- | --- | --- | --- | --- | --- |
| **A. Intake** | Signed order, first call | Brief; facts marked confirmed or pending | Claude drafts, client answers | Every fact has a source, or says pending | |
| **B. Discovery and structure** | Brief | Journey, signature feature, page inventory, link plan | Claude | Each page has an intent, an owner and source facts | **1. Scope:** client and owner |
| **C. Brand and design** | Proposed scope. Design may start before Gate 1 is written | Two directions, one chosen | Claude | Originality test passed against every other site, phone and desktop shown | **2. Direction:** client |
| **D. Content and image production** | Direction, inventory | Copy, SEO fields, shot list, reviewed assets | Claude writes, client supplies and checks | No pending fact in final copy; each asset reviewed | **3. Content and assets:** client |
| **E. Build** | Gates 1 and 2. Final copy and assets, or draft copy and reserved image slots | Release candidate in preview mode | Claude | Repo checks and the site's own checks pass, journeys tested | |
| **F. QA and release** | Release candidate | QA, corrections and retests, then the accepted preview, then the live site | Claude prepares, owner releases | Evidence for every item in 07 | **4. Preview,** after QA and corrections: owner, then client. **5. Publish:** client and owner. **6. Live integration:** owner, and client for where leads go |
| **G. Maintenance** | Live site | Registry entry, monitoring, updates | Maintenance owner | Monthly check recorded | Owner, for each rollout |

<a id="gates"></a>

### Gates

This is the only gate list. Each gate is **one decision**, written in **one record**. Everything else links to that record.

| Gate | The one decision | Who decides | Must be true first | Recorded in |
| --- | --- | --- | --- | --- |
| **1. Scope** | We build this scope: five parts and this inventory version | Client and owner | The client confirmed the fact summary | [SITE-SPEC](templates/SITE-SPEC.md) |
| **2. Direction** | We build this direction, with this logo and these button words | Client | LOGO and THEME checks have results | [BRAND-APPROVAL](templates/BRAND-APPROVAL.md) |
| **3. Content and assets** | These copy and asset versions are final, except the items named as deferred | Client | No pending claim in final copy | [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md) |
| **4. Preview** | This candidate commit is accepted | Owner, then client | QA ran, corrections were retested, no open blocker, [preview checks](07-qa-release-and-maintenance.md#preview) passed | Same |
| **5. Publish** | This artifact may be public, with this [contact path](07-qa-release-and-maintenance.md#contact-path) | Client and owner | Gate 4 for this commit, rollback rehearsed | Same |
| **6. Live integration** | This form, CRM or chat may receive real customers, at this destination | Owner, and client for the destination | The [lead checks](07-qa-release-and-maintenance.md#lead-checks) passed in staging | Same, one row for each integration |

- **Gates 1 and 2** may share one review meeting. They stay two written approvals. Choosing a design does not approve the scope.
- **Waiting for Gate 3** does not stop the build. The shell, tokens, home page and one service page go on with draft copy and reserved image slots. Nothing that depends on an unapproved claim is finished. A deferred item gets its own Gate 3 line when it arrives, before Gate 4.
- **Gate 4 comes after QA.** The client is not our tester. An earlier look at a draft is allowed, but it is not an acceptance.
- **Gates 5 and 6** are separate. A site with a live form needs both before visitors reach it. A phone-only launch needs Gate 5 only.
- **Putting a preview online** is a deploy. It needs the owner's yes for that one action, and it is not a gate.
- **Enterprise:** Gates 3 to 6 are given for each batch, in that batch's own ACCEPTANCE-AND-RELEASE.

### Evidence that completes each phase

| Phase | Needed |
| --- | --- |
| A | Filled CLIENT-BRIEF; the list of pending facts, each with a person and a date |
| B | SITE-SPEC with the five scope parts, and PAGE-INVENTORY with [contracted, batch and conditional routes](01-intake-and-scope.md#counting-rule); Gate 1 in writing |
| C | DESIGN-DIRECTION with homepage and service page shots of both directions at 390 and 1440 px; BRAND-APPROVAL with the logo sheet and check results |
| D | SEO map complete for every indexable page; asset register with no "unreviewed" row in use. Enterprise: one approved sample of each major page type before any batch |
| E | Candidate commit, command output and which site each command checked, journey results, Lighthouse baseline |
| F | Closed reviews, preview and lead checks, signed-off ACCEPTANCE-AND-RELEASE; RELEASE-AND-HANDOFF with deployment ID, smoke check, and rollback target |
| G | Registry row; the first 30-day check |

An approval is a written message that names the thing approved and its version or commit. Silence is not an approval. Work that does not depend on a waiting approval can continue.

**Always ask first** before a push, merge, deploy, DNS change, database migration, paid tool, or use of real customer data. That is rule 2 of the master plan, and an approval covers one action only.

## Commands

Run from the repository root. Node is pinned in `.node-version` (24.19.0), pnpm in `package.json` (12.30.1).

| Command | Does |
| --- | --- |
| `corepack pnpm install --frozen-lockfile` | Installs pinned packages |
| `corepack pnpm dev:punch-list` | Tally in development |
| `corepack pnpm dev:dusk` | Dusk in development |
| `node tools/site.mjs list` | Sites on the shared template |
| `node tools/site.mjs check <id>` | Checks that site's config, and that its favicon and share picture exist |
| `node tools/site.mjs build <id> --preview` | Builds it, always `noindex` |
| `node tools/site.mjs build <id>` | The real build |
| `node tools/site.mjs preview <id> --port 4503` | Serves the last build on this computer |
| `corepack pnpm images` | Rebuilds approved photos from their originals |
| `corepack pnpm check` | Every check below, in order |
| `corepack pnpm exec playwright install` | Gets test browsers, once per computer |

`check` runs `test:secrets`, `format:check`, `lint`, `typecheck`, `test`, `build`, `test:build`, `build:lab` and `test:e2e`. Each also runs alone, as `corepack pnpm <name>`. For another browser, set `PW_BROWSER` to `firefox`, `webkit` or `msedge`.

**What each one covers.** Read in the code on 25 December 2026:

| Command | Finds a new app in `apps/` by itself? |
| --- | --- |
| `lint`, `format:check`, `typecheck` | Yes |
| `build` | **Yes**, every folder in `apps/` with a `build` script. From `sites/` it builds only `demo-appliance` |
| `test:build` | **No.** Three demos, listed by name in `tools/check-build.mjs` |
| `test:e2e` | **No.** Servers for the three demos and the lead lab, in `playwright.config.ts` |
| `build:lab`, `lab` | **No.** Tally only |

So a green `check` says nothing about the pages of a site that is not in those lists (G5). Always write which site a result belongs to.

Nothing here deploys. That is a separate, approved step in [07](07-qa-release-and-maintenance.md#deploy).
