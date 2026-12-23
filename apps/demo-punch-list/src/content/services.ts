import type { Faq, Service } from '@mtk/site-schema';
import { jobPages } from './topics.ts';

export type ServiceDetail = {
  heading: string;
  lead: string;
  /** Job ids offered on the page. */
  jobs: string[];
  /** For work with no job of its own to tick: how to ask for it in the quote form. The jobs offered are then extras for the same visit. */
  write?: string;
  /** What the technician can handle. */
  included: string[];
  /** What must be settled before a visit is agreed. */
  confirm: string[];
  /** Before and after pairs from content/projects.ts, by id. */
  pairs?: string[];
  /** Shows the first pair at the top in place of a photo. */
  pairFirst?: boolean;
  /** Work this trade should not take on, said before anyone books. */
  notThis: string;
  prepare: string;
  faqs: Faq[];
};

/** Pages about one kind of job inside a service. They use the same template and sit under Services, but are not among its six cards. */
export type Topic = Service & { parent: string };
export const topics: Topic[] = [
  {
    id: 'gutters',
    parent: 'gutters-and-outside',
    title: 'Gutter cleaning and repair',
    summary: 'Clearing them out, and fixing the ones that sag',
    href: '/services/gutters/',
  },
  {
    id: 'garage-doors',
    parent: 'doors',
    title: 'Garage doors',
    summary: 'A first look, small fixes, and who to call for the rest',
    href: '/services/garage-doors/',
  },
  {
    id: 'pressure-washing',
    parent: 'gutters-and-outside',
    title: 'Pressure washing',
    summary: 'Driveways, patios and paths washed back to clean',
    href: '/services/pressure-washing/',
  },
  ...jobPages.map((page) => page.topic),
];

