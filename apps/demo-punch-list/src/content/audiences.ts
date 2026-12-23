import type { Faq } from '@mtk/site-schema';
import type { PhotoName } from '../photos.ts';

export type Audience = {
  id: string;
  name: string;
  summary: string;
  heading: string;
  lead: string;
  seo: { title: string; description: string };
  photo: PhotoName;
  /** Job ids to tick on the page. */
  jobs: string[];
  /** Job pages that matter most here, and why. */
  look: { title: string; text: string; service: string }[];
  steps: { title: string; text: string }[];
  know: { title: string; text: string };
  faqs: Faq[];
  reading: { title: string; href: string }[];
};

/** Pages for people whose list looks different from a homeowner's. Sample copy, pending client confirmation. */
export const audiences: Audience[] = [
  {
    id: 'landlords',
    name: 'Landlords and property managers',
    summary: 'Turnovers, tenant requests and a clear record',
    heading: 'Repairs between tenants, and during',
    lead: 'One list for each unit, one written price, and photos of every finished item for your files.',
    seo: {
      title: 'Handyman for Landlords and Rentals',
      description:
        'Repairs for rental homes: turnovers, tenant requests and small safety jobs on one list for each unit, with photos of the finished work for your files.',
    },
    photo: 'emptyRental',
    jobs: ['drywall', 'paint', 'door', 'cabinet', 'sliding-door', 'caulk', 'fan'],
    look: [
      {
        title: 'Walls that show every tenant',
        text: 'Patch and paint to the nearest corner. It takes one visit and photographs well.',
        service: 'drywall-repair',
      },
      {
        title: 'Locks and handles',
        text: 'Loose handles and bolts that miss the plate. Rekeying between tenants goes to a locksmith.',
        service: 'locks-and-handles',
      },
      { title: 'Rails and stairs', text: 'Check these at every turnover. A loose rail should never wait for the next one.', service: 'stairs-and-railings' },
      { title: 'Screens and sliding doors', text: 'Small things that new tenants report in the first week.', service: 'window-screens' },
    ],
    steps: [
      { title: 'Send one list per unit', text: 'Use the unit number in the note. Mixed lists are where jobs get lost.' },
      { title: 'Tell us how we get in', text: 'Tenant at home, lockbox or manager. Notice rules differ by state and lease.' },
      { title: 'Get photos back', text: 'Each finished item is photographed before we leave.' },
    ],
    know: {
      title: 'Safety jobs do not wait for a full list',
      text: 'A loose railing, a door that will not lock or water near a light needs a call today. Put the scuffed walls on the next visit.',
    },
    faqs: [
      { question: 'Can the tenant approve extra work?', answer: 'No. Extra work and its price go to the person who sent the list.' },
      { question: 'Do you handle several units?', answer: 'Yes. Send a list for each one. We suggest which units fit in the same day.' },
      { question: 'Can you do the plumbing and wiring too?', answer: 'Those go to licensed trades. We tell you which items on your list need one.' },
    ],
    reading: [
      { title: 'Rental turnover list', href: '/lists/rental-turnover/' },
      { title: 'Handyman or licensed trade?', href: '/guides/handyman-or-licensed-trade/' },
    ],
  },
  {
    id: 'older-homeowners',
    name: 'Older homeowners and their families',
    summary: 'Small changes that make each day easier',
    heading: 'Stay in the home you know',
    lead: 'Grab bars, a second handrail, lever handles and shelves within reach. Small work that makes a familiar house easier to live in.',
    seo: {
      title: 'Home Safety Repairs for Older Adults',
      description:
        'Grab bars, handrails, lever handles and easier storage fitted in one visit. A calm order to work through, for older homeowners and their families.',
    },
    photo: 'grabBar',
    jobs: ['grab-bar', 'door', 'shelf', 'cabinet', 'fan', 'caulk'],
    look: [
      {
        title: 'Beside the tub and the toilet',
        text: 'Bars go into studs or solid backing, at the height that suits the person who will use them.',
        service: 'grab-bars-and-rails',
      },
      { title: 'Both sides of the stairs', text: 'A second rail helps going down as much as going up.', service: 'stairs-and-railings' },
      { title: 'Handles instead of knobs', text: 'Levers need no grip. Changing one is a short job.', service: 'locks-and-handles' },
      { title: 'Edges that catch a foot', text: 'Lifted strips and loose boards, fixed flat.', service: 'floor-repairs' },
    ],
    steps: [
      { title: 'Walk one normal day', text: 'From bed to bathroom to kitchen. Note each place where a hand looks for support.' },
      { title: 'Choose the height together', text: 'The person who will use the bar should be there when we mark the wall.' },
      { title: 'Start with the bathroom', text: 'Then the stairs, then the front door. The rest can wait for another visit.' },
    ],
    know: {
      title: 'Ask a therapist first if someone has fallen',
      text: 'An occupational therapist can say what is needed and where. We fit what they recommend. We do not give medical advice.',
    },
    faqs: [
      { question: 'Can a son or daughter book for a parent?', answer: 'Yes. Put both names in the note, and say who should get the call.' },
      {
        question: 'Are suction grab bars good enough?',
        answer: 'Not to hold your weight. They can let go without warning. Use bars that are screwed into solid backing.',
      },
      { question: 'Do you fit stair lifts or walk-in showers?', answer: 'No. Those go to specialist installers. We can do the small jobs around them.' },
    ],
    reading: [
      { title: 'Fix a loose handrail', href: '/blog/fix-a-loose-handrail/' },
      { title: 'Bathroom repairs', href: '/rooms/bathroom/' },
    ],
  },
  {
    id: 'small-businesses',
    name: 'Shops, offices and small businesses',
    summary: 'Repairs that fit around your opening hours',
    heading: 'Fixed before you open',
    lead: 'A door that sticks, a shelf that leans and a wall your customers look at all day. Put them on one list and pick a quiet morning.',
    seo: {
      title: 'Handyman for Shops and Small Offices',
      description:
        'Small repairs for shops, offices and studios: doors, shelves, walls, screens and desks on one list, planned around the hours your customers visit.',
    },
    photo: 'shop',
    jobs: ['door', 'shelf', 'tv-mount', 'furniture', 'drywall', 'paint', 'pressure-wash'],
    look: [
      {
        title: 'The door every customer uses',
        text: 'It works harder than any door at home. Hinges, handles and seals wear first.',
        service: 'interior-doors',
      },
      { title: 'Shelves and displays', text: 'Fixed to suit what they carry, not what the box says.', service: 'shelves-and-pictures' },
      { title: 'Desks and chairs', text: 'Flat-pack furniture built and squared while your team works elsewhere.', service: 'desks-and-shelving-units' },
      { title: 'The path to the entrance', text: 'Washed clean before opening, with time to dry.', service: 'pressure-washing' },
    ],
    steps: [
      { title: 'Ask your landlord what is yours', text: 'The lease says who repairs what. Get a written yes for holes and paint.' },
      { title: 'Tell us your quiet hours', text: 'Our visits run Monday to Saturday. Noise and dust can go at the start.' },
      { title: 'Send photos with the list', text: 'Reply to your quote with them. It often saves a first look.' },
    ],
    know: {
      title: 'Some doors have rules of their own',
      text: 'Fire doors, exit hardware and accessible entrances follow codes. We leave those to a commercial door company, and we tell you if we spot one.',
    },
    faqs: [
      {
        question: 'Can you work before we open?',
        answer: 'Visits start at 8 am on weekdays and 9 am on Saturday. Tell us when you open and we plan the noisy work first.',
      },
      { question: 'Do you take on whole fit-outs?', answer: 'No. Those need a contractor and usually permits. We do the list of small things that is left.' },
    ],
    reading: [
      { title: 'Half day or full day?', href: '/blog/half-day-or-full-day/' },
      { title: 'Eight questions to ask a handyman', href: '/blog/questions-to-ask-a-handyman/' },
    ],
  },
];
