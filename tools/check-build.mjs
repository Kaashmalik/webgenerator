// Checks the built sites as files: search rules, broken links, third-party requests, image rules and size limits.
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
/** Published demos, and where each one is built. */
const folders = { 'demo-punch-list': 'apps/demo-punch-list', 'demo-dusk': 'apps/demo-dusk', 'demo-appliance': 'sites/demo-appliance' };
const apps = Object.keys(folders);
/** Kilobytes before compression. Most of js is form validation, loaded only when a visitor sends the form. Raising one is a decision to record, not a fix. */
const LIMITS = { css: 45, js: 110, largestAvif: 260, largestVideo: 4000 };
/** Makers whose pages back the facts in the Dusk light kit guide. Plain links; they load nothing. */
const SOURCES = new Set(['us.govee.com', 'www.eufy.com']);
const problems = [];

for (const app of apps) {
  const dist = path.join(root, folders[app], 'dist');
  const files = (await readdir(dist, { recursive: true })).map((file) => file.replaceAll('\\', '/'));
  const pages = new Map();
  for (const file of files.filter((name) => name.endsWith('.html'))) pages.set(file, await readFile(path.join(dist, file), 'utf8'));
  const fail = (file, message) => problems.push(`${app}/${file}: ${message}`);
  if (pages.size === 0) fail('', 'no pages were built');

  for (const [file, html] of pages) {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    if (!html.includes('content="noindex, nofollow"')) fail(file, 'demo page is missing noindex');
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(file, 'needs exactly one h1');
    if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(html)) fail(file, 'needs a canonical link');
    if (/crisp/i.test(html)) fail(file, 'chat is off but its code is on the page');
    if (new Set(ids).size !== ids.length) fail(file, `repeated ids: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`);
    // A clip downloads nothing until the visitor presses play, never starts by itself and can always be paused.
    for (const [tag] of html.matchAll(/<video[^>]*>/g))
      if (/\sautoplay/.test(tag) || !/\scontrols/.test(tag) || !/preload="none"/.test(tag) || !/\sposter=/.test(tag))
        fail(file, `video needs controls, a poster and preload none: ${tag.slice(0, 90)}`);
    for (const [tag] of html.matchAll(/<img[^>]*>/g))
      if (!/\salt(=|[\s>])/.test(tag) || !/\swidth=/.test(tag)) fail(file, `image needs alt and width: ${tag.slice(0, 90)}`);
    // The only outside addresses allowed are the plain sales link to MTK Codex and the sources of the kit guide. They load nothing.
    const own = html
      .replaceAll(/<a [^>]*href="https:\/\/www\.mtkcodex\.tech\/contact"[^>]*>/g, '')
      .replaceAll(/<a [^>]*href="([^"]+)"[^>]*data-source[^>]*>/g, (tag, url) => (SOURCES.has(new URL(url, 'https://none').hostname) ? '' : tag));
    for (const [, url] of own.matchAll(/(?:src|srcset|href)="(https?:\/\/[^"]+)"/g))
      if (!html.includes(`<link rel="canonical" href="${url}"`)) fail(file, `loads or links to another site: ${url}`);
    for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
      if (/^(tel:|https?:)/.test(href)) continue;
      const [address, hash] = href.split('#');
      const [target] = address.split('?');
      const name = target === '' ? file : `${target.slice(1)}${target.endsWith('/') ? 'index.html' : ''}`;
      if (!files.includes(name)) fail(file, `broken link: ${href}`);
      else if (hash && !pages.get(name)?.includes(`id="${hash}"`)) fail(file, `link to a missing section: ${href}`);
    }
  }

  const size = async (ext) => Promise.all(files.filter((name) => name.endsWith(ext)).map(async (name) => (await stat(path.join(dist, name))).size / 1024));
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  // CSS is inlined into each page, so the limit applies to the heaviest page: its inline styles plus any stylesheet files.
  const inlineCss = [...pages.values()].map((html) =>
    sum([...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(([, css]) => Buffer.byteLength(css) / 1024)),
  );
  const report = {
    css: Math.max(0, ...inlineCss) + sum(await size('.css')),
    js: sum(await size('.js')),
    largestAvif: Math.max(0, ...(await size('.avif'))),
    largestVideo: Math.max(0, ...(await size('.mp4'))),
  };
  for (const [key, value] of Object.entries(report)) if (value > LIMITS[key]) fail('', `${key} is ${value.toFixed(0)} KB, limit ${LIMITS[key]} KB`);
  console.log(
    `${app}: ${pages.size} pages, ${Object.entries(report)
      .map(([key, value]) => `${key} ${value.toFixed(0)} KB`)
      .join(', ')}`,
  );

  // Nothing in a published demo may send a form or carry server code.
  for (const [file, html] of pages)
    for (const [, value] of html.matchAll(/data-destination="([^"]*)"/g)) if (value !== 'preview') fail(file, `form would send to "${value}"`);
  for (const file of files.filter((name) => /\.(js|html)$/.test(name))) {
    const text = await readFile(path.join(dist, file), 'utf8');
    if (/x-mtk-(signature|time|site)|signing key/i.test(text)) fail(file, 'contains server-only lead code');
  }

  if (!files.includes('font-license.txt')) fail('font-license.txt', 'needs the license of its fonts');
  // Cloudflare sends these headers. Without the file, search engines could index a demo.
  const headers = files.includes('_headers') ? await readFile(path.join(dist, '_headers'), 'utf8') : '';
  if (!/^\/\*\n(?:\s+.+\n)*?\s+X-Robots-Tag: noindex, nofollow$/m.test(headers.replaceAll('\r', '')))
    fail('_headers', 'needs the noindex header for every path');
  // The policy must let every inline script run, by its exact hash, and must not fall back to allowing any inline script.
  const policy = headers.match(/^\s+Content-Security-Policy: (.+)$/m)?.[1] ?? '';
  if (!policy) fail('_headers', 'needs a Content-Security-Policy');
  if (/script-src[^;]*'unsafe-inline'/.test(policy)) fail('_headers', "script-src must not allow 'unsafe-inline'");
  for (const [file, html] of pages)
    for (const [, attributes, body] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/\bsrc=|application\/ld\+json/.test(attributes) || !body.trim()) continue;
      const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
      if (!policy.includes(hash)) fail(file, `inline script is not in the Content-Security-Policy: ${body.slice(0, 50)}`);
    }
}

// Every photo in an app must be approved in the manifest.
const manifest = JSON.parse(await readFile(path.join(root, 'media/manifest.json'), 'utf8'));
for (const app of apps)
  for (const file of await readdir(path.join(root, folders[app], 'src/assets/photos')).catch(() => [])) {
    const photo = manifest.find((item) => `${item.id}.jpg` === file);
    if (photo?.status !== 'approved' || !photo.usedBy?.includes(app)) problems.push(`${app}/${file}: not approved for this app in media/manifest.json`);
  }

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Build checks passed.');
