import type { ImageMetadata } from 'astro';
import cabinet from '../assets/photos/repair-cabinet.jpg';
import door from '../assets/photos/repair-door.jpg';
import drywall from '../assets/photos/repair-drywall.jpg';
import fan from '../assets/photos/repair-fan.jpg';
import faucet from '../assets/photos/repair-faucet.jpg';
import garageDoor from '../assets/photos/repair-garage-door.jpg';
import gate from '../assets/photos/repair-gate.jpg';
import gutter from '../assets/photos/repair-gutter.jpg';
import shelf from '../assets/photos/repair-shelf.jpg';
import slidingWindow from '../assets/photos/repair-sliding-window.jpg';

/** `at` is where the damage is in the photo, and `zoom` how far small frames move in on it. */
export type Repair = { src: ImageMetadata; alt: string; note: string; at: string; zoom: number };

export const focusStyle = ({ at, zoom }: Repair) => `--at:${at};--zoom:${zoom}`;

/** The example photo for each repair on the home page, by job id. All ten are illustrations made with AI. */
export const repairs: Record<string, Repair> = {
  gutter: {
    src: gutter,
    alt: 'White gutter hanging loose below a shingle roof',
    note: 'Pulled away from the roof, so rain runs down the wall.',
    at: '50% 42%',
    zoom: 1.3,
  },
  fan: {
    src: fan,
    alt: 'Ceiling fan with five wooden blades above a bed',
    note: 'No spin, no light, or a wobble. We check the switch first.',
    at: '50% 38%',
    zoom: 1.1,
  },
  faucet: {
    src: faucet,
    alt: 'Water dripping from a brushed steel kitchen faucet',
    note: 'A steady drip is usually a worn washer or cartridge.',
    at: '55% 55%',
    zoom: 1.2,
  },
  drywall: {
    src: drywall,
    alt: 'Small round hole in a gray wall above the baseboard',
    note: 'Patched, sanded flat and painted to match.',
    at: '49% 47%',
    zoom: 2.1,
  },
  shelf: {
    src: shelf,
    alt: 'Wooden shelf sloping down to the right with two books on it',
    note: 'Refixed to the stud and set level.',
    at: '50% 46%',
    zoom: 1.1,
  },
  cabinet: {
    src: cabinet,
    alt: 'Open cabinet door on a steel hinge beside white bowls',
    note: 'A loose hinge or stripped screws. The door usually stays.',
    at: '57% 56%',
    zoom: 1.4,
  },
  door: {
    src: door,
    alt: 'Brown panel door with worn paint along its edge',
    note: 'It rubs at the worn edge. We reset the hinges first.',
    at: '80% 62%',
    zoom: 1.3,
  },
  gate: {
    src: gate,
    alt: 'Wooden garden gate leaning away from its latch',
    note: 'Hinges and post first, then the latch.',
    at: '60% 40%',
    zoom: 1.05,
  },
  'sliding-window': {
    src: slidingWindow,
    alt: 'Sliding window lifted off its track, with the roller showing',
    note: 'Rollers, track or frame. We look first, then price it.',
    at: '61% 66%',
    zoom: 1.5,
  },
  'garage-door': {
    src: garageDoor,
    alt: 'Garage door roller sitting beside a curved metal track',
    note: 'Rollers, hinges and track. Springs need a specialist.',
    at: '55% 48%',
    zoom: 1.4,
  },
};
