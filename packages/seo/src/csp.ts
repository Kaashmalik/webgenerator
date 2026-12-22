/** Content Security Policy rules, with no file access, so they can be tested. The build hook in astro.ts supplies the hashes. */

/** The text of every inline script that runs: no `src`, not a JSON-LD data block (browsers never run those). */
export function inlineScripts(html: string): string[] {
  const scripts: string[] = [];
  for (const [, attributes = '', body = ''] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))
    if (!/\bsrc=/.test(attributes) && !/application\/ld\+json/.test(attributes) && body.trim()) scripts.push(body);
  return scripts;
}

/**
 * The policy for a static site: everything from its own address, inline scripts only by exact hash, nothing framed.
 * Inline styles stay allowed: Astro inlines the CSS and the pages set CSS variables in style attributes.
 * `extra` adds sources for one directive, for example Crisp's addresses once chat is connected.
 */
export function contentSecurityPolicy(scriptHashes: readonly string[], extra: Partial<Record<string, readonly string[]>> = {}): string {
  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", ...[...new Set(scriptHashes)].sort().map((hash) => `'${hash}'`)],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:'],
    'font-src': ["'self'"],
    'connect-src': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
    'base-uri': ["'self'"],
    'object-src': ["'none'"],
  };
  for (const [name, sources] of Object.entries(extra)) directives[name] = [...(directives[name] ?? []), ...(sources ?? [])];
  return [...Object.entries(directives).map(([name, sources]) => `${name} ${sources.join(' ')}`), 'upgrade-insecure-requests'].join('; ');
}

/** Adds the policy to the `/*` block of a Cloudflare `_headers` file, or starts one. Replaces an older policy line. */
export function withPolicy(headers: string, policy: string): string {
  const line = `  Content-Security-Policy: ${policy}`;
  const lines = headers
    .replaceAll('\r', '')
    .split('\n')
    .filter((text) => !/^\s+Content-Security-Policy:/.test(text));
  const block = lines.indexOf('/*');
  if (block === -1) return `/*\n${line}\n${lines.join('\n')}`;
  lines.splice(block + 1, 0, line);
  return lines.join('\n');
}
