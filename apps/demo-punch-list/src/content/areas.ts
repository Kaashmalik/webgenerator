import type { Faq, Job } from '@mtk/site-schema';
import type { PhotoName } from '../photos.ts';

export type Area = {
  id: string;
  name: string;
  /** One line for the card on the hub page. */
  summary: string;
  seo: { title: string; description: string };
  heading: string;
  lead: string;
  photo: PhotoName;
  /** What is true of homes here. Public facts, with their sources in docs/implementation/13-tally-local-and-blog.md. */
  homes: { title: string; text: string[] };
  /** What to look at in homes like these. `service` is a service or job page. */
  look: { title: string; text: string; service: string }[];
  know: { title: string; text: string };
  jobs: Job['id'][];
  faqs: Faq[];
  posts: string[];
};

/** Said on the hub and on every city page. */
export const coverageNote = 'Send your ZIP code with your list. We confirm the visit before you book.';

export const areas: Area[] = [
  {
    id: 'frisco',
    name: 'Frisco',
    summary: 'Newer homes, first repairs, and rooms still to finish',
    seo: {
      title: 'Handyman in Frisco, TX',
      description: 'Small repairs that newer Frisco homes tend to need: settling cracks, doors that drift, builder-grade fixings and rooms still to finish.',
    },
    heading: 'Handyman repairs for Frisco’s newer homes',
    lead: 'A newer house still needs a list. It is just a different one: small cracks, loose hinges, and all the things you meant to hang.',
    photo: 'living-room',
    homes: {
      title: 'Most homes here are under 30 years old',
      text: [
        'Frisco’s own 2040 plan shows that about four in five single-family homes were built in 2000 or later. That means drywall, hollow interior doors and modern fixings almost everywhere.',
        'The first ten to twenty years bring the same small faults to many of them. Frames dry and settle, builder-grade hinges loosen, and outside caulk reaches the end of its life.',
      ],
    },
    look: [
      {
        title: 'Cracks at the corners of doors and windows',
        text: 'Thin ones usually come from settling. Tape and fill them once they stop changing.',
        service: 'ceilings-and-cracks',
      },
      {
        title: 'Doors that swing or miss the latch',
        text: 'Short hinge screws are often the cause. Longer ones reach the framing.',
        service: 'interior-doors',
      },
      {
        title: 'Big TVs and tall storage',
        text: 'Open-plan rooms invite both. Each one belongs in the studs, not in plastic plugs.',
        service: 'tv-mounting',
      },
      { title: 'Caulk around windows and trim', text: 'If it has split or pulled away, water and hot air get in.', service: 'caulking-and-weatherstripping' },
    ],
    know: {
      title: 'Check with your HOA first',
      text: 'Many newer neighborhoods have rules for fences, exterior paint and anything seen from the street. Ask for approval in writing before outside work is booked.',
    },
    jobs: ['drywall', 'door', 'tv-mount', 'shelf', 'furniture', 'caulk'],
    faqs: [
      {
        question: 'Is a small crack in a new house covered by the builder?',
        answer: 'It may be. Many builders give a limited warranty on finishes in the first year, so check your papers before you pay anyone to fix it.',
      },
      {
        question: 'Can one visit finish a whole move-in list?',
        answer: 'Often. TVs, shelves, blinds and flat-pack furniture work well together, because they use the same tools.',
      },
    ],
    posts: ['why-doors-stick-in-clay-soil', 'hang-curtains-level', 'half-day-or-full-day'],
  },
  {
    id: 'plano',
    name: 'Plano',
    summary: 'Homes at the age when many small things wear out together',
    seo: {
      title: 'Handyman in Plano, TX',
      description: 'Repairs for Plano homes that are 25 to 50 years old: worn sliding doors, tired gutters, sagging fences and old seals, on one list.',
    },
    heading: 'Handyman repairs for Plano’s established homes',
    lead: 'A house of 30 or 40 is not falling apart. A dozen small parts have simply reached the same birthday.',
    photo: 'hinge',
    homes: {
      title: 'Most homes here date from before 2000',
      text: [
        'A City of Plano housing plan puts about four in five homes before 2000, and close to one in five before 1980.',
        'At that age the structure is usually sound. The moving parts are what give up: rollers, hinges, latches, seals and gutter hangers, often within a few years of each other.',
      ],
    },
    look: [
      {
        title: 'Patio doors that need two hands',
        text: 'Rollers wear flat after decades of use. New ones cost far less than a new door.',
        service: 'sliding-doors-and-windows',
      },
      { title: 'Gutters that pull away', text: 'Older spikes lose their grip. Screw-in hangers hold better in the same board.', service: 'gutters' },
      { title: 'Fence posts that rock', text: 'Wood posts rot at the soil line first. Push each one before you buy boards.', service: 'fence-repair' },
      {
        title: 'Cabinet hinges that will not stay tight',
        text: 'The screw hole has worn out. It can be rebuilt in a few minutes.',
        service: 'cabinets-and-drawers',
      },
    ],
    know: {
      title: 'Was it built before 1978?',
      text: 'Some Plano homes were. Paint that old may contain lead, and paid work that disturbs it needs a firm certified by the EPA. Give us the year with your list.',
    },
    jobs: ['sliding-door', 'gutter', 'gate', 'cabinet', 'door', 'caulk'],
    faqs: [
      {
        question: 'Repair the old sliding door or replace it?',
        answer: 'Repair it if the glass is clear and the frame is straight. Fog between the panes or a bent frame points to replacement.',
      },
      {
        question: 'What should I do first in a 1980s house?',
        answer: 'Anything that lets water in. Gutters, outside caulk and door seals come before paint and handles.',
      },
    ],
    posts: ['repair-or-replace-a-door', 'gutters-before-storm-season', 'seal-doors-against-summer-heat'],
  },
  {
    id: 'mckinney',
    name: 'McKinney',
    summary: 'A historic center with its own rules, and new streets around it',
    seo: {
      title: 'Handyman in McKinney, TX',
      description:
        'McKinney repairs, old and new: wood windows and porches near the historic center, first repairs in newer streets, and when the city must approve.',
    },
    heading: 'Handyman repairs in old and new McKinney',
    lead: 'Two houses a few streets apart can be a hundred years apart. The right repair for one can be the wrong one for the other.',
    photo: 'outside',
    homes: {
      title: 'Two kinds of house in one town',
      text: [
        'McKinney has a historic overlay district around its old center. Homes there can have wood windows, porches, solid doors and plaster walls.',
        'Farther out are newer subdivisions with drywall and standard-size parts. We ask which kind you have before anything else, because the tools and the rules both change.',
      ],
    },
    look: [
      {
        title: 'Solid doors in old frames',
        text: 'Plane as little as possible. The hinge side usually gives more than the edge does.',
        service: 'interior-doors',
      },
      {
        title: 'Plaster, not drywall',
        text: 'It cracks and holds screws differently. Tell us, so the right fixings come along.',
        service: 'shelves-and-pictures',
      },
      { title: 'Gates and side fences', text: 'Rehanging a gate as it was is a repair. Changing its style may need approval.', service: 'gates' },
      {
        title: 'Drafts around older windows',
        text: 'Sealing keeps the original window, which is often what the district wants.',
        service: 'caulking-and-weatherstripping',
      },
    ],
    know: {
      title: 'In the historic district, ask the city first',
      text: 'McKinney requires a Certificate of Appropriateness before work starts on many changes you can see from the street, such as windows, siding, outside doors and new fences. Work inside is not reviewed.',
    },
    jobs: ['door', 'gate', 'shelf', 'caulk', 'drywall', 'paint'],
    faqs: [
      {
        question: 'How do I know if my house is in the district?',
        answer: 'The city has a map of the historic overlay on its website, and its Historic Preservation Office can confirm an address.',
      },
      {
        question: 'Can I paint my old brick?',
        answer: 'The city strongly recommends that you do not paint brick that has never been painted. Paint can also trap water in soft old brick.',
      },
    ],
    posts: ['repair-or-replace-a-door', 'fix-a-loose-handrail', 'questions-to-ask-a-handyman'],
  },
  {
    id: 'garland',
    name: 'Garland',
    summary: 'Solid postwar homes with a few decades of old fixes',
    seo: {
      title: 'Handyman in Garland, TX',
      description: 'Repairs for Garland’s postwar and 1970s homes: old patches, sticking doors, worn seals and fences, with what to know about lead paint.',
    },
    heading: 'Handyman repairs for Garland’s postwar homes',
    lead: 'A home from the sixties or seventies has been repaired before, and not always well. We start by finding out what the last person did.',
    photo: 'patch',
    homes: {
      title: 'About half were built before 1980',
      text: [
        'Census-based figures put the middle of Garland’s housing at around 1978, so about half of its homes are older than that.',
        'Homes of this age have had several owners and several fixes. Three layers of caulk, two kinds of anchor in one hole and a door trimmed twice are all normal finds.',
      ],
    },
    look: [
      {
        title: 'Patches that show',
        text: 'Old filler without tape cracks again. Cutting it back and taping it once is quicker than filling it every year.',
        service: 'drywall-repair',
      },
      {
        title: 'Every door in the hall sticks',
        text: 'One door is a hinge. Several at once can be the ground moving, and that needs a different expert first.',
        service: 'interior-doors',
      },
      { title: 'Caulk on top of caulk', text: 'New sealant needs a clean joint, so all the old layers come out.', service: 'caulking-and-weatherstripping' },
      { title: 'Stair rails and steps', text: 'Brackets work loose slowly, so nobody notices until someone leans on one.', service: 'grab-bars-and-rails' },
    ],
    know: {
      title: 'Lead paint is a real question here',
      text: 'Homes built before 1978 may have it. Paid work that disturbs old paint must be done by a firm certified by the EPA. Small jobs that leave the paint alone are not affected.',
    },
    jobs: ['drywall', 'door', 'caulk', 'grab-bar', 'gate', 'paint'],
    faqs: [
      {
        question: 'How do I find out when my house was built?',
        answer: 'Your county appraisal district lists the year for each address on its website, free of charge.',
      },
      {
        question: 'Can you work with old fixings and sizes?',
        answer: 'Usually. Send a photo with a tape measure in it. If the part is no longer made, we tell you what fits in its place.',
      },
    ],
    posts: ['why-doors-stick-in-clay-soil', 'fix-a-loose-handrail', 'what-to-fix-before-an-appraisal'],
  },
  {
    id: 'mansfield',
    name: 'Mansfield',
    summary: 'Family homes with fences, garages and gutters to look after',
    seo: {
      title: 'Handyman in Mansfield, TX',
      description: 'Repairs for Mansfield’s newer family homes: first fence repairs, garage storage, gutters after storms and assembly jobs on one list.',
    },
    heading: 'Handyman repairs around a Mansfield home',
    lead: 'Garage, fence, gutters, playroom. In a family home the list grows from the outside in.',
    photo: 'garage',
    homes: {
      title: 'Half the homes date from the 2000s or later',
      text: [
        'Census figures put the middle of Mansfield’s housing at 2004, more than ten years newer than Texas as a whole. Nearly four in five homes are single-family houses.',
        'A fence or a garage door seal from that time is now reaching its first real repair. Inside, it is mostly storage, assembly and wear from children.',
      ],
    },
    look: [
      {
        title: 'The first fence posts to go',
        text: 'A wood fence often needs its first posts and boards while the rest still has years left.',
        service: 'fence-repair',
      },
      {
        title: 'Garage storage that stands on the floor',
        text: 'Shelves fixed to studs clear the floor and cannot tip.',
        service: 'desks-and-shelving-units',
      },
      { title: 'Gutters after a storm', text: 'Look for dips, dents and stains on the wall below. Each one shows where water escapes.', service: 'gutters' },
      { title: 'Bunk beds, desks and wardrobes', text: 'Several boxes in one visit cost less effort than one box a month.', service: 'beds-and-wardrobes' },
    ],
    know: {
      title: 'Call 811 before you dig',
      text: 'A new fence post means a deep hole. In Texas, a free call or online request to 811 gets buried lines marked first. Allow a few working days for it.',
    },
    jobs: ['gate', 'gutter', 'gutter-cleaning', 'garage-door', 'furniture', 'shelf'],
    faqs: [
      {
        question: 'Who pays for a shared fence?',
        answer: 'That is between you and your neighbor. Your survey, your HOA papers and a friendly talk come before the repair.',
      },
      {
        question: 'My garage door is loud. Is it dangerous?',
        answer: 'Noise alone is often dry rollers. A crooked door, a loose cable or a gap in the spring means stop using it and call a specialist.',
      },
    ],
    posts: ['gutters-before-storm-season', 'half-day-or-full-day', 'get-ready-for-a-hard-freeze'],
  },
  {
    id: 'fort-worth',
    name: 'Fort Worth',
    summary: 'From wood bungalows to new builds, with every kind of wall',
    seo: {
      title: 'Handyman in Fort Worth, TX',
      description:
        'Repairs across Fort Worth’s mix of homes: wood bungalows, brick ranches and new builds, and what historic districts ask you to check first.',
    },
    heading: 'Handyman repairs for every kind of Fort Worth home',
    lead: 'A wood bungalow, a brick ranch and a new build need three different approaches to the same crooked door.',
    photo: 'walkthrough',
    homes: {
      title: 'No typical house, so we ask first',
      text: [
        'Fort Worth has several historic districts with their own design rules. In Fairmount, the city describes the wood frame bungalow as the most common kind of house.',
        'Elsewhere there are brick homes from every decade and new streets at the edge of the city. The wall, the frame and the age decide how a repair is done.',
      ],
    },
    look: [
      {
        title: 'Original wood windows and doors',
        text: 'Local guidelines favor keeping them. A careful repair often does more than a replacement.',
        service: 'doors',
      },
      { title: 'Porch steps and decks', text: 'Wood close to the ground softens first. Check it before you paint it.', service: 'deck-boards' },
      {
        title: 'Walls of unknown make',
        text: 'Plaster, drywall and brick can all turn up in one house. A test hole behind the shelf tells us which.',
        service: 'shelves-and-pictures',
      },
      { title: 'Siding and paths to wash', text: 'Old wood siding needs low pressure, or no washer at all.', service: 'pressure-washing' },
    ],
    know: {
      title: 'Historic district? Get the certificate first',
      text: 'Fort Worth asks for a Certificate of Appropriateness before permits or work on the outside of a historic property. City staff can tell you if your street is covered.',
    },
    jobs: ['door', 'sliding-window', 'shelf', 'pressure-wash', 'paint', 'gutter'],
    faqs: [
      {
        question: 'Do I need a permit for small repairs?',
        answer: 'Often not for like-for-like repairs, but the city decides. Ask its development services team before work on structure, wiring or plumbing.',
      },
      {
        question: 'Can you repair an old wood window?',
        answer: 'We can free a painted sash, replace a cord and seal drafts. In a home built before 1978, a firm with EPA lead certification must do it.',
      },
    ],
    posts: ['fix-a-loose-handrail', 'repair-or-replace-a-door', 'seal-doors-against-summer-heat'],
  },
];
