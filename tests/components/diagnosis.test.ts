import { describe, expect, it } from 'vitest';
import { estimateAddress, quoteHref, readDiagnosis } from '../../apps/site-template/src/diagnosis.ts';

const units = [
  { id: 'washer', faults: ['washer-shaking', 'washer-wet'] },
  { id: 'dryer', faults: ['dryer-cold', 'dryer-slow'] },
];
const none = { unit: null, faults: [] };

describe('the address of a quote', () => {
  it('names the symptom, else the appliance, else nothing', () => {
    expect(quoteHref('/estimate/', { unit: 'dryer', faults: ['dryer-slow'] }, units)).toBe('/estimate/?jobs=dryer-slow');
    expect(quoteHref('/estimate/', { unit: 'dryer', faults: [] }, units)).toBe('/estimate/?appliance=dryer');
    expect(quoteHref('/estimate/', { unit: null, faults: [] }, units)).toBe('/estimate/');
  });
  it('never carries a symptom of another appliance', () => {
    expect(quoteHref('/estimate/', { unit: 'dryer', faults: ['washer-wet'] }, units)).toBe('/estimate/?appliance=dryer');
    expect(quoteHref('/estimate/', { unit: 'toaster', faults: ['washer-wet'] }, units)).toBe('/estimate/');
  });
});

it('carries every symptom of the appliance, once each, in the site’s order', () => {
  expect(quoteHref('/estimate/', { unit: 'dryer', faults: ['dryer-slow', 'dryer-cold', 'dryer-slow'] }, units)).toBe('/estimate/?jobs=dryer-cold,dryer-slow');
  expect(quoteHref('/estimate/', { unit: 'dryer', faults: ['washer-wet', 'dryer-slow', 'nope'] }, units)).toBe('/estimate/?jobs=dryer-slow');
});

describe('reading a shared link', () => {
  it('keeps known faults, once each, in the site’s order', () => {
    expect(readDiagnosis('?jobs=dryer-cold,washer-wet,dryer-cold,nope', units)).toEqual({ unit: null, faults: ['washer-wet', 'dryer-cold'] });
  });
  it('accepts an appliance alone, or with its own faults', () => {
    expect(readDiagnosis('?appliance=dryer', units)).toEqual({ unit: 'dryer', faults: [] });
    expect(readDiagnosis('?appliance=dryer&jobs=dryer-slow', units)).toEqual({ unit: 'dryer', faults: ['dryer-slow'] });
  });
  it('ignores unknown and mismatched combinations as a whole', () => {
    for (const search of ['', '?jobs=', '?jobs=nope', '?appliance=toaster', '?appliance=dryer&jobs=washer-wet', '?appliance=toaster&jobs=washer-wet'])
      expect(readDiagnosis(search, units), search).toEqual(none);
  });
});

it('follows later changes and keeps the campaign, but not the appliance hint', () => {
  expect(estimateAddress('/estimate/?appliance=dryer&utm_source=text#quote-form', ['dryer-slow'])).toBe(
    '/estimate/?utm_source=text&jobs=dryer-slow#quote-form',
  );
});
