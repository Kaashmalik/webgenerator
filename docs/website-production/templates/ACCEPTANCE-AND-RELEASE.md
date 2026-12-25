# Acceptance and release: [BUSINESS NAME]

Phases E and F. Guide: [07](../07-qa-release-and-maintenance.md).

**Result words:** `passed`, `failed`, `not run`. Write `passed` only if it ran on the release commit and somebody read the result. Give a reason for `not run`.

## Release

| Field | Fill in |
| --- | --- |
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
| Speed, three runs | Lighthouse mobile | | | |
| No other brand in the build | Search `dist` | | | |
| iPhone, Safari | Person, device, version | | | |
| Android, Chrome | Person, device, version | | | |

## Journeys

| No. | Journey | 390 px | 1440 px | Keyboard | Evidence |
| --- | --- | --- | --- | --- | --- |
| J1 | | | | | |

Use J1 to J12 from the [guide](../07-qa-release-and-maintenance.md#journeys-to-test), in this client's words.

## Content and assets

- [ ] No pending or sample fact is left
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

## Deploy

| Step | Command or action | Time | Result |
| --- | --- | --- | --- |
| DNS saved before the change | | | |
| Rollback target | | | |
| Dry run | | | |
| Deploy | | | |
| Deployment or version ID | | | |

## Smoke check

| Check | Expected | Seen | Time |
| --- | --- | --- | --- |
| Home, service, estimate | 200 | | |
| Made-up path | 404 | | |
| Robots tag and header | | | |
| Canonical | Live domain | | |
| Phone link and main action, on a phone | Work | | |
| Old addresses | One 301 | | |
| Test request, Gate 6 only | Arrives once, right site and jobs | | |
| Client's email | Still works | | |

## Rollback

| Field | Fill in |
| --- | --- |
| Roll back when | |
| Command or dashboard step | |
| Last good ID | |
| Not restored by it | Database, secrets, DNS |
| Tested on, result | |

## Handover

Maintenance owner: [ ]. First 30-day check: [ ]. Registry updated: [ ]. Access handed over: [ ].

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
- [ ] Gates 4 and 5 name this commit. Gate 6 is approved, or live requests stay off.
- [ ] The smoke check was filled in from the live address.
- [ ] The rollback target is written and somebody knows how to use it.
- [ ] Handover is filled in.
