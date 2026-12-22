import { describe, expect, it } from 'vitest';
import { contentSecurityPolicy, inlineScripts, withPolicy } from './csp.ts';

describe('content security policy', () => {
  it('finds only inline scripts that run', () => {
    const html = [
      '<script type="module">run()</script>',
      '<script>other()</script>',
      '<script type="module" src="/_astro/a.js"></script>',
      '<script type="application/ld+json">{"@type":"Thing"}</script>',
      '<script>  </script>',
    ].join('');
    expect(inlineScripts(html)).toEqual(['run()', 'other()']);
  });
  it('allows scripts by exact hash only, and never frames the site', () => {
    const policy = contentSecurityPolicy(['sha256-b', 'sha256-a', 'sha256-a']);
    expect(policy).toContain("script-src 'self' 'sha256-a' 'sha256-b';");
    expect(policy).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("object-src 'none'");
    expect(policy.endsWith('upgrade-insecure-requests')).toBe(true);
  });
  it('adds sources for a connected service', () => {
    expect(contentSecurityPolicy([], { 'connect-src': ['https://client.crisp.chat'] })).toContain("connect-src 'self' https://client.crisp.chat;");
  });
  it('puts the policy in the every-page block and replaces an old one', () => {
    const headers = '/*\n  X-Frame-Options: DENY\n  Content-Security-Policy: old\n\n/_astro/*\n  Cache-Control: immutable\n';
    const result = withPolicy(headers, 'new');
    expect(result).toBe('/*\n  Content-Security-Policy: new\n  X-Frame-Options: DENY\n\n/_astro/*\n  Cache-Control: immutable\n');
    expect(withPolicy('', 'new')).toBe('/*\n  Content-Security-Policy: new\n');
  });
});
