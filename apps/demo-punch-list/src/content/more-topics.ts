import type { TopicPage } from './topics.ts';

/** Eight more job pages. None has a job of its own to tick, so each one starts the note in the quote form. Sample copy, pending client confirmation. */
export const moreJobPages: TopicPage[] = [
  {
    topic: {
      id: 'trim-and-baseboards',
      parent: 'drywall-and-painting',
      title: 'Trim and baseboards',
      summary: 'Gaps, dents, loose lengths and missing corners',
      href: '/services/trim-and-baseboards/',
    },
    seo: {
      title: 'Trim and Baseboard Repair',
      description:
        'Loose baseboards, dented door casing and open corners repaired or replaced to match. What we need to know, and when a new length is the better choice.',
    },
    detail: {
      heading: 'The line around the room, straight again',
      lead: 'Trim hides the joint between wall and floor. When it lifts, splits or opens at a corner, the whole room looks unfinished.',
      jobs: ['paint', 'caulk', 'drywall'],
      write: 'Trim is not a tick box, because the profile has to match. Tell us the rooms and the rough length.',
      included: [
        'Loose lengths fixed back to the studs',
        'Damaged pieces cut out and replaced',
        'Open corners closed or recut',
        'Door and window casing repaired',
        'Joints filled and caulked, ready for paint',
      ],
      confirm: [
        'Which rooms, and roughly how many feet',
        'A photo of the end or a broken edge, so we can match the shape',
        'Painted or stained wood',
        'Any swelling or stain, which points to water',
      ],
      notThis: 'Swollen trim often means a leak. The leak comes first, with a plumber if it is in a pipe. Old homes with lead paint need a certified firm.',
      prepare: 'Move furniture about two feet from the wall. Keep any broken pieces, because they show us the exact profile.',
      faqs: [
        {
          question: 'Can you match old trim?',
          answer: 'Common shapes, usually yes. For a rare one we can swap a whole wall, or move a matching piece from inside a closet.',
        },
        {
          question: 'Is painting included?',
          answer: 'Filling and caulking are. Add “Trim or wall to paint” to your list if you want it finished in the same visit.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'floor-repairs',
      parent: 'general-repairs',
      title: 'Floor repairs',
      summary: 'Squeaks, loose boards and lifted edges',
      href: '/services/floor-repairs/',
    },
    seo: {
      title: 'Floor Repair: Squeaks and Loose Boards',
      description:
        'Squeaky floors, loose boards, lifted transition strips and single damaged planks repaired. What causes each one and what to check before we come.',
    },
    detail: {
      heading: 'Find the squeak, then stop it',
      lead: 'A squeak is two pieces of wood moving against each other. The repair is quick once the right spot is found.',
      jobs: ['caulk', 'door'],
      write: 'Floors are not a tick box, because we need to know what yours is made of. Tell us the floor type and the spot.',
      included: [
        'Squeaks traced and fixed from above or below',
        'Loose boards fastened again',
        'Transition strips refitted or replaced',
        'One or two damaged planks swapped, if you have spares',
        'Gaps at the wall covered with trim',
      ],
      confirm: [
        'Wood, laminate, vinyl, tile or carpet',
        'Where it squeaks or lifts, and how big the spot is',
        'Whether you can reach the floor from below',
        'Any spare boards from when it was laid',
      ],
      notThis: 'Whole floors, sanding and refinishing go to a flooring company. A floor that sinks or feels soft needs its structure checked first.',
      prepare: 'Walk the room slowly and mark each squeak with painter’s tape. Clear rugs and light furniture from that area.',
      faqs: [
        { question: 'Can you stop a squeak under carpet?', answer: 'Often. Special screws pass through the carpet and snap off below it, so nothing shows.' },
        {
          question: 'Why did my laminate lift?',
          answer: 'Usually it has no room to grow at the walls, or it got wet. Trimming an edge fixes the first. The second needs new boards.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'stairs-and-railings',
      parent: 'general-repairs',
      title: 'Stairs and railings',
      summary: 'Loose rails, wobbly posts and noisy treads',
      href: '/services/stairs-and-railings/',
    },
    seo: {
      title: 'Stair and Railing Repair',
      description:
        'Loose handrails, wobbly newel posts, missing balusters and squeaky stair treads made firm again. See what we can fix and what needs a carpenter.',
    },
    detail: {
      heading: 'A rail should not move when you need it',
      lead: 'People pull hardest on a handrail in the moment they slip. If yours gives, put it at the top of your list.',
      jobs: ['grab-bar', 'paint'],
      write: 'Stairs are not a tick box, because we look at the whole run. Tell us which part moves.',
      included: [
        'Handrail brackets fixed into solid wood',
        'Newel posts tightened',
        'Loose or missing balusters refitted',
        'Squeaky treads fastened',
        'A second handrail added on the open wall',
      ],
      confirm: [
        'Inside or outside stairs',
        'What moves: the rail, the post or a step',
        'A photo from the bottom of the stairs',
        'Whether a child or an older person uses them daily',
      ],
      notThis: 'New staircases, and changes to rail height or baluster spacing, fall under building codes. Those go to a carpenter who handles permits.',
      prepare: 'Keep children off the stairs if a post is loose. Clear the steps and the wall beside them.',
      faqs: [
        {
          question: 'Can I fix the bracket myself?',
          answer: 'If the screws are only loose, yes. Our blog post on loose handrails shows how. If they spin, the wood behind needs work.',
        },
        { question: 'How far apart can balusters be?', answer: 'Many US codes use a gap a 4-inch ball cannot pass through. Your city has the final word.' },
      ],
    },
  },
  {
    topic: {
      id: 'tile-and-grout',
      parent: 'general-repairs',
      title: 'Tile and grout',
      summary: 'Cracked tiles and grout that has had enough',
      href: '/services/tile-and-grout/',
    },
    seo: {
      title: 'Tile and Grout Repair',
      description:
        'Single cracked tiles replaced, crumbling grout cut out and renewed, and bath corners sealed again. What matters most is what is behind the tile.',
    },
    detail: {
      heading: 'Fix one tile before it becomes ten',
      lead: 'Cracked grout lets water reach the wall. Renewing a few feet of it is a small job. Replacing a wet wall is not.',
      jobs: ['caulk', 'grab-bar', 'faucet'],
      write: 'Tile is not a tick box, because the wall behind decides the repair. Tell us how many tiles and where.',
      included: [
        'Loose grout cut out and renewed',
        'One to a few cracked tiles replaced',
        'Corners and tub edges sealed with fresh caulk',
        'Loose tiles set again',
        'Soap dishes and hooks refitted',
      ],
      confirm: [
        'Floor, shower, tub wall or kitchen',
        'How many tiles are cracked or loose',
        'Any spare tiles left from the first job',
        'Whether the wall gives when you press it',
      ],
      notThis: 'Full showers, new waterproofing and soft walls go to a tile contractor. Anything leaking inside the wall needs a plumber first.',
      prepare: 'Stop using the shower a day before, so the joints are dry. Look in the garage for leftover tiles.',
      faqs: [
        {
          question: 'How long until I can shower?',
          answer: 'It depends on the product. Many need about a day. We tell you the exact time on its label before we leave.',
        },
        {
          question: 'Can you just recolor the grout?',
          answer: 'If it is solid and only stained, cleaning or a grout color can be enough. Crumbling grout has to come out.',
        },
      ],
    },
  },
  {
    topic: {
      id: 'window-screens',
      parent: 'doors',
      title: 'Window and door screens',
      summary: 'Torn mesh, bent frames and missing clips',
      href: '/services/window-screens/',
    },
    seo: {
      title: 'Window and Door Screen Repair',
      description:
        'Torn window screens and sagging screen doors rescreened or refitted. How to choose a mesh, what to measure and when a new frame is worth it.',
    },
    detail: {
      heading: 'Open the window, keep the bugs out',
      lead: 'New mesh goes into the frame you already have. Several screens in one visit take little longer than one.',
      jobs: ['sliding-door', 'sliding-window', 'caulk'],
      write: 'Screens are not a tick box yet. Count the windows and doors that need one, and tell us.',
      included: [
        'Torn mesh replaced in sound frames',
        'Finer or pet-resistant mesh fitted',
        'Corners, clips and pull tabs replaced',
        'Sliding screen doors set back on their track',
        'Screens cleaned and refitted',
      ],
      confirm: ['How many windows and doors', 'Width and height of each frame', 'Which floor they are on', 'Whether cats or dogs push against them'],
      notThis: 'Screens are not a safety barrier. For a window a child can reach, ask us about window stops or guards instead.',
      prepare: 'Count and number the screens from the front door, going right. If they lift out easily, stack them in one place.',
      faqs: [
        {
          question: 'Which mesh lasts longest around pets?',
          answer: 'Thicker vinyl-coated polyester. It resists claws, but it lets through a little less light and air.',
        },
        { question: 'Do I need a new frame?', answer: 'Only if it is bent or its corners no longer hold. Then a new frame costs less trouble than a repair.' },
      ],
    },
  },
  {
    topic: { id: 'pet-doors', parent: 'doors', title: 'Pet doors', summary: 'Fitted, sealed and the right height for your pet', href: '/services/pet-doors/' },
    seo: {
      title: 'Pet Door Installation',
      description:
        'Dog and cat doors fitted in wood doors and sliding door tracks. How to measure your pet, which doors can be cut and which should be left alone.',
    },
    detail: {
      heading: 'Measure the dog, not the door',
      lead: 'The opening has to clear your pet’s back and widest point. We cut once, so those two numbers matter most.',
      jobs: ['door', 'sliding-door', 'caulk'],
      write: 'Pet doors are not a tick box, because some doors must not be cut. Tell us your pet’s size and the kind of door.',
      included: [
        'Pet doors fitted in solid or panel wood doors',
        'Panel inserts for sliding patio doors',
        'Cut edges sealed against weather',
        'Flap and magnet adjusted',
        'Old openings covered with a matching panel',
      ],
      confirm: [
        'Your pet’s height at the shoulder, width and weight',
        'What the door is made of',
        'Inside door, outside door, or door to the garage',
        'The model you bought, or a link to it',
      ],
      notThis: 'We do not cut fire-rated doors, and the door from the house to the garage often is one. Glass and masonry go to those trades.',
      prepare: 'Buy the pet door first and keep the cutting template. Check your lease or homeowners association rules.',
      faqs: [
        {
          question: 'Can a rental have a pet door?',
          answer: 'A panel that sits in a sliding door track needs no cutting and leaves with you. Ask your landlord first.',
        },
        { question: 'Will it let in cold air?', answer: 'Every flap leaks a little. Double flaps and strong magnets help most.' },
      ],
    },
  },
  {
    topic: {
      id: 'childproofing',
      parent: 'mounting-and-shelves',
      title: 'Childproofing',
      summary: 'Gates, latches and furniture that cannot tip',
      href: '/services/childproofing/',
    },
    seo: {
      title: 'Childproofing and Furniture Anchoring',
      description:
        'Stair gates, cabinet latches and furniture anchors fitted into solid backing. A room-by-room order, and the checks to repeat as your child grows.',
    },
    detail: {
      heading: 'Fixed before they can crawl',
      lead: 'Dressers and TVs that can tip come first. Then stairs, then the cabinets at floor level. That order puts the worst risks at the top.',
      jobs: ['cabinet', 'tv-mount', 'furniture'],
      write: 'Childproofing is not a tick box, because it depends on your rooms. Tell us your child’s age and what worries you.',
      included: [
        'Dressers, shelves and TVs anchored to studs',
        'Screw-fixed gates at the top of stairs',
        'Cabinet and drawer latches',
        'Window stops on upstairs windows',
        'Blind cords tied out of reach',
      ],
      confirm: ['Your child’s age', 'Which rooms, and whether there are stairs', 'Gates and latches you already bought', 'Wall type at the top of the stairs'],
      notThis: 'We fit products. We do not certify a home as safe, and nothing replaces watching a child. Pool fences follow local law and go to a specialist.',
      prepare: 'Look at each room from the floor. What you can pull, open or climb is what they will find.',
      faqs: [
        {
          question: 'Can I use a pressure gate on the stairs?',
          answer: 'At the bottom, often. At the top, use a gate that screws into solid wood. A pressure gate can be pushed out.',
        },
        { question: 'I rent. What can I anchor?', answer: 'Ask your landlord in writing. The holes are small and we can fill them when you move out.' },
      ],
    },
  },
  {
    topic: {
      id: 'closet-and-garage-storage',
      parent: 'mounting-and-shelves',
      title: 'Closet and garage storage',
      summary: 'Rails, racks and shelves that hold real weight',
      href: '/services/closet-and-garage-storage/',
    },
    seo: {
      title: 'Closet and Garage Storage Installation',
      description:
        'Closet rails, wire shelving, bike hooks and garage racks fixed to studs. How to plan the wall, what each fixing can hold and what to buy first.',
    },
    detail: {
      heading: 'Get it off the floor and onto the studs',
      lead: 'Storage fails at the wall, not at the shelf. We find the studs first and let them decide where the brackets go.',
      jobs: ['shelf', 'furniture', 'drywall'],
      write: 'Storage systems are not a tick box, because kits differ so much. Tell us what you bought and the size of the wall.',
      included: [
        'Closet rods and wire shelving',
        'Track systems with adjustable brackets',
        'Bike, tool and ladder hooks',
        'Wall racks and cabinets in garages',
        'Old brackets removed and holes filled',
      ],
      confirm: ['The kit or a link to it', 'Width and height of the wall', 'What it has to hold, in rough pounds', 'Drywall, brick or bare studs'],
      notThis: 'Heavy ceiling racks over a parked car need framing that suits them. We look first, and we say no if the framing does not.',
      prepare: 'Empty the closet or clear the wall. Put what you want to store in one pile, so the spacing fits it.',
      faqs: [
        {
          question: 'My closet rod keeps falling. Why?',
          answer: 'Its end cups are often held by plugs in drywall. A bracket on a stud in the middle takes the load.',
        },
        {
          question: 'Should I buy the kit first?',
          answer: 'Send us the wall size and a link before you order. A wrong length is the most common reason for a second visit.',
        },
      ],
    },
  },
];
