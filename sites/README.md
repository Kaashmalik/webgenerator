# Sites made from one config file

Each folder is one site on the shared template in `apps/site-template`. `demo-appliance` (Mendwell) is the example.

```
node tools/site.mjs list
node tools/site.mjs check <id>              facts, colors, links between parts, files
node tools/site.mjs build <id> --preview    never indexed; a client's form stays live
node tools/site.mjs build <id>              the real build
node tools/site.mjs preview <id>            opens the last build on localhost:4503
```

Nothing here publishes a site.

## A new site

1. Copy `demo-appliance` to `sites/<id>`. Change `site.config.ts`, `public/favicon.svg` and `public/og.jpg` (1200 x 630).
2. For a client, set `kind: 'client'`, the real phone and address, `verification`, and a lead destination other than `preview`. The check refuses a client site without them. Every scope line, price and answer needs the client's yes.
3. The template covers trades sold as "pick the thing, pick the fault". Its drawings are appliances; another trade needs its own in `Drawing.astro`.

## A client site that sends leads (Cloudflare Worker)

Add two files to the client's folder:

```ts
// worker.ts
import { workerFor } from '../../apps/site-template/src/worker.ts';
import file from './site.config.ts';

export default workerFor(file);
```

```jsonc
// wrangler.jsonc
{
  "name": "client-example",
  "main": "./worker.ts",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist",
    "binding": "ASSETS",
    "run_worker_first": ["/api/*"],
    "html_handling": "auto-trailing-slash",
    "not_found_handling": "404-page",
  },
  "d1_databases": [{ "binding": "DB", "database_name": "client-example-limits", "database_id": "<from wrangler d1 create>" }],
}
```

Then, with the owner's yes: create the D1 database and run `packages/connect/limits.sql` on it, create a Turnstile widget for the domain, and set these as secrets.

| Setting                                              | For                                                                        |
| ---------------------------------------------------- | -------------------------------------------------------------------------- |
| `LEADS_LIVE`                                         | `yes` opens the form. Anything else keeps it closed with an honest message |
| `TURNSTILE_SECRET`                                   | The bot check                                                              |
| `LEAD_URL`, `LEAD_KEY`                               | A CRM that follows `packages/connect/src/receiver.ts`                      |
| `RESEND_API_KEY`, `LEAD_EMAIL_FROM`, `LEAD_EMAIL_TO` | Leads by email instead                                                     |
| `ALERT_EMAIL_TO`                                     | Who hears that a lead was lost (also needs the Resend key and sender)      |

A missing setting closes the form. The form works only on the site's own `origin`, so test it first on a private staging Worker with its own origin and settings. The checks for staging and for the live address are in [the handbook](../docs/website-production/07-qa-release-and-maintenance.md#lead-checks).
