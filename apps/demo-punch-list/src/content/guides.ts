import type { PhotoName } from '../photos.ts';

export type GuideTable = { caption: string; columns: string[]; rows: string[][] };
export type GuideSection = { title: string; text?: string[]; list?: string[]; steps?: string[]; table?: GuideTable };
export const guideTopics = ['Planning', 'Inside', 'Water', 'Outside'] as const;
/** What a guide and a blog post share. Both use components/Article.astro. */
export type Article = {
  id: string;
  topic: string;
  title: string;
  summary: string;
  lead: string;
  seo: { title: string; description: string };
  /** The answer in a sentence or two, before the detail. */
  short: string;
  sections: GuideSection[];
  /** Service or job pages this guide leads to, by id. */
  services: string[];
  photo: PhotoName;
};
export type Guide = Article & { topic: (typeof guideTopics)[number] };

/** General guidance for the demo, written for it. Not a claim about the business, and not a substitute for a licensed trade. */
export const guides: Guide[] = [
  {
    id: 'what-fits-in-a-half-day',
    topic: 'Planning',
    title: 'What fits in a half-day visit',
    summary: 'How to fill four hours without running over',
    lead: 'Handyman visits are often sold as a half day or a full day. Here is how to fill one well.',
    seo: {
      title: 'What Fits in a Half-Day Handyman Visit',
      description: 'How many small repairs fit in a four-hour handyman visit, with usual times, three example lists and the things that make a visit run over.',
    },
    short: 'Four to six small repairs usually fit in four hours, if the parts are in the house and the work is in nearby rooms.',
    sections: [
      {
        title: 'Typical times',
        text: ['These are the times we plan with. Your home, the parts and the access can change them.'],
        table: {
          caption: 'Usual time for common jobs',
          columns: ['Job', 'About'],
          rows: [
            ['Refix a crooked shelf', '30 min'],
            ['Tighten or refit a cabinet door', '30 min'],
            ['Stop a dripping faucet', '45 min'],
            ['Free a sticking door', '45 min'],
            ['Mount a TV', '1 hr'],
            ['Swap a ceiling fan like for like', '1 hr'],
            ['Patch a hole in drywall', '1 hr 30 min'],
            ['Build one piece of furniture', '1 hr 30 min'],
          ],
        },
      },
      {
        title: 'Three lists that fit',
        list: [
          'Kitchen morning: faucet, two cabinet doors, sticking pantry door. About 2 hours 30 minutes.',
          'New home: TV, two shelves, one bed frame. About 3 hours 30 minutes.',
          'Back to normal: drywall patch, bedroom door, ceiling fan. About 3 hours 15 minutes.',
        ],
      },
      {
        title: 'What makes a visit run over',
        list: [
          'Parts that have to be bought during the visit',
          'Compound, paint or glue that must dry between steps',
          'Work spread over the attic, the garage and the yard',
          'A small fault that turns out to have a larger cause',
        ],
      },
      {
        title: 'Leave a little room',
        text: ['Plan three and a half hours of work for a four-hour visit. The spare time covers setting up, cleaning up and one surprise.'],
      },
    ],
    services: ['general-repairs', 'mounting-and-shelves', 'furniture-assembly'],
    photo: 'tools',
  },
  {
    id: 'handyman-or-licensed-trade',
    topic: 'Planning',
    title: 'Handyman or licensed trade?',
    summary: 'Who to call for what, before you book the wrong one',
    lead: 'Some jobs look small and are not. This table helps you call the right person first.',
    seo: {
      title: 'Handyman or Licensed Contractor?',
      description:
        'Which home repairs suit a handyman and which need a licensed electrician, plumber or specialist, with warning signs and how to check a license.',
    },
    short:
      'If the job opens a wall, adds a circuit, moves a pipe or touches gas, call a licensed trade. If it repairs or replaces what is already there, start with a handyman.',
    sections: [
      {
        title: 'Who does what',
        table: {
          caption: 'Common jobs and who usually does them',
          columns: ['Job', 'Usually a handyman', 'Usually a licensed trade'],
          rows: [
            ['Faucet', 'New washer, cartridge or like-for-like swap', 'New pipes, or a leak in the wall'],
            ['Ceiling fan', 'Balancing, or a swap where rules allow', 'New wiring, switch or ceiling box'],
            ['Garage door', 'Seal, loose screws, a first look', 'Springs, cables and openers'],
            ['Gutter', 'Cleaning and refixing brackets', 'Full replacement, or roof repairs'],
            ['Drywall', 'Holes, dents and cracks', 'Mold, or structural movement'],
          ],
        },
      },
      {
        title: 'Stop and call right away',
        list: [
          'You smell gas: leave the house, then call the gas company from outside',
          'An outlet or switch is hot, buzzing or scorched: switch off its breaker',
          'Water is near an electrical panel or a light fitting',
          'A garage door cable is loose or a spring has snapped',
        ],
      },
      {
        title: 'Rules differ by state',
        text: [
          'Many states let an unlicensed handyman do small jobs up to a set value, and the limit differs widely. Some work needs a permit whoever does it.',
          'Check your state’s contractor licensing board. Most have a free license search online.',
        ],
      },
      {
        title: 'What to ask before you book',
        list: [
          'Is this work you are allowed to do here?',
          'Are you insured, and can I see the certificate?',
          'Will I get the price in writing?',
          'What happens if you find something bigger?',
        ],
      },
    ],
    services: ['general-repairs', 'garage-doors', 'ceiling-fans'],
    photo: 'licensedTrade',
  },
  {
    id: 'write-a-punch-list',
    topic: 'Planning',
    title: 'How to write a punch list',
    summary: 'A ten-minute walk that saves an hour on the day',
    lead: 'Builders use a punch list for the last small jobs on a project. It works just as well for a home that is lived in.',
    seo: {
      title: 'How to Write a Home Punch List',
      description:
        'Write a home repair punch list in ten minutes: how to walk the house, what to note for each job, an example list and how to sort it before you book.',
    },
    short: 'Walk the house in one direction, write one line for each fault, and say what it does rather than what you think is broken.',
    sections: [
      {
        title: 'The ten-minute walk',
        steps: [
          'Start at the front door with your phone and keep the wall on your right.',
          'Open and close each door, drawer and window you pass.',
          'Run each tap for a few seconds and look underneath.',
          'Look up: ceiling marks, fans, tops of doors.',
          'Finish outside: gate, gutters from the ground, garage door.',
        ],
      },
      {
        title: 'Describe the symptom',
        text: ['“Bathroom door rubs at the top corner in wet weather” tells a technician what to bring. “Fix door” does not.'],
        table: {
          caption: 'Weak and useful notes',
          columns: ['Instead of', 'Write'],
          rows: [
            ['Fix faucet', 'Kitchen faucet drips from the spout, one handle'],
            ['Shelf broken', 'Left end of the living room shelf pulled out of drywall'],
            ['Fan', 'Bedroom fan hums but does not turn, light works'],
            ['Gutter', 'Back left corner overflows in heavy rain, one floor'],
          ],
        },
      },
      {
        title: 'Sort it in three',
        list: [
          'Now: leaks, locks and anything that could hurt someone',
          'This visit: things you touch every day',
          'If there is time: scuffs, squeaks and nice-to-haves',
        ],
      },
      { title: 'Add a photo or two', text: ['One photo from across the room and one close up. Put a coin or a hand beside the damage for scale.'] },
    ],
    services: ['general-repairs', 'drywall-repair', 'interior-doors'],
    photo: 'walkthrough',
  },
  {
    id: 'why-doors-stick',
    topic: 'Inside',
    title: 'Why doors stick, and what each sign means',
    summary: 'Read the rub mark before you plane anything',
    lead: 'The place where a door rubs tells you the cause. Find it first, because planing the wrong edge makes the gap worse.',
    seo: {
      title: 'Why Is My Door Sticking? Find the Cause',
      description:
        'A door that rubs at the top, side or bottom has a different cause each time. How to find the spot, what to try first and when to stop and call.',
    },
    short: 'Rubbing at the top on the latch side nearly always means the top hinge is loose. Tighten it before you remove any wood.',
    sections: [
      {
        title: 'Find the spot',
        steps: [
          'Close the door slowly and watch where it first touches.',
          'Slide a sheet of paper around the edge. It stops where the gap closes.',
          'Look for shiny paint or bare wood at that spot.',
          'Lift the door by its handle. If it moves up, a hinge is loose.',
        ],
      },
      {
        title: 'What it usually means',
        table: {
          caption: 'Where a door rubs and why',
          columns: ['Where it rubs', 'Likely cause', 'First thing to try'],
          rows: [
            ['Top, latch side', 'Top hinge loose', 'Tighten it, then try one longer screw'],
            ['Bottom, latch side', 'Bottom hinge set too deep or frame moved', 'Check the gap along the hinge side'],
            ['All along the side', 'Wood swollen by damp', 'Wait for dry weather before planing'],
            ['Along the floor', 'New flooring, or a dropped door', 'Check the hinges, then trim'],
            ['Closes but will not latch', 'Strike plate out of line', 'Move the plate, not the door'],
          ],
        },
      },
      {
        title: 'When to stop',
        list: [
          'Several doors began to stick in the same month',
          'Cracks run from the corners of the frame',
          'The door is fire-rated, often marked on its hinge edge',
          'The paint may be from before 1978 and could contain lead',
        ],
      },
    ],
    services: ['interior-doors', 'doors', 'sliding-doors-and-windows'],
    photo: 'hinge',
  },
  {
    id: 'which-wall-anchor',
    topic: 'Inside',
    title: 'Which wall anchor holds what',
    summary: 'Match the fixing to the wall and the weight',
    lead: 'Most fallen shelves were held by the wrong anchor in the right place. Here is how to choose.',
    seo: {
      title: 'Which Wall Anchor to Use in Drywall',
      description:
        'Plastic, self-drilling, toggle or stud: which wall fixing suits a picture, a shelf, a mirror or a TV, and why the number on the pack misleads.',
    },
    short: 'Go into a stud whenever you can. In plain drywall, use a toggle for anything heavy and treat the weight on the pack as a best case.',
    sections: [
      {
        title: 'Choose by what you hang',
        table: {
          caption: 'Fixings for common items on drywall',
          columns: ['Item', 'Good choice', 'Avoid'],
          rows: [
            ['Small picture', 'Picture hook or nail', 'Sticky strips on textured paint'],
            ['Large mirror', 'Two toggles, or two studs', 'One fixing in the middle'],
            ['Bracket shelf with books', 'Screws into studs', 'Plastic plugs'],
            ['Floating shelf', 'Studs for at least one fixing, toggles for the rest', 'Self-drilling anchors alone'],
            ['TV on a moving arm', 'Studs or solid masonry only', 'Any hollow-wall anchor'],
          ],
        },
      },
      {
        title: 'Find the stud',
        text: [
          'Studs are usually 16 inches apart, center to center, and sometimes 24. Outlets are normally fixed to the side of one, which gives you a place to start.',
        ],
        steps: [
          'Use a stud finder, or a small magnet to find a drywall screw.',
          'Mark both edges of the stud, then aim for the middle.',
          'Test with a thin nail where the bracket will hide it.',
        ],
      },
      {
        title: 'Why the pack number misleads',
        text: [
          'The weight on a pack is usually for a load pulling straight down, in new board. A shelf also pulls outward, and more so the deeper it is.',
          'Count the shelf, what stands on it and someone leaning on it. Then choose a fixing rated well above that.',
        ],
      },
      {
        title: 'Places not to drill',
        list: [
          'Straight above or below an outlet or switch',
          'Behind a shower, tub or kitchen faucet',
          'Where a pipe or duct goes into the wall on the other side',
        ],
      },
    ],
    services: ['shelves-and-pictures', 'tv-mounting', 'mounting-and-shelves'],
    photo: 'wallAnchors',
  },
  {
    id: 'find-your-water-shutoff',
    topic: 'Water',
    title: 'Find your water shutoff before you need it',
    summary: 'Five minutes now, or a wet floor later',
    lead: 'When a hose bursts you have seconds, not minutes. Everyone in the house should know where the valve is.',
    seo: {
      title: 'How to Find Your Main Water Shutoff',
      description:
        'Where the main water shutoff usually is, how to test it safely, which valves stop one sink or toilet, and what to do in the first minute of a leak.',
    },
    short: 'Look where the water pipe enters the house: basement, crawl space, garage or an outside wall. Turn it off once a year so it does not seize.',
    sections: [
      {
        title: 'Where to look',
        list: [
          'Cold climates: inside, on the wall nearest the street, often in the basement',
          'Warm climates: outside, near the hose tap or in a box in the ground',
          'Homes on a slab: garage, utility closet or beside the water heater',
          'Apartments: ask the building manager, and ask about the hours too',
        ],
      },
      {
        title: 'Test it once a year',
        steps: [
          'Tell everyone in the house first.',
          'Turn a lever a quarter turn, or a round wheel clockwise until it stops.',
          'Open a tap on the lowest floor. The flow should stop within a minute.',
          'Turn it back on slowly and look for drips at the valve.',
        ],
      },
      {
        title: 'If it will not move',
        text: ['Do not force it. An old valve can break and leave you with no way to stop the water. Ask a plumber to replace it on a calm day.'],
      },
      {
        title: 'In the first minute of a leak',
        steps: [
          'Close the small valve at the sink, toilet or washer if you can reach it.',
          'If not, close the main valve.',
          'Keep away from water near outlets or the electrical panel.',
          'Open a low tap to drain the pipes, then call a plumber.',
        ],
      },
    ],
    services: ['faucets', 'general-repairs'],
    photo: 'waterShutoff',
  },
  {
    id: 'home-maintenance-by-season',
    topic: 'Planning',
    title: 'Home maintenance by season',
    summary: 'A short list for each quarter of the year',
    lead: 'A home needs a little attention often. Four short lists are easier to keep than one long one.',
    seo: {
      title: 'Seasonal Home Maintenance Checklist',
      description: 'A seasonal home maintenance checklist for spring, summer, fall and winter: what to check, why it matters and which jobs are worth a visit.',
    },
    short: 'Spring is for water damage, summer for outside work, fall for gutters and drafts, winter for everything indoors.',
    sections: [
      {
        title: 'Spring',
        list: [
          'Look for new stains on ceilings and around windows',
          'Check gutters and downspouts after the first heavy rain',
          'Open every window, and clean the tracks',
          'Walk the paths and note anything loose or slippery',
        ],
      },
      {
        title: 'Summer',
        list: [
          'Wash driveways, patios and siding',
          'Repair gates, fences and outdoor trim',
          'Paint outside while the days are dry',
          'Set ceiling fans to turn counterclockwise',
        ],
      },
      {
        title: 'Fall',
        list: [
          'Clear the gutters after the leaves drop',
          'Fix doors and windows that let in a draft',
          'Disconnect garden hoses',
          'Have the furnace and chimney checked by the right trade',
        ],
      },
      {
        title: 'Winter',
        list: ['Patch and paint inside walls', 'Tighten hinges, handles and rails', 'Build the storage you have been putting off', 'Write the list for spring'],
      },
      {
        title: 'All year',
        text: ['Test smoke and carbon monoxide alarms every month. Smoke alarms should be replaced ten years after the date on the back.'],
      },
    ],
    services: ['gutters', 'pressure-washing', 'gates'],
    photo: 'autumn',
  },
  {
    id: 'before-the-technician-arrives',
    topic: 'Planning',
    title: 'Before the technician arrives',
    summary: 'Ten minutes of preparing, more time for repairs',
    lead: 'You pay for time on the job. A little preparing means more of it goes into repairs.',
    seo: {
      title: 'How to Prepare for a Handyman Visit',
      description:
        'What to do before a handyman visit: clear the work areas, gather parts and paint, plan for pets and parking, and what to check before they leave.',
    },
    short: 'Clear three feet around each job, put parts and paint in one place, and walk the list together before any work starts.',
    sections: [
      {
        title: 'The day before',
        list: [
          'Put new parts, brackets and leftover paint on one table',
          'Clear the cupboard under a leaking sink',
          'Take pictures and ornaments off walls being worked on',
          'Tell us about parking, gate codes and elevators',
        ],
      },
      {
        title: 'When we arrive',
        steps: [
          'Walk the list together, room by room.',
          'Show us the water shutoff and the electrical panel.',
          'Say which jobs matter most, in case time runs short.',
          'Agree how to reach you if you go out.',
        ],
      },
      { title: 'Pets and children', text: ['Keep them in another room. Drills are loud, ladders tip and small screws look like snacks.'] },
      {
        title: 'Before we leave',
        list: [
          'Try each repair yourself',
          'Ask what to watch for in the next few weeks',
          'Keep the written list with your house papers',
          'Note anything we found but did not fix',
        ],
      },
    ],
    services: ['general-repairs', 'furniture-assembly', 'drywall-and-painting'],
    photo: 'clearRoom',
  },
  {
    id: 'what-does-a-handyman-cost',
    topic: 'Planning',
    title: 'What does a handyman cost?',
    summary: 'What you pay for, and how to compare two quotes',
    lead: 'Prices differ by town, season and job, so any single number online is a guess. The way a price is built is much more useful.',
    seo: {
      title: 'What Does a Handyman Cost? How It Works',
      description: 'How handyman prices are built: hourly, half-day and fixed quotes, what makes a job cost more, and how to compare two quotes line by line.',
    },
    short: 'You pay for time, parts and the trip. The trip is shared, so several small jobs in one visit cost less each than one job alone.',
    sections: [
      {
        title: 'Three ways to charge',
        table: {
          caption: 'How handymen usually charge',
          columns: ['Method', 'Good for', 'Watch for'],
          rows: [
            ['By the hour', 'Open-ended lists', 'No upper limit unless you ask for one'],
            ['Half day or full day', 'Four or more small jobs', 'Unused time, if the list is short'],
            ['Fixed quote', 'Jobs that can be described clearly', 'What happens if something is found'],
          ],
        },
      },
      {
        title: 'What moves the price',
        list: [
          'Access: height, tight spaces, stairs and parking',
          'Finish: a patch that must vanish takes longer than one that must hold',
          'Drying time, which can mean a second trip',
          'Parts that are hard to match in an older home',
        ],
      },
      {
        title: 'Compare two quotes fairly',
        steps: [
          'Send both the same written list and the same photos.',
          'Check that parts, travel and clean-up are on both.',
          'Ask what is not included.',
          'Ask how changes are agreed on the day.',
          'Check insurance and, where your state requires one, the license.',
        ],
      },
      {
        title: 'Signs to be careful',
        list: ['A price with no questions asked', 'Full payment before the work starts', 'Nothing in writing', 'Pressure to decide today'],
      },
    ],
    services: ['general-repairs', 'drywall-and-painting', 'mounting-and-shelves'],
    photo: 'cost',
  },
  {
    id: 'can-a-handyman-fix-drywall',
    topic: 'Inside',
    title: 'Can a handyman fix drywall?',
    summary: 'Which damage is a patch and which is a warning',
    lead: 'For most holes, dents and cracks the answer is yes. A few kinds of damage are signs of something else, and paint will only hide them.',
    seo: {
      title: 'Can a Handyman Fix Drywall? Size by Size',
      description:
        'Which drywall damage a handyman can patch, from nail pops to doorknob holes, how each repair is done, and which stains and cracks need a specialist.',
    },
    short: 'Yes, for damage up to about the size of a dinner plate, and often beyond. Wet, moldy or growing damage needs its cause found first.',
    sections: [
      {
        title: 'The repair depends on the size',
        table: {
          caption: 'Drywall damage and the usual repair',
          columns: ['Damage', 'Usual repair', 'Visits'],
          rows: [
            ['Nail hole or pop', 'Reset, fill, sand, touch up', 'One'],
            ['Doorknob hole', 'Backing, patch, tape, two or three coats', 'One or two'],
            ['Hole wider than a hand', 'New piece screwed to wood backing', 'Often two'],
            ['Hairline crack at a joint', 'Open it, tape it, fill it', 'One or two'],
          ],
        },
      },
      {
        title: 'Why the paint gives a patch away',
        text: [
          'Fresh compound soaks up paint and dries dull. A coat of primer over the patch stops that.',
          'Old paint has faded too. The surest way to hide a patch is to paint the wall from corner to corner.',
        ],
      },
      {
        title: 'Find the cause first',
        list: [
          'A brown ring, or board that feels soft',
          'Mold, or a musty smell that returns',
          'A crack wider than a nickel is thick, or one that grows',
          'Cracks that run like stairs or start at door corners',
        ],
      },
    ],
    services: ['drywall-repair', 'interior-painting', 'drywall-and-painting'],
    photo: 'mayaWork',
  },
  {
    id: 'how-high-to-mount-a-tv',
    topic: 'Inside',
    title: 'How high should a TV be?',
    summary: 'A two-minute way to find the right height',
    lead: 'Most TVs hang too high. The right height depends on your sofa, not on the wall.',
    seo: {
      title: 'How High to Mount a TV: Simple Method',
      description:
        'Find the right TV height from where you sit, with a table by screen size, advice for bedrooms and fireplaces, and what to check in the wall.',
    },
    short: 'Put the middle of the screen level with your eyes when you sit, usually about 42 inches from the floor.',
    sections: [
      {
        title: 'Find your own height',
        steps: [
          'Sit where you normally watch, and relax.',
          'Ask someone to measure from the floor to your eyes.',
          'Mark that height on the wall. It is the middle of the screen.',
          'Tape a sheet of paper the size of the TV there, and live with it for a day.',
        ],
      },
      {
        title: 'Bottom edge by screen size',
        text: ['With the middle of a wide screen at 42 inches, the lower edge lands about here.'],
        table: {
          caption: 'Lower edge of the screen with its middle at 42 inches',
          columns: ['Screen size', 'Screen height', 'Lower edge from floor'],
          rows: [
            ['43 inches', '21 inches', '31 inches'],
            ['55 inches', '27 inches', '29 inches'],
            ['65 inches', '32 inches', '26 inches'],
            ['75 inches', '37 inches', '24 inches'],
          ],
        },
      },
      {
        title: 'When higher is fine',
        list: [
          'In a bedroom, where you lie back: go higher and tilt it down',
          'In a kitchen, where you stand',
          'Above a fireplace, if the wall stays cool and the bracket tilts or drops',
        ],
      },
      {
        title: 'Before you drill',
        list: [
          'Find the studs, and check that they suit the bracket',
          'Look for outlets above and below: cables often run straight up',
          'Check the hole pattern on the back of the TV',
        ],
      },
    ],
    services: ['tv-mounting', 'mounting-and-shelves', 'shelves-and-pictures'],
    photo: 'tvHeight',
  },
  {
    id: 'clogged-downspout',
    topic: 'Outside',
    title: 'How to clear a clogged downspout',
    summary: 'Find the blockage from the ground first',
    lead: 'When a gutter spills over in the rain, look at the downspout before you blame the gutter.',
    seo: {
      title: 'How to Clear a Clogged Downspout Safely',
      description:
        'Find and clear a blocked downspout from the ground: where clogs form, a safe order to try things, how to stop the next one and when to call.',
    },
    short: 'Most clogs sit at the top opening or at the first bend. Try from the ground with a hose before you think about a ladder.',
    sections: [
      {
        title: 'Find where it is stuck',
        steps: [
          'Watch in the rain: water over the edge above the pipe means a blocked opening.',
          'Tap up the pipe with a screwdriver handle. A dull sound means it is full there.',
          'Look at the bottom end. Leaves often pack into the last elbow.',
        ],
      },
      {
        title: 'Clear it from the ground',
        steps: [
          'Take off the bottom elbow, if it is held by screws.',
          'Push a garden hose up from below and turn it on gently.',
          'If water backs up, stop. More pressure can split the seams.',
          'Try a plumber’s hand snake, turning it slowly.',
        ],
      },
      {
        title: 'Stop the next one',
        list: [
          'Fit a strainer at the top opening',
          'Clear the gutter after the leaves have dropped',
          'Point the outlet well away from the wall, several feet if you can',
        ],
      },
      {
        title: 'Leave it to someone else when',
        list: [
          'The gutter is above one floor',
          'Power lines run near the roof edge',
          'The pipe goes into the ground and the blockage is below it',
          'The ground is too soft or sloped for a ladder',
        ],
      },
    ],
    services: ['gutters', 'gutters-and-outside'],
    photo: 'downspout',
  },
  {
    id: 'pressure-washing-by-surface',
    topic: 'Outside',
    title: 'Pressure washing, surface by surface',
    summary: 'Which surfaces can take it and which cannot',
    lead: 'A pressure washer cleans concrete well and ruins soft wood quickly. The surface decides the pressure.',
    seo: {
      title: 'Pressure Washing Guide by Surface',
      description:
        'How much pressure suits concrete, siding, brick and wood, which nozzle to start with, what never to wash and how to avoid stripes and damage.',
    },
    short: 'Start low, stand back and test a hidden spot. Concrete takes high pressure. Wood and siding need far less.',
    sections: [
      {
        title: 'A starting point',
        text: ['Rough ranges, in pounds per square inch. The maker of the surface has the last word.'],
        table: {
          caption: 'Rough pressure range by surface',
          columns: ['Surface', 'Rough range', 'Care'],
          rows: [
            ['Concrete drive', '2,500 to 3,000', 'Keep moving, or it leaves stripes'],
            ['Vinyl siding', '1,300 to 1,600', 'Never aim upward under the edges'],
            ['Sound brick', '1,000 to 1,500', 'Skip soft or crumbling joints'],
            ['Softwood deck', '500 to 600', 'Follow the grain, from a distance'],
          ],
        },
      },
      {
        title: 'Never wash these with pressure',
        list: ['Roof shingles', 'Windows and their seals', 'Electrical panels, outlets and air conditioners', 'Paint from before 1978, which may contain lead'],
      },
      {
        title: 'Do it in this order',
        steps: [
          'Move furniture and cover plants.',
          'Wet the surface and let any cleaner work for a few minutes.',
          'Use a wide spray first, and test a corner.',
          'Work in overlapping passes, from high to low.',
          'Rinse, then let it dry before judging.',
        ],
      },
    ],
    services: ['pressure-washing', 'gutters-and-outside', 'gates'],
    photo: 'washing',
  },
  {
    id: 'caulk-or-weatherstripping',
    topic: 'Water',
    title: 'Caulk or weatherstripping?',
    summary: 'Which one stops which gap',
    lead: 'Both close gaps. One sets solid and one stays springy, and mixing them up is why many seals fail.',
    seo: {
      title: 'Caulk or Weatherstripping: Which to Use',
      description:
        'When to use caulk and when to use weatherstripping, which sealant suits tubs, windows and trim, how to find a draft and how long it takes to dry.',
    },
    short: 'If the two parts never move, use caulk. If one of them opens, use weatherstripping.',
    sections: [
      {
        title: 'Pick by place',
        table: {
          caption: 'What to use where',
          columns: ['Place', 'Use', 'Why'],
          rows: [
            ['Tub, shower, sink', 'Silicone caulk', 'Stays flexible in constant water'],
            ['Indoor trim and walls', 'Acrylic latex caulk', 'Can be painted'],
            ['Outside window frame', 'Exterior-grade sealant', 'Handles sun, cold and movement'],
            ['Door and opening window', 'Weatherstripping', 'Closes the gap every time you shut it'],
            ['Under a door', 'Door sweep', 'Clears the floor and blocks air'],
          ],
        },
      },
      {
        title: 'Caulk that lasts',
        steps: [
          'Cut out all the old caulk.',
          'Clean the joint and let it dry fully.',
          'Tape both sides for a straight edge.',
          'Run one steady bead, smooth it once, and pull the tape while it is wet.',
          'Keep water away for the time on the tube.',
        ],
      },
      {
        title: 'Leave these gaps open',
        list: ['Weep holes at the bottom of window frames and brick', 'The outside bottom edge of many window frames, so water can escape', 'Any vent'],
      },
    ],
    services: ['caulking-and-weatherstripping', 'sliding-doors-and-windows', 'faucets'],
    photo: 'caulking',
  },
];

/** At 200 words a minute, rounded up. */
export function readingMinutes(guide: Article): number {
  const text = [
    guide.lead,
    guide.short,
    ...guide.sections.flatMap(({ title, text, list, steps, table }) => [title, text, list, steps, table?.columns, table?.rows]),
  ];
  return Math.max(1, Math.ceil(text.flat(3).filter(Boolean).join(' ').split(/\s+/).length / 200));
}
