import type { SiteFile } from '../../apps/site-template/src/config.ts';

/** Goodhum Appliance Repair, a made-up business. Sample copy: a client must confirm every scope line before real use. */
export default {
  site: {
    id: 'demo-appliance',
    kind: 'demo',
    brand: 'Goodhum Appliance Repair',
    trade: 'appliance-repair',
    origin: 'https://appliance-demo.mtkcodex.tech',
    title: 'Goodhum: appliance repair website demo',
    description: 'A demo appliance repair website by MTK Codex. Pick the appliance and the fault, see what to check for free, then ask for a quote.',
    phone: { display: '555-0142', e164: '+15555550142' },
    faqs: [
      {
        question: 'What does the visit cost?',
        answer: 'You hear the visit price before you book, and the repair price before we start. You can say no to the repair.',
      },
      {
        question: 'Do you carry the parts?',
        answer: 'We bring common ones. With your model number we can check first, so there is a better chance of one visit.',
      },
      { question: 'Should I empty the appliance?', answer: 'Take out dishes, laundry or pans. Leave food in the fridge with the door shut until we arrive.' },
    ],
    indexable: false,
    leads: { destination: 'preview' },
  },
  look: {
    font: 'gabarito',
    radius: '22px',
    colors: {
      page: '#ffffff',
      surface: '#ffffff',
      wall: '#ffc9bf',
      ink: '#3d0c11',
      strong: '#3d0c11',
      strongHover: '#5e1a21',
      accent: '#c62a1c',
      accentHover: '#a92014',
      onAccent: '#ffffff',
      tint: '#d9f1e8',
      line: '#d3c3c2',
      error: '#a31621',
    },
  },
  home: {
    heading: 'It’s making that noise again',
    lead: 'Pick the appliance and what it’s doing. We’ll show you what to check for free before you pay anyone for a visit.',
    start: 'washer-shaking',
    steps: {
      title: 'If the free checks don’t fix it',
      items: [
        { title: 'Send the fault', text: 'What you picked is already in the quote request. Add the brand and model if you can find them.' },
        { title: 'Agree the visit', text: 'We tell you the visit price and the time window first. Nothing is booked until you say yes.' },
        { title: 'Approve the repair', text: 'We find the fault, show it to you and give one price. We start only if you want us to.' },
      ],
    },
    labels: {
      title: 'Find the model number',
      lead: 'It is the most useful thing you can send us. It tells us which parts fit before we leave the shop.',
    },
    honest: {
      title: 'Sometimes we’ll tell you not to fix it',
      lead: 'A repair should buy you years, not months. These are the times we say so.',
      items: [
        { title: 'It costs too much', text: 'When the repair comes close to the price of a similar new one, we tell you before you decide.' },
        { title: 'The part is gone', text: 'Makers stop supplying parts for older models. We check before you pay for anything else.' },
        { title: 'It isn’t safe', text: 'If the damage makes it unsafe to keep using, we switch it off and explain why.' },
      ],
    },
    close: { title: 'Get it humming again', text: 'Tell us what it’s doing. The brand and model help, but you can start without them.' },
  },
  pages: {
    services: { title: 'Six machines, one repair shop', lead: 'Pick yours to see the common faults, what to check yourself and what a repair visit covers.' },
    areas: {
      title: 'Which day are we near you?',
      lead: 'Visits are grouped by side of town, so the van carries the right parts. This is a sample week in a made-up town.',
      zones: [
        { name: 'North', when: 'Monday and Thursday', text: 'Laundry rooms and basements. We ask about the stairs before we come.' },
        { name: 'Center', when: 'Tuesday and Friday', text: 'Apartments and small kitchens. Tell us about parking and the building’s rules.' },
        { name: 'South', when: 'Wednesday', text: 'Bigger kitchens and built-in appliances, with a longer time window.' },
      ],
      outside: 'Fridge warm and food at risk? Say so in the request, and we look for an earlier day.',
    },
    questions: {
      title: 'Questions people ask with the door open',
      lead: 'About prices, parts and what to do until we arrive. If yours isn’t here, put it in the quote form or call.',
      groups: [
        {
          title: 'Price',
          items: [
            {
              question: 'What does the visit cost?',
              answer: 'You hear the visit price before you book, and the repair price before we start. You can say no to the repair.',
            },
            {
              question: 'Is it worth repairing?',
              answer: 'It depends on the age, the part and the price of a new one. We give you our view and the numbers, and you choose.',
            },
          ],
        },
        {
          title: 'The visit',
          items: [
            {
              question: 'Do I need to move the appliance?',
              answer: 'No. Clear a path and the space in front, and we do the moving. Tell us if it is built in or stacked.',
            },
            {
              question: 'Do you carry the parts?',
              answer: 'We bring common ones. With your model number we can check first, so there is a better chance of one visit.',
            },
            { question: 'Can a renter book?', answer: 'Yes, but ask your landlord first. The appliance may be theirs to repair.' },
          ],
        },
        {
          title: 'Until we arrive',
          items: [
            {
              question: 'Is my food safe?',
              answer: 'Keep the doors shut. Perishable food that has been above 40°F for more than two hours should be thrown away.',
            },
            {
              question: 'Can I keep using it?',
              answer: 'Not if it leaks near an outlet, trips the breaker, sparks or smells of burning. Switch it off and leave it off.',
            },
          ],
        },
      ],
    },
    estimate: { title: 'Tell us what it’s doing', lead: 'Tick every fault you’ve noticed. A real repair shop would reply with a visit price and a time.' },
  },
  hours: ['Monday to Friday, 8 am to 6 pm', 'Saturday, 9 am to 1 pm'],
  units: [
    {
      id: 'refrigerator',
      name: 'Fridge',
      title: 'Refrigerator repair',
      summary: 'Warm shelves, water on the floor and noises at night.',
      drawing: 'fridge',
      label: 'Usually on a side wall inside the fridge, near the top or behind a drawer.',
      faults: [
        {
          id: 'warm',
          label: 'Too warm inside',
          job: 'Fridge: too warm inside',
          sign: 'heat',
          tryFirst: [
            'Set the fridge to 37°F and the freezer to 0°F, then wait a day.',
            'Move food away from the vents at the back.',
            'Close the door on a strip of paper. If it slides out easily, the seal needs a clean or a change.',
          ],
          stop: 'food has been above 40°F for more than two hours. Throw perishable food away.',
        },
        {
          id: 'leaking',
          label: 'Water on the floor',
          job: 'Fridge: water on the floor',
          sign: 'leak',
          tryFirst: [
            'Look for a blocked drain hole at the back, inside.',
            'If it has an ice maker, close its water valve and see if the leak stops.',
            'Check that the fridge stands level.',
          ],
          stop: 'the water is near an outlet or a cord. Switch the power off at the breaker first.',
        },
        {
          id: 'noisy',
          label: 'Buzzing or clicking',
          job: 'Fridge: buzzing or clicking',
          sign: 'noise',
          tryFirst: [
            'Pull it slightly away from the wall and the cabinets.',
            'Take everything off the top.',
            'Listen for the ice maker filling. A short buzz then is normal.',
          ],
          stop: 'it clicks again and again and gets warm inside. Keep the doors shut and call.',
        },
      ],
      page: {
        heading: 'A fridge that keeps its cool',
        lead: 'Most cooling faults come from airflow, a seal, a fan or a control. We start with the cheapest one to rule out.',
        included: [
          'Temperature measured in the fridge and the freezer',
          'Fans, seals, drain and controls checked',
          'Coils cleaned where we can reach them',
          'One written price before any part is fitted',
        ],
        confirm: ['Brand and model number', 'When it was last cold enough', 'Whether it has an ice maker or water line', 'Whether it is built in'],
        notThis:
          'Work on the sealed cooling system needs a technician certified to handle refrigerant. We tell you if that is the fault. New water lines go to a plumber.',
        faqs: [
          {
            question: 'Should I unplug it?',
            answer: 'Not if it still cools a little. Unplug it if it trips the breaker, smells of burning or leaks near the cord.',
          },
          {
            question: 'How long will food keep?',
            answer: 'About four hours in a closed fridge without power. A full, closed freezer holds for about two days.',
          },
        ],
      },
    },
    {
      id: 'oven',
      name: 'Oven',
      title: 'Oven and range repair',
      summary: 'No heat, uneven baking and burners that won’t light.',
      drawing: 'oven',
      label: 'Usually on the frame behind the oven door, or behind the bottom drawer.',
      faults: [
        {
          id: 'cold',
          label: 'Won’t heat up',
          job: 'Oven: will not heat up',
          sign: 'dead',
          tryFirst: [
            'Set the clock and cancel any timer. Some ovens won’t heat without it.',
            'Electric: switch its breaker fully off, then on, once.',
            'Check that the self-clean lock has released.',
          ],
          stop: 'you smell gas. Don’t touch any switch. Go outside, then call your gas company or 911.',
        },
        {
          id: 'uneven',
          label: 'Burns one side',
          job: 'Oven: bakes unevenly',
          sign: 'heat',
          tryFirst: [
            'Put one tray in the middle, with space on all sides.',
            'Compare the setting with a cheap oven thermometer.',
            'Take foil off the oven floor.',
          ],
          stop: 'the door doesn’t close fully or its glass is cracked.',
        },
        {
          id: 'burner',
          label: 'A burner won’t light',
          job: 'Range: a burner will not light',
          sign: 'dead',
          tryFirst: [
            'Gas: let it cool, clean and dry the burner cap, then seat it flat.',
            'Electric coil: with the power off and the coil cold, push it firmly into its socket.',
            'Try the other burners, and tell us which ones work.',
          ],
          stop: 'a gas burner clicks but does not light after a few seconds. Turn it off and air the room.',
        },
      ],
      page: {
        heading: 'Back to even heat',
        lead: 'We measure the real temperature first. Often the heat is there and a sensor, a seal or a setting is wrong.',
        included: [
          'Real oven temperature compared with the setting',
          'Elements or igniter, sensor and door seal checked',
          'Burners tested one by one',
          'One written price before any part is fitted',
        ],
        confirm: ['Brand and model number', 'Gas or electric', 'Any error code on the display', 'Whether it is built in'],
        notThis: 'Gas pipes and new circuits need a licensed trade. If there is a gas smell, your gas company comes first.',
        faqs: [
          {
            question: 'Can I use the burners if the oven is broken?',
            answer: 'Usually, if they work normally and nothing smells or sparks. If you are unsure, leave it off.',
          },
          { question: 'What does an error code mean?', answer: 'It depends on the maker. Send us the code with the model number and we look it up.' },
        ],
      },
    },
    {
      id: 'dishwasher',
      name: 'Dishwasher',
      title: 'Dishwasher repair',
      summary: 'Standing water, leaks and dishes that come out dirty.',
      drawing: 'dishwasher',
      label: 'Usually on the edge of the door. Open it and look at the side or the top.',
      faults: [
        {
          id: 'draining',
          label: 'Water stays in the bottom',
          job: 'Dishwasher: does not drain',
          sign: 'leak',
          tryFirst: [
            'Lift out the filter in the bottom and rinse it.',
            'Run the garbage disposal. They often share a drain.',
            'Look under the sink for a bent drain hose.',
          ],
          stop: 'water is coming out onto the floor. Close the valve under the sink.',
        },
        {
          id: 'dirty',
          label: 'Dishes come out dirty',
          job: 'Dishwasher: dishes come out dirty',
          sign: 'dirt',
          tryFirst: [
            'Rinse the filter and check that the spray arms spin.',
            'Run the hot tap at the sink before you start the cycle.',
            'Leave space, so nothing blocks the spray.',
          ],
          stop: 'you find broken glass near the pump. Leave it for us.',
        },
        {
          id: 'dead',
          label: 'Won’t start',
          job: 'Dishwasher: will not start',
          sign: 'dead',
          tryFirst: [
            'Push the door until it clicks.',
            'Cancel a delayed start or a child lock.',
            'Check the breaker, and the switch near the sink if there is one.',
          ],
          stop: 'the breaker trips again. Leave it off.',
        },
      ],
      page: {
        heading: 'Clean dishes, dry floor',
        lead: 'Half the work is finding where the water stops. We follow it from the valve to the drain.',
        included: [
          'Filter, spray arms and drain path checked',
          'Pump, valve and door seal tested',
          'A full short cycle run before we leave',
          'One written price before any part is fitted',
        ],
        confirm: [
          'Brand and model number',
          'Whether water stays inside or comes out',
          'Any error code or blinking light',
          'Whether a panel or floor blocks it in',
        ],
        notThis: 'Damaged floors, new pipes and new outlets go to the right trade. We tell you what we find under the machine.',
        faqs: [
          { question: 'Should I scoop the water out?', answer: 'You can, with the power off and a cup and towel. It makes the visit quicker.' },
          {
            question: 'Is it the dishwasher or the sink?',
            answer: 'If the sink is slow too, the shared drain is the likely cause, and that is a job for a plumber.',
          },
        ],
      },
    },
    {
      id: 'washer',
      name: 'Washer',
      title: 'Washing machine repair',
      summary: 'Shaking, leaking and loads that stay soaking wet.',
      drawing: 'washer',
      label: 'Front loader: on the rim inside the door. Top loader: under the lid or on the back.',
      faults: [
        {
          id: 'shaking',
          label: 'Shakes and bangs',
          job: 'Washer: shakes and bangs',
          sign: 'noise',
          tryFirst: [
            'Pause it and spread the load evenly. One heavy item alone often causes this.',
            'Push on each corner. If it rocks, turn the feet until it stands firm.',
            'New machine? Check that the shipping bolts at the back were taken out.',
          ],
          stop: 'it walks across the floor or grinds. Switch it off and unplug it.',
        },
        {
          id: 'wet',
          label: 'Clothes stay soaking',
          job: 'Washer: does not spin or drain',
          sign: 'leak',
          tryFirst: [
            'Take half the load out and run a spin on its own.',
            'Check that the drain hose is not bent.',
            'Front loader: with the power off, clean the small filter at the bottom. Have a towel ready.',
          ],
          stop: 'the water inside is still hot. Let it cool before you open anything.',
        },
        {
          id: 'dead',
          label: 'Won’t start',
          job: 'Washer: will not start',
          sign: 'dead',
          tryFirst: ['Close the door or lid until it clicks.', 'Plug a lamp into the same outlet to test it.', 'Check that both water taps are open.'],
          stop: 'the plug or outlet is warm or marked. Don’t use it again.',
        },
      ],
      page: {
        heading: 'The spin cycle, without the drama',
        lead: 'Shaking is often the floor or the load, and draining is often the pump. We test both before we open the machine.',
        included: [
          'Feet, load sensor and suspension checked',
          'Pump, hoses and door or lid lock tested',
          'A spin with a real load before we leave',
          'One written price before any part is fitted',
        ],
        confirm: ['Brand and model number', 'Front or top loader, and whether it is stacked', 'Any error code', 'Which floor it is on, and the stairs'],
        notThis: 'Blocked house drains and new water taps are for a plumber. Weak floors are for a builder.',
        faqs: [
          {
            question: 'Can I get my clothes out?',
            answer: 'If the door is locked, try a drain cycle first. Don’t force it, because water may still be inside.',
          },
          {
            question: 'Is a leak always the machine?',
            answer: 'No. Hoses, too much detergent and the wall drain cause leaks too. Look where the water starts.',
          },
        ],
      },
    },
    {
      id: 'dryer',
      name: 'Dryer',
      title: 'Dryer repair',
      summary: 'No heat, long cycles and squeals from the drum.',
      drawing: 'dryer',
      label: 'Usually on the frame you see when the door is open.',
      faults: [
        {
          id: 'cold',
          label: 'Turns but stays cold',
          job: 'Dryer: turns but does not heat',
          sign: 'dead',
          tryFirst: [
            'Check that it is not set to air dry.',
            'Electric: switch its breaker fully off, then on, once. It can lose heat and still turn.',
            'Gas: check that its gas valve is open.',
          ],
          stop: 'you smell gas. Go outside, then call your gas company or 911.',
        },
        {
          id: 'slow',
          label: 'Takes two cycles',
          job: 'Dryer: takes too long',
          sign: 'heat',
          tryFirst: [
            'Clean the lint screen, and wash it if water sits on it.',
            'Go outside while it runs. Air should push the vent flap open.',
            'Check for a crushed hose behind it.',
          ],
          stop: 'it smells of burning or the top is too hot to touch. Lint can catch fire. Unplug it.',
        },
        {
          id: 'squeal',
          label: 'Squeals or thumps',
          job: 'Dryer: squeals or thumps',
          sign: 'noise',
          tryFirst: [
            'Look for coins, buttons or a bra wire in the drum.',
            'Run it empty. If the thump stops, it was the load.',
            'After a long rest, a thump can fade in a few minutes.',
          ],
          stop: 'it scrapes metal on metal. More turning makes more damage.',
        },
      ],
      page: {
        heading: 'Dry in one cycle again',
        lead: 'A slow dryer is often a blocked vent, not a broken machine. We check the air before we change a part.',
        included: [
          'Airflow and vent hose checked behind the dryer',
          'Heater or igniter, sensors and fuse tested',
          'Belt, rollers and drum checked for wear',
          'One written price before any part is fitted',
        ],
        confirm: ['Brand and model number', 'Gas or electric', 'When the vent was last cleaned', 'Whether it is stacked on a washer'],
        notThis: 'Long vents inside walls need a vent cleaning company. Gas pipes and new outlets need a licensed trade.',
        faqs: [
          {
            question: 'How often should I clean the vent?',
            answer: 'Once a year for most homes, and sooner if cycles get longer. Clean the lint screen after every load.',
          },
          { question: 'Can I run it without the vent hose?', answer: 'No. It blows lint and damp air into the room, and a gas dryer must vent outside.' },
        ],
      },
    },
    {
      id: 'microwave',
      name: 'Microwave',
      title: 'Microwave repair',
      summary: 'Sparks, no heat and doors that won’t close.',
      drawing: 'microwave',
      label: 'Usually inside the door, on the frame or the left wall.',
      faults: [
        {
          id: 'sparks',
          label: 'Sparks inside',
          job: 'Microwave: sparks inside',
          sign: 'spark',
          tryFirst: [
            'Stop it, and take out foil, metal trims and twist ties.',
            'Wipe off burnt food once it is cool.',
            'Look for burnt or peeling spots on the walls.',
          ],
          stop: 'it sparks again when empty of metal. Unplug it and don’t use it.',
        },
        {
          id: 'cold',
          label: 'Runs but doesn’t heat',
          job: 'Microwave: runs but does not heat',
          sign: 'dead',
          tryFirst: [
            'Turn off demo mode if the display shows it.',
            'Set full power and heat a cup of water for one minute.',
            'Check that the door closes flat.',
          ],
          stop: 'you are thinking of opening the case. It can hold a dangerous charge even when unplugged.',
        },
      ],
      page: {
        heading: 'Small box, serious voltage',
        lead: 'This is the one appliance nobody should open at home. We’ll tell you quickly if a new one costs less.',
        included: [
          'Door, latches and seals checked',
          'Heating tested with a measured cup of water',
          'Inside cover and walls checked for burns',
          'A straight answer on repair or replace',
        ],
        confirm: ['Brand and model number', 'Built in, over the range or on the counter', 'What you saw or heard', 'Roughly how old it is'],
        notThis: 'New outlets and cabinet changes for a different size go to the right trade.',
        faqs: [
          { question: 'Is it worth fixing a counter microwave?', answer: 'Often not. Built-in ones are different, because a new one must fit the same space.' },
          { question: 'Is it safe with a damaged door?', answer: 'No. Don’t use it if the door, hinges or seal are bent, cracked or loose.' },
        ],
      },
    },
  ],
} satisfies SiteFile;
