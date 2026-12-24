import type { ImageMetadata } from 'astro';
import type { Unit } from './config.ts';

/** Photos in this site's own folder, named after the drawing they match. A site without them shows the drawings. */
const files = import.meta.glob<ImageMetadata>('@site-photos/appliance-*.jpg', { import: 'default', eager: true });

const find = (id: string) => Object.entries(files).find(([name]) => name.endsWith(`/appliance-${id}.jpg`))?.[1];

export const photoOf = (unit: Pick<Unit, 'drawing'>): ImageMetadata | undefined => find(unit.drawing);
/** A close crop of the same photo, for the small cards. */
export const cardPhotoOf = (unit: Pick<Unit, 'drawing'>): ImageMetadata | undefined => find(`${unit.drawing}-card`);
/** The open appliance, showing where its model number is. */
export const labelPhotoOf = (unit: Pick<Unit, 'drawing'>): ImageMetadata | undefined => find(`${unit.drawing}-label`);