/** Sample copy, pending client confirmation. What a technician does and does not do must be confirmed by the client before any real use. */
export const serviceDetails: Record<string, ServiceDetail> = {
  'drywall-and-painting': {
    heading: 'Make the wall look like nothing happened',
    lead: 'Door handles, moved furniture and old anchors all leave marks. We patch them, sand them flat and paint to match.',
    jobs: ['drywall', 'paint'],
    included: ['Holes and dents patched and sanded', 'Hairline cracks filled', 'Trim, doors and single walls painted', 'Floors covered and dust cleaned up'],
    confirm: [
      'The size of the hole or crack, and which room it is in',
      'Whether the wall has been wet',
      'Paint color and finish, or a leftover can',
      'How high the work is, so we bring the right ladder',
    ],
    pairs: ['drywall'],
    notThis: 'Walls that are damp or stained need the leak found first. We tell you if we see one.',
    prepare: 'Measure the hole or crack roughly. If you still have the paint can, keep it out for us.',
    faqs: [
      {
        question: 'Will the patch show?',
        answer: 'Fresh paint can look different from old paint. If a small patch would show, we suggest painting to the nearest corner and price it that way.',
      },
      {
        question: 'Do you paint whole rooms?',
        answer: 'This service covers patches, trim, doors and single walls. Tell us about a full room in the quote form and we say whether it fits.',
      },
    ],
  },
  doors: {
    heading: 'Doors that close the first time',
    lead: 'A door that drags is usually a hinge, a latch or a swollen edge. A sliding door is usually its rollers or its track.',
    jobs: ['door', 'sliding-door', 'sliding-window', 'garage-door'],
    included: [
      'Hinges tightened or reset',
      'Edges planed and resealed',
      'Rollers and tracks cleaned or replaced',
      'Latches, handles and weatherstrips fitted',
      'Sliding windows and garage doors looked at first, then priced',
    ],
    confirm: [
      'Which door or window it is, and where it catches',
      'Whether the frame or glass is damaged',
      'Width and height, if a part may need replacing',
      'For a garage door: what it does, and whether it is safely closed',
    ],
    pairs: ['interior-door', 'sliding-window'],
    notThis: 'Broken glass and garage door springs need a specialist. We say so before you book.',
    prepare: 'Tell us whether the door sticks at the top, the side or the bottom, and when it started.',
    faqs: [
      { question: 'Do I need a new door?', answer: 'Often not. We look at the hinges, rollers and frame first and quote a repair when a repair will last.' },
      {
        question: 'Why do some jobs say "Assessment required"?',
        answer: 'Sliding windows and garage doors can have several causes that look the same from outside. We look first, then give you a time and a price.',
      },
    ],
  },
  'mounting-and-shelves': {
    heading: 'Level, solid and in the right place',
    lead: 'We find the studs, use the right fixing for the wall and check the height with you before the first hole.',
    jobs: ['tv-mount', 'shelf'],
    included: ['TVs on fixed or moving brackets', 'Shelves, pictures and mirrors', 'Curtain rails and blinds', 'Fixings matched to the wall'],
    confirm: [
      'The wall type: drywall, brick or tile',
      'The size and weight of what goes up',
      'That you have the bracket, or want us to bring one',
      'The height you want, measured from the floor',
    ],
    pairs: ['shelf'],
    notThis: 'New outlets and wiring inside the wall are work for a licensed electrician.',
    prepare: 'Tell us the TV size or shelf length, and whether the wall is brick, tile or drywall.',
    faqs: [
      { question: 'Can you hide the TV cables?', answer: 'We can run them neatly in a cover on the wall. Power inside the wall needs an electrician.' },
      {
        question: 'Can you mount something on tile or brick?',
        answer: 'Often, with the right anchors. Tell us the wall type first, so we come with the right drill bits and fixings.',
      },
    ],
  },
  'furniture-assembly': {
    heading: 'The box goes in, the furniture stays',
    lead: 'Beds, desks, wardrobes and cribs, built to the instructions and set where you want them.',
    jobs: ['furniture', 'cabinet'],
    included: ['Parts checked before we start', 'Flat-pack furniture of any brand', 'Tall pieces fixed to the wall', 'Packaging broken down and stacked'],
    confirm: [
      'The maker and product name of each piece',
      'That every box has arrived',
      'Which room and floor it goes to',
      'Whether tall pieces can be fixed to the wall',
    ],
    notThis: 'We do not change how cribs or bunk beds are built. They go together exactly as the maker says.',
    prepare: 'Leave the boxes closed in the room where the furniture will live, and send us the product names.',
    faqs: [
      { question: 'What if a part is missing?', answer: 'We build as far as is safe, tell you the part number and come back when it arrives.' },
      {
        question: 'Can you take old furniture apart too?',
        answer: 'Yes, if it was made to come apart. Add it to your list so we allow the time. We do not haul it away.',
      },
    ],
  },
  'gutters-and-outside': {
    heading: 'Outside jobs, before the next rain',
    lead: 'Clear gutters, a gate that latches and a path you can walk on. Most of it fits in one morning.',
    jobs: ['gutter-cleaning', 'gutter', 'gate', 'pressure-wash'],
    included: [
      'Gutters cleared by hand and flushed',
      'Loose gutters fixed back in place',
      'Gates and fence panels straightened',
      'Paths, decks and siding washed',
    ],
    confirm: [
      'How many floors the house has',
      'Access to the gutters, gate or driveway',
      'A working outdoor tap for washing',
      'Photos of the worst spot, if you can take one safely from the ground',
    ],
    pairs: ['gutter', 'gate', 'pressure-washing'],
    notThis: 'Roof repairs, steep roofs and anything near power lines go to the right licensed trade.',
    prepare: 'Tell us how many floors your house has and where we can connect a hose.',
    faqs: [
      { question: 'What if it rains on the day?', answer: 'We move the outside work and can still do the inside jobs on your list.' },
      {
        question: 'Can one visit cover several outside jobs?',
        answer: 'Usually. Tick each one on the list. We confirm what fits in one visit before you book.',
      },
    ],
  },
  'general-repairs': {
    heading: 'The small things that never get done',
    lead: 'A drip, a loose door, a fan that stopped. Put them all on one list and we clear it in one visit.',
    jobs: ['faucet', 'fan', 'cabinet', 'shelf'],
    included: [
      'Dripping faucets and running toilets checked, and the cause found',
      'Like-for-like ceiling fan swaps where local rules allow',
      'Cabinet doors, drawers and handles',
      'Caulk, weatherstrips and door stops',
    ],
    confirm: [
      'What each thing does, or no longer does',
      'Where the water shutoff is, for faucets and traps',
      'The height of the ceiling, for a fan',
      'Whether you have the replacement part',
    ],
    pairs: ['faucet', 'ceiling-fan', 'cabinet-hinge'],
    notThis: 'New circuits, gas lines and moving pipes need a licensed trade.',
    prepare: 'Walk through the house once and write down everything that annoys you. Then send us the list.',
    faqs: [
      { question: 'Is my job too small?', answer: 'No. Small jobs make sense together, which is why we ask for a list.' },
      {
        question: 'Do you do plumbing and electrical work?',
        answer:
          'Only small like-for-like jobs, where local rules allow. In Texas, paid faucet and toilet repairs count as plumbing, so a licensed plumber does them. We confirm who does what before you book.',
      },
    ],
  },
  gutters: {
    heading: 'Gutters that carry the rain away',
    lead: 'Two different jobs. Cleaning clears leaves and grit so water can flow. Repair puts a loose or sagging gutter back where it belongs.',
    jobs: ['gutter-cleaning', 'gutter'],
    included: [
      'Cleaning: leaves and grit cleared by hand, then flushed with a hose',
      'Cleaning: downspouts checked for flow',
      'Repair: loose brackets refixed or replaced',
      'Repair: a sagging run set back to a steady slope',
      'Repair: small leaks at the joints sealed',
    ],
    confirm: [
      'Cleaning, repair or both',
      'How many floors the house has, and what the ground is like for a ladder',
      'Roughly how much of the house has gutters',
      'Whether the board behind the gutter is sound',
    ],
    pairs: ['gutter'],
    pairFirst: true,
    notThis: 'Roof repairs, rotten roof edges, full gutter replacement and anything near power lines go to the right licensed trade.',
    prepare: 'Look from the ground the next time it rains and note where water spills over. Please do not climb up to check.',
    faqs: [
      {
        question: 'Do I need cleaning or a repair?',
        answer:
          'Water spilling along the whole edge often means a blockage. Water at one spot, or a visible dip, often means a loose bracket. Tick both if you are not sure and we check.',
      },
      { question: 'Can you do both in one visit?', answer: 'Often, because the ladder is already up. We confirm once we know the height and length.' },
      {
        question: 'What if the wood behind is rotten?',
        answer: 'A bracket will not hold in rotten wood. We show you what we find and tell you which trade to call first.',
      },
    ],
  },
  'garage-doors': {
    heading: 'A garage door needs a look first',
    lead: 'A door that is loud, slow or stuck can have a small cause or a dangerous one. We look first, do the small things and tell you plainly when it needs a specialist.',
    jobs: ['garage-door'],
    included: [
      'The door, rollers, hinges and tracks looked over',
      'Loose hinge and track screws tightened',
      'Tracks wiped clean of grit',
      'Worn weather seal along the bottom replaced',
      'A plain account of what is wrong and who should fix it',
    ],
    confirm: [
      'What the door does: stuck, loud, crooked or will not stay closed',
      'Whether it is open or closed right now',
      'If anything looks snapped, frayed or hanging loose',
      'Single or double door, and roughly how old it is',
    ],
    notThis:
      'Springs, cables, openers and a door that has come off its track are work for a qualified garage door technician. Springs and cables are under high tension and can cause serious injury.',
    prepare: 'If the door is crooked or a cable hangs loose, stop using it and keep people and cars clear. Do not pull on springs or cables.',
    pairs: ['garage-door'],
    pairFirst: true,
    faqs: [
      {
        question: 'Why is there no time or price for this job?',
        answer: 'The same symptom can be a loose screw or a broken spring. We need to see the door before giving you an honest time and price.',
      },
      {
        question: 'Can you replace a broken spring?',
        answer: 'No. A spring holds enough force to injure someone, so it needs a qualified garage door technician.',
      },
      {
        question: 'Is my door safe to use until you come?',
        answer: 'If it is crooked, very heavy or has a loose cable, no. Leave it as it is and keep clear of it.',
      },
    ],
  },
  'pressure-washing': {
    heading: 'Wash the grime off your driveway',
    lead: 'Dirt, algae and old leaves make concrete dark and slippery. A wash at the right pressure brings the surface back without marking it.',
    jobs: ['pressure-wash'],
    included: [
      'Concrete driveways, patios and paths',
      'Algae and grime along shaded edges',
      'A small test patch before the full wash',
      'Plants, doors and vents nearby protected first',
      'Loose dirt rinsed away at the end',
    ],
    confirm: [
      'The surface: concrete, brick, stone, wood or siding',
      'Its approximate size in feet',
      'Any cracks, loose joints or flaking paint',
      'A working outdoor tap, and where the water can drain',
    ],
    pairs: ['pressure-washing'],
    pairFirst: true,
    notThis: 'We do not wash roofs, or old paint that may contain lead. Window cleaning is a different service.',
    prepare: 'Move cars, pots and furniture off the area, and keep pets and children inside while we work.',
    faqs: [
      {
        question: 'Will every stain come out?',
        answer: 'Not always. Dirt and algae usually lift. Oil, rust and old stains may only fade. The test patch shows what to expect.',
      },
      {
        question: 'Can you wash wood or siding?',
        answer: 'Sometimes, at a much lower pressure. Tell us the material and its condition, and we confirm before the visit.',
      },
      { question: 'Where does the dirty water go?', answer: 'We check the drainage with you first. Local rules differ on what may run into a street drain.' },
    ],
  },
  ...Object.fromEntries(jobPages.map(({ topic, detail }) => [topic.id, detail])),
};

