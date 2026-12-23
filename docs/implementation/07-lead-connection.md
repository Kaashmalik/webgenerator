# Phase 5: lead connection, local preparation

**State:** built and tested on this computer with made-up people, on both sides since 23 December 2026. Nothing is connected. The published demo build still sends nothing.

```
Browser  -- POST /api/quote, same website, no key -->  Site server route  -- signed lead -->  CRM endpoint
(checks the form)                                      (checks again, adds site facts)       (checks signature, saves once)
```

## Where a visit started (first landing)

| Rule | Detail |
| --- | --- |
| Saved | Path of the first page, `utm_source`, `utm_medium`, `utm_campaign` |
| When | On the first page opened in the tab. Later pages and later campaign links never change it |
| A direct visit | Stays direct, even if a later link has a campaign |
| Where | Session storage in the visitor's browser, gone when the tab closes. No cookie |
| Not saved | Click ids such as `gclid`, the referring website, search words, anything personal |
| Storage blocked | The current page and its labels are used |
| Known limit | A repair-list link copied from the address bar keeps its campaign labels, so a friend's visit counts for the same campaign |

Code: `packages/connect/src/attribution.ts`. It fills `landingPage` and `utm` in the quote.

## Server-only boundary

| Browser may know | Server only |
| --- | --- |
| The route `/api/quote` | CRM address and signing key |
| Its own form contents | Site id, demo flag, job names |

**Site route** (`server.ts`) refuses, before contacting the CRM: other websites (403), wrong type (415), too many requests (429), over 16 KB (413), broken or invalid content (400, 422), and consent text that is not the sentence the site shows.

**CRM endpoint rules** (`receiver.ts`):

- The key is never sent. Each lead is signed with HMAC-SHA-256 over site, time and body, and expires after 5 minutes. One key per site.
- A site can only speak for itself, and a demo can never file a real lead.
- The same `submissionId` is saved once. The route tries twice, so a lost answer cannot make two leads.
- The visitor sees "We have your request" only after the CRM says it is saved.

**Logs** hold a code, the submission id and a status. No names, numbers or messages.

**Locks against going live by accident:** a destination must be marked live, which only `cloudflare.ts` does, and only with `LEADS_LIVE=yes` and every other setting present; `check-build.mjs` fails if a demo build would send, or contains server code.

## Isolated test flow

```
corepack pnpm build:lab     test build, in .lab-dist, ignored by Git
corepack pnpm lab           website on localhost:4511, fake CRM on 127.0.0.1:4512
```

New random keys each run, leads in memory only, both servers reachable from this computer only. The fake CRM can be told to be down, to refuse, or to save and then lose the answer. `tests/e2e/lead-lab.spec.ts` runs all of these in a browser, and `corepack pnpm check` includes it.

## Evidence, 22 December 2026, local only

66 unit and component tests pass. All 96 browser tests pass in Chrome, Edge, Firefox and WebKit, details in [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md). GitHub CI is pending: it has never run.

## Acceptance criteria for Phase 5

- [x] First landing survives moving between pages and reaches the lead.
- [x] The jobs shown, the payload and the saved lead agree, for all 14 jobs.
- [x] Wrong key, old, repeated, oversized and changed requests are refused or ignored.
- [x] A CRM failure is never shown as success, and the visitor's text stays in the form.
- [x] **OI-1 regression test passes.** Fixed; `test.fail()` removed. See [06-punch-list.md](06-punch-list.md).
- [x] Owner decisions below are made.
- [x] Shared rate limit and bot check on the public route (`cloudflare.ts`, `limits.sql`): 8 requests an hour per visitor, Turnstile checked on the server. Tested with a real SQLite and a stand-in for Turnstile, not yet on Cloudflare. The local lab has neither.
- [x] MTK Codex endpoint, Crisp webhook and migration 0042 built on `feat/home-service-websites` (`docs/DEMO_LEADS.md` there). All migrations apply on an in-memory Postgres, and a lead signed here passes the checks there.
- [ ] The same on a separate staging database.
- [x] Email alert when a lead cannot be delivered, without personal details. Not yet sent for real.
- [ ] One test quote and one test chat arrive once, tagged `demo`, in staging.

## Owner decisions, 22 December 2026

Local preparation approved at `68de2da`. Decisions 19 to 23 in [DECISIONS.md](DECISIONS.md): one Crisp workspace for both demos but off at launch, no live chat, 30-day target, isolated staging database, public demos browser-only, no photo uploads. Connecting to the MTK Codex CRM needs separate approval. Crisp and deletion: [09-crisp-and-retention.md](09-crisp-and-retention.md).
