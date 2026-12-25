# 04. Content, SEO and local SEO

Used in **B. Discovery and structure** and **D. Content and image production**. Fill in [SEO-AND-LOCAL-SEO-MAP](templates/SEO-AND-LOCAL-SEO-MAP.md).

We promise correct technical work and useful pages. We never promise rankings, rich results, traffic or a number of leads.

## Content model

| Kind | Where it lives now |
| --- | --- |
| Business facts, services, jobs, short questions | `src/site.ts`, or `sites/<id>/site.config.ts` on the shared template |
| Page copy | `src/content/*.ts`, or the same config file on the template |
| Page title and description | Passed to `Layout`; for Tally services, `serviceSeo` in `content/services.ts` |
| Photos and alt text | `src/photos.ts` |

Write a fact once and read it everywhere. Never type the phone number, hours or a town list into a page.

**Voice.** Short sentences, everyday words, the visitor's name for the problem. Say what you do, then what you do not. Avoid "trusted", "premier", "solutions" and "your satisfaction is our priority". Each claim needs a confirmed fact number.

**Service page order that works:** the problem → what we do → what we confirm first → what we send elsewhere → how the visit goes → proof → questions → request.

**Third-party products.** Name a maker only for work the client confirmed. Give the exact model, the maker's link and the date read. Never imply authorization, partnership, warranty cover or fit for every model. The worked rules are in the [lighting guide](examples/LIGHTING-INSTALLER-SITE.md#kit-support).

## Page checklist

Every indexable page:

- [ ] One unique title, about 50 to 60 characters. The site title has a limit of 60 in the schema; page titles get the brand added after them
- [ ] One unique description of 70 to 155 characters that says what is on the page
- [ ] Exactly one H1 that matches the page's intent
- [ ] Main content, links and phone number are in the HTML without JavaScript
- [ ] At least one link in from a related page, with words that describe the target
- [ ] Self-referencing canonical on the final domain
- [ ] Right robots tag for its environment
- [ ] Listed in `sitemap.xml` only if it is indexable
- [ ] Share title, description and picture (`public/og.jpg`, 1200 x 630)
- [ ] Alt text that says what the picture shows, empty when it is decoration
- [ ] Structured data only for facts a visitor can see on the page

### What the repo does by itself (Exists)

| Item | How |
| --- | --- |
| Title, description, canonical, robots, share tags | `packages/ui/src/Seo.astro` and `packages/seo/src/index.ts` |
| `sitemap.xml` | Written after the build from pages tagged `index, follow`. A demo gets none |
| `robots.txt` | Allows crawling, even on demos, so crawlers can see `noindex`. Names the sitemap only for an indexable client |
| JSON-LD | Business, breadcrumb, service and article data. Only on indexable, verified client pages |
| One H1, canonical, broken links, repeated IDs | `tools/check-build.mjs`, for the three demos only (G5) |

**Not there yet:** a check for duplicate titles and descriptions, a share picture per page, and any `_redirects` file. Check these by hand for now.

## Redirects

For a client with an old site:

1. List every old URL from the sitemap, analytics, Search Console and a crawl.
2. Give each one an approved answer in the inventory: **301** to the closest new page, or **404** or **410** if nothing matches. Do not send everything to the home page.
3. Put the redirects in `public/_redirects`, which Cloudflare reads from the build output (**Proposed**: not used by a client yet). It supports 301, 302, 303, 307 and 308, and is skipped for requests that Worker code answers. It has no 410: that needs a rule in the Worker, or use 404.
4. After launch, request each old URL and compare it with its row. A redirect is one 301 and then a 200, with no chain. A retired page gives exactly the 404 or 410 that was approved.

## Indexing

| Environment | Page tag | Header | Sitemap |
| --- | --- | --- | --- |
| Our demos | `noindex, nofollow`, always | `X-Robots-Tag: noindex, nofollow` | None |
| Client preview | `noindex, nofollow` | Same. Also limit who can open it | None |
| Client live | `index, follow` | **No** `X-Robots-Tag` | Yes |
| Live pages not for search, such as a thank-you page | `noindex` on that page | None | Left out |

