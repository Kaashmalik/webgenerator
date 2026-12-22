# Phase 3: foundation and design system

## Parts

| Folder | Holds |
| --- | --- |
| `packages/site-schema` | Zod rules for a site's facts (`site.ts`) and for a quote (`quote.ts`) |
| `packages/interactions` | Punch List and Dusk logic, with no page or drawing code |
| `packages/connect` | The one submission interface, and the preview version that sends nothing |
| `packages/seo` | Titles, canonicals, robots, structured data |
| `packages/ui` | Layout, header with phone menu, footer, phone action bar, buttons, service card, FAQ, call-to-action band, form fields, quote form, photo, SEO tags |
| `apps/demo-punch-list`, `apps/demo-dusk` | Each site's facts, colors, type, artwork and homepage |
| `media/manifest.json`, `tools/prepare-images.mjs` | Photo sources, review results and retouching |

A site is one `src/site.ts` (facts) plus one `src/styles/theme.css` (look). Shared parts use only token names such as `bg-accent`, so the two sites share code and still look different. Every shared part can be seen at `/parts/` in each site.

## Artwork kept apart from behavior

| | Drawing | Look and motion | Logic | Page script |
| --- | --- | --- | --- | --- |
| Punch List | `house/House.astro`, `spots.ts` | `house.css` | `interactions/punch-list.ts` | `jobs/job-list.client.ts` |
| Dusk | `evening/Lights.astro`, `drawing.ts` | `evening.css` | `interactions/dusk.ts` | `evening.client.ts` |

## Accessibility rules

- **Navigation:** the phone menu is a native disclosure. Enter or Space opens it, Escape closes it and returns focus. Skip link first on every page.
- **Keyboard:** Punch List is a real checkbox list; the markers on the house are extra shortcuts. Dusk uses a real slider and radio buttons.
- **Touch:** every control is at least 44 x 44 px, checked by test.
- **Motion:** with reduced motion on, nothing animates. The dripping faucet is the only motion that runs by itself.
- **No JavaScript:** menu, FAQ, job picking, house repairs and light colors still work. The Dusk slider is hidden and the house stays lit. The form stays disabled and gives the phone number.

## Quote contract

The browser sends `quoteSubmissionSchema`: `submissionId`, `name`, `phone` or `email`, `zip`, `jobIds`, `message`, `landingPage`, `utm`, `consentText`, `submittedAt`. Unknown fields are refused.

The site's own server (Phase 5) wraps it with `toLeadEnvelope`, which adds `version`, `siteId`, `isDemo`, `kind` and the job names from the site config. The visitor can never set those.

Every destination implements `QuoteSubmitter.submit()` and returns `preview`, `received`, `invalid` or `failed`. `preview` sends nothing. Every other destination uses the site's own server route, see [07-lead-connection.md](07-lead-connection.md).

**Keeping demo leads apart, enforced in code:** a demo config may only use `preview` or `mtkcodex`; Jelly Bean and client CRMs are refused. A client config cannot use `preview`. Lint blocks `fetch` and similar calls, except the one marked call to the site's own route.

**How picked jobs survive:** see [06-punch-list.md](06-punch-list.md).

## Commands

Node 24.19.0 (`.node-version`) and pnpm 12.30.1 (`packageManager`). All direct dependencies are exact versions, with a lockfile.

```
corepack pnpm install --frozen-lockfile
corepack pnpm dev:punch-list      corepack pnpm dev:dusk
corepack pnpm images              rebuild site photos from the originals
corepack pnpm check               every check below, in order
```

`test:secrets`, `format:check`, `lint`, `typecheck`, `test`, `build`, `test:build`, `test:e2e` also run alone.
