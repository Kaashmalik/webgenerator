// One command per site made from a single config file: sites/<id>/site.config.ts. It never publishes anything.
//   node tools/site.mjs list | check <id> | build <id> [--preview] | preview <id> [--port 4503]
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const [command, id = '', ...flags] = process.argv.slice(2);
const all = readdirSync(path.join(root, 'sites')).filter((name) => existsSync(path.join(root, 'sites', name, 'site.config.ts')));
const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (command === 'list') {
  console.log(all.join('\n'));
  process.exit(0);
}
if (!['check', 'build', 'preview'].includes(command)) stop('Use: site.mjs list | check <id> | build <id> [--preview] | preview <id> [--port 4503]');
if (!all.includes(id)) stop(`No site called "${id}". Sites: ${all.join(', ')}`);

if (command === 'check') {
  const { defineSiteFile } = await import('../apps/site-template/src/config.ts');
  try {
    const { default: file } = await import(pathToFileURL(path.join(root, 'sites', id, 'site.config.ts')).href);
    const { site } = defineSiteFile(file);
    for (const name of ['favicon.svg', 'og.jpg']) if (!existsSync(path.join(root, 'sites', id, 'public', name))) stop(`${id}: public/${name} is missing`);
    console.log(`${id}: config is valid. ${site.kind}, ${site.services.length} services, ${site.jobs.length} faults, leads go to "${site.leads.destination}".`);
  } catch (error) {
    stop(error.message);
  }
  process.exit(0);
}
const port = flags[flags.indexOf('--port') + 1];
if (command === 'preview' && flags.includes('--port') && !/^\d{4,5}$/.test(port ?? '')) stop('--port needs a number');
const cwd = path.join(root, 'apps/site-template');
const args = command === 'build' ? ['build'] : ['preview', '--host', '127.0.0.1', '--port', flags.includes('--port') ? port : '4503'];
const { status } = spawnSync(process.execPath, [path.join(cwd, 'node_modules/astro/bin/astro.mjs'), ...args], {
  cwd,
  stdio: 'inherit',
  env: { ...process.env, SITE: id, ...(flags.includes('--preview') && { SITE_PREVIEW: '1' }) },
});
process.exit(status ?? 1);
