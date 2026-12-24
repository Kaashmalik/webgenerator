# MTK Codex home services websites

Three demo websites, Tally Home Repair (handyman), Dusk (outdoor lighting) and Mendwell (appliance repair), and the shared parts that build client sites. Mendwell comes from one config file: see [sites](sites/README.md).

```
corepack pnpm install --frozen-lockfile
corepack pnpm dev:punch-list
corepack pnpm check
```

Start with [the plan](docs/implementation/MASTER_IMPLEMENTATION_PLAN.md), then [the foundation guide](docs/implementation/04-foundation.md). Nothing here deploys by itself.
