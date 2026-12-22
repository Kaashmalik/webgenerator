/** Signs what one server sends another. The key itself never travels. Web Crypto runs on Node, Vercel and Cloudflare. */
export const HEADERS = { site: 'x-mtk-site', time: 'x-mtk-time', signature: 'x-mtk-signature' } as const;
export const MAX_AGE_MS = 5 * 60_000;

const bytes = (text: string) => new TextEncoder().encode(text);
const importKey = (key: string) => {
  if (key.length < 32) throw new Error('A signing key needs at least 32 characters');
  return crypto.subtle.importKey('raw', bytes(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
};
const message = (site: string, time: string, body: string) => bytes(`${site}.${time}.${body}`);

export async function sign(key: string, site: string, time: string, body: string): Promise<string> {
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', await importKey(key), message(site, time, body)));
  return Array.from(mac, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** `crypto.subtle.verify` compares in constant time. */
export async function isSigned(key: string, site: string, time: string, body: string, signature: string, now: number): Promise<boolean> {
  if (!/^\d{13}$/.test(time) || Math.abs(now - Number(time)) > MAX_AGE_MS || !/^[0-9a-f]{64}$/.test(signature)) return false;
  const mac = Uint8Array.from(signature.match(/../g) ?? [], (pair) => parseInt(pair, 16));
  return crypto.subtle.verify('HMAC', await importKey(key), mac, message(site, time, body));
}
