# 06. Architecture and build

Used in **E. Build**. Background: [architecture](../implementation/02-architecture.md), [foundation](../implementation/04-foundation.md), [lead connection](../implementation/07-lead-connection.md).

## What is here (Exists)

| Path | Holds |
| --- | --- |
| `packages/site-schema` | Zod rules for a site's facts (`site.ts`) and a request (`quote.ts`) |
| `packages/interactions` | List and lighting logic, without page code |
| `packages/connect` | Sending requests: preview, server route, signing, email, limits, bot check |
| `packages/seo` | Titles, canonicals, robots, sitemap, JSON-LD, content security policy |
| `packages/ui` | Layout, header, footer, phone bar, buttons, form, photo, FAQ, reviews |
| `apps/demo-punch-list` | Tally |
| `apps/demo-dusk` | Dusk |
| `apps/site-template` | The shared template: one config file makes one site |
| `sites/<id>` | Config, public files and photos of one template site. `demo-appliance` is Mendwell |
| `media/manifest.json` | Approval record for every photo |
| `tools/` | Site command, images, checks, local lead lab |
| `tests/` | `components` (Vitest) and `e2e` (Playwright with axe) |

Astro 7.5.3, TypeScript 5.9.3, Tailwind 4 through its Vite plugin, pnpm workspace, exact versions.

## Conventions

- **Static pages.** `output: 'static'`, `trailingSlash: 'always'`, CSS inlined into each page.
- **Facts through `defineSite`.** A wrong config stops the build with a readable message.
- **Looks through tokens.** Shared parts use names such as `bg-accent`. Each site sets the values in `theme.css`, or in `look` on the template.
- **Native controls first.** Checkboxes, radio buttons, `details`, range inputs. CSS shows results with `:has(:checked)`; a small `*.client.ts` file improves it.
- **Logic without a page** goes in a plain `.ts` file with unit tests. The page script only connects it.
- **No outside requests.** Lint blocks `fetch` in pages, except one marked line in `packages/connect`.
- **Inline scripts** are allowed by hash. The build works the hashes out by itself. A new outside service must be added to `securityHeaders()`.
- **Formatting:** Prettier, single quotes, 160 columns. `docs/`, `design/` and `media/` are not formatted.

**When a heavier component is justified.** The repo has no React (decision 12). Add an island only when all three are true: state changes in many places at once, native controls and CSS cannot express it, and a plain version was tried or drafted. Record a decision, load it only on its page, keep a working fallback, and stay under the 110 KB script limit.

## Keep these apart

| Part | Separate app | Shared template |
| --- | --- | --- |
| Facts and settings | `src/site.ts` | `site` in `site.config.ts` |
| Copy | `src/content/*.ts` | `home`, `pages`, `units` |
| Theme | `src/styles/theme.css` | `look` |
| Page choice | Files in `src/pages` | Fixed by the template |
| Images | `src/photos.ts`, `src/assets/photos` | `src/assets/photos` in the site folder |
| Public integration settings | `leads`, `chat` in the config | Same |
| Secrets | Host settings only | Same |

A shared package never contains a client's name, copy, color or address. A site never imports from another site or demo.

## Build routes

| Question | Shared template | Separate app |
| --- | --- | --- |
| Best for | "Pick the thing, pick the fault" | Every other design, and all client work today |
| Pages | Home, services, 2 to 6 service pages, areas, questions, estimate, privacy, terms, 404 | Whatever was approved |
| Limits today | Appliance drawings and photo names, fixed menu, no About page, appliance words in Terms | More to set up |
| Speed | One config file | New routes and styles |

**Use a separate app for every client today.** On the template, a site can change only its words, colors, corner radius and one of three fonts. Hero, menu, sections and journey stay Mendwell's, so a second site on it fails the [originality test](02-design-and-brand.md#originality-test). Shared packages are for behavior nobody sees: form, checks, SEO, security. Layout is always written new.

### Route 1: shared template (closed for clients until G3 is solved)

Follow [sites/README.md](../../sites/README.md). In short: copy `sites/demo-appliance` to `sites/<id>`, replace every value, set the same `id` as the folder name, replace `favicon.svg`, `og.jpg` and all photos, then:

```
node tools/site.mjs check <id>
node tools/site.mjs build <id> --preview
node tools/site.mjs preview <id> --port 4504
```

Search the new folder for `Mendwell`, `goodhum` and `appliance` before the first commit.

### Route 2: separate app

There is no scaffold command (G6). By hand:

