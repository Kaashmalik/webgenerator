# 07. QA, release and maintenance

Covers **F. QA and release** and **G. Maintenance**. Fill in [ACCEPTANCE-AND-RELEASE](templates/ACCEPTANCE-AND-RELEASE.md). The demos have their own [release checklist](../implementation/RELEASE_CHECKLIST.md) and [deployment guide](../implementation/05-deployment.md).

## Honest reporting

Write what ran, on which commit, on which device, and the result.

| Say | Only when |
| --- | --- |
| **Passed** | It ran on this commit, and the output was read |
| **Failed** | With the message and what happens next |
| **Not run** | With the reason. This is always allowed |

An emulated phone is not a phone. Playwright's WebKit is not Safari. A local build is not a deployment.

## What "ready" means

Every line needs evidence or a written exception from the project owner.

| Area | Required | Evidence |
| --- | --- | --- |
| **Facts and copy** | No pending or sample fact on a live page. Copy approved | Brief, Gate 3 |
| **Assets** | Each one approved, with permission. Illustrations labelled | Asset register |
| **Design** | Consistent phone and desktop, originality test passed | Screenshots |
| **Access** | Everything works by keyboard and touch. Focus is visible. Targets 44 px. No axe WCAG 2.2 A or AA failures | Test output plus a manual pass |
| **Build** | `corepack pnpm check` passes on the release commit, or each part is listed | Output |
| **Journeys** | The client's own journeys pass from entry to preview | Table below |
| **Form** | Clear errors, clear confirmation, text kept after a failure | Test output |
| **State** | Choices carry across pages, Back, refresh and send | Test output |
| **Links and images** | No broken link, no image that fails | Build check and browser log |
| **SEO** | Unique titles and descriptions, right canonicals | SEO map |
| **Indexing** | Right for its environment on the deployed address | Commands in [04](04-content-seo-and-local-seo.md#indexing) |
| **Speed** | Targets below | Lighthouse report |
| **Browsers** | Table below | Test output |
| **Real phone** | iPhone and Android, where the main journey is on phones. That is nearly always | Person, device, date |
| **Release record** | Commit, preview address, open issues, approvals, deploy steps, smoke check, rollback | The template |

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

Write these for the client, in preview mode, at 390 and 1440 px.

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

1. Build in preview mode: `node tools/site.mjs build <id> --preview`, or the app's own switch.
2. Ask the owner before the first upload, even to a private address.
3. Limit who can open it, for example with Cloudflare Access. `noindex` hides a page from search, not from people.
4. Check both `noindex` signals on the deployed address.
5. Send the client the address, the commit, what is sample, what is missing, and one question list.

## Deploy

Every deploy, DNS change and live integration needs its own approval. Wrangler is not a project dependency. `npx` downloads it, so record the version used.

**Before**

- [ ] Gate 5 approval names this commit
- [ ] Clean working tree, and the build was made from that commit
- [ ] Secrets are set in the host for this site only
- [ ] Current DNS records are saved, including email records
- [ ] The rollback target is written down
- [ ] Someone is available for the next hour

**Demo, Cloudflare Pages (Exists).** From the site's folder: `npx wrangler pages deploy`. Settle G11 before deploying Mendwell.

**Client, Cloudflare Worker with static files (Exists as config, not used yet).** From the client's folder:

```
npx wrangler deploy --dry-run        shows what would be sent
npx wrangler versions upload         uploads without sending visitors there
npx wrangler versions deploy         sends visitors to the chosen version
```

Read `name` in `wrangler.jsonc` out loud before you press Enter. It decides which site is replaced.

**DNS.** Change only the web records. Never touch MX, SPF, DKIM or DMARC for a website launch. Lower the TTL a day earlier if you can.

**Live requests are a separate step, Gate 6.** Launch with `LEADS_LIVE` off, or keep the old form, until one test request arrives once, in the right place, and is deleted.

## Smoke check

Within 15 minutes, on the live address:

- [ ] `https://` works, and `www` and the bare domain end at one address
- [ ] Home, one service, area, estimate, privacy: 200. A made-up path: 404
- [ ] Index signals are right, canonical names the live domain, sitemap opens
- [ ] Phone link, menu and main action work on a phone
- [ ] No console errors, nothing blocked by the security policy
- [ ] Old addresses redirect once
- [ ] The client's email still works
- [ ] With Gate 6: one test request arrives once, with the right site and jobs
- [ ] Version or deployment ID recorded

Check again after 24 hours, and lead delivery daily for the first three days.

## Rollback

Roll back first and look for the cause later when: the form loses requests, the site is down, the wrong business shows, private data is visible, or a live site says `noindex` and cannot be fixed in minutes.

| Host | How |
| --- | --- |
| Pages | Dashboard → the project → Deployments → the last good one → Rollback |
| Worker | `npx wrangler rollback <version-id>` from that site's folder |
| DNS | Put back the saved records. Slow, so use it last |
| Requests only | Set `LEADS_LIVE` to anything but `yes`. The site stays up and the form asks people to call |

A rollback restores the site's files and code. It does **not** restore a database, a changed secret or DNS. Run the smoke check again, tell the client, and record it.

**No rollback has been tested yet (G10).** Do it once on a demo before the first client launch.

## G. Maintenance

**At handover, record:** template version, commit, asset owners and license limits, who changes what, which flows are watched, and the maintenance owner. Put it in the [registry](08-scaling-to-100-sites.md#registry).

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

- [ ] Every "ready" line has evidence or a written exception.
- [ ] The smoke check passed on the live address.
- [ ] The rollback target is recorded.
- [ ] The registry row exists, with a named maintenance owner.
- [ ] The 30-day check has a date.
