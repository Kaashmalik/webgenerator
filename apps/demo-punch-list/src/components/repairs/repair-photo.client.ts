/** Swaps the example photo. It never reads or changes the checkboxes, so looking at a repair cannot add it to the list. */
const section = document.querySelector<HTMLElement>('[data-punch-list]');
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-view]')];
const figures = [...document.querySelectorAll<HTMLElement>('[data-repair]')];
// Start the downloads when the visitor first reaches for any photo button, so each one is ready on its click.
const loadAll = () => {
  for (const photo of document.querySelectorAll<HTMLImageElement>('[data-repair] img')) photo.loading = 'eager';
};
for (const button of buttons) {
  button.disabled = false;
  button.addEventListener('pointerenter', loadAll, { once: true });
  button.addEventListener('focus', loadAll, { once: true });
  button.addEventListener('click', () => {
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    for (const figure of figures) figure.hidden = figure.dataset.repair !== button.dataset.view;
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
