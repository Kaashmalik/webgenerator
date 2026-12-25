# Acceptance and release: [BUSINESS NAME]

Phases E and F. Guide: [07](../07-qa-release-and-maintenance.md).

**Result words:** `passed`, `failed`, `not run`. Write `passed` only if it ran on the release commit and somebody read the result. Give a reason for `not run`.

## Release

| Field | Fill in |
| --- | --- |
| Package, and the batch or phase this release covers | |
| Commit or build artifact | |
| Shared code version | |
| Preview address, and who can open it | |
| Live address | |
| Host project name, equal to `name` in `wrangler.jsonc` | |
| Release person and stand-in | |

## Checks

| Check | Command or method | Commit | Result | Evidence |
| --- | --- | --- | --- | --- |
| Full check | `corepack pnpm check` | | | |
| Config, template sites only | `node tools/site.mjs check <id>` | | | |
| Edge, Firefox, WebKit | `PW_BROWSER=...` | | | |
| Links, images, H1, headers | `corepack pnpm test:build`, once it covers this site | | | |
| Unique titles and descriptions | By hand, against the SEO map | | | |
| **Originality of the built site**, all eight rules, every site | Registry and screenshots | | | |
| Keyboard and focus | By hand | | | |
| Contrast over photos | Measured | | | |
| No other brand in the build | Search `dist` | | | |
| iPhone, Safari | Person, device, version | | | |
| Android, Chrome | Person, device, version | | | |

## Design acceptance

IDs are explained in [07](../07-qa-release-and-maintenance.md#design-acceptance), the [logo guide](../11-logo-and-brand-guide.md#checks) and the [theme selector](../10-theme-selector.md#checks). One row for each check that failed or was not run; groups that passed can share a row.

| Checks | Result | Evidence |
| --- | --- | --- |
| LOGO-1 to LOGO-11, on the built site | | |
| THEME-3 to THEME-8, on the built site | | |
| USE-1 to USE-10 | | |
| WIDTH-1 to WIDTH-9 | | |
| SPEED-1 to SPEED-8 | | |

**Screenshots:** home, detail and conversion page at 360, 390, 768, 1024 and 1440 px: [folder].

### Lighthouse, mobile

Conditions: [date, computer, Chrome and Lighthouse version, address, three runs, median].

| Page | Baseline commit | Performance, LCP, shift | Final commit | Performance, LCP, shift | Trade-off, or reason for a drop |
| --- | --- | --- | --- | --- | --- |
| Home | | | | | |
| Detail | | | | | |
| Quote | | | | | |

| Extra: font, video, animation, chat, analytics | Size | Loads when | Decision |
| --- | --- | --- | --- |
| | | | |

## Journeys

| No. | Journey | 390 px | 1440 px | Keyboard | Evidence |
| --- | --- | --- | --- | --- | --- |
| J1 | | | | | |

Use J1 to J12 from the [guide](../07-qa-release-and-maintenance.md#journeys-to-test), in this client's words.

## Specialist reviews

| Area | Reviewer, real name | Open blockers | Open majors | File |
| --- | --- | --- | --- | --- |
| | | | | |

## Content and assets

- [ ] No pending or sample fact is left
- [ ] Enterprise: the approved sample of each page type is linked, and each new page has its own useful content
- [ ] Copy approved: who, when, version
- [ ] Assets approved: who, when
- [ ] Privacy text matches what the site does today

## Open issues

| No. | Issue | Effect on visitors | Blocks release? | Owner | By |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Approvals

| Gate | Exactly what | Commit | Who | Date | Conditions |
| --- | --- | --- | --- | --- | --- |
| 4. Preview | | | | | |
| 5. Publish: site | | | | | |
| 5. Publish: DNS | | | | | |
| 6. Live requests | | | | | |
| 6. Chat or other tool | | | | | |

## Release day

Deploy, smoke check, rollback, access and handover are recorded in [RELEASE-AND-HANDOFF](RELEASE-AND-HANDOFF.md).

---

## Filled example (made up, preview stage)

| Check | Command or method | Commit | Result | Evidence |
| --- | --- | --- | --- | --- |
| Full check | `corepack pnpm check` | `<commit>` | failed | One axe problem on `/pricing/`: contrast 4.1. Fix in progress |
| WebKit | `PW_BROWSER=webkit` | `<commit>` | passed | Output saved |
| iPhone, Safari | | | not run | Waiting for the device, 20 Jan |

| No. | Journey | 390 px | 1440 px | Keyboard | Evidence |
| --- | --- | --- | --- | --- | --- |
| J1 | "No cooling" → day → contact → preview shows all three | passed | passed | passed | `fennimore-hvac.spec.ts` |
| J3 | Change to "No heat", Back, Forward: latest shows | passed | passed | passed | `fennimore-hvac.spec.ts` |

| No. | Issue | Effect | Blocks release? | Owner | By |
| --- | --- | --- | --- | --- | --- |
| 1 | License number pending | About page cannot name it | Yes | Client | 18 Jan |

**Decision:** not ready. Three blockers: contrast, license, iPhone check.

## Complete when

- [ ] Each check says `passed`, or has a written exception from the project owner.
- [ ] 15 screenshots, and a Lighthouse baseline and final, are linked.
- [ ] Gates 4 and 5 name this commit. Gate 6 is approved, or live requests stay off.
- [ ] Each [specialist review](SPECIALIST-REVIEW.md) is closed, with no open blocker.
- [ ] RELEASE-AND-HANDOFF is ready to fill in, with its rollback target.
