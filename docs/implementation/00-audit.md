# Phase 0: audit

Read-only check on 22 December 2026. No other project was changed.

## What exists

| Item | Finding |
| --- | --- |
| `webgenerator` | Empty before this work. Not a Git repository yet. |
| MTK Codex site | Next.js 16, React 19, Tailwind 4, on Vercel. Domain name servers are Vercel's. Deployed by script, not by Git push. |
| MTK Codex CRM | Built into the same repository, on Supabase. Leads, inbox, live chat, follow-ups. |
| Crisp in MTK Codex | None. The site has its own live chat, which stays. |
| Service pages | Data-driven route `/services/[id]`. A new service needs entries in several data files. |
| Contact endpoint | Honeypot, timing check, rate limit and spam check, then saves a lead. Built for its own pages, not for other sites. |
| Inbox database | `channel` accepts only `web`, `whatsapp`, `email`, so Crisp needs a migration. |
| Jelly Bean | Separate CRM with a working Crisp intake: one key per workspace, events stored before processing, duplicates filtered. |
| Local tools | Node 24, npm, GitHub CLI and Chrome are ready. pnpm needs installing. |

## Corrections to earlier plans

- The main site is Next.js, not WordPress or plain React.
- "Reuse the existing Crisp webhook" is not possible in MTK Codex. It must be built there.
- Crisp website hooks are not signed, according to Crisp's own guide, so each hook needs a secret key check.

## Risks

| Risk | Answer |
| --- | --- |
| Demo leads mixing with sales | Separate tag, excluded from reports and automations, tested |
| Automatic follow-ups sent to demo visitors | Explicit test that no sequence or automation starts |
| Jelly Bean data leaking into this project | No code, photos or figures taken from it |
| Brand logos in stock photos | Replace or retouch before release; flagged in the asset register |
| Theme licences unclear | No theme bought or copied |

## Still open

- Vercel plan and whether it covers two more projects.
- How Jelly Bean should accept website quote forms. Its chat intake is ready; a form route was not confirmed.
