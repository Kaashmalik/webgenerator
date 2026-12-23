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
      {
        question: 'Is it better to save up several jobs?',
        answer: 'Usually. Travel and setting up happen once, so three small jobs in one visit take less time than three visits.',
      },
      {
        question: 'Why do some jobs say “Assessment required”?',
        answer: 'Their time depends on what we find. We look first, then add a price to the same quote.',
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
      {
        question: 'I have pets. Is that a problem?',
        answer: 'No. Tell us in the note, and keep them in a closed room while doors are open and tools are out.',
      },
      { question: 'Should I clear the room?', answer: 'Clear about three feet around the job and take breakables off nearby shelves. We cover the floor.' },
    ],
  },
  {
    title: 'What we do not do',
    items: [
      {
        question: 'Which jobs need a licensed trade?',
        answer: 'New wiring, gas, pipes inside walls and anything structural. Rules differ by state and city, so we check before we quote.',
      },
      {
        question: 'Do small repairs need a permit?',
        answer: 'Most like-for-like repairs do not. Decks, stairs and new openings often do. Your city’s building department has the answer.',
      },
      { question: 'Do you handle emergencies?', answer: 'No. For gas, sparks or flooding, call 911, your utility or an emergency plumber first.' },
    ],
  },
];