1. Create `apps/<site-id>` with `package.json`, `astro.config.ts`, `tsconfig.json`, `wrangler.jsonc` and `public/`, taking the structure from `apps/demo-dusk`, the smaller app. Rename the package. Do not copy pages, drawings, copy or photos.
2. Write `src/site.ts`, `src/styles/theme.css`, `src/layouts/Layout.astro`, then `robots.txt.ts` and `404.astro`.
3. Give the client build its preview switch and headers. The template's `astro.config.ts` has the pattern: `SITE_PREVIEW=1` forces `noindex`, and only an indexable build leaves out `X-Robots-Tag`. The demos' fixed `public/_headers` always says `noindex`, so it must not ship on a live client site.
4. Add the site to the checks (G5). `corepack pnpm build`, `lint` and `typecheck` find a new folder in `apps/` by themselves. The other checks do not. Add it to: `folders` in `tools/check-build.mjs`, a server in `playwright.config.ts` on a free port, and its own `tests/e2e/<site-id>.spec.ts`. The build check demands `noindex` and a preview form everywhere, so it needs a client mode first.
5. Run `corepack pnpm install` to update the lockfile, then `corepack pnpm check`.

Build in this order: shell and tokens → home → one service page → request journey → the other service pages → the rest. Run `typecheck` and the site's own browser tests after each step, and the full check on the release candidate, before QA.

**What may start early.** After Gates 1 and 2: shell, tokens, home and one service page, with draft copy from confirmed facts and a reserved frame for each picture in its final ratio. A page is finished only after Gate 3 covers its copy and assets.

### Moving a feature from a demo

Most features live inside a demo app (G14). To reuse one, move its logic to `packages/interactions` with its tests, keep the demo passing, then write new markup and styles for the client. Do not import from `apps/demo-*`, and do not paste a second copy.

## Configuration examples

Checked against the real schema on 25 December 2026. The business is made up.

**Local work and practice orders.** Sends nothing, never indexed. It prints "is a made-up business", so it is **not** a client preview and is not shared as one (G2).

```ts
// apps/fennimore-hvac/src/site.ts
import { defineSite } from '@mtk/site-schema';

export const site = defineSite({
  id: 'fennimore-hvac',
  kind: 'demo',
  brand: 'Fennimore Heating & Air',
  trade: 'hvac',
  origin: 'https://fennimore-hvac.example',
  title: 'Fennimore Heating & Air: repair and tune-ups',
  description: 'Heating and cooling repair, tune-ups and new system estimates. Tell us what is wrong and which day suits you, and we call to confirm.',
  phone: { display: '(614) 555-0136', e164: '+16145550136' },
  navigation: [
    { label: 'Repair', href: '/services/' },
    { label: 'New systems', href: '/services/new-system/' },
    { label: 'Visit costs', href: '/pricing/' },
    { label: 'About', href: '/about/' },
  ],
  primaryAction: { label: 'Request a visit', href: '/estimate/' },
  jobs: [
    { id: 'no-cooling', label: 'AC is not cooling' },
    { id: 'no-heat', label: 'No heat' },
    { id: 'tune-up', label: 'Tune-up', minutes: 90 },
    { id: 'new-system', label: 'Estimate for a new system' },
  ],
  services: [
    { id: 'ac-repair', title: 'AC repair', summary: 'Warm air, weak air, water by the unit', href: '/services/ac-repair/' },
    { id: 'furnace-repair', title: 'Furnace repair', summary: 'No heat, short cycles, odd noises', href: '/services/furnace-repair/' },
    { id: 'new-system', title: 'New systems', summary: 'Sizing, options and a written estimate', href: '/services/new-system/' },
  ],
  indexable: false,
  leads: { destination: 'preview' },
});
```

**The live client config.** Used for staging and release, with Gates 5 and 6. Only these fields change. The schema refuses a client without a verification, a live destination and a Turnstile key.

```ts
const live = {
  kind: 'client',
  origin: 'https://www.client-domain.example',
  phone: { display: '<real number>', e164: '<real number as +1XXXXXXXXXX>' },
  verification: { verifiedBy: '<person who checked>', verifiedOn: '2027-01-20', permissionForPhotos: true },
  indexable: true,
  leads: { destination: 'email', turnstileSiteKey: '<public Turnstile key>' },
};
```

## Requests, CRM and chat

### Preview that sends nothing

`leads: { destination: 'preview' }`. The browser checks the form and shows what the business would receive. No request leaves the page. `check-build.mjs` fails if a demo would send.

