// Puts the Tally logo on uniforms, bags and cloth in photos. The shapes come from design/brand/tally, so the name is always spelled and drawn right.
// Only the pixels under a mark (and the thin shadow around it) change. Everything else in the photo stays as it was.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const art = path.resolve(import.meta.dirname, '../design/brand/tally');
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

/** The compact logo, with its colors swapped for thread or ink. */
async function drawing(finish) {
  const file = await readFile(path.join(art, finish === 'ink' ? 'compact-print.svg' : 'compact-dark.svg'), 'utf8');
  const [, width, height] = file.match(/viewBox="0 0 (\S+) (\S+)"/).map(Number);
  const body = file.replace(/<\/?svg[^>]*>/g, '').trim();
  return { width, height, body: finish === 'ink' ? body : body.replaceAll('#f3f6f3', '#ebe7d8').replaceAll('#ffc629', '#d9ad3f') };
}

/**
 * One mark: `at` is its center and `width` its length, in pixels of the original photo. `turn` follows the slope of the cloth in degrees,
 * `lean` tips the letters and `squeeze` shortens a mark on a surface that turns away from the camera.
 */
async function place({ finish, at: [x, y], width, turn = 0, lean = 0, squeeze = 1 }, size) {
  const logo = await drawing(finish);
  const scale = width / logo.width;
  const [a, b] = [(turn * Math.PI) / 180, ((turn + 90 + lean) * Math.PI) / 180];
  const matrix = [scale * squeeze * Math.cos(a), scale * squeeze * Math.sin(a), scale * Math.cos(b), scale * Math.sin(b), x, y].join(' ');
  const [w, h] = [logo.width + 26, logo.height + 22];
  const cloth =
    finish === 'patch'
      ? `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#20483b"/><rect x="${-w / 2 + 4}" y="${-h / 2 + 4}" width="${w - 8}" height="${h - 8}" rx="4" fill="none" stroke="#a9b8a4" stroke-width="2.4" stroke-dasharray="6 3.5"/>`
      : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}"><g transform="matrix(${matrix})">${cloth}<g transform="translate(${-logo.width / 2} ${-logo.height / 2})">${logo.body}</g></g></svg>`;
  return sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer();
}

export async function addBrand(file, marks) {
  const { data: photo, info: size } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const grey = (sigma) => sharp(file).removeAlpha().greyscale().blur(sigma).raw().toBuffer();
  const [near, wide] = [await grey(1.1), await grey(14)];
  const result = Buffer.from(photo);
  for (const mark of marks) {
    const layer = await place(mark, size);
    const pixels = { raw: { width: size.width, height: size.height, channels: 4 } };
    const shadow = await sharp(layer, pixels)
      .extractChannel(3)
      .blur(mark.finish === 'patch' ? 1.6 : 1.2)
      .raw()
      .toBuffer();
    let [sum, count] = [0, 0];
    for (let i = 0; i < size.width * size.height; i += 1) if (layer[i * 4 + 3] > 120) [sum, count] = [sum + near[i], count + 1];
    const middle = sum / count;
    const slope = ((mark.turn ?? 0) + 62) * (Math.PI / 180);
    for (let i = 0; i < size.width * size.height; i += 1) {
      const cover = layer[i * 4 + 3] / 255;
      const [x, y] = [i % size.width, Math.floor(i / size.width)];
      if (mark.finish === 'ink') {
        if (!cover) continue;
        // Ink sits on the raised threads and misses the pits, and the cloth's own color shows through it.
        const weave = clamp((photo[i * 3 + 1] - wide[i]) / 26, -1, 1);
        const amount = cover * clamp(0.78 + weave * 0.34, 0.34, 0.95);
        for (let c = 0; c < 3; c += 1) result[i * 3 + c] = Math.round(photo[i * 3 + c] * (1 - amount * (1 - (layer[i * 4 + c] / 255) * 0.75 - 0.08)));
        continue;
      }
      const from = i - size.width - 1;
      const under = from >= 0 ? (shadow[from] / 255) * (1 - cover) * (mark.finish === 'patch' ? 0.5 : 0.38) : 0;
      if (!cover && under < 0.01) continue;
      // Folds and light of the cloth, softened so that dark cloth does not swallow the thread. Then the lines of the stitching itself.
      const fold = clamp(((near[i] + 24) / (middle + 24)) ** 0.8, 0.6, 1.2);
      const stitch = 1 + (mark.stitch ?? 0.06) * Math.sin((x * Math.cos(slope) + y * Math.sin(slope)) * 2.3) + (photo[i * 3 + 1] - near[i]) * 0.004;
      for (let c = 0; c < 3; c += 1) {
        const thread = layer[i * 4 + c] * (mark.light ?? 0.86) * fold * stitch;
        result[i * 3 + c] = Math.round(clamp(photo[i * 3 + c] * (1 - under) * (1 - cover) + thread * cover, 0, 255));
      }
    }
  }
  return sharp(result, { raw: { width: size.width, height: size.height, channels: 3 } })
    .png()
    .toBuffer();
}
