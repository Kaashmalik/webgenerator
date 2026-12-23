import type { ImageMetadata } from 'astro';
import cabinet from '../assets/photos/repair-cabinet.jpg';
import door from '../assets/photos/repair-door.jpg';
import drywall from '../assets/photos/repair-drywall.jpg';
import fan from '../assets/photos/repair-fan.jpg';
import faucet from '../assets/photos/repair-faucet.jpg';
import garageDoor from '../assets/photos/gallery-garage-door-before.jpg';
import gate from '../assets/photos/repair-gate.jpg';
import gutter from '../assets/photos/repair-gutter.jpg';
import shelf from '../assets/photos/repair-shelf.jpg';
import slidingWindow from '../assets/photos/gallery-sliding-window-before.jpg';

/** `at` is where the damage is in the photo, and `zoom` how far small frames move in on it. */
export type Repair = {
  src: ImageMetadata;
  alt: string;
  note: string;
  at: string;
  zoom: number;
  /** The matching before and after pair in content/projects.ts, and the part of it a wide crop must keep. */
  pair: string;
  pairAt: string;
};

export const focusStyle = ({ at, zoom }: Repair) => `--at:${at};--zoom:${zoom}`;

/** The example photo for each repair on the home page, by job id. All ten are illustrations. */
export const repairs: Record<string, Repair> = {
  gutter: {
    src: gutter,
    alt: 'White gutter hanging loose below a shingle roof',
    note: 'Pulled away from the roof, so rain runs down the wall.',
    at: '50% 42%',
    zoom: 1.3,
    pair: 'gutter',
    pairAt: '20% 45%',
  },
  fan: {
    src: fan,
    alt: 'Ceiling fan with five wooden blades above a bed',
    note: 'No spin, no light, or a wobble. We check the switch first.',
    at: '50% 38%',
    zoom: 1.1,
    pair: 'ceiling-fan',
    pairAt: '50% 12%',
  },
  faucet: {
    src: faucet,
    alt: 'Water dripping from a brushed steel kitchen faucet',
    note: 'A steady drip is usually a worn washer or cartridge.',
    at: '55% 55%',
    zoom: 1.2,
    pair: 'faucet',
    pairAt: '50% 34%',
  },
  drywall: {
    src: drywall,
    alt: 'Small round hole in a gray wall above the baseboard',
    note: 'Patched, sanded flat and painted to match.',
    at: '49% 47%',
    zoom: 2.1,
    pair: 'drywall',
    pairAt: '60% 26%',
  },
  shelf: {
    src: shelf,
    alt: 'Wooden shelf sloping down to the right with two books on it',
    note: 'Refixed to the stud and set level.',
    at: '50% 46%',
    zoom: 1.1,
    pair: 'shelf',
    pairAt: '50% 48%',
  },
  cabinet: {
    src: cabinet,
    alt: 'Open cabinet door on a steel hinge beside white bowls',
    note: 'A loose hinge or stripped screws. The door usually stays.',
    at: '57% 56%',
    zoom: 1.4,
    pair: 'cabinet-hinge',
    pairAt: '40% 54%',
  },
  door: {
    src: door,
    alt: 'Brown panel door with worn paint along its edge',
    note: 'It rubs at the worn edge. We reset the hinges first.',
    at: '80% 62%',
    zoom: 1.3,
    pair: 'interior-door',
    pairAt: '60% 0%',
  },
  gate: {
    src: gate,
    alt: 'Wooden garden gate leaning away from its latch',
    note: 'Hinges and post first, then the latch.',
    at: '60% 40%',
    zoom: 1.05,
    pair: 'gate',
    pairAt: '50% 14%',
  },
  'sliding-window': {
    src: slidingWindow,
    alt: 'White sliding window with its right panel crooked and a loose roller on the sill',
    note: 'Rollers, track or frame. We look first, then price it.',
    at: '82% 72%',
    zoom: 1.7,
    pair: 'sliding-window',
    pairAt: '50% 40%',
  },
  'garage-door': {
    src: garageDoor,
    alt: 'White garage door closing at a slant beside a bowed metal track',
    note: 'Rollers, hinges and track. Springs need a specialist.',
    at: '82% 66%',
    zoom: 1.8,
    pair: 'garage-door',
    pairAt: '50% 70%',
  },
};
