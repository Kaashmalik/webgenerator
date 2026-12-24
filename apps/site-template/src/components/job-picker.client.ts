import { estimateAddress, readDiagnosis, type UnitFaults } from '../diagnosis.ts';

// The address holds the picked faults, so reload, Back and a shared link all show the latest choice.
const picker = document.querySelector<HTMLElement>('[data-job-picker]');
const list = picker?.querySelector<HTMLElement>('#job-list');
const change = picker?.querySelector<HTMLButtonElement>('[data-change]');
const lines = picker?.querySelector<HTMLElement>('[data-picked-list]');
const said = picker?.querySelector<HTMLElement>('[data-picked-said]');
const none = picker?.querySelector<HTMLElement>('[data-picked-none]');
if (picker && list && change && lines && none && said) {
  const units = JSON.parse(picker.dataset.units ?? '[]') as UnitFaults[];
  const boxes = [...list.querySelectorAll<HTMLInputElement>('input[name=jobIds]')];
  const ticked = () => boxes.filter((box) => box.checked);

  const fold = (open: boolean) => {
    list.hidden = !open;
    change.setAttribute('aria-expanded', String(open));
    change.firstChild!.textContent = open ? 'Done' : 'Change';
    if (open) for (const box of ticked()) box.closest('details')!.open = true;
  };
  /** One symptom in the summary, with its own way out. */
  const line = (box: HTMLInputElement) => {
    const item = Object.assign(document.createElement('li'), { className: 'flex items-center justify-between gap-x-4 text-xl leading-snug sm:justify-start' });
    item.dataset.job = box.dataset.job;
    const remove = Object.assign(document.createElement('button'), {
      type: 'button',
      className: 'text-link min-w-11 cursor-pointer text-base',
      textContent: 'Remove',
    });
    remove.setAttribute('aria-label', `Remove ${box.dataset.label}`);
    remove.addEventListener('click', () => {
      const at = ticked().indexOf(box);
      box.checked = false;
      box.dispatchEvent(new Event('change', { bubbles: true }));
      said.textContent = `Removed: ${box.dataset.job}`;
      // The button is gone, so the focus moves to the next one, or to the appliance to pick again.
      const left = lines.querySelectorAll('button');
      (left[Math.min(at, left.length - 1)] ?? box.closest('details')?.querySelector('summary'))?.focus();
    });
    item.append(Object.assign(document.createElement('span'), { textContent: box.dataset.label ?? '' }), remove);
    return item;
  };
  const summarize = () => {
    const picked = ticked();
    const groups = [...list.querySelectorAll<HTMLElement>('[data-unit]')].filter((unit) => picked.some((box) => unit.contains(box)));
    lines.replaceChildren(
      ...groups.map((unit) => {
        const group = document.createElement('div');
        group.dataset.group = unit.dataset.unit;
        const items = document.createElement('ul');
        items.append(...picked.filter((box) => unit.contains(box)).map(line));
        group.append(Object.assign(document.createElement('p'), { className: 'heading-sm', textContent: unit.dataset.name ?? '' }), items);
        return group;
      }),
    );
    lines.hidden = picked.length === 0;
    none.hidden = picked.length > 0;
    // Without a fault there is nothing to fold away, so the list must stay reachable.
    change.hidden = picked.length === 0;
    if (picked.length === 0) fold(true);
  };
  const read = () => {
    const { unit, faults } = readDiagnosis(location.search, units);
    for (const box of boxes) box.checked = faults.includes(box.value);
    if (unit) list.querySelector<HTMLDetailsElement>(`[data-unit="${unit}"]`)!.open = true;
    summarize();
  };

  list.addEventListener('change', () => {
    history.replaceState(
      history.state,
      '',
      estimateAddress(
        location.href,
        ticked().map((box) => box.value),
      ),
    );
    summarize();
    // A preview made before this change no longer matches.
    const form = picker.closest('form');
    const preview = form?.querySelector<HTMLElement>('[data-preview]');
    if (preview && !preview.hidden) {
      preview.hidden = true;
      form!.querySelector('[data-status]')!.textContent = '';
    }
  });
  change.addEventListener('click', () => fold(list.hidden));
  // Browsers may restore old ticks after scripts run.
  addEventListener('pageshow', read);
  read();
  fold(ticked().length === 0);
  picker.querySelector<HTMLElement>('[data-picked]')!.hidden = false;
}
