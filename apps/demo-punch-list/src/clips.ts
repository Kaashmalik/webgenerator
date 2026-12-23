import type { ImageMetadata } from 'astro';
import reelPoster from './assets/video/repair-reel.jpg';
import { pagePhotos } from './photos.ts';

export type Clip = { title: string; src: string; poster: ImageMetadata; alt: string };

/**
 * Short silent clips, hosted with the site. A clip appears on its page once its file is in assets/video and approved in
 * media/manifest.json. Until then the page simply has no video section.
 */
const files = import.meta.glob<string>('./assets/video/*.mp4', { query: '?url', import: 'default', eager: true });
const wanted: Record<string, Omit<Clip, 'src'> & { file: string }> = {
  faucets: { file: 'faucet-repair', title: 'Watch a faucet repair', poster: pagePhotos.sink.src, alt: 'Close view of hands repairing a faucet. No sound.' },
  'pressure-washing': {
    file: 'pressure-washing',
    title: 'Watch the grime lift',
    poster: pagePhotos.washing.src,
    alt: 'A person washing a paved surface with a power spray. No sound.',
  },
  'interior-painting': {
    file: 'interior-painting',
    title: 'Watch a wall change color',
    poster: pagePhotos.painting.src,
    alt: 'A person painting an indoor wall. No sound.',
  },
  reel: {
    file: 'repair-reel',
    title: 'Eleven repairs in thirty seconds',
    poster: reelPoster,
    alt: 'Eleven home repairs, each wiped from before to after. No sound.',
  },
};
export const clips: Record<string, Clip> = Object.fromEntries(
  Object.entries(wanted).flatMap(([id, { file, ...clip }]) => {
    const src = files[`./assets/video/${file}.mp4`];
    return src ? [[id, { ...clip, src }]] : [];
  }),
);
