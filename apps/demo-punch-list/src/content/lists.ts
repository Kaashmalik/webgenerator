import type { Faq } from '@mtk/site-schema';
import type { PhotoName } from '../photos.ts';

export type ReadyList = {
  id: string;
  title: string;
  heading: string;
  summary: string;
  lead: string;
  seo: { title: string; description: string };
  /** Job ids offered on the page, in the order they matter. */
  jobs: string[];
  /** Headings for a list that is easier to scan in parts. Together they hold the same jobs, in the same order. */
  groups?: { title: string; jobs: string[] }[];
  photo: PhotoName;
  why: { title: string; text: string }[];
  /** Small checks anyone can do, that need no technician. */
  yourself: string[];
  faqs: Faq[];
};

/** Ready-made lists for a moment in a home's life. Nothing is ticked until the visitor ticks it. Sample copy. */
export const readyLists: ReadyList[] = [
  {
    id: 'before-you-sell',
    title: 'Before you sell',
    heading: 'Fix what a buyer notices first',
    summary: 'Small faults that make buyers wonder about the big ones',
    lead: 'A sticking door costs little to fix. Left alone, it makes a buyer ask what else was ignored.',
    seo: {
      title: 'Handyman List for Selling a House',
      description: 'The small repairs worth doing before you list a house: walls, doors, faucets and the front approach, in the order a buyer will see them.',
    },
    jobs: ['pressure-wash', 'gate', 'door', 'drywall', 'paint', 'faucet', 'cabinet', 'gutter'],
    photo: 'outside',
    why: [
      { title: 'The first minute', text: 'Path, gate and front door. A clean approach and a latch that clicks set the mood for the whole viewing.' },
      { title: 'Things people touch', text: 'Door handles, cabinet doors and faucets. Buyers open everything, so loose ones get noticed.' },
      { title: 'Things that show in photos', text: 'Scuffed walls, patched holes and a sagging gutter stand out more in listing photos than in daily life.' },
    ],
    yourself: ['Replace every dead light bulb', 'Clear the counters and the porch', 'Wash the windows inside', 'Put manuals and warranties in one folder'],
    faqs: [
      {
        question: 'How long before listing should I do this?',
        answer: 'Two to four weeks before the photos. That leaves time for paint to dry and for anything a visit turns up.',
      },
      {
        question: 'Must I tell buyers what was repaired?',
        answer: 'Disclosure rules differ by state. Keep your written quote and ask your agent what to include.',
      },
    ],
  },
  {
    id: 'moving-in',
    title: 'Moving in',
    heading: 'Make the new place work in one visit',
    summary: 'Furniture, screens, shelves and the last owner’s holes',
    lead: 'The best time to drill, patch and paint is before the boxes are unpacked. Put it on one list for the first week.',
    seo: {
      title: 'Move-In Handyman Checklist',
      description: 'A move-in handyman list: furniture built, TV and shelves up, old holes patched and sticking doors freed, plus what to check on day one.',
    },
    jobs: ['drywall', 'paint', 'furniture', 'tv-mount', 'shelf', 'door', 'faucet', 'fan'],
    photo: 'furniture',
    why: [
      { title: 'Walls first', text: 'Patch and paint while the rooms are empty. Everything after that hangs on finished walls.' },
      { title: 'Beds before screens', text: 'You will want to sleep the first night. We build beds first, then desks and storage.' },
      { title: 'Then what goes up', text: 'TV, shelves, mirrors and curtain rails, once you know where the furniture lives.' },
    ],
    yourself: [
      'Find the main water shutoff and turn it once',
      'Label the breakers in the electrical panel',
      'Test every smoke and carbon monoxide alarm',
      'Change the codes on doors and garage openers',
    ],
    faqs: [
      { question: 'Can you come before the furniture arrives?', answer: 'Yes, and it helps for walls and paint. Assembly can be a second, shorter visit.' },
      { question: 'I rent. Can I still book?', answer: 'Yes, but get your landlord’s written yes for holes, paint and anything fixed to the building.' },
    ],
  },
  {
    id: 'rental-turnover',
    title: 'Rental turnover',
    heading: 'One list between two tenants',
    summary: 'Wear and tear cleared before the next lease',
    lead: 'The gap between tenants is short. Send one list from the walk-through and get one written price back.',
    seo: {
      title: 'Rental Turnover Repairs for Landlords',
      description:
        'Repairs between tenants on one list: walls, doors, faucets, fans and cabinets, with a walk-through order and what to record for your files.',
    },
    jobs: ['drywall', 'paint', 'door', 'cabinet', 'faucet', 'fan', 'shelf', 'sliding-door'],
    photo: 'painting',
    why: [
      {
        title: 'Walk it in one direction',
        text: 'Start at the front door and keep the wall on your right. You will miss less and the list will be in working order.',
      },
      { title: 'Safety before looks', text: 'Loose rails, locks that fail and leaks come first. Scuffs can wait until the end of the visit.' },
      { title: 'Photograph each item', text: 'A photo before and after keeps the record clear for you, the last tenant and the next one.' },
    ],
    yourself: ['Test alarms and record the date', 'Run every tap and flush every toilet', 'Open and lock every window', 'Read the meters'],
    faqs: [
      {
        question: 'Can you work while the unit is still occupied?',
        answer: 'Yes, with the tenant’s agreement and proper notice. Notice rules differ by state and lease.',
      },
      { question: 'Can you get in with a lockbox?', answer: 'Yes, if you prefer. We agree the start, and send photos of each finished item before we leave.' },
    ],
  },
  {
    id: 'before-winter',
    title: 'Before winter',
    heading: 'Close the gaps before the cold finds them',
    summary: 'Water, drafts and outside jobs with a deadline',
    lead: 'A clear gutter and a door that seals do more in January than in June. Book while it is still dry outside.',
    seo: {
      title: 'Fall and Winter Home Repair Checklist',
      description:
        'Home repairs to finish before winter: gutters, gates, drafty doors and windows, with the reason for each and the checks you can do yourself.',
    },
    jobs: ['gutter-cleaning', 'gutter', 'door', 'sliding-door', 'sliding-window', 'garage-door', 'gate', 'fan'],
    groups: [
      { title: 'Gutters', jobs: ['gutter-cleaning', 'gutter'] },
      { title: 'Doors and windows', jobs: ['door', 'sliding-door', 'sliding-window', 'garage-door'] },
      { title: 'Other repairs', jobs: ['gate', 'fan'] },
    ],
    photo: 'autumn',
    why: [
      { title: 'Move the water away', text: 'Full gutters overflow at the wall. Clear them after most of the leaves are down.' },
      { title: 'Stop the drafts', text: 'Doors and sliding windows that sit square meet their seals. Ones that sag never do.' },
      { title: 'Outside work first', text: 'Sealants and paint need mild, dry days, so those jobs go to the front of the list.' },
    ],
    yourself: [
      'Disconnect garden hoses and drain them',
      'Shut off and drain outdoor taps if you have a separate valve',
      'Set ceiling fans to turn clockwise on low',
      'Change the furnace filter',
    ],
    faqs: [
      { question: 'When should gutters be cleaned?', answer: 'Late fall, after the leaves have dropped, and again in spring if trees hang over the roof.' },
      {
        question: 'Do you service furnaces?',
        answer: 'No. Heating equipment goes to a licensed HVAC company. We look after the doors, windows and gutters around it.',
      },
    ],
  },
];
