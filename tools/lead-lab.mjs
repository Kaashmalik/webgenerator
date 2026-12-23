// Isolated test of the whole lead path on this computer: lab website -> its server route -> fake CRM.
// Both servers listen on 127.0.0.1 only, keys are made fresh each run, and leads live in memory until it stops.
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';

process.env.LEAD_LAB = '1';
const root = path.resolve(import.meta.dirname, '..');
const { createQuoteHandler } = await import('../packages/connect/src/server.ts');
const { createLeadReceiver } = await import('../packages/connect/src/receiver.ts');
const { site } = await import('../apps/demo-punch-list/src/site.ts');

// LAB_PORT picks another pair of ports when a lab is already running.
const SITE_PORT = Number(process.env.LAB_PORT ?? 4511);
const CRM_PORT = SITE_PORT + 1;
const key = randomBytes(32).toString('hex');

const toRequest = (req, port) =>
  new Request(`http://127.0.0.1:${port}${req.url}`, {
    method: req.method,
    headers: Object.entries(req.headers).flatMap(([name, value]) => (value === undefined ? [] : [[name, String(value)]])),
    ...(req.method === 'GET' || req.method === 'HEAD' ? {} : { body: req, duplex: 'half' }),
  });
const send = async (res, response) => {
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
};
const listen = (port, handle) =>
  createServer((req, res) => {
    handle(req, res).catch((error) => {
      console.error('lab error:', error.message);
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
  }).listen(port, '127.0.0.1');

// Fake CRM. Modes let tests play out bad days: down, refusing, or saving the lead and then losing the answer once.
const leads = new Map();
let mode = 'ok';
const receive = createLeadReceiver({
  sites: { [site.id]: { key, isDemo: true } },
  store: {
    async saveOnce(id, lead) {
      if (leads.has(id)) return false;
      leads.set(id, lead);
      return true;
    },
  },
});
listen(CRM_PORT, async (req, res) => {
  const url = new URL(req.url, 'http://lab');
  if (url.pathname === '/lab/leads') {
    if (req.method === 'DELETE') leads.clear();
    return send(res, Response.json([...leads.values()]));
  }
  if (url.pathname === '/lab/mode' && req.method === 'POST') {
    mode = url.searchParams.get('is') ?? 'ok';
    return send(res, Response.json({ mode }));
  }
  if (url.pathname !== '/leads') return send(res, new Response(null, { status: 404 }));
  if (mode === 'down') return send(res, new Response(null, { status: 503 }));
  if (mode === 'refuse') return send(res, new Response(null, { status: 401 }));
  const response = await receive(toRequest(req, CRM_PORT));
  if (mode === 'lost-once') {
    mode = 'ok';
    return send(res, new Response(null, { status: 500 }));
  }
  return send(res, response);
});

// Lab website: the static lab build plus its one server route.
const quote = createQuoteHandler({
  site,
  destination: { via: 'signed', url: `http://127.0.0.1:${CRM_PORT}/leads`, key },
  origins: [`http://localhost:${SITE_PORT}`],
  allow: async () => true,
  visitorOf: () => 'lab',
  log: (event) => console.log(JSON.stringify(event)),
});
const dist = path.join(root, 'apps/demo-punch-list/.lab-dist');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};
listen(SITE_PORT, async (req, res) => {
  const { pathname } = new URL(req.url, 'http://lab');
  if (pathname === '/api/quote') return send(res, await quote(toRequest(req, SITE_PORT)));
  const file = path.join(dist, decodeURIComponent(pathname), pathname.endsWith('/') ? 'index.html' : '');
  if (!file.startsWith(dist + path.sep)) return send(res, new Response(null, { status: 404 }));
  const content = await readFile(file).catch(() => null);
  return send(
    res,
    content
      ? new Response(content, { headers: { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' } })
      : new Response(null, { status: 404 }),
  );
});
console.log(`Lab website http://localhost:${SITE_PORT}/  Fake CRM http://127.0.0.1:${CRM_PORT}/lab/leads`);
