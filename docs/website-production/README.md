# Website production handbook

How MTK Codex takes one approved client order from first call to a live, maintained website. The main market is US home services. The same process works for other local businesses, professional services and B2B: see [adapting to other businesses](examples/OTHER-BUSINESSES.md).

Written 25 December 2026 against commit `c390b76` on `feat/premium-redesign`.

**Labels used in every file**

| Label | Meaning |
| --- | --- |
| **Exists** | Read in the code or run on that date |
| **Gap** | Needed for client work and not in the repo. Numbered G1 to G17 in [06](06-architecture-and-build.md#gaps) |
| **Proposed** | Our recommendation. Nobody has approved or built it yet |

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
2. **Asks one short batch of questions**, only about missing details that affect service scope, design, customer journey or public claims.
3. **Marks every other unknown as Pending** and continues with what is known.
4. **Follows the phases below.** It produces discovery, the sitemap, page details and two original design directions, and shows them together. You approve scope (Gate 1) and choose a design (Gate 2) in one review. After that come the page copy and numbered image prompts for your image model.
5. **Saves filled records only in the confirmed private client workspace.** Until you confirm one, everything stays in the conversation, and Claude says that nothing has been saved.

The order is ready for discovery when the quick start is answered and the batch of questions has been asked. Pending items do not block discovery. They do block any public claim that depends on them.

The rules Claude follows are in [CLAUDE-NEW-ORDER-PROMPT.md](CLAUDE-NEW-ORDER-PROMPT.md). The root `CLAUDE.md` makes the phrase work in every session.

## Before the first paid order

One thing is decided and two are open. Details and the full list are in [06](06-architecture-and-build.md#gaps).

| Decision | Why it cannot wait |
| --- | --- |
| **Where client records live (G1)** | **Decided 25 December 2026:** the owner makes `github.com/Kaashmalik/webgenerator` private from their home laptop when the first paid order comes in. Claude never changes visibility. Until the owner confirms, no client record or photo goes in the repository. One order can still get its own private repository if ownership or access needs it |
| **How an unverified client previews (G2)** | The config allows a form that sends nothing only on `kind: 'demo'`, and that prints "is a made-up business" on every page |
| **First client's build route (G3)** | The shared template changes only words, colors and font, so a second site on it would look like Mendwell. We recommend a separate app for every client |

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

| Template | Filled in phase | Approved at |
| --- | --- | --- |
| [ORDER-DELIVERY-TRACKER](templates/ORDER-DELIVERY-TRACKER.md) | A to G | Kept current, no gate |
| [CLIENT-BRIEF](templates/CLIENT-BRIEF.md) | A | Gate 1 |
| [SITE-SPEC](templates/SITE-SPEC.md) | A and B | Gate 1 |
| [PAGE-INVENTORY](templates/PAGE-INVENTORY.md) | B, then kept current | Gate 1 |
| [DESIGN-DIRECTION](templates/DESIGN-DIRECTION.md) | C | Gate 2 |
| [BRAND-APPROVAL](templates/BRAND-APPROVAL.md) | C | Gate 2 |
| [PROMPTS](templates/PROMPTS.md) | D | Gate 3 |
| [ASSET-REGISTER](templates/ASSET-REGISTER.md) | D | Gate 3 |
| [SEO-AND-LOCAL-SEO-MAP](templates/SEO-AND-LOCAL-SEO-MAP.md) | B and D | Gate 3 |
| [SPECIALIST-REVIEW](templates/SPECIALIST-REVIEW.md), one copy for each review | D, E and F | Before Gate 4 |
| [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md) | E and F | Gates 4 to 6 |
| [RELEASE-AND-HANDOFF](templates/RELEASE-AND-HANDOFF.md) | F and G | After Gate 5 |
| [ENTERPRISE-ROUTE-INVENTORY](templates/ENTERPRISE-ROUTE-INVENTORY.md), Enterprise or multi-location only | B, then kept current | Gate 1 |
| [ENTERPRISE-RELEASE-AND-SEO-QA](templates/ENTERPRISE-RELEASE-AND-SEO-QA.md), one for each batch | F | Gates 4 to 6 |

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
| **C. Brand and design** | Approved scope | Two directions, one chosen, decision record | Claude | Originality test passed against every other site, phone and desktop shown | **2. Direction:** client |
| **D. Content and image production** | Direction, inventory | Copy, SEO fields, shot list, reviewed assets | Claude writes, client supplies and checks | No pending fact in final copy; each asset reviewed | **3. Content and assets:** client |
| **E. Build** | Approved content | Working site in preview mode | Claude | Repo checks pass, journeys tested | **4. Preview:** owner, then client |
| **F. QA and release** | Approved preview | Release record, live site | Claude prepares, owner releases | Evidence for every item in 07 | **5. Publish:** client and owner. **6. Live integrations:** owner, and client for where leads go |
| **G. Maintenance** | Live site | Registry entry, monitoring, updates | Maintenance owner | Monthly check recorded | Owner, for each rollout |

### Evidence that completes each phase

| Phase | Needed |
| --- | --- |
| A | Filled CLIENT-BRIEF; the list of pending facts, each with a person and a date |
| B | SITE-SPEC with the five scope parts, and PAGE-INVENTORY; written approval of the package and page count |
| C | DESIGN-DIRECTION with homepage and service page shots of both directions at 390 and 1440 px; BRAND-APPROVAL with the logo sheet and check results |
| D | SEO map complete for every indexable page; asset register with no "unreviewed" row in use. Enterprise: one approved sample of each major page type before any batch |
| E | Commit hash, command output, preview address, journey results, Lighthouse baseline |
| F | Signed-off ACCEPTANCE-AND-RELEASE; RELEASE-AND-HANDOFF with deployment ID, smoke check and rollback target |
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

`build`, `test:build` and `test:e2e` know only the three demos. A new site must be added to them (G5).

Nothing here deploys. That is a separate, approved step in [07](07-qa-release-and-maintenance.md#deploy).
