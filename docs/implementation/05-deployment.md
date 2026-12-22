# Deployment guide (nothing is deployed yet)

Deploying needs the owner's yes each time.

## Demos: Vercel

One Vercel project per demo, because `mtkcodex.tech` DNS is already there.

| Setting | Value |
| --- | --- |
| Root directory | `apps/demo-punch-list` or `apps/demo-dusk`, with files outside it included |
| Install | `corepack pnpm install --frozen-lockfile` |
| Build | `corepack pnpm run build` |
| Output | `dist` |
| Node | 24 |
| Address | `handyman-demo.mtkcodex.tech`, `lighting-demo.mtkcodex.tech` |

`vercel.json` in each app sends `noindex` and basic security headers. A content security policy is a Phase 9 task, because it depends on Crisp.

Order: preview deployment, phone and desktop check, owner approval, record current DNS, add the address, check again. To roll back, promote the previous deployment in Vercel.

## Client sites: Cloudflare

One Worker with static assets per client, inside the client's own domain zone. Recheck limits and prices first.

```jsonc
// wrangler.jsonc for a client site (created by the Phase 11 generator)
{
  "name": "client-example",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": "./dist", "not_found_handling": "404-page" }
}
```

- Headers go in `public/_headers`, because Cloudflare does not read `vercel.json`.
- Preview addresses must send `noindex`. The live address must not.
- To roll back, use `wrangler rollback`.

## Settings per site (Phase 5)

Lead key and endpoint live in the host's environment settings, one set per site, never in Git. The Crisp Website ID is public and belongs in `site.ts`. Without it, no chat code loads.
