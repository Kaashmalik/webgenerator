/** Read on each maker's own product page on this date. A fact without a page behind it does not belong here: leave it out or say it is not stated. */
export const checkedOn = 'December 23, 2026';

export const kits = [
  {
    name: 'Govee Permanent Outdoor Lights Pro',
    source: 'https://us.govee.com/products/govee-rgbicww-led-permanent-outdoor-lights',
    facts: {
      'Lights and water': 'Lights IP67, control box IP65. The power adapter is for indoor use',
      'Cut to fit': 'Yes',
      'Longest run': 'Up to 200 ft. Past 150 ft it needs a Govee driver module',
      'Works with': 'Matter, Alexa and Google Assistant',
      'Held up by': 'Adhesive and clips',
      Temperature: '-4°F to 140°F',
    },
  },
  {
    name: 'Govee Permanent Outdoor Lights 2',
    source: 'https://us.govee.com/products/govee-permanent-outdoor-lights-2',
    facts: {
      'Lights and water': 'Lights IP67, control box and adapter IP65',
      'Cut to fit': 'No',
      'Longest run': 'Up to 150 ft',
      'Works with': 'Matter and Alexa',
      'Held up by': 'Adhesive and clips, with screws included',
      Temperature: 'Not checked',
    },
  },
  {
    name: 'eufy Permanent Outdoor Lights E22, 100 ft',
    source: 'https://www.eufy.com/products/t8l02121',
    facts: {
      'Lights and water': 'Controller IP65, adapter IP67. For the lights the page says IP65 in one place and up to IP67 in another',
      'Cut to fit': 'No',
      'Longest run': 'Up to nine 16.4 ft strings',
      'Works with': 'Alexa and Google Assistant. Matter is not stated',
      'Held up by': 'Adhesive. Screws are strongly recommended',
      Temperature: '-4°F to 140°F',
    },
  },
] as const;

/** What each fact changes on a real house. General advice, not a claim about a maker. */
export const before = [
  {
    title: 'Where the plug goes',
    text: 'An adapter made for indoor use needs an indoor outlet or a covered place the maker allows. Look at this before you count feet.',
  },
  { title: 'Your corners', text: 'A kit you can’t cut leaves spare lights at the end of a run. Measure each straight section, not the whole house.' },
  { title: 'Your wall and trim', text: 'Adhesive needs a clean, dry, smooth surface. Rough wood, brick and old paint usually need screws.' },
] as const;
