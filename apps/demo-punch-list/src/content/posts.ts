import type { Article } from './guides.ts';

export const postTopics = ['Texas weather', 'Costs and choices', 'How to'] as const;
export type Post = Article & {
  topic: (typeof postTopics)[number];
  /** A sample person from content/team.ts. */
  author: string;
  /** The day it was really written. */
  date: string;
  /** Guides that go deeper on the same subject, by id. */
  guides: string[];
};

const date = '2026-12-23';

/** Written for the demo. The facts about weather, soil, water and licensing have their sources in docs/implementation/13-tally-local-and-blog.md. */
export const posts: Post[] = [
  {
    id: 'stop-a-running-toilet',
    topic: 'How to',
    title: 'Stop a running toilet',
    summary: 'Find the worn part in ten minutes, before you call anyone',
    lead: 'A toilet that hisses or refills by itself is losing water through one of three parts. Here is how to tell which.',
    seo: {
      title: 'How to Stop a Running Toilet',
      description:
        'Why a toilet keeps running and how to find the cause: a dye test, the float, the flapper and the chain, plus when Texas needs a licensed plumber.',
    },
    short: 'Most running toilets have a worn flapper, a chain that is the wrong length or a float set too high. A few drops of food coloring will tell you.',
    author: 'elena-rossi',
    date,
    sections: [
      {
        title: 'Know the parts',
        text: ['Lift the lid off and lay it flat on a towel. The photo above shows the usual layout.'],
        list: [
          'Fill valve: the tall white part on the left. It lets water in.',
          'Float: the cup that slides up the valve as the water rises, and shuts it off.',
          'Overflow tube: the open pipe in the middle. Water that rises too high runs down it.',
          'Flapper: the red rubber disc at the bottom. The handle lifts it by a chain.',
        ],
      },
      {
        title: 'Do the dye test',
        steps: [
          'Put a few drops of food coloring in the tank. Do not flush.',
          'Wait ten minutes.',
          'Look in the bowl. Color there means the flapper is leaking.',
          'Flush afterwards, so nothing stains.',
        ],
      },
      {
        title: 'Match the sign to the part',
        table: {
          caption: 'What a running toilet is telling you',
          columns: ['What you see', 'Likely cause', 'What puts it right'],
          rows: [
            ['Color in the bowl', 'Worn flapper', 'A new flapper of the same size'],
            ['Water running into the overflow tube', 'Float set too high', 'Lower the float until the water stops about an inch below the top'],
            ['Runs until you jiggle the handle', 'Chain caught or too short', 'Leave about half an inch of slack'],
            ['Hisses, with the water at the right height', 'Worn fill valve', 'A new valve'],
          ],
        },
      },
      {
        title: 'Change a flapper',
        steps: [
          'Turn the shutoff behind the toilet clockwise, then flush to empty the tank.',
          'Unhook the chain and pull the old flapper off its two pegs.',
          'Take it to the store and match the size.',
          'Press the new one on, hook the chain with a little slack and turn the water back on.',
        ],
      },
      {
        title: 'Who may do it in Texas',
        text: [
          'You may do plumbing in the home you own and live in. When someone is paid to do it, Texas counts toilet repair as plumbing, and that needs a license.',
          'So Tally helps you find the fault, then points you to a licensed plumber. Other states have other rules.',
        ],
      },
    ],
    services: ['toilets', 'general-repairs'],
    guides: ['find-your-water-shutoff', 'handyman-or-licensed-trade'],
    photo: 'toiletTank',
  },
  {
    id: 'why-doors-stick-in-clay-soil',
    topic: 'Texas weather',
    title: 'Why doors stick when the clay dries out',
    summary: 'What the ground has to do with your bedroom door',
    lead: 'In much of North Texas the soil moves with the weather, and the house goes along for the ride. Doors tell you first.',
    seo: {
      title: 'Clay Soil and Sticking Doors in Texas',
      description:
        'North Texas clay swells when wet and shrinks when dry, so doors stick and trim cracks. How to read the signs, and when to call an engineer.',
    },
    short: 'If one door sticks, look at its hinges. If several stick after a dry summer and cracks appear above them, look at the ground.',
    author: 'daniel-mercer',
    date,
    sections: [
      {
        title: 'What the clay does',
        text: [
          'The dark clay of the Texas Blackland Prairie swells when it takes in water and shrinks when it dries. In a long dry spell it can open cracks you could lose a coin in.',
          'A house rests on that ground. If one side dries faster than the other, the frame shifts slightly. Door openings are the weakest part of a wall, so they show it first.',
        ],
      },
      {
        title: 'Read the signs',
        text: ['The photo above shows two of them: trim that has pulled away from the wall, and a thin crack running up from the corner.'],
        table: {
          caption: 'Signs around a door and what they suggest',
          columns: ['What you see', 'What it suggests'],
          rows: [
            ['One door rubs at the top corner', 'A loose hinge. An easy repair'],
            ['Trim has a thin gap along the wall', 'Some movement. Watch it through a season'],
            ['A hairline crack above the door', 'Common, and usually harmless if it stays thin'],
            ['Several doors stick, and the cracks are growing', 'Real movement. Ask a structural engineer'],
          ],
        },
      },
      {
        title: 'Measure before you repair',
        steps: [
          'Mark both ends of the crack in pencil and write the date.',
          'Take a photo with a coin beside it.',
          'Look again after a month, and after the next long wet or dry spell.',
          'If it has not grown, repair it. If it has, get the ground checked first.',
        ],
      },
      {
        title: 'Keep the ground even',
        list: [
          'Send downspouts well away from the wall',
          'Fix low spots where water sits beside the house',
          'In a drought, keep the soil around the house evenly damp, not soaked',
          'Keep large thirsty trees in mind when you see one corner drop',
        ],
      },
      {
        title: 'Do not plane the door yet',
        text: [
          'A door trimmed in a dry August can show a wide gap in a wet spring. Adjust the hinges and strike plate first. Take wood off only when the movement has stopped.',
        ],
      },
    ],
    services: ['interior-doors', 'ceilings-and-cracks'],
    guides: ['why-doors-stick'],
    photo: 'stickingDoor',
  },
  {
    id: 'fix-a-loose-handrail',
    topic: 'How to',
    title: 'Fix a loose handrail',
    summary: 'Why the screws keep working out, and what holds instead',
    lead: 'A stair rail is only used in earnest when someone is falling. That is a bad moment to find out it is loose.',
    seo: {
      title: 'How to Fix a Loose Stair Handrail',
      description:
        'Tighten a loose stair handrail so it stays tight: how to find the stud behind each bracket, fix a stripped hole and test the rail when you finish.',
    },
    short: 'Tighten the bracket. If the screw keeps turning, the hole is worn out or there is no wood behind it, and a longer screw into a stud is the answer.',
    author: 'owen-blake',
    date,
    sections: [
      {
        title: 'Find what is loose',
        text: ['Hold the rail beside each bracket and push it up, down and out. Watch where it moves.'],
        list: [
          'The round plate lifts off the wall: the wall screws are loose',
          'The rail slides on the bracket: the small screws under the rail are loose',
          'The whole bracket bends: the bracket is cracked and needs changing',
        ],
      },
      {
        title: 'Tighten it by hand',
        steps: [
          'Use a hand screwdriver that fits the screw, as in the photo above. A drill can strip the hole.',
          'Hold the plate flat against the wall with your other hand.',
          'Turn until it is snug, then stop.',
          'If a screw spins and never gets tight, take it out and look at the hole.',
        ],
      },
      {
        title: 'When the screw keeps turning',
        table: {
          caption: 'Fixes for a handrail screw that will not hold',
          columns: ['What is behind it', 'What to do'],
          rows: [
            ['A stud, but the hole is worn', 'Use a longer screw of the same width, so it bites into fresh wood'],
            ['Only drywall', 'Move the bracket to the nearest stud and patch the old hole'],
            ['No stud where you need one', 'Screw a board across two studs, then fix the bracket to the board'],
          ],
        },
      },
      {
        title: 'Never trust a wall plug here',
        text: [
          'Plastic plugs and spring anchors are made for steady weight. A person grabbing a rail pulls hard and suddenly. Every bracket belongs in solid wood or masonry.',
        ],
      },
      {
        title: 'Test it',
        text: ['Pull down on the rail beside each bracket with much of your weight, with both feet on the floor. Nothing should move or click.'],
      },
    ],
    services: ['stairs-and-railings', 'grab-bars-and-rails', 'shelves-and-pictures'],
    guides: ['which-wall-anchor'],
    photo: 'handrail',
  },
  {
    id: 'find-a-wall-stud',
    topic: 'How to',
    title: 'Find a wall stud',
    summary: 'With a stud finder, or with a magnet from the fridge',
    lead: 'Everything heavy on a wall should hang from the wood behind it. Finding that wood takes two minutes.',
    seo: {
      title: 'How to Find a Wall Stud, Two Ways',
      description:
        'Find a wall stud with a stud finder or a magnet: how to mark both edges, check the middle, use the usual spacing and stay clear of cables and pipes.',
    },
    short: 'Slide the finder slowly, mark both edges of the stud and drill in the middle. The next one is usually 16 inches away.',
    author: 'owen-blake',
    date,
    sections: [
      {
        title: 'With a stud finder',
        steps: [
          'Hold it flat on a bare part of the wall and switch it on, so it can set itself.',
          'Slide it sideways slowly until the light comes on. Mark that edge.',
          'Come back from the other side and mark the second edge.',
          'The marks should be about an inch and a half apart, as in the photo above. Drill between them.',
        ],
      },
      {
        title: 'With a magnet',
        steps: [
          'Use a small strong magnet on a piece of thread.',
          'Move it slowly across the wall, up and down as you go.',
          'It will catch on a drywall screw. That screw is in a stud.',
          'Look for a second one straight above or below it, to be sure.',
        ],
      },
      {
        title: 'Use the spacing',
        text: [
          'Studs in most US homes sit 16 inches apart, measured from middle to middle. Some walls use 24 inches. Outlet boxes are usually nailed to the side of a stud, which gives you a starting point.',
        ],
      },
      {
        title: 'Check before the big hole',
        text: [
          'Drill a very thin test hole where the bracket will cover it. Wood dust and steady resistance mean a stud. A sudden drop into nothing means you missed it.',
        ],
      },
      {
        title: 'Where not to drill',
        list: [
          'Straight above or below an outlet or a switch',
          'Behind a sink, a shower or a toilet',
          'Anywhere the finder warns of a live wire',
          'In plaster walls, trust the test hole more than the finder',
        ],
      },
    ],
    services: ['shelves-and-pictures', 'tv-mounting'],
    guides: ['which-wall-anchor', 'how-high-to-mount-a-tv'],
    photo: 'studFinder',
  },
  {
    id: 'hang-curtains-level',
    topic: 'How to',
    title: 'Hang curtains that look level',
    summary: 'Why the spirit level is right and the window is wrong',
    lead: 'A rod can be perfectly level and still look crooked. The trick is knowing which line your eye follows.',
    seo: {
      title: 'How to Hang Curtains Level and Straight',
      description:
        'Hang a curtain rod that looks straight: how high and how wide to go, what to do when the window is not level and which fixings survive daily pulling.',
    },
    short: 'Go 4 to 6 inches above the frame and past it on both sides. If the window is not level, split the difference so neither line looks wrong.',
    author: 'owen-blake',
    date,
    sections: [
      {
        title: 'Choose the place',
        list: [
          'Height: 4 to 6 inches above the frame, or closer to the ceiling for a taller look',
          'Width: 6 to 10 inches past the frame on each side, so open curtains clear the glass',
          'Length: just touching the floor, or half an inch above it',
        ],
      },
      {
        title: 'Mark it once',
        steps: [
          'Hold a level across the top of the window and see how far off it is.',
          'Mark the bracket height on one side with tape.',
          'Carry the line across with a long level.',
          'Step back to the door of the room and look before you drill.',
        ],
      },
      {
        title: 'If the window slopes',
        text: [
          'Older houses move, so many frames slope a little. When the difference is small, follow the level. When you can see it from the door, set the rod halfway between level and the frame.',
        ],
      },
      {
        title: 'Fix it for pulling',
        text: ['Most windows have a solid wood beam above them, called a header. Aim for it.'],
        list: [
          'Into wood: a 2-inch screw is enough for most rods',
          'Into drywall only: use metal toggle anchors, not plastic plugs',
          'Wider than about 5 feet: add a support in the middle',
        ],
      },
      {
        title: 'Keep cords out of reach',
        text: ['Loops on blinds and curtains are a strangling risk for small children. Choose cordless ones for any room a child uses.'],
      },
    ],
    services: ['curtain-rods-and-blinds', 'mounting-and-shelves'],
    guides: ['which-wall-anchor'],
    photo: 'bedroom',
  },
  {
    id: 'get-ready-for-a-hard-freeze',
    topic: 'Texas weather',
    title: 'Get ready for a Texas hard freeze',
    summary: 'An hour of small jobs before the first cold night',
    lead: 'Homes here are built for heat. A few freezing nights a year are enough to find every pipe that was not.',
    seo: {
      title: 'Texas Hard Freeze Checklist for Homes',
      description:
        'Get a North Texas home ready for a hard freeze: outdoor taps, pipes in outside walls, drafts and the main shutoff, with what to do on the night.',
    },
    short: 'Cover outdoor taps, stop drafts near pipes and learn where your main shutoff is. Do it by mid-November.',
    author: 'elena-rossi',
    date,
    sections: [
      {
        title: 'When to do it',
        text: [
          'The National Weather Service puts the average first freeze at Dallas–Fort Worth Airport on November 22 and the average last one on March 12. Some years it comes weeks earlier.',
        ],
      },
      {
        title: 'Before the cold',
        list: [
          'Take hoses off and cover every outdoor tap',
          'Wrap bare pipes in the garage, the attic and under the house',
          'Seal gaps where pipes and cables pass through outside walls',
          'Check the seals on outside doors and the garage door',
          'Find the main water shutoff and make sure it turns',
          'Test the smoke and carbon monoxide alarms before you run a heater',
        ],
      },
      {
        title: 'On the night',
        steps: [
          'Let a thin stream run from the tap farthest from where the water comes in.',
          'Open the cupboards under sinks on outside walls, so warm air gets in.',
          'Keep the garage door shut if water pipes run through the garage.',
          'Leave the heat on, even if you go away.',
        ],
      },
      {
        title: 'If a pipe freezes',
        steps: [
          'Open the tap it feeds.',
          'Warm the pipe gently with a hair dryer, starting at the tap end. Never use a flame.',
          'If you see a split, shut off the main and call a licensed plumber.',
        ],
      },
      {
        title: 'Never heat the house with these',
        text: ['A grill, a camp stove, a generator or a gas oven can fill a home with carbon monoxide. You cannot see it or smell it.'],
      },
    ],
    services: ['caulking-and-weatherstripping', 'garage-doors'],
    guides: ['find-your-water-shutoff', 'home-maintenance-by-season'],
    photo: 'freeze',
  },
  {
    id: 'gutters-before-storm-season',
    topic: 'Texas weather',
    title: 'Check your gutters before storm season',
    summary: 'Twenty minutes from the ground, in late winter',
    lead: 'Spring brings North Texas its strongest storms. February is a good month to find out where your gutters leak.',
    seo: {
      title: 'Gutter Check Before Texas Storm Season',
      description:
        'Check your gutters before North Texas storm season: what to look for from the ground, how to test the downspouts and what to do after a hailstorm.',
    },
    short: 'Look for dips, stains and loose hangers from the ground, then run a hose and see where the water goes. Fix the gaps before March.',
    author: 'marcus-reed',
    date,
    sections: [
      {
        title: 'Why February',
        text: [
          'The National Weather Service office in Fort Worth says thunderstorms and severe weather peak in spring. A gutter that copes with drizzle can fail in the first downpour.',
        ],
      },
      {
        title: 'Walk around once',
        list: [
          'Stand at the corner and look along the edge. It should run straight, with a slight fall to the downspout.',
          'Look for stripes on the front of the gutter and stains on the wall below',
          'Look for soil splashed up the wall or a trench under the edge',
          'Check that each downspout ends well away from the house',
        ],
      },
      {
        title: 'Test it with a hose',
        steps: [
          'Run water in at the far end for a few minutes.',
          'Watch every joint for drips.',
          'Check that the water leaves the downspout as fast as it goes in.',
          'Look again an hour later. Standing water means a low spot.',
        ],
      },
      {
        title: 'What to fix first',
        table: {
          caption: 'Gutter faults in the order to fix them',
          columns: ['Fault', 'Why it matters'],
          rows: [
            ['Water falling beside the wall', 'It soaks the soil next to the foundation'],
            ['Loose or missing hangers', 'The next heavy rain can bring the run down'],
            ['Blocked downspout', 'The whole gutter overflows'],
            ['Small drips at a joint', 'Can wait for a dry day and new sealant'],
          ],
        },
      },
      {
        title: 'After hail',
        text: [
          'Take photos of dents before anyone repairs them, and speak to your insurer first. Be careful with anyone who knocks on the door and wants payment on the spot.',
        ],
      },
    ],
    services: ['gutters', 'gutters-and-outside'],
    guides: ['clogged-downspout', 'home-maintenance-by-season'],
    photo: 'gutter',
  },
  {
    id: 'seal-doors-against-summer-heat',
    topic: 'Texas weather',
    title: 'Seal your doors before summer',
    summary: 'The same gap that lets cold in lets cool air out',
    lead: 'If you can see daylight around the front door, you are paying to cool the porch.',
    seo: {
      title: 'How to Seal Doors Against Summer Heat',
      description:
        'Keep cool air in through a Texas summer: find the gaps around outside doors, choose the right seal for each side and fix the sweep at the bottom.',
    },
    short: 'Check for daylight, then for grip with a strip of paper. Change the bottom sweep first, because that gap is usually the largest.',
    author: 'daniel-mercer',
    date,
    sections: [
      {
        title: 'Find the gap',
        steps: [
          'Turn off the lights and look around the closed door on a bright day.',
          'Close the door on a strip of paper at the top, the sides and the bottom. Pull it.',
          'If it slides out freely, the seal is not touching there.',
          'Mark each loose spot with tape.',
        ],
      },
      {
        title: 'Pick the right seal',
        table: {
          caption: 'Which seal goes where on an outside door',
          columns: ['Place', 'Seal', 'Good to know'],
          rows: [
            ['Sides and top', 'Foam-filled strip that presses into a slot', 'Take a short piece of the old one to the store'],
            ['Bottom of the door', 'Sweep or slide-on door shoe', 'Measure the thickness of the door first'],
            ['Threshold', 'Adjustable rubber strip', 'Many have screws that raise it'],
            ['Trim outside', 'Paintable outdoor caulk', 'For the still joints only'],
          ],
        },
      },
      {
        title: 'Fix the door first',
        text: [
          'A new seal cannot rescue a door that hangs crooked. If the gap is wide at one corner and tight at the other, start with the hinges.',
          'Once it is sealed, the door should close with one hand and a soft push. If you have to lean on it, the seal is too thick.',
        ],
      },
      {
        title: 'Two gaps people forget',
        list: ['The door from the house to the garage', 'The attic hatch, which often has no seal at all'],
      },
    ],
    services: ['caulking-and-weatherstripping', 'doors'],
    guides: ['caulk-or-weatherstripping'],
    photo: 'doorSeal',
  },
  {
    id: 'repair-or-replace-a-door',
    topic: 'Costs and choices',
    title: 'Repair the door or replace it?',
    summary: 'Five faults that can be fixed, and four that cannot',
    lead: 'Most doors people want to replace need a hinge, a plate or a plane. A few really are finished.',
    seo: {
      title: 'Should You Repair or Replace a Door?',
      description:
        'Repair or replace a door? Which faults are worth fixing, which mean a new door, and what changes the cost: the frame, the size and the finish.',
    },
    short: 'If the slab is flat and the frame is solid, repair it. If the wood is soft, split or twisted, replace it.',
    author: 'daniel-mercer',
    date,
    sections: [
      {
        title: 'Look at the slab, then the frame',
        text: ['Stand at the edge of the open door and look along it like a pool cue. A flat door can be saved. A twisted one will fight you for ever.'],
        table: {
          caption: 'Door faults and the better choice',
          columns: ['Fault', 'Repair', 'Replace'],
          rows: [
            ['Sags or rubs at the top', 'Yes, at the hinges', 'No'],
            ['Will not latch', 'Yes, move the plate', 'No'],
            ['Hole in a hollow door', 'Small ones, if painted', 'Large ones, or a wood finish'],
            ['Soft or rotten bottom edge', 'Rarely', 'Yes'],
            ['Twisted slab', 'No', 'Yes'],
            ['Split along the lock', 'Sometimes, with a metal plate', 'Yes, on an outside door'],
          ],
        },
      },
      {
        title: 'What moves the price of a new door',
        list: [
          'Slab only, or slab and frame together',
          'A standard size, or an old opening that needs cutting',
          'Hollow, solid or fire-rated',
          'Painting, new hinges and a new handle',
        ],
      },
      {
        title: 'Doors with extra rules',
        list: [
          'The door between the house and an attached garage often has to resist fire. Check your local code before you cut or change it.',
          'Outside doors in a historic district can need approval from the city',
          'Homes built before 1978 may have lead paint on the door and the frame',
        ],
      },
      {
        title: 'Try the cheap fix first',
        text: ['A pair of 3-inch screws in the top hinge costs very little and fixes a surprising number of doors. If it works, you have saved a door.'],
      },
    ],
    services: ['interior-doors', 'doors'],
    guides: ['why-doors-stick'],
    photo: 'hinge',
  },
  {
    id: 'half-day-or-full-day',
    topic: 'Costs and choices',
    title: 'Half day or full day?',
    summary: 'How to choose without paying for hours you do not use',
    lead: 'A full day is not twice as useful as a half day. It depends on what has to dry.',
    seo: {
      title: 'Half-Day or Full-Day Handyman Visit?',
      description:
        'Should you book a half day or a full day with a handyman? How to add up your list, what drying time changes and when two short visits work better.',
    },
    short: 'Add up the hands-on time. Up to about three and a half hours fits a half day. If something has to dry, two half days often beat one full one.',
    author: 'priya-nair',
    date,
    sections: [
      {
        title: 'Add up the list',
        steps: [
          'Write down every job, one line each.',
          'Put a time beside each one. Our quote list shows usual times for most of them.',
          'Add half an hour for setting up and cleaning up.',
          'Circle anything that has to dry or cure.',
        ],
      },
      {
        title: 'Which one fits',
        table: {
          caption: 'Choosing between a half day and a full day',
          columns: ['Your list', 'Book'],
          rows: [
            ['Four to six small jobs, all dry work', 'A half day'],
            ['A room of flat-pack furniture and a few shelves', 'A full day'],
            ['A drywall patch that needs paint', 'Two half days, with drying time between them'],
            ['One job that needs a look first', 'A look first, then decide'],
          ],
        },
      },
      {
        title: 'When a full day pays',
        list: [
          'You have to take time off work to be at home',
          'The jobs are messy and you want the dust over with at once',
          'Ladders, saws or a washer are needed for several of them',
        ],
      },
      {
        title: 'Say it when you ask',
        text: ['Tell us your limit, in hours or in money, and put the list in order. We work from the top, so what gets left out is what matters least.'],
      },
    ],
    services: ['general-repairs', 'furniture-assembly'],
    guides: ['what-fits-in-a-half-day', 'what-does-a-handyman-cost'],
    photo: 'tools',
  },
  {
    id: 'what-to-fix-before-an-appraisal',
    topic: 'Costs and choices',
    title: 'What to fix before an appraisal',
    summary: 'Small repairs that matter, and polish that does not',
    lead: 'An appraiser is not there to admire the cushions. Condition and safety are what a few small repairs can change.',
    seo: {
      title: 'What to Fix Before a Home Appraisal',
      description:
        'Which small repairs to do before a home appraisal: safety, water and anything broken in plain sight, plus the polish that will not change the result.',
    },
    short: 'Fix what is broken, unsafe or letting water in. Skip anything that is only a matter of taste.',
    author: 'maya-torres',
    date,
    sections: [
      {
        title: 'Do these first',
        list: [
          'Loose handrails, steps and deck boards',
          'Leaks, stains and the cause behind them',
          'Doors and windows that do not open, close or lock',
          'Holes in walls and ceilings',
          'Peeling paint, above all in a home built before 1978',
          'Missing or dead smoke alarms',
        ],
      },
      {
        title: 'Do these if there is time',
        list: ['Gutters that sag or overflow', 'A clean path and driveway', 'Cracked caulk around the tub and sinks', 'Loose cabinet doors'],
      },
      {
        title: 'Leave these alone',
        list: ['New curtains, art and furniture', 'Repainting a sound wall in another color', 'Part of a remodel that will not be finished by the day'],
      },
      {
        title: 'Write it down',
        text: [
          'Make a one-page list of what you repaired or replaced and when, with receipts. Hand it over at the start. An appraiser can only consider what they know about.',
          'Loans have their own rules, and some ask for certain repairs before they close. Your lender can tell you which apply.',
        ],
      },
    ],
    services: ['drywall-and-painting', 'deck-boards', 'grab-bars-and-rails'],
    guides: ['write-a-punch-list'],
    photo: 'outside',
  },
  {
    id: 'questions-to-ask-a-handyman',
    topic: 'Costs and choices',
    title: 'Eight questions to ask a handyman',
    summary: 'What a good answer sounds like, and what a bad one does',
    lead: 'You are about to give someone your address and a key. Ten minutes of questions is not rude.',
    seo: {
      title: 'Eight Questions to Ask a Handyman',
      description:
        'Eight questions to ask before you hire a handyman, with the answers to listen for: licensing, insurance, written prices, deposits and who turns up.',
    },
    short: 'Ask about the work, the paperwork and the money. A good handyman answers all eight without a pause.',
    author: 'elena-rossi',
    date,
    sections: [
      {
        title: 'About the work',
        steps: [
          'Have you done this exact job before? Listen for how, not only for yes.',
          'Which part of my list should go to a licensed trade? A good answer names at least one kind of job they refuse.',
          'Who will turn up on the day?',
        ],
      },
      {
        title: 'About the paperwork',
        steps: [
          'Are you insured, and can you send the certificate? It should come from the insurer, with a date on it.',
          'Does this job need a permit or a license here? In Texas, plumbing and electrical work are licensed by the state.',
        ],
      },
      {
        title: 'About the money',
        steps: [
          'Will I get the price in writing, with labor and parts apart?',
          'What happens if you find something worse?',
          'When do I pay? Be careful with anyone who wants the full amount before they start.',
        ],
      },
      {
        title: 'Check it yourself',
        list: [
          'Look up a Texas plumber with the State Board of Plumbing Examiners',
          'Look up a Texas electrician with the Department of Licensing and Regulation',
          'Read the low reviews first, and see how the company answered them',
        ],
      },
    ],
    services: ['general-repairs', 'toilets'],
    guides: ['handyman-or-licensed-trade', 'what-does-a-handyman-cost'],
    photo: 'walkthrough',
  },
];
