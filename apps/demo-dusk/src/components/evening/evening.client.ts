import { DEFAULT_TIME, clockLabel, duskReducer, evening, sceneHint, type DuskEvent, type DuskState, type SceneId } from '@mtk/interactions';

const root = document.querySelector<HTMLElement>('[data-evening]');
const slider = root?.querySelector<HTMLInputElement>('#evening-time');
const clock = root?.querySelector<HTMLElement>('[data-clock]');
const hint = root?.querySelector<HTMLElement>('[data-hint]');

if (root && slider && clock && hint) {
  let state: DuskState = { time: DEFAULT_TIME, scene: 'warm' };
  // Reads from the slider and never writes to it: only the visitor moves the time.
  const update = (event: DuskEvent) => {
    state = duskReducer(state, event);
    const { dark, windows, lights } = evening(state.time);
    root.style.setProperty('--dark', String(dark));
    root.style.setProperty('--windows', String(windows));
    root.style.setProperty('--lights', String(lights));
    const label = clockLabel(state.time);
    clock.textContent = label;
    slider.setAttribute('aria-valuetext', label);
    const message = event.type === 'scene' ? sceneHint(state) : '';
    if (hint.textContent !== message) hint.textContent = message;
  };
  slider.addEventListener('input', () => update({ type: 'time', time: slider.valueAsNumber }));
  root.addEventListener('change', (event) => {
    const input = event.target as HTMLInputElement;
    if (input.name === 'scene') update({ type: 'scene', scene: input.value as SceneId });
  });
  update({ type: 'time', time: slider.valueAsNumber });
  root.querySelector<HTMLElement>('[data-time]')!.hidden = false;
}
