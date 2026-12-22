import type { Faq } from '@mtk/site-schema';
import { site } from '../site.ts';

/** Sample answers for the demo. */
export const faqGroups: { title: string; items: Faq[] }[] = [
  { title: 'The lights', items: site.faqs },
  {
    title: 'The evening visit',
    items: [
      {
        question: 'Why do you come after dark?',
        answer: 'Light can only be judged at night. We hold test lights where the real ones would go, and you decide from the street.',
      },
      { question: 'Do I have to be home?', answer: 'For the evening visit, yes. For the installation, only at the start and at the end.' },
      { question: 'Will it look too bright?', answer: 'Everything is on a dimmer. We set it with you on the last evening, and you can change it later.' },
    ],
  },
  {
    title: 'Price and power',
    items: [
      {
        question: 'How do you price it?',
        answer: 'By the length of roof or path, the height, and how the lights get power. You get one written price after the visit.',
      },
      {
        question: 'Do they use much power?',
        answer: 'LEDs use little. The quote shows the wattage of your plan, so you can work out the cost with your own electricity rate.',
      },
      {
        question: 'Which system do you use?',
        answer: 'We choose after seeing the house, and the quote names the maker and model.',
      },
    ],
  },
];
