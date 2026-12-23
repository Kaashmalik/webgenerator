import type { ImageMetadata } from 'astro';
import cabinetHingeAfter from '../assets/photos/gallery-cabinet-hinge-after.jpg';
import cabinetHingeBefore from '../assets/photos/gallery-cabinet-hinge-before.jpg';
import ceilingFanAfter from '../assets/photos/gallery-ceiling-fan-after.jpg';
import ceilingFanBefore from '../assets/photos/gallery-ceiling-fan-before.jpg';
import drywallAfter from '../assets/photos/gallery-drywall-after.jpg';
import drywallBefore from '../assets/photos/gallery-drywall-before.jpg';
import faucetAfter from '../assets/photos/gallery-faucet-after.jpg';
import faucetBefore from '../assets/photos/gallery-faucet-before.jpg';
import garageDoorAfter from '../assets/photos/gallery-garage-door-after.jpg';
import garageDoorBefore from '../assets/photos/gallery-garage-door-before.jpg';
import gateAfter from '../assets/photos/gallery-gate-after.jpg';
import gateBefore from '../assets/photos/gallery-gate-before.jpg';
import gutterAfter from '../assets/photos/gallery-gutter-after.jpg';
import gutterBefore from '../assets/photos/gallery-gutter-before.jpg';
import interiorDoorAfter from '../assets/photos/gallery-interior-door-after.jpg';
import interiorDoorBefore from '../assets/photos/gallery-interior-door-before.jpg';
import pressureWashingAfter from '../assets/photos/gallery-pressure-washing-after.jpg';
import pressureWashingBefore from '../assets/photos/gallery-pressure-washing-before.jpg';
import shelfAfter from '../assets/photos/gallery-shelf-after.jpg';
import shelfBefore from '../assets/photos/gallery-shelf-before.jpg';
import slidingWindowAfter from '../assets/photos/gallery-sliding-window-after.jpg';
import slidingWindowBefore from '../assets/photos/gallery-sliding-window-before.jpg';

type Side = { src: ImageMetadata; alt: string };
export type Project = {
  id: string;
  /** The job whose sample time is shown. Left out when there is no time to give. */
  job?: string;
  title: string;
  before: string;
  after: string;
  photos: { before: Side; after: Side };
  /** For a photo wider than the square frame: the part to keep. */
  at?: string;
};

/** Matched before and after pairs. All are illustrations, as the Terms page says. */
export const projects: Project[] = [
  {
    id: 'gate',
    job: 'gate',
    title: 'The gate that leaned',
    before: 'It drags on the path and will not latch.',
    after: 'Hinges reset, post firm, latch closes.',
    photos: {
      before: { src: gateBefore, alt: 'Wooden garden gate leaning in its frame, with a wide gap at the post and the latch out of line' },
      after: { src: gateAfter, alt: 'The same gate hanging level, with an even gap and the latch lined up with its catch' },
    },
  },
  {
    id: 'gutter',
    job: 'gutter',
    title: 'The gutter that dropped',
    before: 'One bracket let go, so rain runs down the wall.',
    after: 'New bracket, back at the right slope.',
    photos: {
      before: { src: gutterBefore, alt: 'White gutter sagging at the corner of a shingle roof, with a dark gap behind it' },
      after: { src: gutterAfter, alt: 'The same roof corner with the gutter straight and tight against the edge' },
    },
    at: '15% 50%',
  },
  {
    id: 'drywall',
    job: 'drywall',
    title: 'The hole behind the sofa',
    before: 'A chair went through the drywall.',
    after: 'Patched, sanded and painted to match.',
    photos: {
      before: { src: drywallBefore, alt: 'Cream wall beside a gray sofa, with a jagged hole in the drywall' },
      after: { src: drywallAfter, alt: 'The same wall beside the sofa, smooth and evenly painted with no hole' },
    },
  },
  {
    id: 'interior-door',
    job: 'door',
    title: 'The door that stuck',
    before: 'It catches on the floor every time.',
    after: 'Hinge packed, edge planed, closes quietly.',
    photos: {
      before: { src: interiorDoorBefore, alt: 'Oak door sitting crooked in its white frame, with a dark gap along the top and scuffs at the bottom' },
      after: { src: interiorDoorAfter, alt: 'The same oak door sitting square in its frame, with an even gap and no scuffs' },
    },
  },
  {
    id: 'shelf',
    job: 'shelf',
    title: 'The shelf that slid',
    before: 'One anchor pulled out of the wall.',
    after: 'Fixed to the stud and level.',
    photos: {
      before: { src: shelfBefore, alt: 'Wooden shelf sloping down to the right, with books, a plant and a vase on it' },
      after: { src: shelfAfter, alt: 'The same shelf sitting level, with the books, plant and vase in place' },
    },
  },
  {
    id: 'cabinet-hinge',
    job: 'cabinet',
    title: 'The cabinet door on one hinge',
    before: 'The top hinge screw has nothing to hold.',
    after: 'Hole filled, hinge refitted, door lines up.',
    photos: {
      before: { src: cabinetHingeBefore, alt: 'Cabinet hinge pulling away from the side panel, with torn wood behind its plate' },
      after: { src: cabinetHingeAfter, alt: 'The same hinge sitting flat and firm against a clean side panel' },
    },
  },
  {
    id: 'faucet',
    job: 'faucet',
    title: 'The drip at night',
    before: 'A worn washer, one drop at a time.',
    after: 'New cartridge, no drip.',
    photos: {
      before: { src: faucetBefore, alt: 'Steel kitchen faucet, turned off, with a drop of water falling from the spout' },
      after: { src: faucetAfter, alt: 'The same faucet, turned off, with a dry spout' },
    },
  },
  {
    id: 'ceiling-fan',
    job: 'fan',
    title: 'The fan that stopped',
    before: 'It hums but does not turn.',
    after: 'Swapped like for like, turning again.',
    photos: {
      before: { src: ceilingFanBefore, alt: 'Bedroom ceiling fan standing still, with all five wooden blades in sharp view' },
      after: { src: ceilingFanAfter, alt: 'The same ceiling fan spinning, with its blades blurred by the movement' },
    },
  },
  {
    id: 'pressure-washing',
    title: 'Driveway pressure washing',
    before: 'Dark grime across the concrete and green algae along the edge.',
    after: 'Washed back to clean, even concrete.',
    photos: {
      before: { src: pressureWashingBefore, alt: 'Concrete driveway stained dark, with green algae along the planted edge' },
      after: { src: pressureWashingAfter, alt: 'The same driveway washed to an even light gray, with the algae gone' },
    },
  },
  {
    id: 'sliding-window',
    title: 'The window that jumped its track',
    before: 'The roller popped out, so the panel hangs crooked and leaves a gap.',
    after: 'Track cleaned, roller back in place, closes evenly.',
    photos: {
      before: { src: slidingWindowBefore, alt: 'White sliding window with its right panel crooked, a dirty track and a loose roller on the sill' },
      after: { src: slidingWindowAfter, alt: 'The same window closed evenly in its frame, with a clean track' },
    },
  },
  {
    id: 'garage-door',
    title: 'The garage door that sat unevenly',
    before: 'Loose track screws let the rail bow and the door tilt.',
    after: 'Track screws and hinge tightened, door closes level.',
    photos: {
      before: { src: garageDoorBefore, alt: 'White garage door closing at a slant, with a bowed metal track beside its roller' },
      after: { src: garageDoorAfter, alt: 'The same garage door closed level, with its roller in a straight track' },
    },
  },
];
