# Release and handoff: [BUSINESS NAME]

Phases F and G. Guide: [07](../07-qa-release-and-maintenance.md#deploy). Checks, open issues and approvals are in [ACCEPTANCE-AND-RELEASE](ACCEPTANCE-AND-RELEASE.md). This file records release day and what comes after it. Write names of settings and accounts, never their values.

## 1. Final acceptance

| Field | Fill in |
| --- | --- |
| Release commit | |
| ACCEPTANCE-AND-RELEASE complete, with no open blocker | |
| Exceptions, accepted by | |
| Gates 4, 5 and 6: link to ACCEPTANCE-AND-RELEASE | |
| Contact path: form, or phone only | |
| Not yet verified, and who will do it | |

## 2. Deploy

| Step | Command or action | Time | Result |
| --- | --- | --- | --- |
| Host project name read twice | | | |
| DNS saved before the change | | | |
| Previous release and rollback target | | | |
| Dry run | | | |
| Deploy | | | |
| Deployment or version ID | | | |

## 3. Smoke check

| Check | Expected | Seen | Time |
| --- | --- | --- | --- |
| Home, service, estimate | 200 | | |
| Made-up path | 404 | | |
| SEO-1 to SEO-7, deployed column | Equal to the inventory. Results go in ACCEPTANCE-AND-RELEASE | | |
| Preview, version and host addresses | Closed or protected | | |
| Phone link and main action, on a phone | Work | | |
| Old addresses | Each gives the code in its inventory row: 301, 404 or 410 | | |
| With a form: one test request | LEAD-1, 2, 5 and 6 | | |
| Phone only: the main button | Calls the right number, and somebody answers | | |
| Client's email | Still works | | |

## 4. Rollback

| Field | Fill in |
| --- | --- |
| Roll back when | |
| Command or dashboard step | |
| Last good ID | |
| Where the built files of the last good release are kept | |
| Not restored by it | Database, DNS, and what ROLL-4 found |
| Rehearsal: link to ROLL-1 to ROLL-4 | |

## 5. Access

| Thing | Owner | Who else has access | Our access ends |
| --- | --- | --- | --- |
| Domain and DNS | Client | | |
| Hosting | | | |
| Code and design files | | | |
| Inbox or CRM that receives requests | Client | | |
| Chat, bot check, email sender | | | |
| Business Profile, Search Console, analytics | Client | | |
| Canva or other design files | | | |

## 6. Life after launch

| Question | Answer |
| --- | --- |
| Who answers inquiries, and how fast | |
| What the client can change, and how | |
| What we change, and how to ask | |
| Defect fixes included until | |
| Support after that | |
| Shared updates: automatic offer, or hold at this version | |
| Maintenance owner and stand-in | |
| Flows watched, and how often | |
| 30-day check date | |
| Domain and license end dates | |

- [ ] Registry row updated
- [ ] Asset register handed over, with license limits
- [ ] Sitemap sent in Search Console, if approved
- [ ] Preview closed, or access limited
- [ ] Client was shown how a request arrives

---

## Filled example

A release that has not happened yet, with its pending items, is in the [Quillbrook order](../examples/PREMIUM-HOME-SERVICE-ORDER.md#8-launch-checklist).

| Thing | Owner | Who else has access | Our access ends |
| --- | --- | --- | --- |
| Domain and DNS | Client | Release owner, web records only | 30 days after launch |

| Question | Answer |
| --- | --- |
| Who answers inquiries, and how fast | The office, within one working day (confirmed) |
| What the client can change, and how | Nothing directly. They email a change, and we publish after a preview |

## Complete when

- [ ] Deploy and smoke check were filled in during the release, from the live address.
- [ ] The rollback target is written and somebody knows how to use it.
- [ ] Every account has an owner.
- [ ] A maintenance owner is named and the 30-day check has a date.
- [ ] Anything not verified is still written as pending.
