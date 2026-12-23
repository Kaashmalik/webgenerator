import { sweep } from './compare.client.ts';

/** Shows the example photo for a repair. Looking never changes the checkboxes. Ticking one shows its photo and repairs it. */
const section = document.querySelector<HTMLElement>('[data-punch-list]');
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-view]')];
const figures = [...document.querySelectorAll<HTMLElement>('[data-repair]')];
// Start the downloads when the visitor first reaches for any photo button, so each one is ready on its click.
const loadAll = () => {
  for (const photo of document.querySelectorAll<HTMLImageElement>('[data-repair] img')) photo.loading = 'eager';
};
const show = (id: string | undefined) => {
  for (const other of buttons) other.setAttribute('aria-pressed', String(other.dataset.view === id));
  for (const figure of figures) figure.hidden = figure.dataset.repair !== id;
  return figures.find((figure) => figure.dataset.repair === id)?.querySelector<HTMLElement>('[data-compare]');
};
section?.addEventListener('change', (event) => {
  const box = event.target as HTMLInputElement;
  if (box.name !== 'jobIds' || !box.checked) return;
  loadAll();
  const compare = show(box.value);
  if (!compare) return;
  // Start on the damage, give the browser one frame to draw it, then let the repair sweep across.
  compare.dataset.drag = '';
  compare.style.setProperty('--split', '100%');
  requestAnimationFrame(() => requestAnimationFrame(() => sweep(compare, 6)));
});
for (const button of buttons) {
  button.disabled = false;
  button.addEventListener('pointerenter', loadAll, { once: true });
  button.addEventListener('focus', loadAll, { once: true });
  button.addEventListener('click', () => {
    const compare = show(button.dataset.view);
    if (compare) sweep(compare, 50);
  });
}

// On phones the list has its own bottom bar with Call and the quote button. The site's bar steps aside while it shows.
const reach = document.querySelector('[data-list-reach]');
const siteBar = document.querySelector<HTMLElement>('[data-mobile-bar]');
if (section && reach && siteBar) {
  section.dataset.ready = '';
  const ownBar = matchMedia('(width < 64rem) and (height >= 36rem)');
  let onScreen = false;
  const update = () => (siteBar.inert = onScreen && ownBar.matches);
  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry!.isIntersecting;
      update();
    },
    { rootMargin: '-99% 0px 0px 0px' },
  ).observe(reach);
  ownBar.addEventListener('change', update);
}
