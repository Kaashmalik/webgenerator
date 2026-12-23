import type { Service } from '@mtk/site-schema';
import { site } from '../site.ts';
import { topics } from './services.ts';

/** Finds a service or a job page. A wrong id stops the build instead of leaving a broken link. */
export function serviceById(id: string): Service {
  const found = [...site.services, ...topics].find((item) => item.id === id);
  if (!found) throw new Error(`No service or job page called "${id}"`);
  return found;
}
export function jobsById(ids: readonly string[]) {
  return ids.map((id) => {
    const job = site.jobs.find((item) => item.id === id);
    if (!job) throw new Error(`No job called "${id}"`);
    return job;
  });
}
