import { quoteHref, type Picked, type UnitFaults } from '../diagnosis.ts';

// The checker works without this script. Here, one choice feeds every quote button on the page, one symptom's advice shows at a time,
// and a tap brings its result into view. Which advice is on show (`view`) is never the same thing as which symptoms are ticked.
type Saved = Picked & { view: string | null };

const finder = document.querySelector<HTMLElement>('.finder');
if (finder) {
  const units = JSON.parse(finder.dataset.units ?? '[]') as UnitFaults[];
  const base = finder.dataset.quote ?? '';
  const links = [...document.querySelectorAll<HTMLAnchorElement>('a[href]')].filter(
    (link) => link.getAttribute('href') === base || link.dataset.quoteLink !== undefined,
  );
  const said = finder.querySelector<HTMLElement>('[data-said]');
  const unitBoxes = [...finder.querySelectorAll<HTMLInputElement>('input[name=unit]')];
  const faultBoxes = [...finder.querySelectorAll<HTMLInputElement>('.fault input')];
  let view: string | null = null;

  const picked = (): Picked => {
    const unit = unitBoxes.find((box) => box.checked)?.value ?? null;
    const own = units.find(({ id }) => id === unit)?.faults ?? [];
    return { unit, faults: faultBoxes.filter((box) => box.checked && own.includes(box.value)).map((box) => box.value) };
  };
  const answer = (id: string) => finder.querySelector<HTMLElement>(`#answer-${id}`)!;
  const nameOf = (id: string) => answer(id).dataset.name ?? '';
  const save = () => history.replaceState({ ...(history.state as object | null), picked: { ...picked(), view } }, '');

  const show = () => {
    const now = picked();
    for (const link of links) link.setAttribute('href', quoteHref(base, now, units));
    const { unit, faults } = now;
    if (!view || !faults.includes(view)) view = faults[0] ?? null;
    if (!unit) return;
    const panel = finder.querySelector<HTMLElement>(`#panel-${unit}`)!;
    const many = faults.length > 1;
    const views = panel.querySelector<HTMLElement>('[data-views]')!;
    const list = views.querySelector<HTMLElement>('[role=tablist]')!;
    views.hidden = !many;
    views.querySelector('p')!.textContent = `${faults.length} symptoms. Show checks for:`;
    // Rebuilt only when the symptoms change, so moving between tabs keeps the focus.
    if (list.dataset.of !== faults.join()) {
      list.dataset.of = faults.join();
      list.replaceChildren(
        ...(many ? faults : []).map((id) => {
          const tab = Object.assign(document.createElement('button'), { type: 'button', id: `view-${id}`, textContent: nameOf(id) });
          tab.setAttribute('role', 'tab');
          tab.setAttribute('aria-controls', `answer-${id}`);
          tab.dataset.view = id;
          return tab;
        }),
      );
    }
    for (const tab of list.querySelectorAll<HTMLElement>('[role=tab]')) {
      const on = tab.dataset.view === view;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    }
    for (const el of panel.querySelectorAll<HTMLElement>('.answer')) {
      const id = el.id.replace('answer-', '');
      el.toggleAttribute('data-off', id !== view);
      if (many && faults.includes(id)) {
        el.setAttribute('role', 'tabpanel');
        el.setAttribute('aria-labelledby', `view-${id}`);
      } else {
        el.removeAttribute('role');
        el.removeAttribute('aria-labelledby');
      }
    }
  };
  const read = (id: string) => {
    view = id;
    show();
    save();
  };

  finder.addEventListener('change', (event) => {
    const box = event.target as HTMLInputElement;
    if (box.name === 'unit') for (const other of faultBoxes) other.checked = false;
    else if (box.checked) view = box.value;
    show();
    // Back and reload find the choice here when the browser did not keep the page itself.
    save();
    if (said && box.name !== 'unit') said.textContent = view ? `Showing checks for: ${nameOf(view)}` : 'No symptom selected.';
  });
  finder.addEventListener('keydown', (event) => {
    const tab = (event.target as HTMLElement).closest<HTMLElement>('[role=tab]');
    if (!tab) return;
    const all = [...tab.parentElement!.querySelectorAll<HTMLElement>('[role=tab]')];
    const at = all.indexOf(tab);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: all.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = all[(to + all.length) % all.length]!;
    read(next.dataset.view!);
    next.focus();
  });

  /** Scrolls just enough to show the first check, and never so far that the symptoms leave the screen: there may be more to tick. */
  const showAdvice = (panel: HTMLElement) => {
    const bar = document.querySelector<HTMLElement>('[data-mobile-bar]')?.offsetHeight ?? 0;
    const first = [...panel.querySelectorAll('.answer li')].find((el) => el.checkVisibility());
    if (!first) return;
    const symptoms = panel.querySelector('fieldset')!.getBoundingClientRect().top;
    const by = Math.min(first.getBoundingClientRect().bottom + 12 - (innerHeight - bar), symptoms - 8);
    if (by > 0) scrollBy({ top: by });
  };

  // Only a click or tap scrolls. It lands on the label first, and the browser then passes it on to the button inside.
  // Arrow keys, the space bar and screen readers act on that button directly, so for them the page stays still.
  let tapped = false;
  finder.addEventListener('click', (event) => {
    const box = event.target as HTMLElement;
    if (!(box instanceof HTMLInputElement)) {
      const tab = box.closest<HTMLElement>('[role=tab]');
      if (tab) read(tab.dataset.view!);
      tapped = box.closest('label') !== null;
      return;
    }
    // A press on the box itself counts too. `detail` is 0 for the clicks that keys cause.
    if ((tapped || event.detail > 0) && box.checked) {
      if (box.name === 'unit') finder.querySelector(`#panel-${box.value} fieldset`)?.scrollIntoView({ block: 'nearest' });
      // After the change event, so the advice is there to measure.
      else requestAnimationFrame(() => showAdvice(box.closest<HTMLElement>('.panel')!));
    }
    tapped = false;
  });

  // The large photos sit in hidden panels, so the browser would only fetch them after the pick. Reaching a card fetches its own early.
  // Wide screens only: a phone never shows them.
  const wide = matchMedia('(width >= 64rem)');
  const fetchPhotos = (event: Event) => {
    const unit = (event.target as HTMLElement).closest<HTMLElement>('.pick')?.dataset.unit;
    if (!unit || !wide.matches) return;
    for (const photo of finder.querySelectorAll<HTMLImageElement>(`#panel-${unit} img`)) photo.loading = 'eager';
  };
  finder.addEventListener('pointerover', fetchPhotos);
  finder.addEventListener('focusin', fetchPhotos);

  const saved = (history.state as { picked?: Partial<Saved> } | null)?.picked;
  if (saved && !unitBoxes.some((box) => box.checked)) {
    for (const box of unitBoxes) box.checked = box.value === saved.unit;
    for (const box of faultBoxes) box.checked = saved.faults?.includes(box.value) ?? false;
    view = saved.view ?? null;
  }
  show();
  // Browsers may restore choices after scripts run.
  addEventListener('pageshow', show);
}
