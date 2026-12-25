# Release and handoff: [BUSINESS NAME]

Phases F and G. Guide: [07](../07-qa-release-and-maintenance.md#deploy). Checks, open issues and approvals are in [ACCEPTANCE-AND-RELEASE](ACCEPTANCE-AND-RELEASE.md). This file records release day and what comes after it. Write names of settings and accounts, never their values.

## 1. Final acceptance

| Field | Fill in |
| --- | --- |
| Release commit | |
| ACCEPTANCE-AND-RELEASE complete, with no open blocker | |
| Exceptions, accepted by | |
| Client accepted: who, date, version | |
| Gate 5: who, date | |
| Gate 6, or "live requests stay off" | |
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
| Robots tag and header | | | |
| Canonical | Live domain | | |
| Phone link and main action, on a phone | Work | | |
| Old addresses | One 301 | | |
| Test request, Gate 6 only | Arrives once, right site and jobs | | |
| Client's email | Still works | | |

## 4. Rollback

| Field | Fill in |
| --- | --- |
| Roll back when | |
| Command or dashboard step | |
| Last good ID | |
| Not restored by it | Database, secrets, DNS |
| Tested on, result | |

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
