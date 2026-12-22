import type { Faq } from '@mtk/site-schema';
import { site } from '../site.ts';

/** Sample answers for the demo. */
export const faqGroups: { title: string; items: Faq[] }[] = [
  { title: 'Before you book', items: site.faqs },
  {
    title: 'The price',
    items: [
      {
        question: 'How do you price a list?',
        answer: 'We add up the time and parts for the whole list and send one written price. The times on this site are a guide to help you plan.',
      },
      { question: 'When do I pay?', answer: 'After we have walked through the finished list with you.' },
    ],
  },
  {
    title: 'The visit',
    items: [
      { question: 'Do I have to be home?', answer: 'Be there at the start and at the end. In between is up to you.' },
      { question: 'Can I add a job on the day?', answer: 'Yes, if there is time. We tell you the extra cost first.' },
      { question: 'What if I need to move the visit?', answer: 'Call or reply to your quote and we find another day.' },
    ],
  },
];
