import { cleanJobIds, withJobs } from '@mtk/interactions';

/** What the visitor picked, and how it travels to the quote page in the address. No DOM here. */
export type UnitFaults = { id: string; faults: string[] };
export type Picked = { unit: string | null; faults: string[] };
export type Diagnosis = { unit: string | null; faults: string[] };

export const UNIT_PARAM = 'appliance';

/** The symptoms when there are any, once each, else the appliance, else the plain page. A symptom of another appliance is never carried. */
export function quoteHref(base: string, { unit, faults }: Picked, units: readonly UnitFaults[]): string {
  const known = units.find(({ id }) => id === unit);
  if (!known) return base;
  const own = known.faults.filter((id) => faults.includes(id));
  return own.length ? `${base}?jobs=${own.join(',')}` : `${base}?${UNIT_PARAM}=${known.id}`;
}

/** Reads a link. An unknown appliance, or faults that belong to another one, make the whole link count as nothing picked. */
export function readDiagnosis(search: string, units: readonly UnitFaults[]): Diagnosis {
  const query = new URLSearchParams(search);
  const jobs = units.flatMap(({ faults }) => faults.map((id) => ({ id, label: id })));
  const faults = cleanJobIds((query.get('jobs') ?? '').split(','), jobs);
  const asked = query.get(UNIT_PARAM);
  if (asked === null) return { unit: null, faults };
  const unit = units.find(({ id }) => id === asked);
  return unit && faults.every((id) => unit.faults.includes(id)) ? { unit: unit.id, faults } : { unit: null, faults: [] };
}

/** The address after the visitor changes the list. The appliance hint goes, because the faults now say it. */
export function estimateAddress(href: string, faults: readonly string[]): string {
  const [rest = '', hash] = href.split('#');
  const [path = '', query = ''] = rest.split('?');
  const others = query.split('&').filter((part) => part && part.split('=')[0] !== UNIT_PARAM);
  return withJobs(`${path}?${others.join('&')}${hash === undefined ? '' : `#${hash}`}`, faults);
}
