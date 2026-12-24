// Turns downloaded originals into site-ready photos: retouches flagged details, strips metadata and copies
// approved files into the app that uses them. Astro then makes the responsive AVIF and WebP versions.
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { addBrand } from './brand-photos.mjs';

const root = path.resolve(import.meta.dirname, '..');
const originals = path.join(root, 'design/directions/photos');
/** Sites made from one config file keep their photos in their own folder. */
const folderOf = (app) => (existsSync(path.join(root, 'sites', app)) ? path.join('sites', app) : path.join('apps', app));
const manifest = JSON.parse(await readFile(path.join(root, 'media/manifest.json'), 'utf8'));

const fileOf = (photo) => path.join(originals, photo.file ?? `${photo.id}.jpg`);
const size = async (photo) => {
  const { width, height } = await sharp(fileOf(photo)).metadata();
  return { width, height };
};

/** A soft-edged patch, so a retouch leaves no visible box. */
async function patch(image, step) {
  const { width, height } = step;
  const from = step.op === 'clone' ? { left: step.fromLeft, top: step.fromTop, width, height } : { left: step.left, top: step.top, width, height };
  let piece = sharp(image).extract(from);
  if (step.op === 'blur') piece = piece.blur(step.sigma);
  const edge = 4;
  const mask = await sharp(
    Buffer.from(
      `<svg width="${width}" height="${height}"><rect x="${edge}" y="${edge}" width="${width - edge * 2}" height="${height - edge * 2}" rx="6" fill="#fff"/></svg>`,
    ),
  )
    .blur(1.5)
    .png()
    .toBuffer();
  const input = await sharp(await piece.ensureAlpha().png().toBuffer())
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  return sharp(image)
    .composite([{ input, left: step.left, top: step.top }])
    .png()
    .toBuffer();
}

await Promise.all(
  manifest
    .filter((photo) => photo.usedBy)
    .map(async (photo) => {
      if (photo.status !== 'approved') throw new Error(`${photo.id} is ${photo.status} and cannot be used`);
      // Logos go on the whole picture, at its full size, so their places do not depend on the crop.
      const source = photo.brand ? await addBrand(fileOf(photo), photo.brand) : fileOf(photo);
      let image = await sharp(source)
        .extract(photo.crop ?? { left: 0, top: 0, ...(await size(photo)) })
        .png()
        .toBuffer();
      // Evens out brightness (one number) or color (red, green, blue), so photos shown together match.
      const gains = [photo.gain ?? []].flat();
      if (gains.length)
        image = await sharp(image)
          .linear(
            gains,
            gains.map(() => 0),
          )
          .png()
          .toBuffer();
      for (const step of photo.retouch ?? []) image = await patch(image, step);
      for (const app of photo.usedBy) {
        const folder = path.join(root, folderOf(app), 'src/assets/photos');
        await mkdir(folder, { recursive: true });
        await sharp(image)
          .jpeg({ quality: 88, mozjpeg: true })
          .toFile(path.join(folder, `${photo.id}.jpg`));
      }
    }),
);
console.log('Photos ready.');
