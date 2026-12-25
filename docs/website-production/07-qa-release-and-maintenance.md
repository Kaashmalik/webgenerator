# 07. QA, release and maintenance

Covers **F. QA and release** and **G. Maintenance**. Fill in [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md) before release and [RELEASE-AND-HANDOFF](templates/RELEASE-AND-HANDOFF.md) on release day. Who reviews what is in [12](12-team-and-delivery-playbook.md). The demos have their own [release checklist](../implementation/RELEASE_CHECKLIST.md) and [deployment guide](../implementation/05-deployment.md): they send nothing and stay `noindex`, so some client checks do not apply to them. This chapter is the checklist for client sites.

**Order:** candidate → QA → corrections and retests → [preview checks](#preview) → Gate 4 → [contact path](#contact-path) and [rollback rehearsal](#rollback) → Gate 5, and Gate 6 for anything live → release → smoke check.

## Honest reporting

Write what ran, on which commit, on which device, and the result.

| Say | Only when |
| --- | --- |
| **Passed** | It ran on this commit, and the output was read |
| **Failed** | With the message and what happens next |
| **Not run** | With the reason. This is always allowed |

An emulated phone is not a phone. Playwright's WebKit is not Safari. A local build is not a deployment.

## What "ready" means

Every line needs evidence or a written exception from the project owner. **Five things never get an exception:** who can open the preview, where requests go, private data, index signals, and a proven way back. A check that has not run is written as `pending`, with a person and a date.

| Area | Required | Evidence |
| --- | --- | --- |
| **Facts and copy** | No pending or sample fact on a live page. Copy approved | Brief, Gate 3 |
| **Assets** | Each one approved, with permission. Illustrations labelled | Asset register |
| **Design** | [Design acceptance](#design-acceptance) checks, originality test passed | Check results, screenshots |
| **Access** | Everything works by keyboard and touch. Focus is visible. Targets 44 px. No axe WCAG 2.2 A or AA failures | Test output plus a manual pass |
| **Build** | `corepack pnpm check` passes on the release commit, or each part is listed. Name the sites it covered: a site missing from the lists is [not checked](README.md#commands) | Output |
| **Journeys** | The client's own journeys pass from entry to preview | Table below |
| **Form** | Clear errors, clear confirmation, text kept after a failure | Test output |
| **State** | Choices carry across pages, Back, refresh and send | Test output |
| **Links and images** | No broken link, no image that fails | Build check and browser log |
| **Contact path** | One working, approved way to reach the business | [Lead checks](#lead-checks), or the phone-only change request |
| **SEO** | The artifact and the deployed site match the approved inventory | [SEO release checks](04-content-seo-and-local-seo.md#seo-release-checks) |
| **Indexing** | Right for its environment on the deployed address | Commands in [04](04-content-seo-and-local-seo.md#indexing) |
| **Speed** | Targets below | Lighthouse report |
| **Browsers** | Table below | Test output |
| **Real phone** | iPhone and Android, where the main journey is on phones. That is nearly always | Person, device, date |
| **Way back** | Rollback rehearsed on this client's kind of host | [Rollback checks](#rollback) |
| **Release record** | Commit, preview address, open issues, approvals, deploy steps, smoke check, rollback | The template |

<a id="design-acceptance"></a>

## Design acceptance

Each check has an ID for the release record. LOGO checks are in the [logo and brand guide](11-logo-and-brand-guide.md#checks), THEME checks in the [theme selector](10-theme-selector.md#checks).

### Easy from the first screen

| ID | Requirement | Inspect | Pass when |
| --- | --- | --- | --- |
| USE-1 | Offer is clear | Show the first screen at 390 px for five seconds to a person who has not seen it | They say what the business does, and where, if place matters |
| USE-2 | Next step is clear | Ask what they would press | They name the main action |
| USE-3 | One main action | Count primary buttons in each view | One. The same words lead to the same place everywhere |
| USE-4 | Clear service names | Read the menu and service list to the same person | No name needs explaining |
| USE-5 | Contact at useful points | Walk home → service → request | Call and request are reachable on each, without going back |
| USE-6 | Main path works | Journeys J1 and J2 [below](#journeys-to-test) | Both pass by touch and by keyboard |
| USE-7 | Focus is visible | Tab through each page | Always visible, in reading order, never trapped |
| USE-8 | Controls say what they do | List names in the accessibility panel | No "click here", no unnamed button; each field has a visible label |
| USE-9 | States exist | Produce empty, error, failed and success | Each matches the [state table](02-design-and-brand.md#states) |
| USE-10 | Choices are kept | J3, J4 and J5, where the site carries choices | The request shows exactly what was chosen |

### Responsive

Review **home, one detail page and the main conversion page** at **360, 390, 768, 1024 and 1440** CSS pixels. That is 15 screenshots.

| ID | Requirement | Inspect | Pass when |
| --- | --- | --- | --- |
| WIDTH-1 | No sideways scroll | Test below | 0 px at all five widths |
| WIDTH-2 | Phone order fits the need | Read the 390 px page from the top | What the visitor needs first comes first, not just the desktop order stacked |
| WIDTH-3 | Readable text | Screenshots at 360 px | Body 17 px or larger, no clipped or cut word |
| WIDTH-4 | Touch targets | Shared test at 360 px, or measure | 44 x 44 px or larger |
| WIDTH-5 | Photo crops | Each photo at 390, 768 and 1440 px | Subject whole, no cut face, hand or tool |
| WIDTH-6 | Menu | Open, use and close it at 360, 768 and 1024 px | Works by touch and keyboard, and fits |
| WIDTH-7 | Form | Fill it in at 360 px | Right keyboard, error visible, nothing covered |
| WIDTH-8 | Sticky parts cover nothing | Test below, and the end of each page at 360 px | Focused control and last line stay visible |
| WIDTH-9 | A real phone | [Real phone check](#real-phone-check) | Done on at least one phone. iPhone **and** Android before a client goes live |

Add this to the site's own `tests/e2e/<site-id>.spec.ts`. Set the port and the three paths.

```ts
import { expect, test } from '@playwright/test';

const origin = 'http://localhost:4503';
const pages = { home: '/', detail: '/services/washer/', request: '/estimate/' };

for (const width of [360, 390, 768, 1024, 1440])
  for (const [name, path] of Object.entries(pages))
    test(`layout: ${name} at ${width}px`, async ({ page }, info) => {
      // Reduced motion also stops smooth scrolling, so each control is measured where it comes to rest.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
      await page.goto(origin + path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await page.screenshot({ path: info.outputPath(`${name}-${width}.png`) });
      // Nothing sticky may cover the control that has focus.
      const covered = new Set<string>();
      for (let i = 0; i < 60; i++) {
        await page.keyboard.press('Tab');
        const hidden = await page.evaluate(() => {
          const el = document.activeElement as HTMLInputElement;
          if (el === document.body) return null;
          const target = el.labels?.[0] ?? el;
          const box = target.getBoundingClientRect();
          const top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
          return top && (target.contains(top) || top.contains(target)) ? null : target.outerHTML.slice(0, 120);
        });
        if (hidden) covered.add(hidden);
      }
      expect([...covered]).toEqual([]);
    });
```

It ran on Mendwell on 25 December 2026, in Chrome: 15 of 15 passed.

The screenshots land in `test-results/`, which Git ignores. Copy the ones you need into the order folder. The test does not judge WIDTH-2, 3 or 5; a person looks at the pictures.

### Fast on mobile

| ID | Requirement | Inspect | Pass when |
| --- | --- | --- | --- |
| SPEED-1 | Static pages | `output: 'static'` in the site's `astro.config.ts` | Yes |
| SPEED-2 | Space is reserved | Layout shift in Lighthouse; `<img>` tags have `width` and `height` | Shift 0.1 or less, aim for 0 |
| SPEED-3 | Main image first | The largest visible image uses `Photo` with `priority` | It is the LCP element or loads before it, and is not `lazy` |
| SPEED-4 | The rest waits | Network panel, phone width, before scrolling | Images far below the fold have not loaded |
| SPEED-5 | Small scripts | `corepack pnpm test:build` | Under 110 KB in total, and each script has a reason |
| SPEED-6 | Each extra is worth it | Table of extras below | A cost and a decision for each |
| SPEED-7 | Baseline and final compared | Lighthouse on three pages, both times | Targets met, and any drop explained |
| SPEED-8 | Real visitors | Core Web Vitals in Search Console or PageSpeed Insights | Recorded, or "not enough data yet" with a date to look again |

**Extras:** for each font, video, animation, chat and analytics script, write its size, when it loads, what it does to LCP and interaction, and the decision: keep, delay or remove.

**Lighthouse.** Run it on **home, one detail page and the quote page**: once when the first complete journey is built (the **baseline**), and again on the release commit (the **final**).

```
npx lighthouse@13.9.1 <address> --output=json --output=html --output-path=./home-1 --chrome-flags="--headless=new"
```

- Mobile is the default. Lighthouse is not a project dependency: `npx` downloads it, so run it from the order folder and record the version. The command was tried once on a local Mendwell home page on 25 December 2026. That was a test of the command, not a baseline.

- Three runs for each page; record the median. Close other heavy programs. Same computer, browser and address type both times.
- Record: date, commit, address, computer, Chrome and Lighthouse version, mobile, default throttling, number of runs, and the three results.
- **Explain every drop** of more than 5 points, or an LCP more than 0.3 s slower, and fix it or accept it in writing (**Proposed** limits).
- A local run is a comparison, not what visitors get. Repeat it on the preview address before release.

### Targets

| Measure | Target | Source |
| --- | --- | --- |
| Lighthouse mobile performance | 90 or more, aim for 95. The demos had 97 to 100 on 22 December 2026 | Median of three runs on the production build |
| Lighthouse accessibility and best practices | 100, or each miss explained | Same |
| Largest Contentful Paint | 2.5 s or less | Lab, then real visitors |
| Layout shift | 0.1 or less, aim for 0 | Same |
| Interaction to Next Paint | 200 ms or less | Real visitors only, once there is enough data |
| CSS per page, all JavaScript, largest AVIF, largest video | 45, 110, 260 and 4,000 KB | `tools/check-build.mjs` |

On a preview, Lighthouse SEO is low because of `noindex`. Measure it again after launch.

### Browsers

| Browser | How | Before a live release |
| --- | --- | --- |
| Chrome | `corepack pnpm test:e2e` | Required |
| Edge | `PW_BROWSER=msedge` | Required |
| Firefox | `PW_BROWSER=firefox` | Required |
| WebKit | `PW_BROWSER=webkit` | Required, and it does not replace Safari |
| Safari on iPhone | By hand | Required |
| Chrome on Android | By hand | Required |

In PowerShell:

```powershell
$env:PW_BROWSER = 'webkit'; corepack pnpm test:e2e; Remove-Item Env:PW_BROWSER
```

## Journeys to test

Write these for the client, in preview mode, at 390 and 1440 px. The [five widths](#design-acceptance) check layout; these check behavior.

| No. | Journey | Must be true |
| --- | --- | --- |
| J1 | Home → main action → request → send | The preview shows exactly what was chosen |
| J2 | Search result → service page → request | That service is chosen, and only because the visitor pressed its button |
| J3 | Choose, change on the form, go Back, go Forward | The latest choice shows |
| J4 | Choose, refresh | The choice stays |
| J5 | Remove everything, refresh | It stays empty |
| J6 | Open a shared link, and one with an unknown ID | The known parts load, the rest is ignored |
| J7 | Send empty, wrong ZIP, wrong phone | Summary, message at the field, focus on the first |
| J8 | Fix the errors and send | Errors clear, confirmation is announced |
| J9 | Server fails | Not shown as sent, text kept, phone number shown |
| J10 | Press send twice | One request |
| J11 | JavaScript off | Content and phone number work, the form says why it is off |
| J12 | Keyboard only | The whole of J1 |

Lighting installers also need [LIGHT-1 to LIGHT-10](examples/LIGHTING-INSTALLER-SITE.md#checks-before-release).

For J9 and J10 on a client site, use a local or private Worker with made-up data. The lab in this repo builds Tally only.

<a id="real-phone-check"></a>

## Real phone check

1. Open the preview address on the phone. For a local build of a demo, the release checklist explains how to use `--host` on the same Wi-Fi.
2. Do J1, J3 and J7 with your thumb.
3. Check that the keyboard does not cover the field, and the bottom bar does not cover the button.
4. Tap Call and see the right number, then cancel.
5. Turn the phone sideways. Set larger text.
6. Record device, system version, browser, date, person and result.

## Preview

### Four different protections

They are often mixed up. One never replaces another.

| Protection | What it controls | What it does **not** do | Who sets it | State, 25 December 2026 |
| --- | --- | --- | --- | --- |
| **Repository privacy** | Who can read the code, files and photos on GitHub | Hide a website that is already online | The owner, from their home laptop, confirmed in writing | Public. Confirmation pending (G1) |
| **Hosted access** | Who can open the preview address, page by page and file by file | Hide the repository, or keep a page out of search after it is opened | Release owner, on the host | Unverified (G19) |
| **Search indexing** | Whether search engines may list a page: robots tag, header, sitemap | Stop a person who has the link | The build | Implemented in the template and the demos |
| **Lead delivery** | Whether a form sends anything, and to whom | Any of the above | `leads.destination` in the config, then `LEADS_LIVE` on the server | `preview` sends nothing, implemented for `kind: 'demo'` only (G2) |

### What `SITE_PREVIEW=1` does today

Read in the code and tried with made-up client data on 25 December 2026. `node tools/site.mjs build <id> --preview` sets it.

| Part | With `SITE_PREVIEW=1` | Status |
| --- | --- | --- |
| Robots tag | `noindex, nofollow` on every page | Implemented, shared template only |
| `X-Robots-Tag` header | Added for every path | Implemented, shared template only |
| Sitemap | None, and `robots.txt` names none | Implemented, shared template only |
| **Form** | **No change.** A client config keeps its live destination, loads the Turnstile script and sends to `/api/quote` | It is **not** a no-send switch |
| **Brand and notice** | No change | It is not a client preview mode |
| **Who can open it** | No change | Set on the host |
| **An app in `apps/`** | Nothing. Only `apps/site-template/src/config.ts` reads it | Each app needs its own switch |

The schema refuses `kind: 'client'` with `destination: 'preview'`. So today a client site can be branded **or** silent, not both. That is gap G2.

### Preview checks

A built client preview may be shared only when all of these pass **on the deployed address**. Until G2, G5 and G19 are closed, show the client design pages and screenshots instead, and keep the built site on this computer.

| ID | Check | Pass when | Status today |
| --- | --- | --- | --- |
| PREVIEW-1 | Repository | The owner confirmed in writing that it is private, before any real client material was saved | **Unverified:** pending |
| PREVIEW-2 | Client's own brand | Real name and logo, and the notice "Private preview for (name)". The words "made-up business" and the MTK Codex sales link appear nowhere | **Proposed** (G2) |
| PREVIEW-3 | Invited person | One named client contact signs in and opens home, a service page and the estimate | **Unverified** (G19) |
| PREVIEW-4 | Signed-out person | In a private window and with `curl`, each of these is refused: home, a deep page, one direct image, one `/_astro/` file, `/og.jpg`, `/sitemap.xml` | **Unverified** (G19) |
| PREVIEW-5 | Every hostname | PREVIEW-4 repeated on each address the host made: production, version or hash, branch alias, custom. Each is protected or switched off | **Unverified** (G19) |
| PREVIEW-6 | Not indexable | Signed in, both signals say `noindex`: the tag and the header | Tag and header **implemented** in the template, **proposed** for a separate app. On a client's deployed address **unverified** |
| PREVIEW-7 | No sitemap | `/sitemap.xml` answers 404 to a signed-in person, and `robots.txt` names none | **Implemented** in `packages/seo` for a build that is not indexable. Deployed: **unverified** |
| PREVIEW-8 | Nothing is sent | Record all requests while J1 is done and the form is sent: **zero** to `/api/quote`, zero to `challenges.cloudflare.com`, zero to a CRM or chat. The page says it was a preview | **Implemented** for the `preview` destination, **proposed** for a branded client (G2) |
| PREVIEW-9 | No live settings | No lead key, email or Turnstile secret is set on the preview host. No site key and no server code in the files | Server code check **implemented** for the demos, **proposed** for a client (G5) |
| PREVIEW-10 | Build check for this site | Its name appears in the `test:build` output, in preview mode | **Proposed** (G5) |
| PREVIEW-11 | Journeys for this site | Its own Playwright file runs J1 to J12 and the five widths | **Proposed** (G5) |

**Hosts leak in different ways.** From Cloudflare's pages, read 25 December 2026. Read them again before setting up:

| Host | Open by default | Trap |
| --- | --- | --- |
| Pages | [Preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/) are public, at a hash address and a branch address | The built-in Access switch covers preview deployments only, **not** the project's main `pages.dev` address or a custom domain |
| Worker | [Version URLs](https://developers.cloudflare.com/workers/configuration/previews/) are public when enabled, and they are on by default when `workers_dev` is on | Uploading a version can publish it at its own address. Protect it with Access, or set `"preview_urls": false` and `"workers_dev": false` |

### Steps

1. Build in preview mode, with the no-send form.
2. Ask the owner before the first upload, even to a private address.
3. Set access first, then upload, then run PREVIEW-3 to PREVIEW-8. If a signed-out person gets a page or a file, take the preview down first and ask why second.
4. QA uses this preview. Correct and retest **before** the client is asked to accept it.
5. Send the client the address, the commit, what is sample, what is missing, and one question list. Then ask for Gate 4.

<a id="contact-path"></a>

## Contact path and the two launch approvals

**A public site must have one working, approved way to reach the business.** A form that answers "not sent" to every visitor is a failed launch, also when the message is polite.

| | Gate 5: Publish | Gate 6: Live integration |
| --- | --- | --- |
| Question | May this artifact be public? | May this form, CRM or chat receive real customers? |
| Names | Commit, address, contact path | Destination, person who receives it, retention |
| Without the other | Fine for a phone-only launch | Never. There is nothing public to connect |

### A. Launch with a form

Both approvals are needed before visitors reach the site. A replacement site keeps the old site and its form until then.

1. **Staging.** The live handler accepts a request only from the site's own `origin`, and the bot check must name the same host (**implemented**, `packages/connect`). So staging is a separate private Worker, with its own origin, D1 database, Turnstile widget and a test inbox (**proposed**, G13). Use made-up data.
2. Run the lead checks there. Ask for Gate 6 with the evidence.
3. Release with Gates 5 and 6 together, then send **one** approved test request on the live address, inside the smoke check.
4. If it does not arrive: roll back, or release the approved phone-only version. Do not leave the broken form up.

<a id="lead-checks"></a>

| ID | Evidence | Staging | Live address |
| --- | --- | --- | --- |
| LEAD-1 | **Routing:** the request arrives at the approved destination, with the right site and jobs, and nowhere else | Required | Required |
| LEAD-2 | **One accepted request:** one send makes one record or one email, and the page says "received" only after that | Required | Required |
| LEAD-3 | **Duplicate:** the same `submissionId` sent twice, and a double press, still make one | Required | Not repeated |
| LEAD-4 | **Failure and recovery:** with the destination broken on purpose, the page says it was not sent, keeps the text and shows the right phone number. After repair, the same visitor can send | Required | Not repeated |
| LEAD-5 | **A person confirms receipt:** the named receiver says in writing what arrived, and when | Required, by us | Required, **by the client's receiver** |
| LEAD-6 | The test request is deleted, and the deletion is confirmed | Required | Required |

**Status today:** the code for LEAD-1 to LEAD-4 is **implemented** and tested on this computer with made-up data. All six are **unverified** on Cloudflare.

### B. Launch with the phone only

Allowed only when the client approves it in writing.

- The phone action is the **main** button: header, hero, phone bar and the end of each page. No button leads to a form that cannot send.
- The number was called and answered in the hours the site shows.
- The change is recorded: a [change request](01-intake-and-scope.md#change-requests), the new scope in SITE-SPEC, and the contact path named in Gate 5. Say whether the form comes later, and when.
- **Gap G18:** the config refuses a phone link as its main action, and refuses a client without a live destination and a Turnstile key. A phone-only site needs that change first.

## Deploy

Every deploy, DNS change and live integration needs its own approval. Wrangler is not a project dependency. `npx` downloads it, so record the version used.

**Before**

- [ ] Gate 5 approval names this commit and its [contact path](#contact-path)
- [ ] With a form: Gate 6 is given, and LEAD-1 to LEAD-6 passed in staging
- [ ] [ROLL-1 to ROLL-4](#rollback) passed on this kind of host
- [ ] Clean working tree, and the build was made from that commit
- [ ] Secrets are set in the host for this site only
- [ ] Current DNS records are saved, including email records
- [ ] The rollback target is written down
- [ ] Someone is available for the next hour

**Demo, Cloudflare Pages (Exists).** From the site's folder: `npx wrangler pages deploy`. Read G11 before deploying Mendwell.

**Client, Cloudflare Worker with static files (Exists as config, not used yet).** From the client's folder:

```
npx wrangler deploy --dry-run        shows what would be sent
npx wrangler versions upload         uploads without sending visitors there
npx wrangler versions deploy         sends visitors to the chosen version
```

A version that was uploaded without traffic can still have its own public address: see [the host table](#preview-checks).

Read `name` in `wrangler.jsonc` out loud before you press Enter. It decides which site is replaced. Compare it with the host project in the registry. It is not always the site ID.

**DNS.** Change only the web records. Never touch MX, SPF, DKIM or DMARC for a website launch. Lower the TTL a day earlier if you can.

**Live requests are a separate approval, Gate 6,** also when they start on the same day. Do not publish a site whose only form is switched off.

## Smoke check

Within 15 minutes, on the live address:

- [ ] `https://` works, and `www` and the bare domain end at one address
- [ ] Home, one service, area, estimate, privacy: 200. A made-up path: 404
- [ ] [SEO release checks](04-content-seo-and-local-seo.md#seo-release-checks), deployed column: index signals, canonical host, sitemap
- [ ] The preview, version and `workers.dev` or `pages.dev` addresses are closed or protected
- [ ] Phone link, menu and main action work on a phone
- [ ] No console errors, nothing blocked by the security policy
- [ ] Each old address gives its approved answer: one redirect to its page, or 404 or 410 where that was decided
- [ ] The client's email still works
- [ ] With a form: LEAD-1, 2, 5 and 6 on the live address. Phone only: the main button calls the right number, and somebody answers
- [ ] Version or deployment ID recorded

Check again after 24 hours, and lead delivery daily for the first three days.

## Rollback

Roll back first and look for the cause later when: the form loses requests, the site is down, the wrong business shows, private data is visible, or a live site says `noindex` and cannot be fixed in minutes.

| Host | How |
| --- | --- |
| Pages | Dashboard → the project → Deployments → the last good one → Rollback |
| Worker | `npx wrangler rollback <version-id>` from that site's folder |
| DNS | Put back the saved records. Slow, so use it last |
| Requests only | Set `LEADS_LIVE` to anything but `yes`. The site stays up and the form asks people to call. **For minutes, not days:** then roll back, or release the phone-only version |

A rollback restores the site's files and code. It does **not** restore a database or DNS. Whether an older Worker version brings back an older secret is **unverified**: note it in the rehearsal. Cloudflare keeps [the last 100 versions](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) and may delete those over 30 days old, so also keep the built files of the last good release. Run the smoke check again, tell the client, and record it.

**Rollback evidence.** No rollback has been tested yet (G10). Going back on a demo's Pages project does not prove a client's Worker. Before Gate 5, rehearse on a private Worker set up like the client's:

| ID | Do | Record |
| --- | --- | --- |
| ROLL-1 | Release version A, then version B with a visible difference | Both version IDs and commits |
| ROLL-2 | Go back to A with the written command | Command, person, minutes until A was seen |
| ROLL-3 | Run the smoke check again, with the form or the phone path | Results. The form still arrives once |
| ROLL-4 | Write what did not come back: data, secrets, DNS, cached pages | The list, and who repairs each |

The first release of a new site has no earlier version. Its way back is the old site, or the approved phone-only version. Write down which.

## G. Maintenance

**At handover, record in RELEASE-AND-HANDOFF:** template version, commit, asset owners and license limits, who changes what, which flows are watched, and the maintenance owner. Put it in the [registry](08-scaling-to-100-sites.md#registry).

| When | Check | Who |
| --- | --- | --- |
| Daily, first three days | Errors, request delivery | Release owner |
| Weekly | Requests on the site match the inbox or CRM | Maintenance owner |
| Monthly | Home and form work, phone number right, certificate and domain dates, Search Console errors | Maintenance owner |
| Quarterly | Hours, prices, licenses, team, service list with the client. Dependencies. One rollback drill somewhere | Maintenance owner and client |
| Yearly | Privacy text, image permissions, whether each page is still useful | Owner |

**Content change:** request in writing → is it a new claim? Then it needs proof → change the one place that holds the fact → preview → approval → deploy → smoke check → record.

**A regression** gets a row: site, version, what broke, since when, how it was found, fix, new test, other sites that may have it. If shared code caused it, follow [staged updates](08-scaling-to-100-sites.md#staged-updates).

## Done when

- [ ] Every "ready" line has evidence or an allowed written exception.
- [ ] PREVIEW checks passed before Gate 4, LEAD and ROLL checks before Gates 5 and 6.
- [ ] Every LOGO, THEME, USE, WIDTH and SPEED check has a result.
- [ ] The smoke check passed on the live address.
- [ ] The rollback target is recorded.
- [ ] The registry row exists, with a named maintenance owner.
- [ ] The 30-day check has a date.
