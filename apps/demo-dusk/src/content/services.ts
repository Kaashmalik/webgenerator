import type { Faq } from '@mtk/site-schema';

export type ServiceDetail = {
  heading: string;
  lead: string;
  included: string[];
  /** What must be settled before a visit is agreed. */
  confirm: string[];
  /** Work we pass to another trade, said before anyone books. */
  notThis: string;
  prepare: string;
  faqs: Faq[];
};

/** Sample copy, pending client confirmation. What a technician does and does not do must be confirmed by the client before any real use. */
export const serviceDetails: Record<string, ServiceDetail> = {
  roofline: {
    heading: 'One line of light, drawn along your roof',
    lead: 'Small LEDs in a slim track under the roof edge. They stay up all year, so nobody climbs a ladder in December.',
    included: [
      'Roof edge measured and drawn on a photo of your house',
      'Track matched to your trim color',
      'Lights, controller and app set up',
      'A walk around the house together after dark',
    ],
    confirm: [
      'Number of floors, and how the roof edge can be reached',
      'The length of roofline to light',
      'The state and material of the trim',
      'Where the nearest outdoor power is',
    ],
    notThis: 'If the controller needs a new outlet, a licensed electrician does that part. Loose or rotten trim is repaired first.',
    prepare: 'Send one photo of the front from the street. Tell us how many floors the house has.',
    faqs: [
      {
        question: 'Does the track damage the roof?',
        answer: 'It fixes to the trim under the roof edge, not to the shingles. We show you the fixing points before we start.',
      },
      {
        question: 'Will it work with lights or an app I already have?',
        answer:
          'Do not count on it. Systems from different makers often do not mix. Send us the brand and model, and we check the maker’s own documents before we promise anything.',
      },
    ],
  },
  path: {
    heading: 'See the step, not the bulb',
    lead: 'Low lights along paths, steps and driveways. Enough to walk by, and not enough to wake the street.',
    included: [
      'Light positions marked with flags first',
      'Shielded lights that point down',
      'Cable buried or hidden along edges',
      'Brightness set on a dark evening',
    ],
    confirm: [
      'Which path, steps or driveway, and its rough length',
      'Where outdoor power is now',
      'Sprinkler lines, pipes and roots along the route',
      'Existing lights you want to keep',
    ],
    notThis: 'New underground mains power is work for a licensed electrician. We dig only after buried lines are marked.',
    prepare: 'Walk the path after dark and note where you slow down. Those spots come first.',
    faqs: [
      {
        question: 'How many lights does a path need?',
        answer: 'Usually fewer than people expect. We start with the turns and the steps, then look at it at night before adding more.',
      },
      {
        question: 'Can you add to my existing path lights?',
        answer: 'Often, if the transformer has room and the voltage matches. Send a photo of its label and we check first.',
      },
    ],
  },
  trees: {
    heading: 'The best thing in the yard is already there',
    lead: 'A light at the foot of a tree turns bark and branches into the view from your window.',
    included: [
      'A night walk to choose the right trees',
      'Lights aimed from the ground up',
      'Glare checked from your windows and next door',
      'Slack left so the tree can grow',
    ],
    confirm: [
      'Which trees or beds, and their rough height',
      'The window or seat you view them from',
      'Where outdoor power is now',
      'Neighbors’ windows that face the light',
    ],
    notThis: 'Pruning and unhealthy trees are for an arborist. We never screw a light into a living trunk.',
    prepare: 'Pick the window you look out of most. We aim the light for that view.',
    faqs: [
      {
        question: 'Will it bother the neighbors?',
        answer: 'We aim away from their windows and check from the property line. A timer switches the lights off at the hour you choose.',
      },
      {
        question: 'Do you need to dig?',
        answer: 'Usually a shallow trench for low-voltage cable. We agree the route with you, and buried lines are marked before any digging.',
      },
    ],
  },
  patio: {
    heading: 'Stay outside for one more hour',
    lead: 'Warm, low light over a table, a deck or a pergola. Bright enough to see dinner, soft enough to see the stars.',
    included: [
      'Lights sized to the table, deck or pergola',
      'Posts and anchors checked for weight',
      'Weatherproof fittings',
      'A dimmer within reach of your chair',
    ],
    confirm: ['The size of the patio, deck or pergola', 'What the lights can be fixed to', 'Where outdoor power is now', 'Whether the area is open to rain'],
    notThis: 'Ceiling fans, heaters and new outdoor outlets need a licensed electrician.',
    prepare: 'Set the table where you like it, then take a photo. We plan around how you really use the space.',
    faqs: [
      {
        question: 'Can the lights stay out all winter?',
        answer: 'Fittings made for outdoors can. Fabric shades and paper lanterns should come in, and we tell you which is which.',
      },
      { question: 'Can you hang lights without a pergola?', answer: 'Sometimes, from posts or a sound wall. We check what can carry the weight first.' },
    ],
  },
  holidays: {
    heading: 'Every holiday, already on the roof',
    lead: 'The same roofline lights turn orange in October and red and green in December. You choose from your phone.',
    included: [
      'Holiday scenes set up for you',
      'A yearly schedule you can change',
      'Lights that turn themselves off at bedtime',
      'A short lesson, so you can make your own scenes',
    ],
    confirm: [
      'Whether you already have permanent roofline lights',
      'The brand and model of the controller',
      'Which holidays you want set up',
      'Any quiet hours or neighborhood rules',
    ],
    notThis: 'We do not put up inflatables or yard displays.',
    prepare: 'List the days you celebrate and the colors you like for each.',
    faqs: [
      { question: 'Do I need permanent lights for this?', answer: 'Yes. This is a way of using roofline lights. If you do not have them yet, start there.' },
      {
        question: 'Can you set up a system someone else installed?',
        answer: 'Only if its app or controller allows it. Tell us the brand and model, and we confirm from the maker’s documents before booking.',
      },
    ],
  },
  care: {
    heading: 'When one bulb goes dark',
    lead: 'We find the fault, fix it and clean the rest while the ladder is out, whether or not we put the lights in.',
    included: ['Dark sections traced and replaced', 'Lenses cleaned and lights aimed again', 'Loose track and cable fixed', 'Timers and app settings checked'],
    confirm: [
      'What is dark, flickering or loose',
      'The brand and model on the controller or transformer',
      'Roughly how old the lights are',
      'How high the lights are',
    ],
    notThis: 'If a breaker keeps tripping, stop using the lights and call a licensed electrician.',
    prepare: 'Take a photo at night showing which part is dark, and find the brand on the controller if you can.',
    faqs: [
      {
        question: 'Can you repair lights you did not install?',
        answer: 'Often. It depends on whether matching parts are still made. We tell you before you pay for a visit.',
      },
    ],
  },
};
