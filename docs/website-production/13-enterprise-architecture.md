# 13. Enterprise architecture

**Use this chapter when** the client chooses Enterprise, or when any order has more than one real location, whatever its package. Otherwise skip it.

Files: [route inventory](templates/ENTERPRISE-ROUTE-INVENTORY.md), [release and SEO QA](templates/ENTERPRISE-RELEASE-AND-SEO-QA.md), [200-page worked plan](examples/ENTERPRISE-200-PAGE-PLAN.md). Packages and the samples-first rule are in [01](01-intake-and-scope.md#packages). Our own evidence at this scale is [Tally](09-demo-patterns.md#tally-as-the-enterprise-example), a demo with 108 built HTML pages, which is 104 routes by the [counting rule](01-intake-and-scope.md#counting-rule). **Building 200 or more pages from an inventory is still [unproven](#proof-one-large-site).**

## 1. What two reference sites show

Read on 25 December 2026, in a normal browser visit: the [Mr. Handyman](https://www.mrhandyman.com/site-map/) HTML sitemap, its `sitemap.xml`, and the same two files of its parent brand, [Neighborly](https://www.neighborly.com/sitemap). No export file was supplied. We use them to study structure only. No wording, artwork or layout is taken.

### Counts

**Unverified.** These are our own readings from one day. The method is below, but no export was kept, and an independent audit on the same day could not repeat them. Mr. Handyman's exact number of unique URLs is therefore **not known**. Do not quote these numbers to a client or use them as a target. To verify: save both sitemap files with the date, and the script that counts them.

| Reading of 25 December 2026, unverified | Mr. Handyman | Neighborly |
| --- | --- | --- |
| Links in the HTML sitemap | 13,444 | 440 |
| Different addresses among them | 12,015 | 435 |
| Entries in `sitemap.xml` | 11,772 | 439 |
| Different addresses in it | 11,761 | 438 |
| Local areas, each with its own contact and request page | 204 | None. A few single city pages |

Addresses were compared by path, in lower case, without the query. **Not checked:** whether each address opens, may be indexed, names itself as canonical, or has its own content. So these are *listed addresses*, not a verified page count. Mr. Handyman also names a second sitemap, for `/locations/`, with nine files inside. Those were not opened, so its full total is unknown.

### Page types seen

The numbers in this table are from the same unverified reading.

| Type | Mr. Handyman | Source |
| --- | --- | --- |
| National business and trust | About, reasons to hire, guarantee, gift certificates, request service. Few pages | HTML |
| Residential services | `/handyman-services/`, 126 addresses: category, then service | HTML |
| Commercial services | `/commercial-services/`, 10 addresses, split by kind of customer, such as healthcare or restaurants | HTML |
| Local home, contact, request, reviews | One set for each of 204 areas | HTML |
| Local team; local work | In 151 and 116 areas | HTML |
| Local service pages | About 1,900 under `/<area>/handyman-services/` | Both |
| Town, and service in a town | About 3,000 under `/<area>/geo/`: 1,427 towns and 1,579 town and service pairs | HTML |
| Local posts | About 3,000 under `/<area>/about-us/ask-a-pro/` | Both |
| National guides and posts | `/blog/` 290, `/tips-ideas/` 68 | HTML |

In that reading, about 95% of the addresses in `sitemap.xml` belong to a local area. The size comes from **repeating a local structure for each area**, not from a large national site. One area lists from 4 to 383 addresses; the middle one has 40.

Neighborly is the opposite: 27 services, 23 about pages, one page for its brands and 359 advice addresses. A parent brand explains and routes. Its brands hold the local pages.

### Unclear, so not used as findings

- **274 link titles** point to more than one address, such as "home page" and "contact us". A title alone does not identify a page.
- Section labels, buttons and accordion headings are not pages.
- 1,427 links repeat an address already listed.
- Local services sit under several names: `handyman-services`, `residential-services`, `residential`, `handyman-service`. This may be history or intention.
- Some addresses look like slips or campaigns, such as an area name joined to a folder name, or offer and search-result pages on Neighborly.
- We cannot see from a sitemap whether these pages are useful or successful.

### What we take from it

| Lesson | Our rule |
| --- | --- |
| Every area has its own request and contact path | A location page always leads to that location's request |
| National services and local services are separate | The service page explains. The location page confirms |
| Commercial is split by customer | Split only where the process differs |
| Several folder names for one idea | One folder name for each type, fixed at Gate 1 |
| Thousands of town pages | We do the reverse: no town page without [proof](#service-and-location-pages) |
| Campaign and test pages in the sitemap | Only approved, indexable routes may enter ours |

## 2. Three architectures

All businesses and places below are made up. Names were not searched.

| | Single location | Multi-location | Franchise |
| --- | --- | --- | --- |
| **Example** | Orrin & Vale Plumbing | Tamarack Row Exteriors, 8 branches | Pebble & Main Painting, 40 owners |
| **Owns the facts** | The business | Head office for services, branch manager for local facts | Franchisor for brand and standards, each franchisee for its own area |
| **Approves** | One person | Head office, after the branch confirms | Franchisor for shared pages, franchisee for local pages, both for claims |
| **Usual size** | Premium or Growth | Growth or Enterprise | Enterprise |
| **Main menu** | Services, Projects, About, Estimate | Services, Locations, Projects, Estimate | Services, Find your painter, Why us, Request |
| **Local menu** | None | Branch name and phone stay visible on its pages | Franchisee's name, phone, team and request on its pages |
| **Legal name shown** | The business | The business | "Independently owned", if the client's lawyer asks for it |

### Hierarchies

```
Single location                  Multi-location                      Franchise
/                                /                                   /
/services/                       /services/                          /services/
/services/water-heaters/         /services/roof-repair/              /services/interior-painting/
/service-areas/                  /locations/                         /locations/
/projects/                       /locations/marlow-ridge/            /locations/northgate/
/guides/                         /locations/marlow-ridge/            /locations/northgate/team/
/about/                              roof-repair/                    /locations/northgate/
/estimate/                       /commercial/                            interior-painting/
                                 /projects/  /guides/                /projects/  /guides/
                                 /estimate/                          /own-a-franchise/
                                                                     /estimate/
```

- **Single:** areas are one hub. A second location page for one shop is a doorway, not a location.
- **Multi:** one brand, one design. Branches differ in facts, people, photos and work.
- **Franchise:** the same, plus local ownership. Selling franchises is another audience, so it sits apart from the customer's menu. A franchisee gets no design of its own inside the site.
- **Several brands** under one parent: each brand is its own site with its own design, and the [originality test](02-design-and-brand.md#originality-test) applies between them. The parent site explains and links.

### When each page is needed

| Page | Build it when | Otherwise |
| --- | --- | --- |
| **Service** | It has its own scope, signs, process or price logic, and helps somebody choose | A section on a group page |
| **Location** | A real branch or crew serves it, with confirmed coverage, hours, phone and a person who gets its requests | A line on the hub |
| **Service at a location** | It passes the [five points](#service-and-location-pages) | A section on the location page |
| **Residential or commercial hub** | The two groups differ in process, access, paperwork or contact | One services hub |
| **Project** | A real job, permission, and something to learn from it | Leave out |
| **Team member** | The person agrees, and customers will meet them | A line on the team or branch page |
| **Question topic** | A group of real questions is too long for a service page | FAQ on that page |
| **Guide, checklist, comparison** | It answers a question asked before booking, with sources and a technical reviewer | Leave out |

<a id="service-and-location-pages"></a>

### Service and location pages

Possible combinations are not planned pages. Eight branches times 24 services is 192 ideas. **Nothing publishes them automatically.** One pair becomes a page only with all five:

1. The branch really offers the service now, confirmed by its manager, with a date.
2. The branch wants the work and somebody receives its requests.
3. At least three useful things are true here and not at the next branch: building types, weather, rules, access, crew, typical jobs.
4. Local proof: a real job, photo or named person, with permission.
5. Someone will keep it current.

| Result | When | Where it goes |
| --- | --- | --- |
| **Page** | All five | Its own route |
| **Merge** | Points 1 and 2, but little to say | A section on the location page, and a link from the service page |
| **Defer** | Something is unconfirmed or missing | Inventory only, with who answers and by when |
| **Not offered** | Point 1 fails | Nowhere. The location page says what it does not do |

If only the town name would change, it is a merge. A canonical tag is not a way to keep a page that should be merged. The rule for towns is in [04](04-content-seo-and-local-seo.md#city-pages).

## 3. Customer journeys

| Journey | Route | What travels |
| --- | --- | --- |
| **1. Home → service → estimate** | `/` → `/services/roof-repair/` → `/estimate/?jobs=roof-repair` | The service. The ZIP code on the form then decides the branch, or the office does |
| **2. Location → available service → locally routed request** | `/locations/marlow-ridge/` → `/locations/marlow-ridge/roof-repair/` → `/estimate/?location=marlow-ridge&jobs=roof-repair` | The branch and the service. The form names the branch and lets the visitor change it |
| **3. Guide → service or project → estimate** | `/guides/what-to-do-after-a-storm/` → `/services/storm-damage-repair/`, or `/projects/storm-repair-marlow-ridge/` → `/estimate/?jobs=storm-damage-repair` | Nothing from the guide. Reading is not choosing |

`?jobs=` **exists**. `?location=` is **proposed**: today a branch could only travel in the note or in the first page address.

**Rules for local requests.** Show which branch will answer, before sending. If the ZIP belongs to another branch, say so and let the visitor decide. If nobody covers it, say that and offer the phone or nothing. Never send one request to several branches without saying so. The server decides the receiver from its own list: an address in the link must never choose where a request goes.

## 4. Shared and approved parts

| Shared code | Approved data, for each client |
| --- | --- |
| Form checks, SEO tags, sitemap, security headers, image pipeline | Names, phones, hours, license details |
| List and selection logic | Which service is offered at which branch |
| Accessible controls | Coverage by town or ZIP |
| Page templates **inside this one site** | Photos, with permission and place |
| Checks | Where each branch's requests go |

Data is written once and read by every page. A template holds no fact and no town name. Layouts belong to one client. They are never reused for the next one.

### What the generator can do today

Checked in the code on 25 December 2026.

| Need | Today | Status |
| --- | --- | --- |
| Many pages from one list | `getStaticPaths` in Tally: 8 templates make 88 pages | **Exists**, inside Tally |
| Wrong fact stops the build | `defineSite`: required fields, unique service and job IDs, address form | **Exists** |
| Unknown reference stops the build | Tally throws for an unknown post, guide, job or project | **Exists**, inside Tally |
| Sitemap only from indexable pages | `packages/seo/src/sitemap.ts` | **Exists** |
| Broken links, one H1, a canonical present, repeated IDs in a page | `tools/check-build.mjs` | **Exists**, for the three demos only (G5) |
| City pages do not share a paragraph | One test in `tests/e2e/tally-expansion.spec.ts` | **Exists**, Tally only |
| Branches, coverage, services per branch | Nothing. A site has one phone and one service list | **Gap G16** |
| Requests to different branches | One destination for each site | **Gap G16** |
| Branch address and hours in structured data | Nothing | **Gap G4** |
| Reads a route inventory, checks status or missing content | Nothing | **Gap G17** |
| Duplicate titles, exact canonical, redirects | By hand | **Gap G17** |
| Closed or renamed branch | By hand | **Gap G17** |

### How it should handle exceptions (Proposed)

| Case | Build | Visitor sees |
| --- | --- | --- |
| **Unsupported service at a branch** | No route, no link. The build fails if somebody approves one | "This branch does not do window repair", with a branch that does, if confirmed |
| **Missing content or image** | `approved` with something missing stops the build. `planned` is not built | Nothing half-finished |
| **Closed branch** | Its routes leave the menu, hub and sitemap the same day. Requests stop or move to a branch that agreed. Permanent redirect to the branch that took over, or to the hub | A clear line on the hub: who serves this area now, or that nobody does |
| **Renamed branch** | New path, one permanent redirect for each old path, links and structured data updated. The internal ID stays the same | The new name, with "formerly" for a while |
| **Temporarily closed** | Page stays, request is off, reason and date confirmed | "Not taking requests until ..." |

### Proposed inventory check

Not in the repo yet. It was tried on 25 December 2026 with Node: the [200-route plan](examples/ENTERPRISE-200-PAGE-PLAN.md) passed with invented branch data, and six deliberate mistakes were all reported.

```ts
type Branch = { id: string; status: 'open' | 'renamed' | 'closed'; services: string[]; leadTo?: string };
type Route = { path: string; type: string; status: 'planned' | 'approved' | 'live' | 'deferred' | 'removed'; missing: string[]; redirectTo?: string };

/** Returns every problem at once. An empty list means the inventory may be built. */
export function checkInventory(routes: Route[], branches: Branch[], services: string[]): string[] {
  const problems: string[] = [];
  const built = new Set(routes.filter((r) => r.status === 'approved' || r.status === 'live').map((r) => r.path));
  const seen = new Set<string>();
  for (const { path, type, status, missing, redirectTo } of routes) {
    if (seen.has(path)) problems.push(`${path}: listed twice`);
    seen.add(path);
    if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path)) problems.push(`${path}: use lowercase words, hyphens and a slash at both ends`);
    if (status === 'removed' && !(redirectTo && built.has(redirectTo))) problems.push(`${path}: removed, so it needs a live page to redirect to`);
    if (!built.has(path)) continue;
    if (missing.length) problems.push(`${path}: approved, but missing ${missing.join(', ')}`);
    const [area, place, service] = path.split('/').filter(Boolean);
    if (area !== 'locations' || !place) continue;
    const branch = branches.find((b) => b.id === place);
    if (!branch) problems.push(`${path}: no branch "${place}"`);
    else if (branch.status !== 'open') problems.push(`${path}: branch is ${branch.status}`);
    else if (!branch.leadTo) problems.push(`${path}: nobody receives this branch's requests`);
    if (type !== 'Service at a location') continue;
    if (!services.includes(service ?? '')) problems.push(`${path}: unknown service`);
    else if (!branch?.services.includes(service!)) problems.push(`${path}: this branch does not offer the service`);
  }
  return problems;
}
```

**Known limits of this sketch:** it wants a redirect for every removed route, so it does not yet accept an approved [404 or 410](04-content-seo-and-local-seo.md#redirects), and it knows nothing about conditional routes or batches.

Build it with the first multi-location order. Then connect it to the build (G5), and let the build stop on any problem.

## 5. Two levels of QA

| Level | Covers | How | Checks |
| --- | --- | --- | --- |
| **1. Every route** | All pages in the release | By tool. Today partly by hand | Paths unique, internal links work, required content present, canonical equals its own address, title and description unique, sitemap holds exactly the indexable routes, service offered at that branch |
| **2. Representatives** | Two pages of **each layout** that is used more than once, one short and one long; every page that has a layout of its own; and each critical journey | Browser tests and a person | Five widths, images and crops, keyboard and axe, speed, request reaches the right branch with the right service |

Level 2 never replaces reading. **A person reads every page for facts and sense before it goes live.** A tool finds a copied paragraph. It does not find a wrong claim.

The working list is [ENTERPRISE-RELEASE-AND-SEO-QA](templates/ENTERPRISE-RELEASE-AND-SEO-QA.md).

## 6. Phased release

1. **Freeze the batch:** list of routes, commit, facts confirmed.
2. **Preview** the whole site with the batch in it, `noindex`, access limited.
3. **QA** at both levels.
4. **Approve the batch** by its list and commit: branch managers for their pages, then the client.
5. **Release** after Gate 5. Live requests for a new branch need Gate 6, for that branch.
6. **Smoke check** and record what went live.
7. **Wait** before the next batch. Look at errors, requests by branch and Search Console. One to two weeks is a good start (**Proposed**).

**Order:** core conversion pages, then confirmed services and locations, then supporting content.

**Rollback.** A static site is released whole, so going back restores the previous *site*, not one page. Keep batches small. To take out one page, release again without it and with a redirect. Requests, databases and DNS do not roll back with it.

**Keep clients apart.** One client, one site, one host project and one set of secrets. All branches of one client share the site. Branch destinations live in the server's settings, never in the page or the address. The full rules are in [08](08-scaling-to-100-sites.md#keep-sites-apart).

<a id="proof-one-large-site"></a>

## 7. Proof: one large site

**State: unproven.** The [200-route plan](examples/ENTERPRISE-200-PAGE-PLAN.md) proves arithmetic only. Do not promise a release date for an Enterprise site until this exercise has recorded evidence. It is a separate milestone, with made-up content. [Many sites](08-scaling-to-100-sites.md#proof-many-sites) is a different proof.

| ID | Prove | Pass when | State |
| --- | --- | --- | --- |
| SCALE-1 | **The inventory drives the build** | One versioned CSV of 200 or more routes decides what is built. Only the approved batch, and what is already live, comes out | Unproven |
| SCALE-2 | **Wrong input stops it** | Each planted mistake stops the build with a clear message: an extra page, a missing page, a broken link, two equal titles, a shared paragraph, a wrong canonical, a sitemap difference, a service the branch does not offer | Unproven |
| SCALE-3 | **All routes are checked** | ROUTE-1 to ROUTE-11 in the [batch QA](templates/ENTERPRISE-RELEASE-AND-SEO-QA.md) report "N of N", for every route | Unproven |
| SCALE-4 | **Layouts and journeys** | Representatives of every layout pass the five widths, keyboard and axe, and each critical journey passes | Unproven |
| SCALE-5 | **Batches add up** | Batch 2 goes out on top of batch 1. The record shows the route difference, the full build ID and the previous one | Unproven |
| SCALE-6 | **The way back works** | After batch 2, the previous full release is restored on a private target. Route count, sitemap and smoke check equal batch 1. IDs and minutes are recorded | Unproven |
| SCALE-7 | **Time is known** | Build time, check time and hours of human reading per page are written down | Unproven |

Where branches receive their own requests, add: right branch, ZIP of another branch, ZIP nobody covers, closed branch (G16).

**Evidence to keep:** date, commit, the CSV, command output, build IDs, who ran it and who read the pages.

## Done when

- [ ] The architecture is chosen, with a reason in SITE-SPEC.
- [ ] Every route has a row, a reason and an owner.
- [ ] Every service and location pair has a decision.
- [ ] Routes and layouts are counted separately.
- [ ] A sample of each major page type is approved.
- [ ] Each release has its own evidence, approval and rollback target.