**Problem G2:** it needs `kind: 'demo'`, so the page says the business is made up. `SITE_PREVIEW=1` does not help: it changes indexing only, and a client config built with it still has the live form. A branded client preview is **proposed**, and its acceptance is [PREVIEW-1 to PREVIEW-11](07-qa-release-and-maintenance.md#preview-checks). Until then, client reviews use design pages and screenshots.

### Live path (Exists in code, never run on Cloudflare)

```
Browser: checks the form, no keys
  → POST /api/quote on the same site, with the Turnstile proof
Site Worker: limit, bot check, checks again, adds site ID and job names
  → signed request to a CRM, or an email through Resend
Receiver: checks signature, saves once, answers
Browser: says "received" only after a clear yes
```

| Need | How it is done |
| --- | --- |
| Allowed destinations | A client: `client-crm`, `jellybean` or `email`. `mtkcodex` takes demo requests only |
| Server-only keys | Host settings. The browser knows only `/api/quote` and the public Turnstile key |
| Tenant | The Worker sets `siteId`; the visitor cannot. One signing key per site, and the receiver accepts a site only with its own key |
| Source | First page and `utm_source`, `utm_medium`, `utm_campaign`, kept for the tab |
| Validation | `quoteSubmissionSchema`, in the browser and again on the server. Unknown fields are refused |
| Consent | The exact sentence shown is stored, and the server refuses any other. Text message marketing needs its own separate consent and the client's legal advice |
| Repeats | One `submissionId` per request. A retry keeps it, so it is saved or emailed once |
| Limit | 8 an hour per visitor, counted in the site's own D1 database with a hashed address |
| Failure | The visitor is told it was not sent, keeps the text and sees the phone number. An alert email holds no personal details |
| Switch | `LEADS_LIVE=yes`. Any missing setting closes the form with an honest message |

Settings are listed in [sites/README.md](../../sites/README.md). For a separate app the Worker is:

```ts
// apps/<site-id>/worker.ts
import { siteWorker } from '@mtk/connect/cloudflare';
import { site } from './src/site.ts';

export default siteWorker(site);
```

**Delivery status.** Record three separate facts: the Worker got a yes, the CRM row or email exists, a person saw it. "Received" on the page proves only the first. The full evidence is [LEAD-1 to LEAD-6](07-qa-release-and-maintenance.md#lead-checks).

**Where it can be tested.** The handler accepts only the site's own `origin`, and Turnstile must name the same host. A live config therefore refuses requests from a preview or version address. Staging needs its own origin and settings.

### React and Supabase CRM

The MTK Codex CRM is in the separate `mtkcodex` repository, which was not read for this handbook. According to [07-lead-connection.md](../implementation/07-lead-connection.md), its endpoint and `demo_leads` table are built on a branch, for demo requests, and are not connected. **A client's customers cannot go there today.**

Before a client uses a shared CRM, that repository needs, with the owner's approval:

- [ ] A tenant for each client, linked to one `siteId` and one key
- [ ] Row-level security, so a client's staff see only their own rows, tested with two tenants
- [ ] The Supabase service key only in the server function, never in React code
- [ ] A unique rule on site ID plus `submissionId`
- [ ] Source, consent text and delivery status stored with the lead
- [ ] A retention period and a deletion process that match the privacy page

Until then, use `email`. It is the smallest live path.

### Crisp

Approved approach: one workspace per client, off by default. The setting exists in the schema (`chat: { provider: 'crisp', websiteId }`), but **no code loads Crisp** (G8). Turning it on needs a loader that waits for the visitor or for idle time, Crisp's addresses in the content security policy, a new privacy text, a named person who answers, and a retention rule. See [09-crisp-and-retention.md](../implementation/09-crisp-and-retention.md).

### Handoff to the client

| Thing | Client gets | We keep |
| --- | --- | --- |
| Domain and DNS | Ownership and login, always | Limited access, recorded |
| Cloudflare | Ownership, or a written hosting agreement | Deploy access |
| CRM or inbox | Their own users, one for each person | No shared passwords |
| Crisp, Turnstile, Resend | Named owner for each | Settings list, without values |
| Site files | As the contract says | Release record |

Send credentials through a password manager. Never in chat, email, a document or this repository.

## Testing boundaries

| Layer | Tests | Tool |
| --- | --- | --- |
| Facts and rules | Config accepted and refused, colors readable | Vitest |
| Interaction logic | Lists, links, edge cases, no browser | Vitest |
| Built pages | Links, H1, headers, sizes, photo approval | `test:build` |
| Journeys | Select, carry, Back, reload, errors, keyboard, axe | Playwright |
| Sending | Down, refused, lost answer, repeats | `build:lab`, `lab`, `lead-lab.spec.ts`. Tally only |
| Real service | One request arrives once | A person, with approval |
| Real devices | Phone keyboard, Safari, touch | A person |

## Scaffold or automate?

Do it by hand and keep notes. Automate a step after it was done the same way on **three** sites, or once if a mistake there could leak data. First candidates: registering a site with the checks (G5), creating Route 2's empty app (G6), checking that titles are unique.

<a id="gaps"></a>

## Gaps

| No. | Gap | Effect | Proposed fix | Needed before |
| --- | --- | --- | --- | --- |
| **G1** | The repository is public | Client records and photos would be public | Decided: the owner makes it private from their home laptop and confirms it. **Confirmation pending** | Any real client material |
| **G2** | No preview state for a real client. Config refuses a client with `preview`; a demo says "made-up business" and needs a 555-01XX number; `SITE_PREVIEW=1` leaves the live form on | Clients see a wrong notice, or a preview that can send | Add a `draft` kind: client's brand, preview form, no Turnstile, always `noindex`, notice "Private preview for (name)". Accepted by [PREVIEW-2, 6, 7, 8, 9](07-qa-release-and-maintenance.md#preview-checks) | First client preview |
| **G3** | The template fits appliances: drawings, photo names, menu, Terms text, 2 to 6 units, no About page | Few trades fit, and a second site would look like Mendwell | Keep it for the demo. Open it only when layouts can really change, not just colors | Any client on the template |
| **G4** | No address, hours, service area or business type in the schema or JSON-LD | Weak or wrong business data | Add optional fields and a type for each trade | First live client |
| **G5** | `test:build` and the browser tests list three demos, and demand `noindex` and preview forms. `build` does find new apps in `apps/`, but only `demo-appliance` in `sites/` | A client site builds, and nothing checks it | One list of sites that both read, with a preview mode and a live mode. A site missing from it fails the check | First client build |
| **G6** | No command creates a site | Slow, easy to miss a step | After three sites by hand | Later |
| **G7** | No registry and no template version | Nobody knows which site runs what | [08](08-scaling-to-100-sites.md) | Second client |
| **G8** | Crisp has a setting, but no loader | Chat cannot be sold as ready | Build with the first client who staffs it | On request |
| **G9** | No photo storage. Tally's picker keeps photos on the device | Customers cannot send photos | Scope in [08-photo-uploads.md](../implementation/08-photo-uploads.md) | On request |
| **G10** | GitHub checks have not passed, because of a billing lock (reported, not rechecked). No rollback has been tested on any host | Less safety at release | Owner clears billing; rehearse [ROLL-1 to ROLL-4](07-qa-release-and-maintenance.md#rollback) on a private Worker like a client's | First live client |
| **G11** | Mendwell moved to the Pages project `mendwell-appliance-demo`. Commit `810bf8f` updated `wrangler.jsonc` and the docs. A branch without that commit still names `goodhum-appliance-demo` | A deploy from an old branch could go to the wrong project | Check `name` in `sites/demo-appliance/wrangler.jsonc` first. Close this once every branch in use has the commit | Next Mendwell deploy |
| **G12** | Template photos have fixed names in one shared list | Two template sites cannot have different photos | Allow a site prefix | Second template site |
| **G13** | The live form has not run on Cloudflare | Unknown problems at launch | Private staging Worker with its own origin, D1, Turnstile and test inbox; run [LEAD-1 to LEAD-6](07-qa-release-and-maintenance.md#lead-checks) with made-up data | First live form |
| **G14** | Most features are inside demo apps | Copying leads to drift | Move each one when a client needs it | When needed |
| **G15** | Real iPhone, Android and Safari have not been tested | Release gate still open | Device check in [07](07-qa-release-and-maintenance.md#real-phone-check) | First release |
| **G16** | No model for branches: coverage, hours, services offered or a request destination for each one | A multi-location site cannot check its local pages or send requests to the right branch | Optional `locations` list in the schema, `?location=`, destination chosen on the server. See [13](13-enterprise-architecture.md#what-the-generator-can-do-today) | First multi-location order |
| **G17** | Nothing reads a route inventory. Unique titles, exact canonicals and redirects are checked by hand | Slow and easy to miss at 76 pages or more | The [proposed check](13-enterprise-architecture.md#proposed-inventory-check), joined to the build | First Enterprise order |
| **G18** | A phone-only launch cannot be configured: the main action must be a path on the site, and a client needs a live destination and a Turnstile key | The fallback in [the launch rules](07-qa-release-and-maintenance.md#contact-path) needs code first | A phone-only contact path in the config: phone as main action, no form, no bot check | First phone-only launch, or as the way back for the first form launch |
| **G19** | Hosted preview access has never been set up or tested. Cloudflare previews are public by default | A client preview could be opened by anyone with the link | Choose the preview host, protect or close every hostname, record [PREVIEW-3 to PREVIEW-5](07-qa-release-and-maintenance.md#preview-checks) | First client preview |

## Done when

- [ ] The route is chosen, with a reason in SITE-SPEC.
- [ ] No name, copy, art or photo of another site is in the build.
- [ ] The site is covered by type, build and browser checks, and its name is in their output.
- [ ] The feature contract in [03](03-page-and-feature-library.md#contract-for-every-feature) is tested.
- [ ] A release candidate commit exists for QA. Gate 4 comes after QA and corrections.
