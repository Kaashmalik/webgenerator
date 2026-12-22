import { describe, expect, it } from 'vitest';
import {
  SCENES,
  clockLabel,
  cleanJobIds,
  duskReducer,
  evening,
  layoutLeds,
  resolveJobs,
  jobStore,
  saveJobs,
  sceneHint,
  slotColors,
  summarize,
  visitLength,
  withJobs,
  type DuskState,
  type Tab,
} from './index.ts';

const jobs = [
  { id: 'gutter', label: 'Sagging gutter', minutes: 60 },
  { id: 'faucet', label: 'Dripping faucet', minutes: 45 },
  { id: 'shelf', label: 'Crooked shelf', minutes: 30 },
];

describe('punch list', () => {
  it('adds up the picked jobs', () => {
    expect(summarize(['faucet', 'shelf'], jobs)).toEqual({
      labels: ['Dripping faucet', 'Crooked shelf'],
      minutes: 75,
      toAssess: 0,
      count: '2 jobs',
      time: 'About 1 hr 15 min',
      visit: 'Fits in a half-day visit',
    });
    expect(summarize(['gutter'], jobs)).toMatchObject({ count: '1 job', time: 'About 1 hr' });
    const more = [...jobs, { id: 'garage-door', label: 'Garage door repair' }];
    expect(summarize(['faucet', 'garage-door'], more)).toMatchObject({ count: '2 jobs', minutes: 45, toAssess: 1, time: 'About 45 min, plus 1 to assess' });
    expect(summarize(['garage-door'], more)).toMatchObject({ count: '1 job', minutes: 0, time: 'Assessment required' });
    expect(summarize([], jobs)).toMatchObject({ count: 'Nothing yet' });
  });
  it('says which visit the timed jobs fit in', () => {
    expect(visitLength(0)).toBe('');
    expect(visitLength(240)).toBe('Fits in a half-day visit');
    expect(visitLength(241)).toBe('Fits in a full-day visit');
    expect(visitLength(480)).toBe('Fits in a full-day visit');
    expect(visitLength(481)).toBe('More than a day: we suggest how to split it');
    // Jobs to assess add no time, so they never change the visit length.
    expect(summarize(['garage-door'], [{ id: 'garage-door', label: 'Garage door repair' }]).visit).toBe('');
  });
  it('drops unknown and repeated ids', () => {
    expect(cleanJobIds(['shelf', 'gutter', 'shelf', '<script>'], jobs)).toEqual(['gutter', 'shelf']);
  });
  it('lets a shared link seed the list once, then trusts the latest choices', () => {
    const search = '?jobs=faucet,shelf';
    expect(resolveJobs({ search, saved: 'gutter', seen: false }, jobs)).toEqual(['faucet', 'shelf']);
    expect(resolveJobs({ search, saved: 'gutter', seen: true }, jobs)).toEqual(['gutter']);
    expect(resolveJobs({ search, saved: null, seen: true }, jobs)).toEqual(['faucet', 'shelf']);
  });
  it('tells an emptied list apart from a first visit', () => {
    expect(resolveJobs({ search: '?jobs=faucet', saved: saveJobs([]), seen: true }, jobs)).toEqual([]);
    expect(resolveJobs({ search: '?jobs=', saved: 'faucet', seen: false }, jobs)).toEqual([]);
    expect(resolveJobs({ search: '', saved: null, seen: false }, jobs)).toBeNull();
  });
  it('writes the list into an address without losing the rest', () => {
    expect(withJobs('/estimate/', ['faucet', 'shelf'])).toBe('/estimate/?jobs=faucet,shelf');
    expect(withJobs('/?utm_source=text&jobs=gutter#top', [])).toBe('/?utm_source=text&jobs=#top');
  });
  it('remembers the list in the tab when storage is blocked, without touching a foreign name', () => {
    const blocked = (name: string): Tab => ({
      name,
      get sessionStorage(): Storage {
        throw new Error('blocked');
      },
    });
    const tab = blocked('');
    expect(jobStore(tab).read()).toBeNull();
    jobStore(tab).write('');
    expect(jobStore(tab).read()).toBe('');
    jobStore(tab).write('faucet');
    expect(jobStore(tab).read()).toBe('faucet');
    const foreign = blocked('checkout');
    jobStore(foreign).write('faucet');
    expect(foreign.name).toBe('checkout');
  });
  it('finds the newest list in the tab history when storage is blocked and the name is taken', () => {
    const states: unknown[] = [{ other: 1 }, undefined, undefined];
    let at = 0;
    const entries = states.map((_, i) => ({ getState: () => states[i] }));
    const tab: Tab = {
      name: 'checkout',
      get sessionStorage(): Storage {
        throw new Error('blocked');
      },
      navigation: {
        entries: () => entries,
        get currentEntry() {
          return entries[at]!;
        },
        updateCurrentEntry: ({ state }) => void (states[at] = state),
      },
    };
    const store = jobStore(tab);
    expect(store.read()).toBeNull();
    store.write('faucet');
    at = 1;
    store.write('faucet,shelf');
    at = 0;
    expect(store.read()).toBe('faucet,shelf');
    store.write('');
    at = 1;
    expect(store.read()).toBe('');
    expect(states[0]).toMatchObject({ other: 1 });
    expect(tab.name).toBe('checkout');
  });
});

describe('dusk', () => {
  const state: DuskState = { time: 5, scene: 'warm' };
  it('never moves the time when a color is picked', () => {
    for (const scene of SCENES) expect(duskReducer(state, { type: 'scene', scene: scene.id })).toEqual({ time: 5, scene: scene.id });
  });
  it('never changes the color when the time moves, and stays in range', () => {
    expect(duskReducer({ time: 5, scene: 'july' }, { type: 'time', time: 140 })).toEqual({ time: 100, scene: 'july' });
  });
  it('explains a color that cannot be seen yet', () => {
    expect(sceneHint(state)).toMatch(/after sunset/);
    expect(sceneHint({ ...state, time: 58 })).toBe('');
  });
  it('runs from sunset to night', () => {
    expect([clockLabel(0), clockLabel(58), clockLabel(100)]).toEqual(['7:40 PM', '9:30 PM', '10:50 PM']);
    expect(evening(0)).toEqual({ dark: 0, windows: 0, lights: 0 });
    expect(evening(100)).toEqual({ dark: 0.93, windows: 1, lights: 1 });
  });
  it('fits every scene into the repeating slots', () => {
    for (const scene of SCENES) expect(6 % scene.colors.length).toBe(0);
    expect(slotColors(SCENES[1]!)).toEqual(['#ff3b3b', '#ffffff', '#3d6bff', '#ff3b3b', '#ffffff', '#3d6bff']);
  });
  it('spaces the lights along each run', () => {
    expect(layoutLeds([{ x1: 0, x2: 70, y: 9, gap: 10, drop: 5 }]).map((l) => [l.x, l.slot])).toEqual([
      [0, 0],
      [10, 1],
      [20, 2],
      [30, 3],
      [40, 4],
      [50, 5],
      [60, 0],
      [70, 1],
    ]);
  });
});
