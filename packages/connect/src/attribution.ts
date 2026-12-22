/** First-landing attribution: where this visit started. Kept for the tab only. No validation library here, because every page loads it. */
export type Landing = { path: string; utm: { source: string; medium: string; campaign: string } };
type Tab = { readonly sessionStorage: Pick<Storage, 'getItem' | 'setItem'> };
type Address = { pathname: string; search: string };

export const LANDING_KEY = 'mtk:landing';

const label = (value: unknown): string => (typeof value === 'string' ? value : '').replace(/[^A-Za-z0-9 ._-]/g, '').slice(0, 80);
const path = (value: unknown): string => (typeof value === 'string' && value.length <= 200 && /^\/(?!\/)[\w\-/.]*$/.test(value) ? value : '/');

/** Reads only the path and three campaign labels. Everything else in the address, such as click ids, is ignored. */
export function readLanding({ pathname, search }: Address): Landing {
  const params = new URLSearchParams(search);
  const utm = (name: string) => label(params.get(`utm_${name}`));
  return { path: path(pathname), utm: { source: utm('source'), medium: utm('medium'), campaign: utm('campaign') } };
}

/**
 * Returns the first page of this visit, and saves it the first time. Later pages never change it, with or without
 * campaign labels. If storage is blocked, the current page is the best answer there is.
 */
export function firstLanding(tab: Tab, address: Address): Landing {
  const now = readLanding(address);
  try {
    const saved = tab.sessionStorage.getItem(LANDING_KEY);
    if (saved === null) {
      tab.sessionStorage.setItem(LANDING_KEY, JSON.stringify(now));
      return now;
    }
    // Saved text can be edited by the visitor or an extension, so it is cleaned again.
    const { path: first, utm } = JSON.parse(saved) as Partial<Landing>;
    return { path: path(first), utm: { source: label(utm?.source), medium: label(utm?.medium), campaign: label(utm?.campaign) } };
  } catch {
    return now;
  }
}
