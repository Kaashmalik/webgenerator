# Deployment guide

Deploying needs the owner's yes each time. The MTK Codex site stays on Vercel. The two demos and every client site go on Cloudflare (decision 30). The MTK Codex service page links to the live demos and shows their screenshots.

## Demos: Cloudflare Pages

One Pages project per demo. Each app already has its `wrangler.jsonc` and `public/_headers`.

| Setting | Value |
| --- | --- |
| Pages project | `tally-home-repair-demo` (from `apps/demo-punch-list`), `dusk-lighting-demo` (from `apps/demo-dusk`), `mendwell-appliance-demo` (from `sites/demo-appliance`, build with `node tools/site.mjs build demo-appliance`) |
| Install | `corepack pnpm install --frozen-lockfile` |
| Build | `corepack pnpm --filter <app> run build` |
| Output | `dist`. Pages serves `about/index.html` at `/about/`, matching Astro's `trailingSlash: 'always'`, and uses `404.html` for missing pages |
| Node | 24 |
| Address | `handyman-demo.mtkcodex.tech`, `lighting-demo.mtkcodex.tech`, `appliance-demo.mtkcodex.tech` |

Deploy from the app folder after a build: `npx wrangler pages deploy` (Wrangler is not a project dependency). The first deploy gives a `<project>.pages.dev` address.

`public/_headers` sends `noindex` and basic security headers on every path, and caches `/_astro/` files for a year. `check-build.mjs` fails if the noindex header is missing. A content security policy is a Phase 9 task, because it depends on Crisp.

**Custom address, with DNS staying on Vercel:** in the Pages project, add the custom domain (for example `handyman-demo.mtkcodex.tech`). Then in Vercel DNS add a CNAME record from `handyman-demo` to `tally-home-repair-demo.pages.dev`, and from `lighting-demo` to `dusk-lighting-demo.pages.dev`, and from `appliance-demo` to `mendwell-appliance-demo.pages.dev`. Nothing else in `mtkcodex.tech` changes.

Order: build, `check-build`, deploy to `pages.dev`, phone and desktop check, owner approval, then the custom address and CNAME, check again. To roll back, choose the previous deployment in the Pages dashboard and roll back to it.

Live since 23 December 2026: Dusk and Goodhum from commit `cb416b4`, Tally from the redesign. Roll Tally back to deployment `a71dab32` (the redesign before its video fix) or `933aca54` (before the redesign), and Dusk to `c113407b`. Mendwell (from `c390b76`) has its own project, `mendwell-appliance-demo`, since 24 December 2026, so it has nothing to roll back to there. The old `goodhum-appliance-demo` project only redirects to the new address (one `_redirects` rule, 302, same path); its last Goodhum version is `64365a01`. A rollback has not been tested yet.

## Client sites: Cloudflare

One Worker with static assets per client, inside the client's own domain zone. Recheck limits and prices first.

```jsonc
// wrangler.jsonc for a client site without a form. With one, see sites/README.md
{
  "name": "client-example",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": "./dist", "html_handling": "auto-trailing-slash", "not_found_handling": "404-page" }
}
```

- Headers go in `public/_headers`. A client site's live address must **not** send `noindex`; its previews must.
- To roll back, use `wrangler rollback`. Not tested yet: rehearse it first, as in [chapter 07](../website-production/07-qa-release-and-maintenance.md#rollback).
- Version and `workers.dev` addresses are public unless they are protected or switched off: see the [preview checks](../website-production/07-qa-release-and-maintenance.md#preview-checks).

## Settings per site (Phase 5)

Lead key and endpoint live in the host's environment settings, one set per site, never in Git. The Crisp Website ID is public and belongs in `site.ts`. Without it, no chat code loads.
