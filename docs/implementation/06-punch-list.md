# Phase 4: Punch List demo

## Phase 3 baseline, verified before this work

| | |
| --- | --- |
| Commit | `3394a9ebb3e2b1aa26df803196ec3f4dfb1768d2`, in a separate clone, detached |
| Where | **Locally**, Windows 11 Pro 10.0.22621, 22 December 2026. Not on clean Ubuntu |
| Versions | Node 24.19.0 and pnpm 12.30.1, both as pinned. Chrome 159.0.8154.112 |
| `corepack pnpm install --frozen-lockfile` | Exit 0 |
| `corepack pnpm check` | Exit 0: secrets, format, lint, types, 39 unit and component tests, both builds, build checks, 43 browser tests |
| GitHub CI | **Pending.** The workflow has never run, because nothing has been pushed |

## Pages

Home, Services, nine service pages (three of them sit under a main service: [12-service-map.md](12-service-map.md)), Projects, Service areas, About, Questions, Get a quote, Privacy, Terms, 404. `/parts/` stays as the design check page. All are noindex.

- Service pages share one template, `pages/services/[service].astro`. The words are in `content/services.ts`.
- Projects shows nine before and after photo pairs, plus sample photos. Captions were removed by owner decision (27); the demo bar and Terms page say what the site is.
- Service areas uses driving time, because a made-up company has no real towns.

## How the repair list is kept

| Situation | Which list is used |
| --- | --- |
| First time an address with `?jobs=` is opened | The link |
| Reload, Back or Forward | The visitor's latest choices, even an empty list |
| Any other page | The latest choices |
| A tick made before a slow page finishes loading | Kept, and applied on top of the list above. A small script in `JobList.astro` notes it |

- Each history entry is marked once its link has been used, so the link cannot overwrite later edits.
- Every edit also updates the page address. Reload therefore works with no storage at all, and other address values such as `utm_source` stay.
- The latest list is in session storage. If that is blocked it is kept in the tab's `window.name`, which Back needs after an edit on another page. A name set by something else is never overwritten; the list is then noted on the page's own history entry, and the newest note wins.

Rules: `packages/interactions/src/punch-list.ts`. Page code: `components/jobs/job-list.client.ts`.

## Estimate form

- Three numbered parts on one page instead of three screens. Nothing is hidden, so errors and the list are always in view.
- Problems are listed in an announced summary (`role="alert"`) that links to each field. Focus goes to the first wrong field.
- A problem no field can show, such as a missing consent text, gets one plain message with the phone number, and the summary takes focus. The technical names go to the console only.
- The preview submitter returns the checked payload. The page shows it under "What the business would receive" and raises a `quote:preview` event, which the tests read. No request is made.

## Photo punch list on the home page

Added 22 December 2026 at the owner's request. It replaces the drawn house on the home page.

- **Ten repairs**, each with a checkbox and a separate photo button. The button only swaps the photo. It never reads or changes the list, the address or the estimate. A yellow button marks the photo on show; a filled checkbox, bold name and tinted row mark a picked job.
- **One preview card:** photo, name, one short line and the time. Every photo fills the same frame, so nothing moves on a switch. Small frames move in on the damage; the focus point and zoom for each photo are in `content/repairs.ts`.
- **Wide screens:** heading and card beside the list. The count, time and quote button stay together at the foot of the list, and stick to the bottom of a short window.
- **Phones and tablets:** the card sits above the list and stays in view. While the list is on screen its own bottom bar holds the total, Call and the quote button, and the site's Call bar steps aside (`inert`). Screens shorter than 576 px, such as a phone held sideways, have no sticky parts.
- **Page width:** content is centered at 80rem on wide screens, through `--spacing-gutter` in `theme.css`. This applies to every Punch List page.
- **AI pictures:** the line under each photo was removed on 22 December 2026 at the owner's request. The Terms page still says the ten examples were made with AI.
- **Without JavaScript:** the list works, all ten small photos show, and the View buttons are switched off.
- **Two new jobs:** `sliding-window` and `garage-door`. Neither was in the catalog; `sliding-door` is a different job and keeps its id. They have no confirmed time, so the site says "Assessment required" and leaves them out of the total, for example "About 45 min, plus 1 to assess". Garage door springs still go to a specialist.
- Every older id is unchanged, so shared links and saved lists still work.

Code: `components/repairs/`, words and photos in `content/repairs.ts`, times in `packages/interactions/src/punch-list.ts`.

Before and after screenshots: [390](evidence/punch-list-polish/home-390-before-after.jpg), [768](evidence/punch-list-polish/home-768-before-after.jpg), [1440](evidence/punch-list-polish/home-1440-before-after.jpg). Gallery: [desktop](evidence/punch-list-polish/projects-desktop.jpg), [phone](evidence/punch-list-polish/projects-mobile.jpg).

### Project gallery

Changed 22 December 2026. Nine matched photo pairs supplied by the owner replace the eight drawings; driveway pressure washing is the ninth. The visible "AI-generated repair examples" label was removed the same day at the owner's request; the Terms page still says the photos were made with AI. Words, alt text and photos are in `content/projects.ts`, the card in `components/repairs/BeforeAfter.astro`.

- Before and After are radio buttons styled as buttons, so touch, Tab with the arrow keys, and pages without JavaScript all work.
- The frame is square. The gutter pair is wider, so it is cropped around the sag.
- Pressure washing has no confirmed time, so its card shows none. It is not in the job catalog, so it cannot be picked on the list.

### Service photos

Changed 22 December 2026. No drawn artwork is left on the services pages. Photos, alt text and crop points are in `photos.ts`; `components/CroppedPhoto.astro` fills a frame whose shape is fixed, so nothing moves while photos load.

- All six cards are 4:3. Crops aim high, because the words cover the lower part of a card.
- The sliding window photo is only 349 pixels wide, so it is slightly soft on the wide card. It is never the large photo: the Doors page leads with the oak door instead.
- The home page and the "On the job" photos did not change.
- `components/house/` is no longer used by any page.

Screenshots: [services, wide](evidence/punch-list-polish/services-desktop.jpg), [services, phone](evidence/punch-list-polish/services-mobile.jpg), [service pages, wide](evidence/punch-list-polish/service-pages-desktop.jpg), [service pages, phone](evidence/punch-list-polish/service-pages-mobile.jpg).

### Service areas page

Changed 22 December 2026. The hero says a technician comes to the home, beside a supplied photo of one arriving (AI-made). The rings are now three cards with ranges that do not overlap, marked as sample coverage. "Build My Repair List" goes to `/#punch-list`, which moves both the view and keyboard focus to the home page list.

Screenshots: [wide](evidence/punch-list-polish/service-areas-desktop.jpg), [phone](evidence/punch-list-polish/service-areas-mobile.jpg).

### Image gaps

The sheet gives 349 x 436 pixels for each repair. That is sharp at the sizes used on a normal screen, and slightly soft in the large view on a high-density screen. Nothing was enlarged.

**All ten repairs need a standalone picture**, portrait 4:5, at least 1200 x 1500, before the large view can grow. No full-size photo already in the project shows any of these faults: the nearest, a black faucet and a modern garage front, show nothing broken.

## Closed issue

**OI-1: Back could show an older list** when session storage was blocked and something else had named the browser tab. Fixed 22 December 2026 using the browser's Navigation API. Three tests cover Back, Forward and a cleared list, and compare the estimate payload. They pass in Chrome, Firefox and WebKit. **What is left:** browsers without that API still show the older list in this rare case. The list on the estimate and the payload are correct either way.
