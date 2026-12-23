import type { ImageMetadata } from 'astro';
import doorSealImage from './assets/photos/blog-door-seal.jpg';
import freezeImage from './assets/photos/blog-freeze-faucet.jpg';
import emptyRentalImage from './assets/photos/for-landlords.jpg';
import shopImage from './assets/photos/for-small-business.jpg';
import clearRoomImage from './assets/photos/guide-before-visit.jpg';
import costImage from './assets/photos/guide-cost.jpg';
import downspoutImage from './assets/photos/guide-downspout.jpg';
import licensedTradeImage from './assets/photos/guide-licensed-trade.jpg';
import tvHeightImage from './assets/photos/guide-tv-height.jpg';
import wallAnchorsImage from './assets/photos/guide-wall-anchors.jpg';
import waterShutoffImage from './assets/photos/guide-water-shutoff.jpg';
import childproofingImage from './assets/photos/job-childproofing.jpg';
import floorImage from './assets/photos/job-floor.jpg';
import petDoorImage from './assets/photos/job-pet-door.jpg';
import screenImage from './assets/photos/job-screen.jpg';
import stairsImage from './assets/photos/job-stairs.jpg';
import storageImage from './assets/photos/job-storage.jpg';
import tileImage from './assets/photos/job-tile.jpg';
import trimImage from './assets/photos/job-trim.jpg';
import handrailImage from './assets/photos/blog-handrail.jpg';
import stickingDoorImage from './assets/photos/blog-sticking-door.jpg';
import studFinderImage from './assets/photos/blog-stud-finder.jpg';
import toiletTankImage from './assets/photos/blog-toilet-tank.jpg';
import carpentersImage from './assets/photos/carpenters-miter-saw.jpg';
import caulkingImage from './assets/photos/caulking.jpg';
import hingeImage from './assets/photos/door-hinge.jpg';
import patchImage from './assets/photos/drywall-patch.jpg';
import furnitureImage from './assets/photos/furniture-assembly.jpg';
import faucetImage from './assets/photos/gallery-faucet-after.jpg';
import garageDoorImage from './assets/photos/gallery-garage-door-after.jpg';
import grabBarImage from './assets/photos/grab-bar.jpg';
import gutterImage from './assets/photos/gutter-work.jpg';
import autumnImage from './assets/photos/house-autumn.jpg';
import paintingImage from './assets/photos/interior-painting.jpg';
import shelfImage from './assets/photos/mounting-shelf.jpg';
import washingImage from './assets/photos/pressure-washing.jpg';
import bathroomImage from './assets/photos/room-bathroom.jpg';
import bedroomImage from './assets/photos/room-bedroom.jpg';
import garageImage from './assets/photos/room-garage.jpg';
import kitchenImage from './assets/photos/room-kitchen.jpg';
import livingRoomImage from './assets/photos/room-living-room.jpg';
import outsideImage from './assets/photos/room-outside.jpg';
import danielPortraitImage from './assets/photos/team-daniel-portrait.jpg';
import elenaPortraitImage from './assets/photos/team-elena-portrait.jpg';
import elenaWorkImage from './assets/photos/team-elena-work.jpg';
import marcusPortraitImage from './assets/photos/team-marcus-portrait.jpg';
import marcusWorkImage from './assets/photos/team-marcus-work.jpg';
import mayaPortraitImage from './assets/photos/team-maya-portrait.jpg';
import mayaWorkImage from './assets/photos/team-maya-work.jpg';
import owenPortraitImage from './assets/photos/team-owen-portrait.jpg';
import owenWorkImage from './assets/photos/team-owen-work.jpg';
import priyaPortraitImage from './assets/photos/team-priya-portrait.jpg';
import priyaWorkImage from './assets/photos/team-priya-work.jpg';
import arrivingImage from './assets/photos/technician-arriving.jpg';
import toolsImage from './assets/photos/tools-on-canvas.jpg';
import tvImage from './assets/photos/tv-mounting.jpg';
import trapImage from './assets/photos/under-sink-trap-repair.jpg';
import walkthroughImage from './assets/photos/visit-walkthrough.jpg';
import workshopImage from './assets/photos/workshop-measuring-board.jpg';

/** `at` is the part of the photo a crop must keep. */
export type CroppedPhoto = { src: ImageMetadata; alt: string; at?: string };

