import { cleanJobIds, resolveJobs, withJobs, type JobLike } from '@mtk/interactions';

// A service page links here with its job already chosen. The address follows every change, so reload, Back and a
// shared link all show the latest choice, and nothing needs browser storage.
const list = document.querySelector<HTMLElement>('[data-address-list]');
const jobs = JSON.parse(list?.dataset.jobs ?? '[]') as JobLike[];
if (list && jobs.length) {
  const boxes = [...list.querySelectorAll<HTMLInputElement>('input[name=jobIds]')];
  const show = () => {
    const ids = resolveJobs({ search: location.search, saved: null, seen: false }, jobs) ?? [];
    for (const box of boxes) box.checked = ids.includes(box.value);
  };
  list.addEventListener('change', () => {
    const ids = cleanJobIds(
      boxes.filter((box) => box.checked).map((box) => box.value),
      jobs,
    );
    history.replaceState(history.state, '', withJobs(location.href, ids));
  });
  // Browsers may restore old ticks after scripts run.
  addEventListener('pageshow', show);
  show();
}
