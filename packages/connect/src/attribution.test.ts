import { describe, expect, it } from 'vitest';
import { LANDING_KEY, firstLanding, readLanding } from './attribution.ts';

const tab = (start: Record<string, string> = {}) => {
  const saved = new Map(Object.entries(start));
  return { saved, sessionStorage: { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => void saved.set(key, value) } };
};
const none = { source: '', medium: '', campaign: '' };

describe('first landing', () => {
  it('keeps the first page and campaign when later pages have others', () => {
    const visit = tab();
    const first = { path: '/services/doors/', utm: { source: 'google', medium: 'cpc', campaign: 'doors' } };
    expect(firstLanding(visit, { pathname: '/services/doors/', search: '?utm_source=google&utm_medium=cpc&utm_campaign=doors' })).toEqual(first);
    expect(firstLanding(visit, { pathname: '/estimate/', search: '?utm_source=other' })).toEqual(first);
  });
  it('keeps a direct visit direct', () => {
    const visit = tab();
    firstLanding(visit, { pathname: '/', search: '' });
    expect(firstLanding(visit, { pathname: '/about/', search: '?utm_source=late' })).toEqual({ path: '/', utm: none });
  });
  it('ignores click ids and cleans labels and paths', () => {
    expect(readLanding({ pathname: '//evil.example', search: `?gclid=abc&utm_source=<b>${'x'.repeat(200)}` })).toEqual({
      path: '/',
      utm: { ...none, source: `b${'x'.repeat(79)}` },
    });
  });
  it('cleans saved text that was tampered with, and survives broken text', () => {
    const tampered = tab({ [LANDING_KEY]: JSON.stringify({ path: 'javascript:1', utm: { source: '<x>', medium: 5 } }) });
    expect(firstLanding(tampered, { pathname: '/faq/', search: '' })).toEqual({ path: '/', utm: { ...none, source: 'x' } });
    expect(firstLanding(tab({ [LANDING_KEY]: '{' }), { pathname: '/faq/', search: '' }).path).toBe('/faq/');
  });
  it('uses the current page when storage is blocked', () => {
    const blocked = {
      get sessionStorage(): Storage {
        throw new Error('blocked');
      },
    };
    expect(firstLanding(blocked, { pathname: '/estimate/', search: '?utm_source=text' })).toEqual({ path: '/estimate/', utm: { ...none, source: 'text' } });
  });
});