/** Every photo by name. Guides and rooms use these names in their content. */
export const pagePhotos = {
  // The technician at work
  arriving: { src: arrivingImage, alt: 'Technician carrying a tool bag up the path to the front door of a home', at: '50% 15%' },
  walkthrough: { src: walkthroughImage, alt: 'Technician writing a list at a kitchen counter while the homeowner looks on', at: '36% 50%' },
  hinge: { src: hingeImage, alt: 'Technician kneeling to tighten the lower hinge of an oak door', at: '60% 50%' },
  gutter: { src: gutterImage, alt: 'Technician on a ladder fixing a bracket under a white gutter', at: '45% 0%' },
  painting: { src: paintingImage, alt: 'Technician rolling deep green paint over a cream wall, with the floor covered', at: '45% 50%' },
  shelf: { src: shelfImage, alt: 'Technician checking an oak shelf with a spirit level', at: '50% 50%' },
  tv: { src: tvImage, alt: 'Technician drilling a black TV bracket to a wall at a pencil line', at: '60% 50%' },
  grabBar: { src: grabBarImage, alt: 'Technician fixing a steel grab bar to the tiles beside a bathtub', at: '60% 50%' },
  sink: { src: trapImage, alt: 'Worker in safety glasses tightening the white pipe under a kitchen sink' },
  // Hands and tools
  patch: { src: patchImage, alt: 'Hands smoothing filler over a patch in a wall with a wide knife', at: '60% 40%' },
  caulking: { src: caulkingImage, alt: 'Gloved hands laying a line of white caulk between a bathtub and tiles' },
  furniture: { src: furnitureImage, alt: 'Hands tightening a bolt on an oak drawer with a hex key', at: '70% 50%' },
  washing: { src: washingImage, alt: 'Pressure washer leaving a clean pale stripe on a dark driveway', at: '55% 70%' },
  tools: { src: toolsImage, alt: 'Hammer, tape, level, chisel, screwdrivers and pliers in a row on canvas', at: '12% 50%' },
  carpenters: { src: carpentersImage, alt: 'Two carpenters cutting trim with a miter saw in a bright room' },
  workshop: { src: workshopImage, alt: 'Measuring a wooden board in a workshop' },
  // Finished things
  faucet: { src: faucetImage, alt: 'Steel kitchen faucet with a dry spout above a clean sink', at: '50% 30%' },
  garageDoor: { src: garageDoorImage, alt: 'Garage door closed level on a clean floor, with its roller in a straight track', at: '50% 70%' },
  // Rooms
  kitchen: { src: kitchenImage, alt: 'Kitchen with deep green cabinets, a wooden counter and one cabinet door left open' },
  bathroom: { src: bathroomImage, alt: 'Bathroom with a white tub, a steel grab bar and green paneling' },
  'living-room': { src: livingRoomImage, alt: 'Living room with a TV and two oak shelves on a deep green wall' },
  bedroom: { src: bedroomImage, alt: 'Bedroom with an oak bed, a wardrobe and a wooden ceiling fan', at: '50% 30%' },
  garage: { src: garageImage, alt: 'Garage with wall shelves, two hanging bikes and a workbench' },
  outside: { src: outsideImage, alt: 'Sage green house with white gutters, a garden gate and a clean path' },
  autumn: { src: autumnImage, alt: 'Sage green house in autumn, with copper leaves, a straight white gutter and a closed garden gate', at: '70% 40%' },
  // The sample team. The people are invented.
  danielPortrait: { src: danielPortraitImage, alt: 'Daniel Mercer, a technician in a dark green work shirt', at: '50% 20%' },
  mayaPortrait: { src: mayaPortraitImage, alt: 'Maya Torres, a technician in a dark green work shirt', at: '50% 20%' },
  owenPortrait: { src: owenPortraitImage, alt: 'Owen Blake, a technician in a dark green work shirt', at: '50% 20%' },
  priyaPortrait: { src: priyaPortraitImage, alt: 'Priya Nair, a technician in a dark green work shirt', at: '50% 20%' },
  marcusPortrait: { src: marcusPortraitImage, alt: 'Marcus Reed, a technician in a dark green work shirt', at: '50% 20%' },
  elenaPortrait: { src: elenaPortraitImage, alt: 'Elena Rossi, a technician in a dark green work shirt', at: '50% 20%' },
  mayaWork: { src: mayaWorkImage, alt: 'Technician kneeling to smooth filler over a repaired patch in a pale green wall', at: '60% 35%' },
  owenWork: { src: owenWorkImage, alt: 'Technician holding a yellow level against a wall above two pencil marks', at: '55% 35%' },
  priyaWork: { src: priyaWorkImage, alt: 'Technician tightening a bolt on an oak bed frame, with sorted screws beside it', at: '45% 45%' },
  marcusWork: { src: marcusWorkImage, alt: 'Technician in gloves screwing a new cedar board to a garden fence', at: '60% 25%' },
  elenaWork: { src: elenaWorkImage, alt: 'Technician tightening the base of a steel kitchen faucet with a wrench', at: '45% 40%' },
  // Details for the blog
  stickingDoor: { src: stickingDoorImage, alt: 'White door trim pulled away from the wall, with a thin crack running up from its corner', at: '75% 30%' },
  handrail: { src: handrailImage, alt: 'Hands tightening a black handrail bracket on a stair wall with a screwdriver', at: '55% 50%' },
  studFinder: { src: studFinderImage, alt: 'Hand sliding a yellow stud finder up a wall towards two pencil marks', at: '55% 50%' },
  toiletTank: {
    src: toiletTankImage,
    alt: 'Open toilet tank with a fill valve, an overflow tube and a hand lifting the chain of a red flapper',
    at: '55% 45%',
  },
  // One job, guide or customer page each
  trim: { src: trimImage, alt: 'Technician pressing a new white baseboard against a green wall, with a nail gun beside her', at: '60% 60%' },
  floor: { src: floorImage, alt: 'Technician kneeling to screw down a loose oak floorboard between two strips of blue tape', at: '55% 60%' },
  stairs: { src: stairsImage, alt: 'Technician tightening the base of a white stair post with a wrench', at: '60% 60%' },
  tile: { src: tileImage, alt: 'Technician pressing fresh grout between white wall tiles with a rubber float', at: '60% 45%' },
  screen: { src: screenImage, alt: 'Technician rolling new dark mesh into an aluminum window screen frame', at: '50% 50%' },
  petDoor: { src: petDoorImage, alt: 'Technician fitting a pet door in a white back door while a brown dog watches', at: '60% 45%' },
  childproofing: { src: childproofingImage, alt: 'Technician screwing a white gate to the post at the top of the stairs', at: '55% 45%' },
  storage: { src: storageImage, alt: 'Technician fitting a shelf bracket into a wall track in a closet', at: '50% 50%' },
  waterShutoff: {
    src: waterShutoffImage,
    alt: 'Technician turning the red lever of a brass main water valve, with a flashlight in her other hand',
    at: '55% 50%',
  },
  licensedTrade: { src: licensedTradeImage, alt: 'Technician with a clipboard talking to a homeowner beside a closed electrical panel', at: '50% 40%' },
  cost: { src: costImage, alt: 'Two hands holding two written estimates side by side over a kitchen table', at: '55% 50%' },
  tvHeight: { src: tvHeightImage, alt: 'Technician measuring up a wall beside a TV-sized outline in blue tape', at: '30% 50%' },
  downspout: { src: downspoutImage, alt: 'Technician in gloves pulling wet leaves out of the bottom of a white downspout', at: '50% 50%' },
  wallAnchors: {
    src: wallAnchorsImage,
    alt: 'Five wall fixings in a row: ribbed plug, threaded anchor, toggle bolt, hollow-wall anchor and wood screw',
    at: '50% 50%',
  },
  clearRoom: { src: clearRoomImage, alt: 'Homeowner moving a side table away from a wall with one small dent', at: '40% 50%' },
  emptyRental: { src: emptyRentalImage, alt: 'Technician with a clipboard checking a scuffed wall in an empty apartment', at: '45% 40%' },
  shop: { src: shopImage, alt: 'Technician leveling a long oak shelf in a small plant and pottery shop', at: '60% 40%' },
  freeze: { src: freezeImage, alt: 'Gloved hands fitting a foam cover over an outdoor faucet on a frosty morning', at: '60% 50%' },
  doorSeal: { src: doorSealImage, alt: 'Technician pressing dark weatherstripping into the frame of a front door', at: '50% 40%' },
} satisfies Record<string, CroppedPhoto>;
export type PhotoName = keyof typeof pagePhotos;

