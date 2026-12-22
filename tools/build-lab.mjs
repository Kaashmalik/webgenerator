// Builds the Tally Home Repair site for the local lead lab, into .lab-dist. It is never published and Git ignores it.
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const cwd = path.resolve(import.meta.dirname, '../apps/demo-punch-list');
const result = spawnSync('corepack pnpm exec astro build', { cwd, shell: true, stdio: 'inherit', env: { ...process.env, LEAD_LAB: '1' } });
process.exit(result.status ?? 1);
