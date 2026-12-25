# 08. Scaling to 100 sites

How many separate brands can share code without looking alike, breaking together or leaking into each other. Most of this chapter is **Proposed**: today there are three demos and no client site.

**This chapter is about many sites.** One very large site is a different problem, with its own proof: [chapter 13](13-enterprise-architecture.md#proof-one-large-site).

| Proof | Question | State |
| --- | --- | --- |
| [One site with 200 or more pages](13-enterprise-architecture.md#proof-one-large-site) | Can an approved inventory drive the build, the checks and a way back? | **Unproven** |
| [100 or more sites](#proof-many-sites) | Do sites stay apart, and can one be upgraded and rolled back alone? | **Unproven** |

Neither may be sold as ready until its exercise has recorded evidence. Passing one says nothing about the other.

<a id="registry"></a>

## Registry

One private record of every site. **It does not exist yet (G7).** **The fingerprint part is needed from the first client**, because every site is compared with all others. Start it with the three [reference designs](02-design-and-brand.md#reference-designs). Start as a private table. Move it to a file that the tools read when it has about ten rows. It never holds passwords, keys or a client's customer data.

| Field | Meaning |
| --- | --- |
| `id` | Same as the folder name. Never reused |
| `client` | Business name |
| `domain` | Live address, and every other hostname that may serve the site |
| `targets` | Host project name for preview, staging and production. Each must equal `name` in the `wrangler.jsonc` that deploys it |
| `bindings` | Names of the D1 database, Turnstile widget and secrets. Never values |
| `package`, `routes` | `premium`, `growth` or `enterprise`; contracted, live and conditional routes, by the [counting rule](01-intake-and-scope.md#counting-rule) |
| `route` | `template` or `app` |
| `deliveryLead` | One person, until launch |
| `themeVersion` | Version of the approved direction, such as `A v2`. Changes only with a new approval |
| `templateVersion` | Shared code version it was built with |
| `features` | For example `punch-list`, `appointment`, `compare` |
| `industry`, `fingerprint` | The [twelve design choices](02-design-and-brand.md#twelve-choices), for the originality test |
| `sectionOrder` | Home page sections in order, for the same test |
| `assets` | `approved`, `partial` or `pending` |
| `previewUrl` | Private address |
| `status` | `intake`, `design`, `content`, `build`, `qa`, `live`, `paused`, `ended` |
| `release` | Current commit, deployment ID, date, and where the built files are kept |
| `history` | Earlier releases and rollbacks: date, commit, deployment ID, reason |
| `rollback` | Last good deployment ID |
| `leads` | `preview`, `email`, `client-crm` or `jellybean`, and whether live |
| `maintenanceOwner`, `backup` | One person each |
| `nextCheck` | Date |

```json
{
  "id": "fennimore-hvac",
  "client": "Fennimore Heating & Air (made-up example)",
  "domain": "https://fennimore-hvac.example",
  "targets": { "preview": "fennimore-hvac-preview", "staging": "fennimore-hvac-staging", "production": "fennimore-hvac" },
  "bindings": { "d1": "fennimore-hvac-limits", "turnstile": "fennimore-hvac", "secrets": ["LEADS_LIVE", "TURNSTILE_SECRET"] },
  "package": "premium",
  "routes": { "contracted": 12, "live": 0, "conditional": 0 },
  "route": "app",
  "deliveryLead": "To be named",
  "themeVersion": "A v2",
  "templateVersion": "0.4.0",
  "features": ["appointment"],
  "industry": "hvac",
  "fingerprint": {
    "H": 4, "N": 4, "S": 4, "Q": 4, "G": 4, "K": 5, "P": 4, "R": 4, "A": 3, "M": 4,
    "T": "To be chosen, new font", "C": "warm white, charcoal, dark red, light"
  },
  "sectionOrder": ["request", "facts", "what we check", "repair or replace", "team", "area", "request"],
  "assets": "partial",
  "previewUrl": null,
  "status": "build",
  "release": null,
  "history": [],
  "rollback": null,
  "leads": { "destination": "preview", "live": false },
  "maintenanceOwner": "To be named",
  "backup": "To be named",
  "nextCheck": "2027-02-01"
}
```

### What would be in it today

| ID | Brand | Route | Features | Address seen 25 December 2026 | Owner |
| --- | --- | --- | --- | --- | --- |
| `demo-punch-list` | Tally Home Repair | App | Punch list, comparison, visit planner | `tally-home-repair-demo.pages.dev`, `noindex` | Not named |
| `demo-dusk` | Dusk | App | Lighting preview | `dusk-lighting-demo.pages.dev`, `noindex` | Not named |
| `demo-appliance` | Mendwell Appliance Repair | Template | Symptom checker | `mendwell-appliance-demo.pages.dev`; the old Goodhum address redirects there | Not named |

The `mtkcodex.tech` addresses planned for the demos (`handyman-demo`, `lighting-demo`, `appliance-demo`) answered 404 on that day.

## A hundred different sites

Shared code must never become a shared look.

1. **Reserve first.** Before drawing, write the planned fingerprint in the registry. Two designers then cannot pick the same one.
2. **Compare with all.** Run the [originality test](02-design-and-brand.md#originality-test) against every row, not only the same trade.
3. **Watch the crowding.** Each month, count how often each H, N, S and Q option is used. One used by 10 sites is closed until others catch up.
4. **Add options.** At least one new structure option every third site.
5. **Look at the wall.** Every ten sites, put all home pages on one sheet at 390 and 1440 px. If a stranger can pair two of them, change the newer one.
6. **Updates keep the look.** A shared update may change behavior or fix a fault. It may not move a client's design toward a common one.

Ten or more sites make hand comparison slow. Then have a small tool count rules 1 to 5 from the registry (**Proposed**). People still judge rules 6 to 8.

## Versions

Today the root and shared packages say 0.3.0 and the template says 0.1.0. Nothing is tagged, and every site in the repository uses the shared code of its commit.

**Proposed:**

- One number for the shared code, as a Git tag: `kit-v0.4.0`.
- **Patch:** a fix with no visible change. **Minor:** a new option, off by default. **Major:** config, addresses or markup change, with written steps.
- A change log line for each tag: what changed, who is affected, what to check.
- A site records the tag it was released from. That commit can always be rebuilt, because the lockfile pins everything.

## Where client sites live

| Way | Good | Bad |
| --- | --- | --- |
| **All in one private repository** | One change, one check, easy upgrades | Everyone with access sees all clients. Shared code moves for all of them at once |
| **One private repository per client**, using tagged shared packages | Strong separation, easy handover | Shared packages must be published privately. Upgrades need a tool |

**Recommended:** one private repository until about ten live sites, with separate deployments and secrets from the first day. Decide again at ten, or sooner if a client's contract asks for their own code. The first step is decided (G1): the owner makes this repository private when the first paid order comes in.

## Keep sites apart

| Risk | Rule | Check |
| --- | --- | --- |
| Content of one site in another | A site imports only its own folder and `packages/*` | Search the built files for every other brand, phone and domain in the registry |
| Deploy to the wrong project | One folder, one `wrangler.jsonc`, and a project name that equals `targets` in the registry. New client sites use the site ID as the name. The three demos do not: `demo-dusk` deploys to `dusk-lighting-demo` | Compare the name with the registry, dry run, then deploy |
| Leads to the wrong client | One key, one D1 database, one Turnstile widget and one `siteId` for each site | A test request arrives in the right place and nowhere else |
| Shared secret | No secret is used twice. Rotating one affects one site | Setting names listed for each site, values never |
| A photo used for the wrong client | `usedBy` in the manifest, plus the permission in the register | `corepack pnpm images` refuses a photo that is not approved |
| Client leaves | End date, export, remove access, delete leads by the agreed date | Closing record |
| One bad change breaks all | Nothing redeploys by itself. Each site is released alone | Release record for each site |

`tools/site.mjs` already builds one site at a time into its own `dist` folder, and refuses a folder whose name and site ID differ (**Exists**). The search for other brands is **Proposed**.

<a id="proof-many-sites"></a>

## Proof: many sites

**State: unproven.** Nothing below has been run. Everything uses made-up tenants, a private registry and no real customer data. Each deploy in it needs the owner's yes.

### Part 1. Two tenants stay apart

Before the second client. Make two made-up sites, A and B, with different brand, phone, photos, host project, D1 database, Turnstile widget, key and test inbox. Each has a complete registry row.

| ID | Prove | Pass when | State |
| --- | --- | --- | --- |
| FLEET-1 | **Configuration** | Building A reads only A's folder and `packages/*`. A wrong or missing registry row stops it | Unproven |
| FLEET-2 | **Assets** | A's files hold no name, phone, domain, photo or logo of B, and the other way round. A photo approved only for B stops A's build | Unproven |
| FLEET-3 | **Targets** | The dry run for A names only A's project. Swapping A's and B's project names is refused before any upload | Unproven |
| FLEET-4 | **Lead destinations** | One request on A arrives once, at A only, and one on B at B only. A's key is refused for B | Unproven |
| FLEET-5 | **Access** | A person invited to A's preview cannot open B's | Unproven |

### Part 2. Upgrade and go back, one site at a time

Before a fleet, after Part 1 has passed.

| ID | Prove | Pass when | State |
| --- | --- | --- | --- |
| FLEET-6 | **Pinned version** | A is rebuilt from its recorded tag on a clean computer. Pages and text equal the kept release | Unproven |
| FLEET-7 | **Upgrade one** | A moves to the new shared version. B's deployment ID and files do not change | Unproven |
| FLEET-8 | **Stop** | A planted fault in the new version is found on A, and the rollout does not reach B | Unproven |
| FLEET-9 | **Go back alone** | A returns to its earlier release and passes its smoke check, with the form. B is untouched. IDs and minutes are recorded | Unproven |

**Evidence to keep:** date, commit, tags, both registry rows, command output, deployment IDs, who ran it. Then change "unproven" to "proven on (date)", with a link.

## Staged updates

<a id="staged-updates"></a>

1. **Classify.** Security fix, defect, improvement or new option? Which sites use that part? Ask the registry.
2. **Change** the shared package with a test that fails without it.
3. **Check the representatives.** Tally covers large sites, lists and comparison. Mendwell covers the template and checker. Dusk covers dark design and the scene. Add live client sites that use different structures.
4. **Compare pictures** of home, a service page and the form at 390 and 1440 px, before and after.
5. **Tag** the version and write the change line.
6. **Release in rings:**

| Ring | Sites | Wait |
| --- | --- | --- |
| 0 | The demos | 1 day |
| 1 | One or two low-risk clients who agreed | 3 days |
| 2 | About 10% | 3 days |
| 3 | The rest, in groups of ten or fewer | Smoke check after each group |

7. **Stop** the rollout if any site has a failed request, a broken journey, a wrong brand or a clear slowdown. Roll that site back, fix, and start again at ring 0.
8. **Record** each site's new version and deployment ID.

An urgent security fix may skip the waiting, not the checks. A site can be held at its version, with a reason and a date to look again. A major version is offered to clients, not pushed.

## Ownership

| Part | Owner |
| --- | --- |
| Shared code | One engineer, who approves every change to `packages/` |
| A client site | Its maintenance owner |
| Facts and photos | The client |
| Releases | The person who presses deploy, with approval |
| Registry | Project owner |

Name a stand-in for each. Nobody maintains more sites than they can check in the monthly round.

## Production report

Once a month, one page, real numbers only:

- Sites by status, and those waiting on a client for over a week
- Released, rolled back, held
- Sites on each version, and how far behind
- Form failures and missed requests, by site
- Checks that are late
- Faults seen on more than one site
- For each finished order, from its [tracker](templates/ORDER-DELIVERY-TRACKER.md): days from brief to release, days waiting for the client, hours by phase, items sent back, images missing at Gate 3, defects after launch, pages. This is an open item in phase 11 of the master plan
- Gaps closed and new ones

Speed is a result, not a promise. Do not quote sites per week until the numbers exist.

## Growing step by step

| Live sites | Do |
| --- | --- |
| 1 | By hand, with notes. Settle G1, G2, G4, G5, G19. Fingerprints recorded from the first site |
| 2 to 3 | Complete registry rows. [FLEET-1 to FLEET-5](#proof-many-sites) passed before the second client |
| 4 to 10 | Version tags in use. FLEET-6 to FLEET-9 passed before a shared update goes to clients |
| 10 to 30 | Tools read the registry, picture comparison, search for other brands |
| 30 to 100 | Rings by command, uptime and form monitoring, one automatic report |

Each step starts when the one before it works, not on a date.