/** The photo for each service card, and for the top of its page when it has no before and after pair. */
export const servicePhotos: Record<string, CroppedPhoto> = {
  'drywall-and-painting': pagePhotos.mayaWork,
  doors: pagePhotos.hinge,
  'mounting-and-shelves': pagePhotos.owenWork,
  'furniture-assembly': pagePhotos.priyaWork,
  'gutters-and-outside': pagePhotos.gutter,
  'general-repairs': pagePhotos.elenaWork,
  // Job pages without a pair of their own.
  'interior-painting': pagePhotos.painting,
  'tv-mounting': pagePhotos.tv,
  'caulking-and-weatherstripping': pagePhotos.caulking,
  'grab-bars-and-rails': pagePhotos.grabBar,
  'beds-and-wardrobes': { ...pagePhotos.bedroom, at: '60% 60%' },
  'desks-and-shelving-units': pagePhotos.furniture,
  'ceilings-and-cracks': pagePhotos.patch,
  'locks-and-handles': pagePhotos.hinge,
  'curtain-rods-and-blinds': { ...pagePhotos.bedroom, at: '0% 40%' },
  'fence-repair': pagePhotos.marcusWork,
  'deck-boards': pagePhotos.workshop,
  toilets: pagePhotos.toiletTank,
  'trim-and-baseboards': pagePhotos.trim,
  'floor-repairs': pagePhotos.floor,
  'stairs-and-railings': pagePhotos.stairs,
  'tile-and-grout': pagePhotos.tile,
  'window-screens': pagePhotos.screen,
  'pet-doors': pagePhotos.petDoor,
  childproofing: pagePhotos.childproofing,
  'closet-and-garage-storage': pagePhotos.storage,
};
/** The "On the job" photos in the project gallery. */
export const onTheJob: CroppedPhoto[] = [pagePhotos.hinge, pagePhotos.gutter, pagePhotos.tv, pagePhotos.painting, pagePhotos.grabBar, pagePhotos.carpenters];
