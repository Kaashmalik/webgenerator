/** Dragging moves the line at once. `sweep` lets the CSS transition glide it, for moves the visitor did not drag. */
export function sweep(compare: HTMLElement, value: number): void {
  delete compare.dataset.drag;
  compare.style.setProperty('--split', `${value}%`);
  const slider = compare.querySelector<HTMLInputElement>('[data-split]');
  if (slider) slider.value = String(value);
}

for (const compare of document.querySelectorAll<HTMLElement>('[data-compare]')) {
  const slider = compare.querySelector<HTMLInputElement>('[data-split]')!;
  slider.hidden = false;
  slider.addEventListener('input', () => {
    compare.dataset.drag = '';
    compare.style.setProperty('--split', `${slider.value}%`);
  });
}
