import { defineSite } from '@mtk/site-schema';

// LEAD_LAB=1 makes the local test build (tools/lead-lab.mjs). The normal build always sends nothing, and check-build.mjs proves it.
const lab = process.env['LEAD_LAB'] === '1';

export const site = defineSite({
  id: 'demo-punch-list',
  kind: 'demo',
  brand: 'Tally Home Repair',
  trade: 'handyman',
  origin: 'https://handyman-demo.mtkcodex.tech',
  title: 'Tally Home Repair: small repairs, one visit',
  description: 'Tick the repairs your home needs, see each one fixed and ask for one written price. Drywall, doors, mounting, furniture, gutters and more.',
  phone: { display: '555-0118', e164: '+15555550118' },
  navigation: [
    { label: 'Services', href: '/services/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Guides', href: '/guides/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Areas', href: '/service-areas/' },
    { label: 'Questions', href: '/faq/' },
  ],
  primaryAction: { label: 'Get a quote', href: '/estimate/' },
  jobs: [
    { id: 'gutter', label: 'Sagging gutter', minutes: 60 },
    { id: 'fan', label: 'Dead ceiling fan', minutes: 60 },
    { id: 'faucet', label: 'Dripping faucet', minutes: 45 },
    { id: 'drywall', label: 'Hole in the drywall', minutes: 90 },
    { id: 'shelf', label: 'Crooked shelf', minutes: 30 },
    { id: 'cabinet', label: 'Loose cabinet door', minutes: 30 },
    { id: 'door', label: 'Sticking door', minutes: 45 },
    { id: 'gate', label: 'Leaning gate', minutes: 60 },
    // No minutes: these need a look before anyone can say how long they take.
    { id: 'sliding-window', label: 'Sliding window repair' },
    { id: 'garage-door', label: 'Garage door repair' },
    { id: 'gutter-cleaning', label: 'Gutters to clean', minutes: 90 },
    { id: 'sliding-door', label: 'Sliding door off its track', minutes: 60 },
    { id: 'tv-mount', label: 'TV to mount', minutes: 60 },
    { id: 'furniture', label: 'Furniture to assemble', minutes: 90 },
    { id: 'paint', label: 'Trim or wall to paint', minutes: 120 },
    { id: 'pressure-wash', label: 'Driveway, path or siding to wash', minutes: 120 },
    { id: 'caulk', label: 'Gaps to caulk or seal', minutes: 60 },
    { id: 'grab-bar', label: 'Grab bar to fit', minutes: 60 },
  ],
  services: [
    { id: 'drywall-and-painting', title: 'Drywall and painting', summary: 'Holes, cracks, trim and touch-ups', href: '/services/drywall-and-painting/' },
    { id: 'doors', title: 'Doors and windows', summary: 'Sticking, dragging or off the track', href: '/services/doors/' },
    { id: 'mounting-and-shelves', title: 'Mounting and shelves', summary: 'TVs, shelves, pictures and rails', href: '/services/mounting-and-shelves/' },
    { id: 'furniture-assembly', title: 'Furniture assembly', summary: 'Flat-pack beds, desks and storage', href: '/services/furniture-assembly/' },
    { id: 'gutters-and-outside', title: 'Gutters and outside', summary: 'Gutters, gates and pressure washing', href: '/services/gutters-and-outside/' },
    { id: 'general-repairs', title: 'General repairs', summary: 'Faucets, fans, cabinets and odd jobs', href: '/services/general-repairs/' },
  ],
  faqs: [
    {
      question: "What if my job isn't on the list?",
      answer: 'Write it in the quote form. If it needs a licensed electrician, plumber or builder, we tell you so.',
    },
    { question: 'Do I need to buy the parts?', answer: 'You can, or we bring them and show the cost on the quote.' },
    { question: 'What if something takes longer?', answer: 'We stop and ask first. The price on your quote does not change without your yes.' },
  ],
  indexable: false,
  leads: { destination: lab ? 'mtkcodex' : 'preview' },
});
