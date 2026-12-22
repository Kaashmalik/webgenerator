import { SCENES, slotColors } from '@mtk/interactions';

/** CSS that recolors every light inside `scope` when one of its color buttons is chosen. No script needed. */
export const sceneRules = (scope: string, name: string): string =>
  SCENES.map((scene) => {
    const colors = slotColors(scene).map((color, slot) => `--slot-${slot}:${color}`);
    const bulb = scene.id === 'warm' ? '--bulb:#fff1da' : '--bulb:initial';
    const on = `${scope}:has(#${name}-${scene.id}:checked)`;
    return `${on}{${[...colors, bulb].join(';')}}${on} [data-scene-name=${scene.id}]{display:inline}`;
  }).join('');

export const swatch = (colors: readonly string[]): string =>
  colors.length === 1
    ? '#ffd9a0'
    : `conic-gradient(${colors.map((color, i) => `${color} ${(i * 100) / colors.length}% ${((i + 1) * 100) / colors.length}%`).join(',')})`;
