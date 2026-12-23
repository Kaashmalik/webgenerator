import { moreJobPages } from './more-topics.ts';
import type { ServiceDetail, Topic } from './services.ts';

export type TopicPage = { topic: Topic; seo: { title: string; description: string }; detail: ServiceDetail };

/** Pages about one kind of job. Each answers a question its parent service page only touches. Sample copy, pending client confirmation. */
export const jobPages: TopicPage[] = [
  {
    topic: {
      id: 'drywall-repair',
      parent: 'drywall-and-painting',
      title: 'Drywall repair',
      summary: 'Nail pops, dents, doorknob holes and cracks',
      href: '/services/drywall-repair/',
    },
    seo: {
      title: 'Drywall Repair for Holes and Cracks',
      description:
        'Nail pops, dents, doorknob holes and settling cracks repaired in drywall. See which repair suits which damage, and what it takes to hide it.',
    },
    detail: {
      heading: 'Holes, dents and cracks, closed for good',
      lead: 'The size of the damage decides the repair. A nail hole takes filler. A doorknob hole needs new board behind it, or it cracks again.',
      jobs: ['drywall', 'paint'],
      included: [
        'Nail holes and small dents filled and sanded',
        'Medium holes backed, patched and taped',
        'Hairline cracks opened, taped and refilled',
        'Popped nails and screws reset',
        'Surface primed so the paint dries evenly',
      ],
      confirm: [
        'The width of the hole, next to a coin or a hand for scale',
        'Whether the wall is smooth or textured',
        'Any stain, soft spot or damp smell',
        'Whether you want paint included',
      ],
      pairs: ['drywall'],
      pairFirst: true,
      notThis: 'Wet or moldy board, plaster in older homes and cracks that keep growing need their cause checked by the right trade first.',
      prepare: 'Clear about three feet in front of the wall. Compound needs time to dry, so larger patches can take a second visit.',
      faqs: [
        {
          question: 'Can you match a textured wall?',
          answer: 'Usually close, rarely exact. We test on a scrap piece first and show you before we touch the wall.',
        },
        {
          question: 'Why does my crack keep coming back?',
          answer: 'Filler alone cannot bridge a joint that moves. It needs tape. If the crack is wide or growing, have the movement checked first.',
        },
        {
          question: 'How long before I can paint?',
          answer: 'When the compound is fully dry and white all over. That is often the next day for thicker patches.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'interior-painting',
      parent: 'drywall-and-painting',
      title: 'Interior painting',
      summary: 'Accent walls, trim, doors and touch-ups',
      href: '/services/interior-painting/',
    },
    seo: {
      title: 'Interior Painting: Walls, Trim and Doors',
      description:
        'Accent walls, trim, doors and touch-ups painted in one visit. How to choose a finish, how much paint a wall needs and what we prepare first.',
    },
    detail: {
      heading: 'One wall can change the whole room',
      lead: 'Accent walls, scuffed trim and tired doors. The jobs a painting crew finds too small and a weekend finds too long.',
      jobs: ['paint', 'drywall'],
      included: [
        'Walls washed, small holes filled and edges taped',
        'Floors and furniture covered',
        'Primer over patches and strong colors',
        'Two coats on walls, trim or doors',
        'Leftover paint labeled with the room and the date',
      ],
      confirm: [
        'Which walls, and their rough width and height',
        'The color now and the color you want',
        'The finish: flat, eggshell, satin or semi-gloss',
        'Whether the home was built before 1978',
      ],
      notThis: 'Homes built before 1978 may have lead paint. Disturbing it needs a lead-safe certified firm. Whole-house painting suits a painting crew.',
      prepare: 'Take down pictures and move small things out. We shift the larger furniture to the middle and cover it.',
      faqs: [
        {
          question: 'How much paint does one wall need?',
          answer: 'A gallon covers roughly 350 to 400 square feet, one coat. A 12 by 8 foot wall is 96 square feet, so a quart rarely stretches to two coats.',
        },
        {
          question: 'Which finish should I pick?',
          answer: 'Flat hides flaws and marks easily. Eggshell suits living rooms. Satin or semi-gloss wipes clean, so it suits trim, doors and kitchens.',
        },
        { question: 'Do you supply the paint?', answer: 'Either way works. If we buy it, the cost is on your quote as its own line.' },
      ],
    },
  },
  {
    topic: {
      id: 'interior-doors',
      parent: 'doors',
      title: 'Interior door repair',
      summary: 'Doors that stick, swing open or will not latch',
      href: '/services/interior-doors/',
    },
    seo: {
      title: 'Interior Door Repair: Sticking, Sagging',
      description: 'Interior doors that stick, sag, swing open or refuse to latch. What each symptom usually means and how it is put right without a new door.',
    },
    detail: {
      heading: 'The door is fine. The hinge is tired.',
      lead: 'Most sticking doors have dropped a fraction of an inch. Longer screws and a careful plane fix more doors than a new slab does.',
      jobs: ['door'],
      included: [
        'Loose hinges refixed with longer screws into the frame',
        'Strike plates moved so the latch catches',
        'Rubbing edges planed, sealed and touched up',
        'Handles, latches and door stops replaced',
        'Doors that swing by themselves balanced',
      ],
      confirm: [
        'Where the door rubs: top, side or bottom',
        'Whether it gets worse in humid weather',
        'Whether the door is hollow, solid wood or fire-rated',
        'Any new flooring laid since it last closed well',
      ],
      pairs: ['interior-door'],
      pairFirst: true,
      notThis: 'Doors that all began to stick at once can mean the house has moved. A structural engineer should look at that first.',
      prepare: 'Close the door slowly and mark the spot where it first touches with a pencil or tape.',
      faqs: [
        {
          question: 'Why does it only stick in summer?',
          answer: 'Wood swells in humid air. We take off just enough for the damp months and seal the bare edge.',
        },
        {
          question: 'Can you trim a door for new carpet?',
          answer: 'Yes, for most wood doors. Hollow doors can lose only a little before the bottom rail is gone. Fire-rated doors should not be cut.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'sliding-doors-and-windows',
      parent: 'doors',
      title: 'Sliding doors and windows',
      summary: 'Heavy, stiff or off the track',
      href: '/services/sliding-doors-and-windows/',
    },
    seo: {
      title: 'Sliding Door and Window Track Repair',
      description: 'Sliding patio doors and windows that drag, jump or will not lock. Tracks cleaned, rollers adjusted or replaced, and locks lined up again.',
    },
    detail: {
      heading: 'A patio door should move with one finger',
      lead: 'When it takes two hands, the rollers are worn or the track is full of grit. Forcing it wears both faster.',
      jobs: ['sliding-door', 'sliding-window'],
      included: [
        'Tracks vacuumed, scrubbed and checked for dents',
        'Rollers adjusted, or replaced with matching ones',
        'Panels lifted back onto the track',
        'Locks and catches lined up',
        'Worn brush seals replaced',
      ],
      confirm: [
        'Door or window, and which panel moves',
        'Approximate width and height of the panel',
        'A maker’s name, often etched in a corner of the glass',
        'Any crack in the glass, or fog between the panes',
      ],
      notThis: 'Cracked glass and fogged double panes go to a glass company. Large panels can need two people, so we ask the size first.',
      prepare: 'Leave the panel where it is. If it is off the track, do not lean on it, and keep children away.',
      pairs: ['sliding-window'],
      pairFirst: true,
      faqs: [
        {
          question: 'Should I spray the track with oil?',
          answer: 'No. Oil holds grit and makes it worse. Vacuum the track, wipe it dry, and use a dry silicone spray if anything.',
        },
        {
          question: 'Can you get rollers for an old door?',
          answer: 'Often. There are many sizes, so we take the old one out and match it. If nothing fits, we tell you before you pay for more.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'tv-mounting',
      parent: 'mounting-and-shelves',
      title: 'TV mounting',
      summary: 'The right height, into the studs, cables covered',
      href: '/services/tv-mounting/',
    },
    seo: {
      title: 'TV Mounting on Drywall, Brick or Tile',
      description:
        'TV mounting on drywall, brick or tile: which bracket to choose, how high to hang it, what happens to the cables and what we check in the wall.',
    },
    detail: {
      heading: 'Hung once, at the height you watch from',
      lead: 'We find the studs, hold the bracket up while you sit down, and drill only when the height feels right.',
      jobs: ['tv-mount'],
      included: [
        'Studs found and checked before drilling',
        'Fixed, tilting or full-motion brackets fitted',
        'Screen leveled and the load tested',
        'Cables run neatly in a paintable cover',
        'Existing devices plugged back in',
      ],
      confirm: [
        'Screen size and weight, from the label on the back',
        'The mounting hole pattern, such as 400 x 400',
        'Wall type: drywall, brick, tile or plaster',
        'Where the nearest outlet is',
      ],
      notThis: 'A new outlet behind the screen or power cable inside the wall is work for a licensed electrician.',
      prepare: 'Decide where people sit. Keep the box and the screws that came with the TV.',
      faqs: [
        {
          question: 'Can it go above the fireplace?',
          answer: 'It can, if the wall stays cool. Check the TV maker’s heat limit. The screen sits high there, so choose a bracket that tilts down.',
        },
        {
          question: 'What if there is no stud where I want it?',
          answer: 'A mounting board across two studs spreads the load. For a full-motion arm we always go into studs or solid masonry.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'shelves-and-pictures',
      parent: 'mounting-and-shelves',
      title: 'Shelves, mirrors and pictures',
      summary: 'Level, spaced properly and strong enough',
      href: '/services/shelves-and-pictures/',
    },
    seo: {
      title: 'Shelf, Mirror and Picture Hanging',
      description: 'Floating shelves, heavy mirrors and gallery walls hung level with fixings that suit the wall. Includes a guide to which anchor holds what.',
    },
    detail: {
      heading: 'It stays where we put it',
      lead: 'Shelves fail at the wall, not at the shelf. The fixing has to suit the wall and the weight, including the books you add later.',
      jobs: ['shelf'],
      included: [
        'Floating shelves and bracket shelves',
        'Mirrors and heavy frames on two fixings',
        'Gallery walls laid out on the floor first',
        'Curtain rails, blinds and coat hooks',
        'Old anchors removed and holes filled',
      ],
      confirm: [
        'What goes on the shelf, not only the shelf itself',
        'Length and depth of each piece',
        'Wall type, and any tile',
        'The layout you want, or a photo you like',
      ],
      pairs: ['shelf'],
      pairFirst: true,
      notThis: 'We do not drill where pipes or cables are likely, such as straight above an outlet or a shower valve.',
      prepare: 'Lean each piece near its place. It is easier to agree a height when you can see it.',
      faqs: [
        {
          question: 'How high should a picture hang?',
          answer: 'A common rule puts the middle of the picture about 57 to 60 inches from the floor. Above a sofa, leave 6 to 8 inches of wall.',
        },
        {
          question: 'Can you save a shelf that already fell?',
          answer: 'Usually. We patch the torn holes, move the fixings to solid wood or fresh wall, and hang it again.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'faucets',
      parent: 'general-repairs',
      title: 'Faucet repair',
      summary: 'Drips, stiff handles and slow flow',
      href: '/services/faucets/',
    },
    seo: {
      title: 'Dripping Faucet Repair and Replacement',
      description:
        'Dripping, stiff or slow kitchen and bathroom faucets repaired or swapped like for like. How to find the cause and shut the water off first.',
    },
    detail: {
      heading: 'Stop the drip, keep the faucet',
      lead: 'A drip is usually one worn part inside. We change that part first and suggest a new faucet only when the old one is not worth saving.',
      jobs: ['faucet'],
      included: [
        'Worn washers, seals and cartridges replaced',
        'Stiff or loose handles freed or tightened',
        'Blocked aerators cleaned to bring the flow back',
        'Like-for-like faucet swaps',
        'Shutoff valves and supply hoses checked for leaks',
      ],
      confirm: [
        'Kitchen or bathroom, one handle or two',
        'Where it leaks: the spout, the base or below the sink',
        'The brand, if you can find it',
        'Whether the shutoff under the sink turns',
      ],
      pairs: ['faucet'],
      pairFirst: true,
      notThis:
        'Texas treats faucet repairs done for pay as plumbing, so there a licensed plumber does the work and we confirm that before you book. Leaks inside a wall, moved pipes and the gas or main water line go to a plumber anywhere.',
      prepare: 'Clear the cupboard under the sink. Try the shutoff gently. If it will not turn, leave it and tell us.',
      faqs: [
        {
          question: 'How much water does a drip waste?',
          answer: 'The EPA says a faucet that drips once per second can waste more than 3,000 gallons a year.',
        },
        {
          question: 'Repair or replace?',
          answer:
            'Repair when the body is sound and the part is still sold. Replace when the metal is corroded, or the part costs nearly as much as a new faucet.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'ceiling-fans',
      parent: 'general-repairs',
      title: 'Ceiling fans',
      summary: 'Wobbles, hums and like-for-like swaps',
      href: '/services/ceiling-fans/',
    },
    seo: {
      title: 'Ceiling Fan Repair and Replacement',
      description: 'Ceiling fans that wobble, hum or stopped turning. What we can balance or swap like for like, and when a licensed electrician must do it.',
    },
    detail: {
      heading: 'Quiet, steady and turning again',
      lead: 'A wobble is usually a loose bracket or a warped blade. A hum with no movement is often a worn part inside. We start with the simple causes.',
      jobs: ['fan'],
      included: [
        'Blades tightened, matched and balanced',
        'Mounting bracket and downrod checked',
        'Pull chains and remote batteries checked',
        'Like-for-like swaps where local rules allow',
        'Old fan taken down and boxed',
      ],
      confirm: [
        'What it does: wobbles, hums, or nothing at all',
        'Ceiling height, and whether it slopes',
        'Whether a fan already hangs there or only a light',
        'Wall switch, pull chain or remote',
      ],
      pairs: ['ceiling-fan'],
      pairFirst: true,
      notThis: 'New wiring, a new switch, or a fan where only a light has hung goes to a licensed electrician. The ceiling box must be rated for a fan.',
      prepare: 'Switch the fan off at the wall. Move the bed or table from under it if you can.',
      faqs: [
        {
          question: 'Which way should it turn?',
          answer: 'In summer, counterclockwise seen from below, so you feel the breeze. In winter, clockwise on low, to push warm air down gently.',
        },
        {
          question: 'Is a wobbling fan dangerous?',
          answer: 'A slight wobble is mostly noise. A strong one can loosen fixings over time, so switch it off until someone has checked the bracket.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'cabinets-and-drawers',
      parent: 'general-repairs',
      title: 'Cabinets and drawers',
      summary: 'Loose hinges, crooked doors and drawers that jam',
      href: '/services/cabinets-and-drawers/',
    },
    seo: {
      title: 'Cabinet Door, Hinge and Drawer Repair',
      description:
        'Loose cabinet hinges, crooked doors and jammed drawers repaired. Stripped screw holes rebuilt so the fixing holds, with no new kitchen needed.',
    },
    detail: {
      heading: 'The kitchen is fine. Three screws are not.',
      lead: 'Hinges pull loose when the wood around the screw gives up. We rebuild the hole, refit the hinge and line the doors up again.',
      jobs: ['cabinet'],
      included: [
        'Stripped screw holes filled and drilled again',
        'Hinges tightened, adjusted or replaced',
        'Doors lined up with even gaps',
        'Drawer slides cleaned, refixed or replaced',
        'Handles, soft-close pads and shelf pins fitted',
      ],
      confirm: [
        'How many doors or drawers need work',
        'Whether the wood is split or only the hole is worn',
        'Hidden hinges or hinges you can see',
        'Any swelling from water, mostly under the sink',
      ],
      pairs: ['cabinet-hinge'],
      pairFirst: true,
      notThis: 'New cabinets, countertops and full refacing belong to a kitchen company.',
      prepare: 'Empty the drawer or the shelf nearest the hinge. Keep any screw or clip that fell out.',
      faqs: [
        {
          question: 'My hinge broke. Must all of them match?',
          answer: 'The new one should have the same overlap and hole spacing. We take the old one along to match it, so the door still lines up.',
        },
        { question: 'Can you add soft-close?', answer: 'Often. Many hidden hinges accept a small clip-on damper. Drawers usually need new slides.' },
      ],
    },
  },
  {
    topic: {
      id: 'gates',
      parent: 'gutters-and-outside',
      title: 'Gate repair',
      summary: 'Gates that sag, drag or will not latch',
      href: '/services/gates/',
    },
    seo: {
      title: 'Garden Gate Repair: Sagging and Latches',
      description: 'Garden and side gates that sag, drag or will not latch. How to tell a hinge problem from a post problem, and what one visit can put right.',
    },
    detail: {
      heading: 'A gate that closes behind you',
      lead: 'Gates drop on the latch side because all the weight hangs from two hinges. The fix is at the hinge, the brace or the post.',
      jobs: ['gate'],
      included: [
        'Hinges refixed or replaced with stronger ones',
        'A diagonal brace added to stop the sag',
        'Latches moved or replaced so they line up',
        'Loose boards and pickets refixed',
        'Bottom edge trimmed where it drags',
      ],
      confirm: [
        'Wood, vinyl or metal, and the rough width',
        'Whether the post moves when you push it',
        'Any rot where the post meets the ground',
        'Whether the gate guards a pool',
      ],
      pairs: ['gate'],
      pairFirst: true,
      notThis: 'New fence runs, electric gates and welding go to a fence or gate company. Pool gates must meet local safety rules, so tell us first.',
      prepare: 'Push the hinge post with one hand. If it moves in the ground, say so in the quote form. That changes the job.',
      faqs: [
        {
          question: 'Which way should the brace run?',
          answer: 'A wood brace runs from the bottom hinge up to the top of the latch side, so it is squeezed. A wire with a turnbuckle runs the other way.',
        },
        { question: 'Can you reset a leaning post?', answer: 'Sometimes. New concrete needs time to set, so the gate may go back on at a second visit.' },
      ],
    },
  },
  {
    topic: {
      id: 'caulking-and-weatherstripping',
      parent: 'doors',
      title: 'Caulking and weatherstripping',
      summary: 'Drafts, cracked seals and gaps around tubs',
      href: '/services/caulking-and-weatherstripping/',
    },
    seo: {
      title: 'Caulking and Weatherstripping Services',
      description:
        'Gaps sealed around doors, windows, tubs and counters. Old caulk removed first, the right sealant for each place, and drafts traced to the source.',
    },
    detail: {
      heading: 'Close the gaps that let weather in',
      lead: 'Caulk seals things that stay still. Weatherstripping seals things that move. Use the wrong one and the draft is back by spring.',
      jobs: ['caulk', 'door', 'sliding-door'],
      included: [
        'Old, cracked or moldy caulk cut out and cleaned',
        'Tubs, showers, sinks and counters sealed again',
        'Window and door frames sealed inside and outside',
        'Weather seals and door sweeps replaced',
        'Drafts traced before anything is sealed',
      ],
      confirm: [
        'Where the gap is: wet area, window, door or outside wall',
        'Its rough length, and its width at the widest point',
        'Whether the caulk is painted',
        'Any soft wall, loose tile or stain nearby',
      ],
      notThis: 'Soft walls, loose tile and mold that returns point to water behind the surface. That needs its source fixed first, often by a plumber.',
      prepare: 'Keep the tub or shower dry for a day before we come. New caulk does not stick to damp joints.',
      faqs: [
        {
          question: 'Can you put new caulk over the old?',
          answer: 'It rarely lasts. New sealant needs a clean, dry surface, so the old bead comes out first.',
        },
        {
          question: 'How do I find a draft?',
          answer: 'On a windy day, hold a strip of tissue near the edge of a closed door or window. It moves where the air comes in.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'grab-bars-and-rails',
      parent: 'mounting-and-shelves',
      title: 'Grab bars and handrails',
      summary: 'Steady hands in the bathroom and on the stairs',
      href: '/services/grab-bars-and-rails/',
    },
    seo: {
      title: 'Grab Bar and Handrail Installation',
      description:
        'Bathroom grab bars and loose stair rails fixed into solid backing. Where bars usually go, what they must hold and what we check in the wall.',
    },
    detail: {
      heading: 'Something solid to hold on to',
      lead: 'A grab bar is only as strong as what is behind the wall. We find solid backing first and choose the place with the person who will use it.',
      jobs: ['grab-bar', 'shelf'],
      included: [
        'Grab bars beside tubs, showers and toilets',
        'Loose stair rails and brackets fixed again',
        'Lever handles in place of round knobs',
        'Tile drilled with the right bit and sealed',
        'Every bar tested under load before we leave',
      ],
      confirm: [
        'Who will use it, and which hand is stronger',
        'Wall surface: tile, drywall or a one-piece shower',
        'Whether you know of blocking or studs behind it',
        'The bar you have, or the length you want',
      ],
      notThis: 'Ramps, widened doors and full bathroom changes are building projects. Medical advice on the best setup comes from an occupational therapist.',
      prepare: 'Stand where you would reach for the bar and mark the spot with tape. Your own reach matters more than a standard height.',
      faqs: [
        {
          question: 'How high should a grab bar be?',
          answer: 'Public buildings in the US use 33 to 36 inches from the floor. At home, start there and adjust to the person.',
        },
        {
          question: 'Are suction bars good enough?',
          answer: 'No. They can let go without warning. Use a bar fixed through the wall into solid backing.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'beds-and-wardrobes',
      parent: 'furniture-assembly',
      title: 'Beds and wardrobes',
      summary: 'Big pieces built in the room where they stay',
      href: '/services/beds-and-wardrobes/',
    },
    seo: {
      title: 'Bed and Wardrobe Assembly',
      description:
        'Bed frames, bunk beds and wardrobes built square, leveled and fixed to the wall where needed. What to measure and what to have ready for the visit.',
    },
    detail: {
      heading: 'Built square, so it never creaks',
      lead: 'Beds creak and wardrobe doors drift for the same reason: the frame was tightened before it was square. We build loose, square it up, then tighten.',
      jobs: ['furniture', 'door'],
      included: [
        'Bed frames, storage beds and headboards',
        'Bunk and loft beds, with every guard rail fitted',
        'Wardrobes with hinged or sliding doors',
        'Doors lined up and drawers run in',
        'Tall pieces fixed to the wall',
      ],
      confirm: [
        'The maker and model, or a link to the product page',
        'How many boxes, and which room they are in',
        'Ceiling height, measured in that room',
        'Whether an old bed needs taking apart first',
      ],
      notThis: 'We do not change the design of a bunk bed or leave out its rails. Moving heavy furniture between floors is work for a moving company.',
      prepare: 'Clear a space about twice the size of the finished piece. Leave the boxes closed, so no small parts go missing.',
      faqs: [
        {
          question: 'Will a wardrobe stand up in my room?',
          answer: 'Measure the depth and the height. The distance corner to corner must be less than your ceiling height if it is built lying down.',
        },
        {
          question: 'Can you fix a bed that creaks?',
          answer: 'Often. We loosen the frame, square it, tighten each bolt in turn and pad the slats where wood rubs on wood.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'desks-and-shelving-units',
      parent: 'furniture-assembly',
      title: 'Desks and shelving units',
      summary: 'Home offices, bookcases and storage',
      href: '/services/desks-and-shelving-units/',
    },
    seo: {
      title: 'Desk and Shelving Unit Assembly',
      description:
        'Desks, bookcases and storage units assembled, leveled and fixed to the wall so they cannot tip. What to check before you book, room by room.',
    },
    detail: {
      heading: 'A desk that does not wobble when you type',
      lead: 'Most wobbles come from an uneven floor or a missing back panel. We level the feet, square the frame and fix anything tall.',
      jobs: ['furniture', 'shelf'],
      included: [
        'Standing desks, corner desks and monitor arms',
        'Bookcases and cube storage',
        'Garage and pantry shelving units',
        'Feet leveled on uneven floors',
        'Anti-tip straps fixed into studs',
      ],
      confirm: [
        'The product name and the number of boxes',
        'Floor type: carpet, wood or tile',
        'What will go on the shelves, and how heavy it is',
        'What the wall behind is made of',
      ],
      notThis: 'New outlets and wiring for a home office go to a licensed electrician.',
      prepare: 'Decide where the desk goes before we start. Check that a power outlet is close enough to reach.',
      faqs: [
        {
          question: 'Do bookcases really need fixing to the wall?',
          answer: 'Yes, if a child could climb them or they are taller than your chest. A strap takes a few minutes and leaves two small holes.',
        },
        {
          question: 'Can you mount a monitor arm?',
          answer: 'Usually. The desktop must be solid enough to clamp. Hollow tops need a metal plate to spread the load.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'ceilings-and-cracks',
      parent: 'drywall-and-painting',
      title: 'Ceilings and cracks',
      summary: 'Hairline cracks, nail pops and patched ceilings',
      href: '/services/ceilings-and-cracks/',
    },
    seo: {
      title: 'Ceiling and Wall Crack Repair',
      description:
        'Ceiling cracks, nail pops and settling cracks repaired and painted. How to tell a harmless crack from one that needs a structural engineer first.',
    },
    detail: {
      heading: 'Some cracks need filler. Some need a second look.',
      lead: 'A thin crack that stays the same is a repair. A wide one that grows is a question. We help you tell which you have before anyone sands anything.',
      jobs: ['drywall', 'paint'],
      included: [
        'Hairline cracks taped and refilled',
        'Popped nails reset and covered',
        'Old ceiling patches made flat again',
        'Corner bead cracks repaired',
        'Ceiling primed and painted, edge to edge',
      ],
      confirm: [
        'How long and how wide the crack is, beside a coin',
        'Whether it has changed in the last few months',
        'Smooth ceiling, or textured',
        'Any stain, sag or damp patch nearby',
        'The year the house was built',
      ],
      notThis:
        'Cracks wider than about a quarter inch, stair-step cracks in brick and floors that slope need a structural engineer. Old popcorn ceilings may contain asbestos and must be tested before anyone disturbs them.',
      prepare: 'Mark the ends of the crack in pencil and write the date beside it. If it passes the marks later, tell us.',
      faqs: [
        {
          question: 'Why do cracks start at the corners of doors?',
          answer:
            'A door opening is the weakest part of a wall, so small movement shows there first. In much of North Texas the clay soil swells and shrinks with the weather.',
        },
        {
          question: 'Can you match my ceiling texture?',
          answer: 'Often close. Texture is sprayed or stamped by hand, so we test it on a board and show you before we touch the ceiling.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'locks-and-handles',
      parent: 'doors',
      title: 'Locks and handles',
      summary: 'Loose handles, stiff bolts and like-for-like swaps',
      href: '/services/locks-and-handles/',
    },
    seo: {
      title: 'Door Lock and Handle Repair',
      description:
        'Loose door handles, stiff deadbolts and latches that miss the plate. What can be adjusted, what gets swapped like for like and when to call a locksmith.',
    },
    detail: {
      heading: 'The key should turn without a shoulder on the door',
      lead: 'If you lift or push the door to lock it, the lock is probably fine. The door has moved and the bolt no longer meets its hole.',
      jobs: ['door'],
      write: 'Lock and handle work is not a tick box. Write “lock” or “handle” in the last box of the quote form, and say which door it is on.',
      included: [
        'Loose knobs, levers and handle plates tightened',
        'Strike plates moved so the bolt goes home',
        'Interior knobs changed for levers',
        'Like-for-like deadbolt swaps in a sound door',
        'Longer strike screws fitted into the frame',
      ],
      confirm: [
        'Inside door or outside door',
        'What happens: sticks, spins, or misses the plate',
        'A photo of the edge of the door with the lock in it',
        'Whether you rent, and who holds the keys',
      ],
      notThis: 'Lockouts, rekeying and lost keys go to a licensed locksmith. Fire-rated and shared building doors have their own rules.',
      prepare: 'Try the bolt with the door open. If it moves freely then, the door has shifted and the lock itself is fine.',
      faqs: [
        {
          question: 'Can you fit a smart lock?',
          answer:
            'Often, if it replaces a standard deadbolt and needs no wiring. Check that the bolt slides freely by hand first, because the small motor cannot force it.',
        },
        { question: 'My key is stiff. Should I oil it?', answer: 'Use dry graphite or a dry lock lubricant. Oil holds dust and makes the lock worse in time.' },
      ],
    },
  },
  {
    topic: {
      id: 'curtain-rods-and-blinds',
      parent: 'mounting-and-shelves',
      title: 'Curtain rods and blinds',
      summary: 'Level, anchored and out of a child’s reach',
      href: '/services/curtain-rods-and-blinds/',
    },
    seo: {
      title: 'Curtain Rod and Blind Installation',
      description:
        'Curtain rods, tracks and blinds hung level with fixings that hold. Where to place the rod, what to measure and how to keep cords away from children.',
    },
    detail: {
      heading: 'Curtains pull harder than they look',
      lead: 'A rod gets tugged twice a day for years. Small plastic plugs work loose, so we fix into the stud or header, or use an anchor made for the pull.',
      jobs: ['shelf', 'tv-mount'],
      write: 'Curtains and blinds are not a tick box. Write how many windows and how wide they are in the last box of the quote form.',
      included: [
        'Rods, tracks and tie-backs',
        'Roller, Roman and slatted blinds',
        'Center supports on wide windows',
        'Old brackets removed and holes filled',
        'Cord cleats and tension devices fitted',
      ],
      confirm: [
        'Window width and the height from the floor',
        'Inside the frame, or on the wall above',
        'The weight of the curtains, lined or not',
        'Wall type, and any tile or brick',
      ],
      notThis: 'Motorized blinds that need new wiring go to a licensed electrician. We do not make or alter curtains.',
      prepare: 'Have the rod, brackets and curtains in the room. Hold the curtain up once to see where it should meet the floor.',
      faqs: [
        {
          question: 'How high should the rod go?',
          answer: 'About 4 to 6 inches above the frame suits most rooms. Higher makes the ceiling look taller, if the curtain is long enough.',
        },
        { question: 'Are blind cords safe around children?', answer: 'Long cords are a strangling risk. Choose cordless blinds for any room a child uses.' },
      ],
    },
  },
  {
    topic: {
      id: 'fence-repair',
      parent: 'gutters-and-outside',
      title: 'Fence repair',
      summary: 'Loose boards, leaning panels and tired posts',
      href: '/services/fence-repair/',
    },
    seo: {
      title: 'Wood Fence Repair: Boards and Posts',
      description:
        'Loose pickets, broken rails and leaning fence panels repaired. How to test a post, who owns a shared fence and when a new run makes more sense.',
    },
    detail: {
      heading: 'New boards on a loose post are money lost',
      lead: 'The post decides the job. If it is firm, boards and rails are quick work. If it rocks, that is the repair, and it needs time to set.',
      jobs: ['gate'],
      write:
        'Fence repair is not a tick box yet, because it needs a look first. Write “fence” in the last box of the quote form, with the number of loose boards or posts.',
      included: [
        'Broken or missing boards replaced',
        'Split rails doubled up or changed',
        'Loose panels fixed back to the posts',
        'Single posts reset where the ground allows',
        'Cut ends sealed against the weather',
      ],
      confirm: [
        'How many boards, and their height and width',
        'Whether any post moves when you push it',
        'Wood, vinyl or metal',
        'Whether you share the fence with a neighbor',
        'Any rules from your HOA or city',
      ],
      notThis:
        'A full new fence, retaining walls, and pool fences that must meet safety rules go to a fence company. Digging a new post hole needs a free 811 utility locate first.',
      prepare: 'Cut plants back from both sides if you can. Tell your neighbor the day, because one side is theirs.',
      faqs: [
        {
          question: 'Will the new boards match?',
          answer: 'Not at first. New cedar is orange and old cedar is gray. Expect it to fade over the first year or two, or stain both together.',
        },
        { question: 'How long does a reset post need?', answer: 'Plan for two visits. The concrete should cure before the panel puts weight on the post.' },
      ],
    },
  },
  {
    topic: {
      id: 'deck-boards',
      parent: 'gutters-and-outside',
      title: 'Deck board repair',
      summary: 'Loose, split and lifting boards',
      href: '/services/deck-boards/',
    },
    seo: {
      title: 'Deck Board Repair and Replacement',
      description:
        'Loose, split and lifting deck boards refixed or replaced one at a time. What to check under the deck first, and when the frame needs a deck builder.',
    },
    detail: {
      heading: 'Fix the board before someone finds it barefoot',
      lead: 'One lifted screw or split board is a small job. We check what is under it first, because a soft joist will not hold a new screw.',
      jobs: ['pressure-wash'],
      write: 'Deck repair is not a tick box yet, because it needs a look first. Write “deck” in the last box of the quote form, with the number of boards.',
      included: [
        'Popped nails swapped for deck screws',
        'Split and cupped boards replaced',
        'Loose steps and treads tightened',
        'Rough patches sanded',
        'A look at the joists under each repair',
      ],
      confirm: [
        'Size of the deck and its height above the ground',
        'Wood or composite, and the brand if you know it',
        'How many boards are soft, split or loose',
        'Whether the railing moves',
      ],
      notThis:
        'Railings that give way, rotten joists, and the board that ties the deck to the house are structural. A deck builder should check those before anyone uses the deck.',
      prepare: 'Walk the deck in shoes and mark each soft or loose board with tape. Move planters, because the wood under them rots first.',
      faqs: [
        {
          question: 'Should I use nails or screws?',
          answer: 'Screws. Nails work out as boards swell and shrink. Use coated or stainless deck screws, so they do not rust or stain.',
        },
        {
          question: 'Can one composite board be replaced?',
          answer: 'Usually, if the same line is still sold. Colors change between batches, so a board from a hidden corner can be swapped to the front.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'toilets',
      parent: 'general-repairs',
      title: 'Toilet repairs',
      summary: 'Running, slow to fill or loose at the floor',
      href: '/services/toilets/',
    },
    seo: {
      title: 'Running or Loose Toilet: What to Do',
      description:
        'A toilet that runs, fills slowly or rocks: find the cause in ten minutes, learn what you can check yourself and see when Texas needs a licensed plumber.',
    },
    detail: {
      heading: 'Find the fault first. Then call the right person.',
      lead: 'A running toilet is usually one worn part. You can find out which without tools. The repair itself is plumbing, and in Texas that is licensed work.',
      jobs: ['caulk', 'grab-bar'],
      write:
        'Toilet repairs are not a tick box, because we have to check who may do the work. Describe the fault in the last box of the quote form and add your city.',
      included: [
        'Which sound or sign points to which part',
        'A dye test you can do in ten minutes',
        'A list of what to tell the plumber',
        'Work around the toilet: seals, grab bars and wall repairs',
      ],
      confirm: [
        'What it does: runs, hisses, fills slowly or rocks',
        'Whether water shows on the floor',
        'Whether the shutoff behind it turns',
        'Your city and state, because the license rules differ',
      ],
      notThis:
        'Texas treats toilet and faucet repairs done for pay as plumbing. We point you to a licensed plumber and do not carry out that repair there. Sewage smells, leaks at the floor and blocked drains go to a plumber anywhere.',
      prepare: 'Take the lid off, lay it flat on a towel and take a photo of the parts inside. Then turn the shutoff gently to see if it moves.',
      faqs: [
        {
          question: 'Can I fix my own running toilet?',
          answer: 'In Texas, you may do plumbing in the home you own and live in. A new flapper is a small job, and our blog post shows the steps.',
        },
        {
          question: 'Is a rocking toilet urgent?',
          answer: 'Treat it as soon. Movement breaks the seal at the floor, and the leak underneath can rot the boards before you see it.',
        },
      ],
    },
  },
  ...moreJobPages,
];
