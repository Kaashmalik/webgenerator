import type { PhotoName } from '../photos.ts';
import type { Faq } from '@mtk/site-schema';

export type RoomId = 'kitchen' | 'bathroom' | 'living-room' | 'bedroom' | 'garage' | 'outside';
export type Room = {
  id: RoomId;
  title: string;
  /** A few words inside the house drawing. */
  short: string;
  heading: string;
  lead: string;
  seo: { title: string; description: string };
  photo: PhotoName;
  jobs: string[];
  services: string[];
  guides: string[];
  /** What a visitor sees, and what usually puts it right. */
  signs: [string, string][];
  /** Work in this room that belongs to someone else. */
  notUs: string;
  faqs: Faq[];
};

/** Sample copy, pending client confirmation. */
export const rooms: Room[] = [
  {
    id: 'bedroom',
    title: 'Bedroom',
    short: 'Fans, beds, wardrobes',
    heading: 'Bedroom repairs you notice at 2 am',
    lead: 'A fan that ticks, a door that swings open, a bed still in its box. Small things, until you are trying to sleep.',
    seo: {
      title: 'Bedroom Repairs and Furniture Assembly',
      description:
        'Bedroom jobs for one handyman visit: noisy ceiling fans, doors that will not latch, beds and wardrobes built, blinds and shelves put up level.',
    },
    photo: 'bedroom',
    jobs: ['fan', 'door', 'furniture', 'shelf', 'sliding-window', 'paint'],
    services: ['ceiling-fans', 'interior-doors', 'furniture-assembly', 'shelves-and-pictures'],
    guides: ['why-doors-stick', 'which-wall-anchor'],
    signs: [
      ['The fan ticks once every turn', 'A blade or its cover is loose. Tightening and balancing usually ends it.'],
      ['The door drifts open at night', 'The hinges are out of line, or the latch misses its plate.'],
      ['The closet rail has dropped', 'The bracket pulled out. It needs a stud, or a stronger anchor.'],
      ['The window rattles in wind', 'The lock no longer pulls the panel tight, or the seal is worn.'],
    ],
    notUs: 'New outlets, new light wiring and air conditioning belong to licensed trades.',
    faqs: [
      {
        question: 'Can you fix a tall wardrobe to the wall?',
        answer: 'Yes, and we recommend it, above all with children at home. Most makers include a strap for it.',
      },
      {
        question: 'Will the paint smell be gone by night?',
        answer: 'Low-odor paint helps a lot. Start early, keep a window open, and plan to sleep elsewhere if you are sensitive to it.',
      },
    ],
  },
  {
    id: 'bathroom',
    title: 'Bathroom',
    short: 'Drips, caulk, grab bars',
    heading: 'Bathroom fixes before water finds a way',
    lead: 'Water is patient. Cracked caulk and a slow drip cost little to fix now, and much more once the wall behind them is wet.',
    seo: {
      title: 'Bathroom Repairs, Caulk and Grab Bars',
      description:
        'Small bathroom repairs in one visit: dripping faucets, cracked caulk, loose towel bars, grab bars and sticking doors, with signs to watch for.',
    },
    photo: 'bathroom',
    jobs: ['caulk', 'faucet', 'grab-bar', 'shelf', 'door', 'cabinet'],
    services: ['caulking-and-weatherstripping', 'faucets', 'grab-bars-and-rails', 'cabinets-and-drawers'],
    guides: ['find-your-water-shutoff', 'caulk-or-weatherstripping'],
    signs: [
      ['Black spots along the tub', 'The caulk has failed. It must come out completely before new caulk goes in.'],
      ['The towel bar spins or wobbles', 'Its anchor is worn. We move it to solid backing or fit a better anchor.'],
      ['The tap drips after you close it', 'A worn washer or cartridge, in most cases.'],
      ['The door sticks after a shower', 'Steam swells the wood. Check the fan first, then the door.'],
    ],
    notUs: 'Moved pipes, leaks inside a wall and new tile areas go to a plumber or a tile company.',
    faqs: [
      {
        question: 'How soon can I shower after new caulk?',
        answer: 'Often after 24 hours. Some products are quicker. We leave you the time from the tube we used.',
      },
      { question: 'Can a grab bar go on tile?', answer: 'Yes, with the right bit and solid backing behind the tile. We find the backing before we drill.' },
    ],
  },
  {
    id: 'living-room',
    title: 'Living room',
    short: 'TVs, shelves, walls',
    heading: 'A living room with everything on the wall',
    lead: 'The TV at the right height, shelves that stay up, and no trace of where the old ones were.',
    seo: {
      title: 'Living Room Repairs, TVs and Shelves',
      description:
        'Living room jobs in one visit: TV mounting, shelves and pictures hung level, holes patched, an accent wall painted and new furniture built.',
    },
    photo: 'living-room',
    jobs: ['tv-mount', 'shelf', 'drywall', 'paint', 'furniture', 'sliding-door'],
    services: ['tv-mounting', 'shelves-and-pictures', 'drywall-repair', 'interior-painting'],
    guides: ['how-high-to-mount-a-tv', 'which-wall-anchor'],
    signs: [
      ['The shelf leans forward', 'The fixing is pulling out. Take the books off today.'],
      ['Small round bumps in the wall', 'Nails have popped as the framing dried. They are reset, filled and painted.'],
      ['The patio door needs two hands', 'Grit in the track or worn rollers.'],
      ['Old holes after moving a picture', 'Fill, sand, prime and touch up. Keep some of the old paint for this.'],
    ],
    notUs: 'Fireplaces, gas lines and power cables inside the wall go to licensed trades.',
    faqs: [
      { question: 'Can you hide the TV cables?', answer: 'We run them in a slim cover you can paint. Power inside the wall needs an electrician.' },
      { question: 'Do I choose the heights?', answer: 'Yes. We hold each piece in place while you sit down and look. We drill when you say so.' },
    ],
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    short: 'Cabinets, faucet, drawers',
    heading: 'Kitchen repairs without a new kitchen',
    lead: 'Hinges, drawers and the faucet do the most work in the house. Put those right and the kitchen feels newer.',
    seo: {
      title: 'Kitchen Repairs: Cabinets and Faucets',
      description:
        'Kitchen repairs in one handyman visit: loose cabinet doors, jammed drawers, a dripping faucet, worn caulk and new handles, without a remodel.',
    },
    photo: 'kitchen',
    jobs: ['cabinet', 'faucet', 'caulk', 'drywall', 'shelf', 'paint'],
    services: ['cabinets-and-drawers', 'faucets', 'caulking-and-weatherstripping', 'interior-painting'],
    guides: ['find-your-water-shutoff', 'before-the-technician-arrives'],
    signs: [
      ['A cabinet door hangs lower than its neighbor', 'The hinge screw has lost its grip. The hole is rebuilt and the door lined up.'],
      ['A drawer stops halfway', 'A bent slide, or something has fallen behind it.'],
      ['Weak flow at one tap only', 'A blocked aerator. It unscrews and cleans in minutes.'],
      ['A gap behind the counter', 'Old caulk has shrunk. Water gets in there every time you wipe down.'],
    ],
    notUs: 'Gas stoves, new circuits and stone countertops go to specialists. Appliance faults go to an appliance company.',
    faqs: [
      {
        question: 'Can you change all the handles in one visit?',
        answer: 'Yes. If the new holes match the old ones it is quick. If not, we fill and drill with a template.',
      },
      { question: 'Should I empty the cabinets?', answer: 'Only the ones we work on, and the space under the sink.' },
    ],
  },
  {
    id: 'garage',
    title: 'Garage',
    short: 'Doors, storage, seals',
    heading: 'Get the garage working again',
    lead: 'A door that closes flat, shelves that carry weight, and a side door that keeps the rain out.',
    seo: {
      title: 'Garage Repairs, Shelving and Door Checks',
      description:
        'Garage jobs for a handyman: a first look at a noisy door, bottom seals, heavy shelving into studs and storage built, plus who fixes springs.',
    },
    photo: 'garage',
    jobs: ['garage-door', 'shelf', 'furniture', 'caulk', 'drywall', 'door'],
    services: ['garage-doors', 'shelves-and-pictures', 'furniture-assembly', 'caulking-and-weatherstripping'],
    guides: ['handyman-or-licensed-trade', 'which-wall-anchor'],
    signs: [
      ['Light shows under the closed door', 'A worn bottom seal, or a floor that is not level.'],
      ['The door grinds on the way up', 'Dry or worn rollers. Stop using it if it also jerks or tilts.'],
      ['A loud bang, then the door will not lift', 'A spring has probably snapped. Do not touch it. Call a door specialist.'],
      ['Boxes on the floor get damp', 'Get them on shelves first, then find out where the water enters.'],
    ],
    notUs: 'Springs, cables and openers are under high tension or live power. They go to a garage door company.',
    faqs: [
      {
        question: 'How much weight can garage shelves hold?',
        answer: 'It depends on the bracket and the studs. Tell us what goes on them and we size the fixing for it, with room to spare.',
      },
      { question: 'Can you hang bikes from the ceiling?', answer: 'Yes, from hooks set into the joists. Never into the drywall alone.' },
    ],
  },
  {
    id: 'outside',
    title: 'Outside',
    short: 'Gutters, gates, washing',
    heading: 'The outside, before the weather gets in',
    lead: 'Gutters, gates and grimy concrete. Dry-day jobs that protect the house and change how it looks from the street.',
    seo: {
      title: 'Outdoor Repairs: Gutters, Gates, Washing',
      description: 'Outdoor handyman jobs in one visit: gutters cleared and refixed, sagging gates, driveways washed, gaps sealed and drafty doors put right.',
    },
    photo: 'outside',
    jobs: ['gutter-cleaning', 'gutter', 'gate', 'pressure-wash', 'caulk', 'sliding-door'],
    services: ['gutters', 'gates', 'pressure-washing', 'caulking-and-weatherstripping'],
    guides: ['clogged-downspout', 'pressure-washing-by-surface'],
    signs: [
      ['Water pours over the gutter edge', 'A blocked downspout, more often than a full gutter.'],
      ['The gate drags on the path', 'The hinges have dropped, or the post has moved.'],
      ['Green or black film on concrete', 'Algae and dirt. It is slippery when wet, and it washes off.'],
      ['A draft beside a window frame', 'Cracked caulk outside, or a flat weather seal inside.'],
    ],
    notUs: 'Roof work, tall ladders beside power lines and tree cutting go to companies equipped for them.',
    faqs: [
      { question: 'What happens if it rains?', answer: 'We swap to indoor jobs on your list, or move the visit. Paint, caulk and ladders need a dry day.' },
      {
        question: 'Do you work on two-story houses?',
        answer: 'That depends on the ground and the height. Send a photo of that side of the house and we tell you.',
      },
    ],
  },
];
