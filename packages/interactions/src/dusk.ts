/** Dusk logic: time of evening, light scenes and where each light sits. No DOM here. */
export type SceneId = 'warm' | 'july' | 'halloween' | 'christmas' | 'game';
export type Scene = { id: SceneId; label: string; colors: readonly [string, ...string[]] };

export const SCENES: readonly Scene[] = [
  { id: 'warm', label: 'Warm white', colors: ['#ffc27a'] },
  { id: 'july', label: 'Fourth of July', colors: ['#ff3b3b', '#ffffff', '#3d6bff'] },
  { id: 'halloween', label: 'Halloween', colors: ['#ff7a10', '#8b3dff'] },
  { id: 'christmas', label: 'Christmas', colors: ['#ff2f2f', '#1fd06a'] },
  { id: 'game', label: 'Game day', colors: ['#2f78ff', '#ffbe26'] },
];

/** Every scene has 1, 2 or 3 colors, so six repeating slots can show any of them. */
export const SLOTS = 6;
export const slotColors = (scene: Scene): string[] => Array.from({ length: SLOTS }, (_, i) => scene.colors[i % scene.colors.length] ?? scene.colors[0]);

/** The slider runs 0 to 100, from 7:40 PM to 10:50 PM. */
export const START_MINUTE = 19 * 60 + 40;
export const EVENING_MINUTES = 190;
export const DEFAULT_TIME = 58;
const LIGHTS_ON = 0.16;

const clamp = (value: number, max = 1) => Math.min(max, Math.max(0, value));

export function clockLabel(time: number): string {
  const minute = Math.round((START_MINUTE + (clamp(time, 100) / 100) * EVENING_MINUTES) / 5) * 5;
  return `${Math.floor(minute / 60) - 12}:${String(minute % 60).padStart(2, '0')} PM`;
}

/** How dark the sky is and how bright the lights are, each 0 to 1. */
export function evening(time: number) {
  const t = clamp(time, 100) / 100;
  return { dark: clamp(t * 1.25, 0.93), windows: clamp(t * 1.4), lights: clamp((t - LIGHTS_ON) * 2.6) };
}

export type DuskState = { time: number; scene: SceneId };
export type DuskEvent = { type: 'time'; time: number } | { type: 'scene'; scene: SceneId };

/** Color and time are separate choices: picking a color never moves the time. */
export function duskReducer(state: DuskState, event: DuskEvent): DuskState {
  return event.type === 'time' ? { ...state, time: clamp(event.time, 100) } : { ...state, scene: event.scene };
}

/** Says why a color is not visible yet, instead of moving the slider for the visitor. */
export function sceneHint(state: DuskState): string {
  return evening(state.time).lights < 0.25 ? 'The lights come on after sunset. Drag the time later to see this color.' : '';
}

export type Run = { x1: number; x2: number; y: number; gap: number; drop: number };
export type Led = { x: number; y: number; slot: number; drop: number };

export function layoutLeds(runs: readonly Run[]): Led[] {
  return runs.flatMap(({ x1, x2, y, gap, drop }) =>
    Array.from({ length: Math.floor((x2 - x1) / gap) + 1 }, (_, i) => ({ x: x1 + i * gap, y, slot: i % SLOTS, drop })),
  );
}
