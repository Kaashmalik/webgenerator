# MTK Codex home services websites

Three demo websites, Tally Home Repair (handyman), Dusk (outdoor lighting) and Mendwell (appliance repair), and the shared parts that build client sites. Mendwell comes from one config file: see [sites](sites/README.md).

```
corepack pnpm install --frozen-lockfile
corepack pnpm dev:punch-list
corepack pnpm check
```

## On another computer

Install Git and the Node version in `.node-version`, then:

```
git clone https://github.com/Kaashmalik/webgenerator.git
cd webgenerator
git switch feat/premium-redesign
corepack pnpm install --frozen-lockfile
corepack pnpm exec playwright install
node tools/site.mjs build demo-appliance --preview
node tools/site.mjs preview demo-appliance --port 4503
```

Mendwell is then at http://127.0.0.1:4503/. The browser download is only for the tests. Run `git pull` before you start work and `git push` when you finish.

Start with [the plan](docs/implementation/MASTER_IMPLEMENTATION_PLAN.md), then [the foundation guide](docs/implementation/04-foundation.md). For a client order, use [the website production handbook](docs/website-production/README.md). Nothing here deploys by itself.
