import { defineSite } from '@mtk/site-schema';

export const site = defineSite({
  id: 'demo-dusk',
  kind: 'demo',
  brand: 'Dusk',
  trade: 'outdoor-lighting',
  origin: 'https://lighting-demo.mtkcodex.tech',
  title: 'Dusk: permanent outdoor lighting',
  description: 'Permanent outdoor lighting for rooflines, paths, trees and patios. Drag from sunset to nightfall and try light colors on a house photo.',
  phone: { display: '555-0164', e164: '+15555550164' },
  navigation: [
    { label: 'Services', href: '/services/' },
    { label: 'Gallery', href: '/projects/' },
    { label: 'Areas', href: '/service-areas/' },
    { label: 'Questions', href: '/faq/' },
  ],
  primaryAction: { label: 'Get a quote', href: '/estimate/' },
  // What the estimate offers. Minutes are required by the shared shape and are not shown on this site.
  jobs: [
    { id: 'roofline', label: 'Lights along the roofline', minutes: 480 },
    { id: 'path', label: 'A path, steps or driveway', minutes: 240 },
    { id: 'trees', label: 'Trees or garden beds', minutes: 180 },
    { id: 'patio', label: 'A patio, deck or pergola', minutes: 240 },
    { id: 'holidays', label: 'Holiday colors and schedules', minutes: 60 },
    { id: 'care', label: 'Repair or cleaning of old lights', minutes: 120 },
  ],
  services: [
    {
      id: 'roofline',
      title: 'Along the roofline',
      summary: 'Permanent track lighting for every night, and every holiday, without a ladder.',
      href: '/services/roofline/',
    },
    { id: 'path', title: 'Beside the path', summary: 'Landscape lighting that shows the step, not the bulb.', href: '/services/path/' },
    { id: 'trees', title: 'Under the trees', summary: 'Landscape uplights that turn the oak you own into the view.', href: '/services/trees/' },
    { id: 'patio', title: 'Over the patio', summary: 'Warm light for one more hour outside.', href: '/services/patio/' },
    { id: 'holidays', title: 'Holiday colors', summary: 'Your roofline, in every season, from your phone.', href: '/services/holidays/' },
    { id: 'care', title: 'Repairs and care', summary: 'Dark sections fixed, lenses cleaned, timers reset.', href: '/services/care/' },
  ],
  faqs: [
    { question: 'Can you see the track by day?', answer: 'It sits under the roof edge in a color close to your trim, so most of it is out of sight.' },
    { question: 'Can I change the colors myself?', answer: 'Yes. Pick a color or a holiday whenever you like, or set a schedule and leave it.' },
  ],
  indexable: false,
  leads: { destination: 'preview' },
});