The schema refuses an indexable demo. On the shared template, `--preview` forces `noindex` on a client build and the header follows. A separate app needs the same switch: see [build routes](06-architecture-and-build.md#build-routes).

**Test the deployed address, not the local file:**

```
curl -sI https://<address>/ | grep -iE "^HTTP|x-robots-tag"
curl -s https://<address>/ | grep -oE '<meta name="robots"[^>]*>|<link rel="canonical"[^>]*>'
curl -s https://<address>/robots.txt
curl -s -o /dev/null -w "%{http_code}\n" https://<address>/sitemap.xml
```

Run it on the home page, one service page and `/estimate/`, before and after launch. A live site that kept `noindex` is a failed release.

<a id="seo-release-checks"></a>

## SEO release checks

Compare **three things**: the approved inventory, the release artifact (`dist`), and the deployed site. The inventory is right until somebody changes it with approval. Record the results in [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md#seo-against-the-inventory).

| ID | Compare | Artifact, before Gate 5 | Deployed, in the smoke check |
| --- | --- | --- | --- |
| SEO-1 | **Routes** | Built pages equal the approved routes of this batch, plus the listed legal, error and utility pages. None missing, none extra | Each one answers 200, and a made-up path 404 |
| SEO-2 | **Canonical host** | Each canonical is `https://`, the one approved host, and the page's own path | `www`, bare, `http` and host addresses end at that one host, or are closed |
| SEO-3 | **Sitemap** | Holds exactly the routes marked `index`: count and list both match | Opens on the approved host, with the same list |
| SEO-4 | **Index policy** | Robots tag of each page equals its row. No `X-Robots-Tag` in a live client build | Tag and header, on one page of each type and on every `noindex` page |
| SEO-5 | **Old addresses** | Each has an approved status and target. Each target is a built page | Seen status and target equal the row |
| SEO-6 | **Titles, descriptions, H1** | Present, unique, one H1, equal to the SEO map | One page of each type |
| SEO-7 | **Structured data** | Right type, only facts visible on the page | One page of each type in a validator |

A live client build is needed for the artifact column, because a preview is `noindex` and has no sitemap. Build it locally and do not upload it.

**Today:** `test:build` checks that a canonical exists, one H1 and internal links, for the demos only. It does not compare anything with an inventory. SEO-1 to SEO-7 are done by hand or with a small script on `dist` (**Proposed** as a tool, G17).

## Service areas

Start with **one hub** at `/service-areas/`. It says:

- which towns or ZIP codes are confirmed
- how a visit is confirmed: "Send your ZIP code and we confirm before you book"
- anything that really differs, such as days or a travel fee
- what to do if you live just outside

### City pages

A separate page needs **all** of these:

1. The client really works there, confirmed, and wants more jobs from it.
2. There are at least three useful things to say that are true there and not in the next town: age and type of homes, soil or climate, permits or historic rules, access, real jobs.
3. Each public fact has a source and a date.
4. It has its own job examples or questions, and ideally a real photo or project.
5. Someone will keep it current.

If any is missing, the town stays a line on the hub. One hub can cover twenty towns well. A page that only swaps the town name is refused.

Tally shows the standard: each of its six city pages has its own facts, sources are listed in [13-tally-local-and-blog.md](../implementation/13-tally-local-and-blog.md), and a test fails if two city pages share a paragraph. It is a sample business, so none of those towns is evidence of coverage for a client.

## Name, address, phone and hours

- Use the exact confirmed name and phone on the site, the Business Profile and the main directories.
- Show the address only if customers visit it, or the client asks for it in writing. Never publish a home address by default.
- Hours mean when somebody answers, unless the page says otherwise.
- Never use a rented mailbox or a borrowed address as an office.

**Gap G4:** the site schema has no address, hours or service-area fields, and the business data for search engines holds only name, address of the site and phone. Hours are copy today. Build this with the first client.

## Google Business Profile

The client owns the profile. We never create one in our name. Read [Google's guidelines](https://support.google.com/business/answer/3038177) on the day, because they change.

Record in the SEO map:

- [ ] Profile address and owner account holder (role only, no password)
- [ ] Verified, or the step it is waiting on
- [ ] Real-world name, with no added keywords
- [ ] Main category and other categories that match real services
- [ ] Service-area business or storefront. If customers do not come to the address, it is hidden
- [ ] Service areas that match the confirmed list
- [ ] Phone and hours equal to the site
- [ ] Website link, with `utm_source` and `utm_medium` if the client wants to measure it
- [ ] Reviews: how they are asked for. Never bought, written or filtered

## Structured data

| Type | Use when | Never |
| --- | --- | --- |
| Local business | Live client, facts verified and visible | On a demo or preview |
| Service | One real service page | For a service that is still pending |
| Breadcrumb | The page shows the same trail | |
| Article | A dated guide or post with a real author | An invented author on a client site |
| Review or rating | We add none about the business itself | Ratings we typed in |
| FAQ | Optional. Write questions for readers | As a promise of a search feature |

Pick the most exact business type that is true, such as `HVACBusiness`, `Plumber`, `Electrician`, `RoofingContractor` or `MovingCompany`. The repo always writes `HomeAndConstructionBusiness` today, which is wrong for a dentist or a B2B firm (G4). Check the live page with the Schema.org validator and Google's Rich Results Test.

## Reviews

The schema allows reviews only on verified client sites, word for word, each with a link to the original (**Exists**, `packages/ui/src/Reviews.astro`). Without real reviews, show nothing. Do not write "coming soon".

## Done when

- [ ] Each indexable page has a complete row in the SEO map.
- [ ] No two pages share a title, a description or a main intent.
- [ ] No `pending` or `sample` fact is left in final copy.
- [ ] Each city page passed all five points.
- [ ] The client approved the copy in writing at Gate 3.
