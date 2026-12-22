/** Light plans drawn in code. They are ideas, not finished customer work. All sizes are on a 400 x 260 drawing. */
export type Concept = {
  id: string;
  title: string;
  place: string;
  service: string;
  idea: string;
  why: string;
  walls?: string;
  roof?: string;
  trim?: string;
  windows: [x: number, y: number, width: number, height: number][];
  /** Lines of light: from x, y to x, y. */
  runs: [number, number, number, number][];
  /** Single lights that wash a wide area. */
  glows: [x: number, y: number, radius: number][];
};

export const concepts: Concept[] = [
  {
    id: 'bungalow',
    title: 'The long, low bungalow',
    place: 'Roofline',
    service: 'roofline',
    idea: 'One unbroken line along the front.',
    why: 'A low house looks wider at night when the line has no gaps.',
    walls: 'M58 146H342V216H58Z',
    roof: 'M38 146L92 98H308L362 146Z',
    trim: 'M180 164H214V216H180Z',
    windows: [
      [84, 164, 66, 30],
      [246, 164, 66, 30],
    ],
    runs: [[40, 150, 360, 150]],
    glows: [],
  },
  {
    id: 'gable',
    title: 'The steep gable',
    place: 'Roofline',
    service: 'roofline',
    idea: 'Both slopes lit, and nothing on the walls.',
    why: 'The point of the roof is the part people remember.',
    walls: 'M112 118H288V216H112Z',
    roof: 'M96 122L200 34 304 122H284L200 52 116 122Z',
    trim: 'M184 168H216V216H184ZM116 122L200 52 284 122Z',
    windows: [
      [134, 138, 36, 26],
      [230, 138, 36, 26],
      [186, 90, 28, 26],
      [134, 178, 34, 24],
      [232, 178, 34, 24],
    ],
    runs: [
      [100, 122, 200, 40],
      [200, 40, 300, 122],
    ],
    glows: [],
  },
  {
    id: 'garage',
    title: 'The wide garage',
    place: 'Roofline',
    service: 'holidays',
    idea: 'Light over the garage door, then up the gable.',
    why: 'A garage faces the street, so it should not be the dark half of the house.',
    walls: 'M40 140H200V216H40ZM200 112H356V216H200Z',
    roof: 'M28 142L52 104H200V142ZM186 116L278 50 370 116Z',
    trim: 'M58 162H182V216H58ZM262 172H294V216H262Z',
    windows: [
      [218, 134, 34, 26],
      [304, 134, 34, 26],
      [264, 82, 28, 22],
    ],
    runs: [
      [32, 146, 196, 146],
      [190, 118, 278, 56],
      [278, 56, 366, 118],
    ],
    glows: [],
  },
  {
    id: 'path',
    title: 'The path with two steps',
    place: 'Garden',
    service: 'path',
    idea: 'Six low lights, closest together at the steps.',
    why: 'Your eye follows the lights to the door, and your feet find the steps.',
    walls: 'M158 62H242V116H158Z',
    roof: 'M146 64L200 26 254 64Z',
    trim: 'M150 260L184 116H216L250 260ZM166 176H234V182H166ZM160 200H240V206H160Z',
    windows: [[188, 78, 24, 38]],
    runs: [],
    glows: [
      [172, 132, 17],
      [228, 132, 17],
      [156, 170, 21],
      [244, 170, 21],
      [140, 214, 27],
      [260, 214, 27],
    ],
  },
  {
    id: 'oak',
    title: 'The oak by the window',
    place: 'Garden',
    service: 'trees',
    idea: 'One light at the roots, aimed into the branches.',
    why: 'One lit tree has more depth than five lit bushes.',
    walls: 'M20 120H104V216H20Z',
    roof: 'M8 122L62 78 116 122Z',
    trim: 'M238 216V150L204 116 212 110 240 138V96H252V140L286 104 294 110 254 152V216ZM246 26C296 26 330 58 326 96 330 128 296 140 246 138 196 140 162 128 166 96 162 58 196 26 246 26Z',
    windows: [[44, 142, 36, 36]],
    runs: [],
    glows: [
      [246, 204, 44],
      [246, 92, 74],
    ],
  },
  {
    id: 'pergola',
    title: 'The table under the pergola',
    place: 'Patio',
    service: 'patio',
    idea: 'Two strings, crossed, on one dimmer.',
    why: 'Light from two sides leaves no shadow on the food.',
    trim: 'M84 88H94V216H84ZM306 88H316V216H306ZM66 76H334V88H66ZM140 172H260V180H140ZM156 180H162V216H156ZM238 180H244V216H238Z',
    windows: [],
    runs: [
      [94, 94, 200, 126],
      [200, 126, 306, 94],
      [94, 120, 200, 98],
      [200, 98, 306, 120],
    ],
    glows: [],
  },
];
