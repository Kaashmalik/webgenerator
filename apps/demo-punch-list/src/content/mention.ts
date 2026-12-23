import { jobPages } from './topics.ts';
import { serviceDetails } from './services.ts';

/** The page that knows what must be settled for each job someone can tick. */
const pageFor: Record<string, string> = {
  gutter: 'gutters',
  'gutter-cleaning': 'gutters',
  fan: 'ceiling-fans',
  faucet: 'faucets',
  drywall: 'drywall-repair',
  shelf: 'shelves-and-pictures',
  cabinet: 'cabinets-and-drawers',
  door: 'interior-doors',
  gate: 'gates',
  'sliding-window': 'sliding-doors-and-windows',
  'sliding-door': 'sliding-doors-and-windows',
  'garage-door': 'garage-doors',
  'tv-mount': 'tv-mounting',
  furniture: 'furniture-assembly',
  paint: 'interior-painting',
  'pressure-wash': 'pressure-washing',
  caulk: 'caulking-and-weatherstripping',
  'grab-bar': 'grab-bars-and-rails',
};

/** What helps us price a job, taken from the same words as its own page. */
export function mentionFor(jobId: string): string[] {
  const detail = serviceDetails[pageFor[jobId] ?? ''];
  if (!detail) throw new Error(`No page says what to mention for the job "${jobId}"`);
  return detail.confirm;
}

/** Jobs without a tick box. A link to `/estimate/?about=<id>` starts the note with their name. */
export const writeIns = jobPages
  .filter((page) => page.detail.write)
  .map(({ topic, detail }) => ({ id: topic.id, title: topic.title, confirm: detail.confirm }));
