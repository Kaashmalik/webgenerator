import type { ImageMetadata } from 'astro';
import armchair from './assets/photos/armchair-and-side-table.jpg';
import carpentersImage from './assets/photos/carpenters-miter-saw.jpg';
import ladder from './assets/photos/exterior-wall-ladder.jpg';
import gutter from './assets/photos/gallery-gutter-after.jpg';
import garageHouse from './assets/photos/garage-doors-modern-house.jpg';
import door from './assets/photos/gallery-interior-door-after.jpg';
import shelf from './assets/photos/gallery-shelf-after.jpg';
import hammerImage from './assets/photos/hanging-picture-hammer.jpg';
import garageDoor from './assets/photos/repair-garage-door.jpg';
import slidingWindow from './assets/photos/repair-sliding-window.jpg';
import trap from './assets/photos/under-sink-trap-repair.jpg';
import workshopImage from './assets/photos/workshop-measuring-board.jpg';

/** `at` is the part of the photo a crop must keep. The words on a card cover its lower part, so there it aims high. */
export type CroppedPhoto = { src: ImageMetadata; alt: string; at?: string };
type ServicePhotos = {
  card: CroppedPhoto;
  /** The large photo on the service's own page, when the card photo does not suit it. */
  main?: CroppedPhoto;
  /** Smaller photos beside the list of work, each named after what it shows. */
  more?: (CroppedPhoto & { label: string })[];
};

const painter = { src: ladder, alt: 'Worker on a stepladder painting trim on an outside wall' };

/** The Terms page says which of these were made with AI, and that none shows finished work. */
export const servicePhotos: Record<string, ServicePhotos> = {
  'drywall-and-painting': { card: painter },
  doors: {
    // True size 349 pixels, so it is used on the card and in the small row only.
    card: { src: slidingWindow, alt: 'Sliding window lifted off its track, with the roller showing', at: '50% 95%' },
    main: { src: door, alt: 'Oak door sitting square in its white frame, with an even gap all round', at: '50% 4%' },
    more: [
      { src: slidingWindow, alt: 'Sliding window lifted off its track, with the roller showing', at: '50% 95%', label: 'Sliding windows' },
      { src: garageDoor, alt: 'Garage door roller sitting beside a curved metal track', label: 'Garage doors' },
    ],
  },
  'mounting-and-shelves': {
    card: { src: shelf, alt: 'Level wooden shelf holding books, a trailing plant and a vase', at: '50% 70%' },
  },
  'furniture-assembly': { card: { src: armchair, alt: 'Yellow armchair beside a wooden side table' } },
  'gutters-and-outside': {
    card: { src: gutter, alt: 'Straight white gutter fixed along the edge of a shingle roof', at: '30% 50%' },
  },
  'garage-doors': {
    card: { src: garageHouse, alt: 'White house with two dark-framed garage doors, both closed', at: '40% 85%' },
    more: [{ src: garageDoor, alt: 'Garage door roller sitting beside a curved metal track', label: 'Rollers and track' }],
  },
  'general-repairs': { card: { src: trap, alt: 'Worker in safety glasses tightening the white pipe under a kitchen sink' } },
};

export const carpenters = { src: carpentersImage, alt: 'Two carpenters cutting trim with a miter saw in a bright room' };
export const hammer = { src: hammerImage, alt: 'Hand holding a nail and a hammer against a wall' };
export const workshop = { src: workshopImage, alt: 'Measuring a wooden board in a workshop' };
/** The "On the job" photos in the project gallery. */
export const onTheJob = [carpenters, hammer, workshop, painter];
