/** Punch List logic: which jobs are picked, how long they take, and carrying them to the quote form. No DOM here. */
/** A job without `minutes` needs a look first. It never counts toward the time total. */
export type JobLike = { id: string; label: string; minutes?: number | undefined };

export const ASSESS = 'Assessment required';

export const JOBS_KEY = 'punch-list:jobs';
export const JOBS_PARAM = 'jobs';

/** Keeps known ids only, once each, in the order the site lists them. */
export function cleanJobIds(ids: Iterable<string>, jobs: readonly JobLike[]): string[] {
  const wanted = new Set(ids);
  return jobs.filter((job) => wanted.has(job.id)).map((job) => job.id);
}

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return [hours ? `${hours} hr` : '', minutes ? `${minutes} min` : ''].filter(Boolean).join(' ') || '0 min';
}

/** The time shown beside one job. */
export const jobTime = (job: JobLike): string => (job.minutes === undefined ? ASSESS : formatMinutes(job.minutes));

/** Half-day and full-day visits, the way most handyman firms book a list. */
export const HALF_DAY = 4 * 60;
export const FULL_DAY = 8 * 60;

/** Which visit the timed jobs fit in. Empty when nothing timed is picked: jobs to assess have no length yet. */
export function visitLength(minutes: number): string {
  if (minutes <= 0) return '';
  if (minutes <= HALF_DAY) return 'Fits in a half-day visit';
  if (minutes <= FULL_DAY) return 'Fits in a full-day visit';
  return 'More than a day: we suggest how to split it';
}

export function summarize(ids: readonly string[], jobs: readonly JobLike[]) {
  const picked = jobs.filter((job) => ids.includes(job.id));
  const minutes = picked.reduce((sum, job) => sum + (job.minutes ?? 0), 0);
  const toAssess = picked.filter((job) => job.minutes === undefined).length;
  const timed = `About ${formatMinutes(minutes)}`;
  return {
    labels: picked.map((job) => job.label),
    minutes,
    toAssess,
    visit: visitLength(minutes),
    count: picked.length === 0 ? 'Nothing yet' : `${picked.length} ${picked.length === 1 ? 'job' : 'jobs'}`,
    time: picked.length === 0 ? 'Pick a job to start' : toAssess === picked.length ? ASSESS : toAssess ? `${timed}, plus ${toAssess} to assess` : timed,
  };
}

/**
 * Decides which list to show.
 * - First visit to a history entry: a `?jobs=` link seeds the list, else the saved list is used.
 * - Reload or Back (`seen`): the visitor's latest saved list wins, and the address is only a fallback.
 * An empty list is a real choice. `null` means "no list yet".
 */
export function resolveJobs(from: { search: string; saved: string | null; seen: boolean }, jobs: readonly JobLike[]): string[] | null {
  const linked = new URLSearchParams(from.search).get(JOBS_PARAM);
  const source = from.seen ? (from.saved ?? linked) : (linked ?? from.saved);
  return source === null ? null : cleanJobIds(source.split(','), jobs);
}

export const saveJobs = (ids: readonly string[]): string => ids.join(',');

/** Puts the list in an address and keeps everything else in it. An empty list is written too, as `?jobs=`. */
export function withJobs(href: string, ids: readonly string[]): string {
  const [rest = '', hash] = href.split('#');
  const [path = '', query = ''] = rest.split('?');
  const others = query.split('&').filter((part) => part && part.split('=')[0] !== JOBS_PARAM);
  return `${path}?${[...others, `${JOBS_PARAM}=${ids.join(',')}`].join('&')}${hash === undefined ? '' : `#${hash}`}`;
}

/** One page in this tab's own history. Browsers show a page only the entries of its own website. */
type HistoryEntry = { getState(): unknown };
type TabHistory = { currentEntry: HistoryEntry | null; entries(): HistoryEntry[]; updateCurrentEntry(options: { state: unknown }): void };

/** The parts of `window` the list needs, so blocked storage can be tested. `navigation` is missing in older browsers. */
export type Tab = { name: string; readonly sessionStorage: Pick<Storage, 'getItem' | 'setItem'>; readonly navigation?: TabHistory };

type Note = { list: string; order: number };
const noteOf = (entry: HistoryEntry | null): Note | null => {
  const note = (entry?.getState() as Record<string, Partial<Note>> | null | undefined)?.[JOBS_KEY];
  return typeof note?.list === 'string' && typeof note.order === 'number' ? { list: note.list, order: note.order } : null;
};

/**
 * Remembers the latest list for this tab. When session storage is blocked it uses the tab's own name, which
 * also survives moving between pages. A name that something else has set is left alone; then the list is
 * noted on this page's history entry, and the newest note in the tab's history is the latest list.
 */
export function jobStore(tab: Tab) {
  const prefix = `${JOBS_KEY}=`;
  const newest = (): Note | null =>
    (tab.navigation?.entries() ?? []).map(noteOf).reduce((best, note) => (note && (!best || note.order > best.order) ? note : best), null);
  return {
    read(): string | null {
      try {
        return tab.sessionStorage.getItem(JOBS_KEY);
      } catch {
        return tab.name.startsWith(prefix) ? tab.name.slice(prefix.length) : (newest()?.list ?? null);
      }
    },
    write(value: string): void {
      try {
        tab.sessionStorage.setItem(JOBS_KEY, value);
      } catch {
        if (tab.name === '' || tab.name.startsWith(prefix)) tab.name = prefix + value;
        // Noted even when the name is ours, because something else may take the name later.
        const state = tab.navigation?.currentEntry?.getState() as object | null | undefined;
        tab.navigation?.updateCurrentEntry({ state: { ...state, [JOBS_KEY]: { list: value, order: (newest()?.order ?? 0) + 1 } } });
      }
    },
  };
}
