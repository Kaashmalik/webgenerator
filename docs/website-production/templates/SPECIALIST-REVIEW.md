# Specialist review: [AREA], [BUSINESS NAME]

Phases D, E and F. Guide: [12](../12-team-and-delivery-playbook.md#reviews). Copy this file for each review.

| Field | Fill in |
| --- | --- |
| Area: content, brand, UI, images, SEO, performance, accessibility, QA, security, release | |
| Reviewer: real name, or "Claude, session of [date]" | |
| Did the reviewer build any of this? | |
| Commit and address reviewed | |
| Date, browser, device, width | |
| In scope | |
| Not in scope | |

## Checks

Use the IDs from [07](../07-qa-release-and-maintenance.md#design-acceptance), the [logo guide](../11-logo-and-brand-guide.md#checks) and the [theme selector](../10-theme-selector.md#checks), and J1 to J12.

| Check | Automated or by hand | Result: passed, failed, not run | Evidence, or reason for not run |
| --- | --- | --- | --- |
| | | | |

### Where to look

| Area | Start with |
| --- | --- |
| Content | Every claim against its fact number; form words; US English |
| Brand and UI | LOGO, THEME, WIDTH; the approved pictures beside the built site |
| Images | [Review list](../05-images-and-media.md#review); label on every illustration |
| SEO | [Page checklist](../04-content-seo-and-local-seo.md#page-checklist); index signals on the real address |
| Performance | SPEED; baseline against final under the same conditions |
| Accessibility | USE-7 to USE-9, WIDTH-4, WIDTH-8; keyboard by hand |
| QA | J1 to J12, double click, Back and Forward |
| Security | Secrets and private notes in `dist`, other brands in `dist`, preview access, form destination, security headers |

## Findings

**Severity:** blocker, major, minor, note.

| No. | Severity | What happens | Steps to see it | Evidence | Owner | Fix, commit | Retested by, date, result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

**Result:** ready, ready with accepted exceptions, or not ready. **Exceptions accepted by:** [ ].

---

## Filled example (made up)

| Field | Value |
| --- | --- |
| Area | QA, request journey |
| Reviewer | Claude, session of 28 January 2027 |
| Did the reviewer build any of this? | No, fresh session |
| Not in scope | Real phones, live sending |

| Check | Automated or by hand | Result | Evidence, or reason for not run |
| --- | --- | --- | --- |
| J1 | Automated | passed | Test output |
| J3 | Automated | failed | Finding 1 |
| WIDTH-9 | By hand | not run | A person must do it |

| No. | Severity | What happens | Steps to see it | Evidence | Owner | Fix, commit | Retested by, date, result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | blocker | The request loses the chosen side after Back | Choose two sides, continue, Back, continue | Screenshot | Frontend engineer | Side list read from the address, `<commit>` | Claude, 29 January 2027, passed |

## Complete when

- [ ] The reviewer's real name and commit are filled in.
- [ ] Every check has a result. `not run` has a reason.
- [ ] Each finding can be repeated from its steps.
- [ ] Blockers are closed and were retested on the new commit.
- [ ] Majors are closed or accepted in writing.
