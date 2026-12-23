import { cleanJobIds, jobStore, resolveJobs, saveJobs, summarize, withJobs, type JobLike } from '@mtk/interactions';

/** Marks a history entry whose shared link has been used, so reload and Back keep the visitor's own choices. */
const SEEN = 'punchListSeen';

const root = document.querySelector<HTMLElement>('[data-job-list]');
const jobs = JSON.parse(root?.dataset.jobs ?? '[]') as JobLike[];
if (root && jobs.length) {
  const store = jobStore(window);
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[name=jobIds]')];
  const here = new Set(boxes.map((box) => box.value));
  let ids: string[] = [];

  const mark = (url?: string) => history.replaceState({ ...(history.state as object | null), [SEEN]: true }, '', url);
  const setText = (selector: string, text: string) => {
    for (const el of document.querySelectorAll<HTMLElement>(selector)) if (el.textContent !== text) el.textContent = text;
  };

  const render = () => {
    const summary = summarize(ids, jobs);
    const elsewhere = summarize(
      ids.filter((id) => !here.has(id)),
      jobs,
    ).labels;
    for (const box of boxes) box.checked = ids.includes(box.value);
    // Links carry the list too, so opening the estimate in a new tab keeps it.
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="/estimate/"]')) {
      const href = link.getAttribute('href') ?? '';
      // `about` names a job without a tick box. It stays, with or without a list.
      link.setAttribute('href', ids.length || href.includes('about=') ? withJobs(href, ids) : '/estimate/');
    }
    setText('[data-count]', summary.count);
    setText('[data-time]', summary.time);
    setText('[data-visit]', summary.visit);
    setText('[data-other-jobs]', elsewhere.length ? `Also on your list: ${elsewhere.join(', ')}` : '');
    setText(
      '[data-picked-jobs]',
      ids.length
        ? `On your list: ${summary.labels.join(', ')}. ${summary.time}.`
        : 'Nothing on your list yet. You can also describe the job in your own words.',
    );
    // Other parts of the page that draw the list, such as the tape measure, listen for this.
    document.dispatchEvent(new CustomEvent('joblist', { detail: ids }));
  };

  const load = () => {
    const seen = (history.state as Record<string, unknown> | null)?.[SEEN] === true;
    ids = resolveJobs({ search: location.search, saved: store.read(), seen }, jobs) ?? [];
    // Marking replaces the history entry, so the list is saved after it.
    mark();
    store.write(saveJobs(ids));
    render();
  };

  const save = (next: string[]) => {
    ids = cleanJobIds(next, jobs);
    // The address follows the list, so a reload or a copied link shows the latest choices without any storage.
    mark(withJobs(location.href, ids));
    store.write(saveJobs(ids));
    render();
  };

  root.addEventListener('change', (event) => {
    const box = event.target as HTMLInputElement;
    if (box.name !== 'jobIds') return;
    save(box.checked ? [...ids, box.value] : ids.filter((id) => id !== box.value));
  });
  // Following an in-page link makes a new history entry; its address already holds the latest list.
  addEventListener('hashchange', () => {
    mark();
    store.write(saveJobs(ids));
  });
  // Browsers restore old ticks after scripts run, or bring back a whole frozen page.
  addEventListener('pageshow', (event) => (event.persisted ? load() : render()));

  for (const total of root.querySelectorAll<HTMLElement>('[data-total]')) total.classList.remove('invisible');
  // Ticks made before this script ran, noted by the small script in JobList.astro. Clicks only, so ticks a browser restores do not count.
  const early = boxes.filter((box) => box.dataset.early !== undefined).map((box) => ({ id: box.value, on: box.dataset.early === 'true' }));
  load();
  if (early.length) {
    const off = new Set(early.filter(({ on }) => !on).map(({ id }) => id));
    save([...ids, ...early.filter(({ on }) => on).map(({ id }) => id)].filter((id) => !off.has(id)));
  }
}