/**
 * Search titles and descriptions, led by the words people type ("drywall repair", "TV mounting"). Sample copy like the rest.
 * The title gets " | brand" added; keep it under 41 characters so the whole title stays near 60.
 */
export const serviceSeo: Record<string, { title: string; description: string }> = {
  'drywall-and-painting': {
    title: 'Drywall Repair and Touch-Up Painting',
    description: 'Drywall holes, cracks and dents patched, sanded and painted to match. Add trim or a single wall to the same visit for one written price.',
  },
  doors: {
    title: 'Door and Sliding Window Repair',
    description: 'Sticking, dragging or off-track doors and sliding windows fixed: hinges, latches, rollers and tracks. One written price for your list.',
  },
  'mounting-and-shelves': {
    title: 'TV Mounting and Shelf Installation',
    description: 'TVs, shelves, pictures and rails mounted level, into studs or the right anchors. Includes a TV size and viewing distance guide.',
  },
  'furniture-assembly': {
    title: 'Furniture Assembly Service',
    description: 'Flat-pack beds, desks and storage assembled, levelled and, where needed, fixed to the wall. Add other small jobs to the same visit.',
  },
  'gutters-and-outside': {
    title: 'Gutters, Gates and Pressure Washing',
    description: 'Outside jobs in one visit: gutters cleaned and refastened, leaning gates fixed, and driveways, paths and patios pressure washed.',
  },
  'general-repairs': {
    title: 'Handyman Repairs: Faucets, Fans and More',
    description: 'Dripping faucets, dead ceiling fans, loose cabinet doors and crooked shelves fixed in one handyman visit, with one written price.',
  },
  gutters: {
    title: 'Gutter Cleaning and Repair',
    description: 'Gutters cleared and checked, and sagging runs refastened, so rain goes to the downspout instead of down your wall.',
  },
  'garage-doors': {
    title: 'Garage Door Repair Assessment',
    description: 'A first look at a noisy or sticking garage door, with small fixes on the spot. Springs, cables and openers go to a specialist.',
  },
  'pressure-washing': {
    title: 'Pressure Washing: Driveways and Patios',
    description: 'Driveways, patios and paths pressure washed back to clean, at the right pressure for each surface. Add it to a handyman visit.',
  },
  ...Object.fromEntries(jobPages.map(({ topic, seo }) => [topic.id, seo])),
};

export type Reference = { title: string; intro: string; columns: string[]; rows: string[][]; note: string };

const tvDistance: Reference = {
  title: 'TV size and viewing distance',
  intro:
    'For a 4K TV, sit about 1 to 1.5 times the screen size away. Mount it so the middle of the screen is near eye level when you sit, about 42 inches from the floor.',
  columns: ['Screen size', 'Sit this far away'],
  rows: [
    ['43 inches', '3.6 to 5.4 feet'],
    ['50 inches', '4.2 to 6.3 feet'],
    ['55 inches', '4.6 to 6.9 feet'],
    ['65 inches', '5.4 to 8.1 feet'],
    ['75 inches', '6.3 to 9.4 feet'],
    ['85 inches', '7.1 to 10.6 feet'],
  ],
  note: 'A rule of thumb. Above a fireplace the screen sits higher, so a tilting mount helps. We confirm the wall and the height with you before drilling.',
};

/** Plain rule-of-thumb tables that answer a question people search for. General guidance, not a claim about the business. */
export const serviceReferences: Record<string, Reference> = { 'mounting-and-shelves': tvDistance, 'tv-mounting': tvDistance };
