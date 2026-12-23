import type { Faq, Job } from '@mtk/site-schema';
import type { PhotoName } from '../photos.ts';
import { site } from '../site.ts';
import { topics } from './services.ts';

export type Person = {
  id: string;
  name: string;
  role: string;
  /** Service ids. The first is this person's own field; the others are where they help out. */
  fields: [string, ...string[]];
  seo: { title: string; description: string };
  lead: string;
  portrait: PhotoName;
  work: PhotoName;
  /** How they go about a job, in order. */
  approach: { title: string; text: string }[];
  tools: string[];
  tip: { title: string; text: string };
  jobs: Job['id'][];
  faqs: Faq[];
};

/** Said on every team page. */
/** Invented people for the demo. No licenses, years of experience, ratings or background checks: a real client adds its own, with proof. */
export const team: Person[] = [
  {
    id: 'daniel-mercer',
    name: 'Daniel Mercer',
    role: 'Doors and windows',
    fields: ['doors', 'general-repairs'],
    seo: {
      title: 'Daniel Mercer, Doors and Windows',
      description:
        'Meet Daniel, the door and window technician at Tally Home Repair: how he finds why a door sticks, the tools he brings and the jobs he takes.',
    },
    lead: 'Daniel finds out why a door moved before he takes a plane to it.',
    portrait: 'danielPortrait',
    work: 'hinge',
    approach: [
      { title: 'Watch it close', text: 'He opens and closes the door slowly and marks where it first touches.' },
      { title: 'Start at the hinge', text: 'Longer screws into the frame lift most sagging doors. That comes first, because it takes nothing off the door.' },
      { title: 'Trim last', text: 'If it still rubs, he planes a little, seals the bare edge and tries it again.' },
    ],
    tools: ['Hinge screws in three lengths', 'Block plane and sanding block', 'Rollers and strike plates in common sizes', 'Level and a set of thin shims'],
    tip: {
      title: 'Try the paper test',
      text: 'Close the door on a strip of paper and pull. Where it grips hard, the door is touching. Where it slides out freely at an outside door, air gets in.',
    },
    jobs: ['door', 'sliding-door', 'sliding-window', 'garage-door', 'caulk'],
    faqs: [
      {
        question: 'Does Daniel replace whole doors?',
        answer: 'We cover repairs and a like-for-like interior door in a sound frame. A new outside door with its frame goes to a door company.',
      },
      {
        question: 'Will he fix a garage door spring?',
        answer: 'No. Springs and cables hold a dangerous load. He looks at the small faults and sends the rest to a specialist.',
      },
    ],
  },
  {
    id: 'maya-torres',
    name: 'Maya Torres',
    role: 'Drywall and painting',
    fields: ['drywall-and-painting'],
    seo: {
      title: 'Maya Torres, Drywall and Painting',
      description:
        'Meet Maya, the drywall and paint technician at Tally Home Repair: how she hides a patch, what she needs to know first and the jobs she takes.',
    },
    lead: 'Maya’s best work is the wall nobody looks at twice.',
    portrait: 'mayaPortrait',
    work: 'mayaWork',
    approach: [
      { title: 'Ask what caused it', text: 'A doorknob is simple. A stain or a growing crack needs its cause found before any filler goes on.' },
      { title: 'Build it up thin', text: 'Three thin coats, each wider than the last, dry flatter than one thick one.' },
      { title: 'Paint to a corner', text: 'Paint that stops in the middle of a wall shows. She takes it to the nearest corner when the match is not perfect.' },
    ],
    tools: ['Wide and narrow taping knives', 'Paper tape and setting compound', 'Sanding pole with a dust hose', 'Canvas drop cloths'],
    tip: {
      title: 'Check a patch with a flashlight',
      text: 'Hold the light flat against the wall and look along it. Every ridge throws a shadow. Sand those before you paint.',
    },
    jobs: ['drywall', 'paint', 'caulk'],
    faqs: [
      {
        question: 'Can Maya match my old paint?',
        answer:
          'A leftover can is best. Without one, a paint store can match a chip about the size of a coin. Old paint fades, so a full wall often looks better.',
      },
      {
        question: 'What about homes built before 1978?',
        answer: 'They may have lead paint. Paid work that disturbs it needs a firm certified by the EPA, so tell us the year the house was built.',
      },
    ],
  },
  {
    id: 'owen-blake',
    name: 'Owen Blake',
    role: 'Mounting and shelves',
    fields: ['mounting-and-shelves', 'furniture-assembly'],
    seo: {
      title: 'Owen Blake, Mounting and Shelves',
      description:
        'Meet Owen, the mounting technician at Tally Home Repair: how he finds solid backing, checks heights with you and hangs shelves, TVs and rails.',
    },
    lead: 'Owen measures twice, asks you to stand back, and then measures once more.',
    portrait: 'owenPortrait',
    work: 'owenWork',
    approach: [
      { title: 'Find what holds', text: 'He finds the studs and checks for pipes and cables before he picks a height.' },
      { title: 'Agree it on the wall', text: 'Painter’s tape shows the shape and the height. You move it until it looks right.' },
      { title: 'Load it, then leave', text: 'Every shelf, bar and bracket gets tested with weight before he packs up.' },
    ],
    tools: ['Stud finder and a strong magnet', 'Two-foot and four-foot levels', 'Anchors for drywall, brick and tile', 'Dust shield for the drill'],
    tip: {
      title: 'Hang to the eye, not to the ceiling',
      text: 'Old houses are rarely square. A level shelf can look crooked beside a sloping ceiling, so step back and look before you drill.',
    },
    jobs: ['shelf', 'tv-mount', 'grab-bar'],
    faqs: [
      {
        question: 'Can Owen hide the TV cables?',
        answer: 'He runs them in a slim cover you can paint. A power cable inside the wall, or a new outlet, is work for a licensed electrician.',
      },
      {
        question: 'Do I need to buy the anchors?',
        answer: 'No. Tell us what you are hanging and what the wall is made of, and the right fixings go on the quote.',
      },
    ],
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'Furniture assembly',
    fields: ['furniture-assembly', 'mounting-and-shelves'],
    seo: {
      title: 'Priya Nair, Furniture Assembly',
      description: 'Meet Priya, the furniture assembly technician at Tally: how she sorts the parts, squares a frame and what to have ready for her.',
    },
    lead: 'Priya opens every bag, counts every bolt, and only then picks up a tool.',
    portrait: 'priyaPortrait',
    work: 'priyaWork',
    approach: [
      { title: 'Count first', text: 'Parts are laid out and checked against the list. A missing bolt is better found at the start.' },
      { title: 'Tighten at the end', text: 'Bolts stay a little loose until the frame is square. Then each one is tightened in turn.' },
      { title: 'Make it safe', text: 'Tall pieces get fixed to the wall with the kit that came in the box, or a stronger one.' },
    ],
    tools: ['Hex keys and a low-torque driver', 'Rubber mallet', 'Corner clamps and a square', 'Small bowls to sort the hardware'],
    tip: {
      title: 'Build it where it will stand',
      text: 'A finished wardrobe may not fit through the bedroom door, and tilting it up can catch the ceiling. Measure the height corner to corner first.',
    },
    jobs: ['furniture', 'shelf', 'cabinet'],
    faqs: [
      {
        question: 'Can Priya take apart my old furniture?',
        answer: 'Yes, if you ask in the quote form. Taking it away is a separate job for a junk removal service.',
      },
      {
        question: 'What if a part is missing?',
        answer: 'She builds as far as is safe, gives you the part number, and you order it from the maker. We agree the return visit with you.',
      },
    ],
  },
  {
    id: 'marcus-reed',
    name: 'Marcus Reed',
    role: 'Gutters and outside',
    fields: ['gutters-and-outside', 'doors'],
    seo: {
      title: 'Marcus Reed, Gutters and Outside',
      description:
        'Meet Marcus, the outside repairs technician at Tally Home Repair: how he checks a fence post, a gutter run or a gate, and what he looks at first.',
    },
    lead: 'Marcus starts at the ground, because that is where most outside repairs begin.',
    portrait: 'marcusPortrait',
    work: 'marcusWork',
    approach: [
      { title: 'Push the post', text: 'If it moves, new boards will not help. The post comes first.' },
      { title: 'Follow the water', text: 'He looks at where rain runs and where it sits. Rot and rust are usually close by.' },
      { title: 'Fasten for weather', text: 'Outside screws are coated or stainless, so they do not stain the wood or snap in three years.' },
    ],
    tools: ['Ladder with a standoff', 'Post level and string line', 'Exterior screws and gutter hangers', 'Gutter scoop and a hose nozzle'],
    tip: {
      title: 'Poke the wood',
      text: 'Press a screwdriver into a fence post just above the soil. If it sinks in easily, the wood is soft and the post needs more than a new board.',
    },
    jobs: ['gutter-cleaning', 'gutter', 'gate', 'pressure-wash'],
    faqs: [
      {
        question: 'Will Marcus go on the roof?',
        answer: 'No. He works from a ladder at the gutter. Anything on the roof itself goes to a roofer.',
      },
      {
        question: 'What if it rains on the day?',
        answer: 'Ladders and wet ground do not mix. We move the outside jobs and keep any inside ones you have on the list.',
      },
    ],
  },
  {
    id: 'elena-rossi',
    name: 'Elena Rossi',
    role: 'General repairs',
    fields: ['general-repairs', 'drywall-and-painting'],
    seo: {
      title: 'Elena Rossi, General Repairs',
      description: 'Meet Elena, the general repairs technician at Tally: how she works through a mixed list, and which jobs go to a licensed trade.',
    },
    lead: 'Elena likes the lists with nine different things on them.',
    portrait: 'elenaPortrait',
    work: 'elenaWork',
    approach: [
      { title: 'Walk the whole list', text: 'She looks at every item before she starts, so the noisy and dusty jobs are done together.' },
      { title: 'Cheapest cause first', text: 'A loose screw before a new hinge. A clean aerator before a new faucet.' },
      {
        title: 'Say when it is not ours',
        text: 'Texas licenses plumbing and electrical work. She tells you which items need that trade before any work starts.',
      },
    ],
    tools: ['Adjustable wrenches and pliers', 'Cabinet hinges, pins and slides', 'Flashlight and inspection mirror', 'Fan blade balancing kit'],
    tip: {
      title: 'Keep the broken bit',
      text: 'The screw, clip or washer that fell out is the fastest way to find a match. Tape it to the thing it came from.',
    },
    jobs: ['cabinet', 'fan', 'faucet', 'shelf', 'door'],
    faqs: [
      {
        question: 'Does Elena repair faucets?',
        answer:
          'She checks the fault and tells you what it needs. In Texas, plumbing repairs are licensed work, so who does the repair is confirmed before you book.',
      },
      {
        question: 'What if my job has no name?',
        answer: 'Describe what it does, or no longer does, in the quote form. A sentence is enough to start.',
      },
    ],
  },
];

/** The person whose own field this service or job page belongs to. */
export function expertFor(serviceId: string): Person {
  const field = topics.find((topic) => topic.id === serviceId)?.parent ?? serviceId;
  const person = team.find((item) => item.fields[0] === field);
  if (!person) throw new Error(`No team member covers "${serviceId}"`);
  return person;
}
export const firstName = (person: Person) => person.name.split(' ')[0]!;
export const fieldNames = (person: Person) => person.fields.map((id) => site.services.find((service) => service.id === id)!.title);
