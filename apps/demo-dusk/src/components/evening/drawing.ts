import type { Run } from '@mtk/interactions';

/** Positions on the 2200 x 1466 house photo. A different photo needs only this file changed. */
export const PHOTO = { width: 2200, height: 1466 } as const;

export const runs: readonly Run[] = [
  { x1: 925, x2: 1578, y: 631, gap: 27, drop: 250 },
  { x1: 278, x2: 660, y: 840, gap: 27, drop: 190 },
  { x1: 888, x2: 1346, y: 862, gap: 26, drop: 0 },
];

export const pathLights = [
  { x: 1030, y: 1185, r: 46 },
  { x: 1218, y: 1185, r: 46 },
  { x: 1012, y: 1265, r: 58 },
  { x: 1238, y: 1262, r: 58 },
  { x: 985, y: 1362, r: 74 },
  { x: 1268, y: 1366, r: 74 },
] as const;

/** Windows and porch that stay lit while the sky gets dark. */
const windows = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2200 1466" preserveAspectRatio="xMidYMid slice"><filter id="e"><feGaussianBlur stdDeviation="14"/></filter><g fill="#fff" filter="url(#e)"><path d="M890 860H1345V1130H890Z"/><rect x="848" y="650" width="46" height="100"/><rect x="1092" y="648" width="66" height="106"/><rect x="1354" y="650" width="64" height="106"/><rect x="830" y="892" width="66" height="104"/><rect x="1350" y="890" width="66" height="104"/><rect x="434" y="876" width="60" height="90"/><path d="M1040 1130H1200L1230 1300H1010Z" opacity=".35"/></g></svg>`;
export const windowMask = `url("data:image/svg+xml,${encodeURIComponent(windows)}")`;
