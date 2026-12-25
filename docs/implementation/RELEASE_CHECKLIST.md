# Release checklist

**For the demos only.** They are fictional, `noindex`, and send nothing. A client site uses [chapter 07](../website-production/07-qa-release-and-maintenance.md) and [ACCEPTANCE-AND-RELEASE](../website-production/templates/ACCEPTANCE-AND-RELEASE.md) instead. The common items below mean the same in both.

An empty box means **pending**: not run for the next release. "Done" with a date belongs to the commit it names.

## Before the public demos open

**The phone and Safari checks come last.** On 22 December 2026 the owner moved them to after both demos and the MTK Codex service page were complete. They are still required before anything is published.

| Gate | Status |
| --- | --- |
| Both estimates checked on a physical phone | **Open, final check.** Needs a person: steps below |
| Text over photos checked by eye | **Open.** Needs a person. Measured first: every Punch List text over a photo is 11 or higher, where 4.5 is needed |
| WebKit and Firefox results recorded | Done, below |
| Real Safari on an iPhone or Mac | **Open, final check.** Never tested. WebKit on Windows does not count |
| Lead figures in Git history | **Done.** The public repository (github.com/Kaashmalik/webgenerator) was started on 22 December 2026 from two clean commits taken from the MTK Codex handoff branch. Commit `cd4a306` is not in it, and no file in either commit holds lead figures |
| Service scope | **Open.** Sample copy on both demos, pending client confirmation |
| Lighting compatibility guide | **Done**, 23 December 2026, for Govee and eufy. Lumary and Enbrighten not checked |
| Missing photos | **Open.** Garage door before and after, furniture being assembled, indoor painting. List: [12-service-map.md](12-service-map.md) |
| Final browser run | **Open.** The table below is from an older commit. On 23 December 2026 Chrome passed all 188 tests on the three demos. Goodhum also passed in Edge and WebKit. Edge, Firefox and WebKit have not run on the newer Tally and Dusk pages |
| GitHub CI | **Pending.** Has never run |

**Browser results**, 22 December 2026, on this Windows computer, both demos, all with emulated screen sizes

| Engine | Result |
| --- | --- |
| Chrome 159 | 96 of 96 pass |
| Edge 159 | 96 of 96 pass |
| Firefox 162 (Playwright build) | 96 of 96 pass |
| WebKit 27.2 (Playwright build for Windows) | 96 of 96 pass |
| **Safari on a Mac** | Not tested |
| **Safari on an iPhone** | Not tested |

WebKit is the engine inside Safari, but this build is not Safari. It cannot show AVIF, so it was given the WebP photos.

Its Tab key skips links, as Safari's does by default; Option+Tab reaches them. It does the same on a blank page, so this is not a fault in the sites. The two keyboard tests focus the link directly in WebKit. **Check Option+Tab in real Safari.**

Tested commit: `494067aee47e17dc67212107583a65eb7aa4b5e3`. Chrome ran on a fresh copy.

Run another browser with `PW_BROWSER=firefox corepack pnpm test:e2e` (or `webkit`, `msedge`).

**To open the site on a phone** on the same Wi-Fi: `corepack pnpm build`, then `corepack pnpm --filter demo-punch-list exec astro preview --host --port 4501`, and open the "Network" address it prints. Everyone on that Wi-Fi can see it until you stop it with Ctrl+C.

**Phone check:** open the estimate from the home page with three jobs picked; change the list; go Back and forward; send with a wrong ZIP code, then a right one; check that the keyboard does not cover the field, the Call bar does not cover the button, and the preview shows the same jobs. Record the phone, browser, date and result here.

**On Dusk as well** (port 4502, `demo-dusk`): drag the sunset slider and check the page does not scroll; pick a color and see that the time stays; open a service, tap "Get a quote for this" and check that service is ticked; change the ticks, reload and go Back; in the gallery try a color and the Night/Day switch.

**Service page:** on the phone, try each filter and both consultation buttons.

## Every demo release

All pending for the next release. Do them in this order: checks and corrections first, then the owner's approval.

- [ ] Full check on the release commit, with the browsers named. GitHub CI is pending: it has never run
- [ ] Code review and security review of the changes
- [ ] Demo notice and `noindex` on every demo page, in the tag and in the header
- [ ] The form sends nothing: no request leaves the page
- [ ] No invented claims; prices approved or hidden
- [ ] Every image in the asset register, brands and house numbers handled
- [ ] Links, 404 and canonicals checked. No sitemap, and `robots.txt` names none
- [ ] Mobile speed targets met
- [ ] Physical phone and real Safari checked
- [ ] Privacy text matches what the demo does today
- [ ] Rollback target written down. A rollback has not been tested yet
- [ ] DNS before and after recorded, if DNS changes
- [ ] Owner approved the corrected preview on phone and desktop
- [ ] Owner gave the final yes to deploy

## Only when the demos are connected to a CRM or chat

Not part of a normal demo release. Today nothing is connected (decisions 19 to 22), and no code loads Crisp. All pending:

- [ ] Test quote and test chat arrive once, tagged `demo`, and a person confirms it
- [ ] No follow-up, sequence or report includes the test lead
- [ ] Wrong key, repeat and oversized requests refused
- [ ] Form failure shows an honest message and a phone number
- [ ] Mobile speed targets met with Crisp loaded
- [ ] Privacy text matches what is stored and for how long

## Evidence: Dusk headline contrast

White text over the photo, compared with the brightest 5% of the pixels behind it. Large text needs 3. Before → after, by slider position; from 40 upward every size was already above 4.9.

| Screen | 0 (sunset) | 10 | 20 | 30 |
| --- | --- | --- | --- | --- |
| Small phone, 360 | 1.8 → 3.89 | 2.25 → 4.21 | 2.86 → 4.65 | 3.7 → 5.33 |
| Phone, 390 | 1.87 → 4.13 | 2.33 → 4.41 | 2.97 → 4.87 | 3.85 → 5.56 |
| Tablet, 768 | 2.87 → 5.8 | 3.53 → 6.15 | 4.4 → 6.69 | 5.54 → 7.49 |
| Tablet sideways, 1024 | 3.0 → 5.94 | 3.68 → 6.3 | 4.55 → 6.87 | 5.72 → 7.68 |
| Laptop, 1280 | 3.53 → 3.53 | 4.29 → 4.29 | 5.26 → 5.26 | 6.53 → 6.53 |

Only phones and tablets changed. `tests/e2e/dusk-contrast.spec.ts` repeats this at eleven slider positions and six screen sizes in every run.

![Before and after at slider 0, then before and after at slider 30](evidence/dusk-headline-390.jpg)
