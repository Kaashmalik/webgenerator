import type { ImageMetadata } from 'astro';
import gable from './assets/photos/gabled-house-night.jpg';
import lamps from './assets/photos/garden-lamps-dusk.jpg';
import path from './assets/photos/garden-path-hydrangeas.jpg';
import leaves from './assets/photos/leaves-lit-at-night.jpg';
import lawn from './assets/photos/modern-house-lawn-night.jpg';
import pergola from './assets/photos/pergola-string-lights.jpg';
import porch from './assets/photos/porch-blue-holiday-lights.jpg';
import craftsman from './assets/photos/craftsman-warm-holiday-lights.jpg';
import roofline from './assets/photos/roofline-blue-hour-home.jpg';
import timber from './assets/photos/timber-house-blue-hour.jpg';

type Sample = { src: ImageMetadata; alt: string };

/** One sample photo per service. None shows our work. The Terms page says so, and that the roofline and holiday houses were made with AI. */
export const photos: Record<string, Sample> = {
  roofline: { src: roofline, alt: 'Gray two-story house at blue hour with a neat line of warm bulbs along every roof edge' },
  path: { src: path, alt: 'Garden path at night with a lamp and pale hydrangeas' },
  trees: { src: leaves, alt: 'Bright green leaves lit from below against a black sky' },
  patio: { src: pergola, alt: 'Pergola with curtains, sofas and warm string lights in the evening' },
  holidays: { src: craftsman, alt: 'Craftsman house at night, its gables and porch hung with warm white icicle lights' },
  care: { src: lamps, alt: 'Two round black garden lamps glowing among leaves' },
};
export const more: Sample[] = [
  { src: porch, alt: 'Front porch, stairs and windows outlined in blue holiday lights' },
  { src: gable, alt: 'House with stone and gray siding, its gables and garage lit at night' },
  { src: timber, alt: 'Timber house with tall windows glowing at blue hour' },
  { src: lawn, alt: 'Modern stone house and lawn with wall lights at night' },
];
