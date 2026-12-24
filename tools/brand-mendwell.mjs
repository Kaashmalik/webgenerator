// Draws the Mendwell logo and favicon: an appliance door with an M and a brass latch, and the name in the site's own font.
// Run it after changing either one: node tools/brand-mendwell.mjs
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const site = path.join(root, 'sites/demo-appliance');
const out = path.join(root, 'design/brand/mendwell');
const navy = '#182b3a';
const ivory = '#f7f4ee';
const brass = '#b98744';

// The font reader comes with Astro. It is used here only, never on the site.
const store = path.join(root, 'node_modules/.pnpm');
const reader = (await readdir(store)).find((name) => name.startsWith('fontkitten@'));
const { create } = await import(pathToFileURL(path.join(store, reader, 'node_modules/fontkitten/dist/index.js')).href);
const data = await readFile(path.join(root, 'apps/site-template/node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'));
/** One weight of the variable font. The reader cannot make a variation of a packed (woff2) font itself, so its own processor is set by hand. */
function weight(wght) {
  const font = create(data);
  // Unpacks every letter first: accented ones cannot be unpacked once a weight is set.
  let processor = null;
  Object.defineProperty(font, '_variationProcessor', { get: () => processor });
  font.glyphForCodePoint(101);
  const empty = font.getVariation({ wght });
  for (const table of ['fvar', 'gvar', 'avar', 'HVAR']) Object.defineProperty(empty, table, { value: font[table] });
  processor = new empty._variationProcessor.constructor(font, [wght]);
  return font;
}

/** Letters as outlines, so the files look the same on every computer. */
function letters(text, { wght, capital, x, y, tracking }) {
  const face = weight(wght);
  const scale = capital / face.capHeight;
  let at = x;
  let d = '';
  // Packed glyphs keep the default weight until their points are moved, once each.
  for (const letter of new Set(text.replaceAll(' ', ''))) {
    const glyph = face.glyphForCodePoint(letter.codePointAt(0));
    const { points } = glyph._decode();
    const corners = [0, 1, 2, 3].map(() => Object.assign(points[0].copy(), { x: 0, y: 0, endContour: true }));
    face._variationProcessor.transformPoints(glyph.id, [...points, ...corners]);
  }
  for (const letter of text) {
    const glyph = face.glyphForCodePoint(letter.codePointAt(0));
    d += glyph.path
      .scale(scale, -scale)
      .translate(at, y)
      .toSVG()
      .replace(/-?\d+\.\d+/g, (n) => String(+(+n).toFixed(2)));
    at += glyph.advanceWidth * scale + tracking;
  }
  return { d, end: at - tracking };
}

/** An M drawn for small sizes: straight, wide open between the legs. 54 by 54. */
const m = 'M0 54V0H14.5L27 20.5 39.5 0H54V54H40.5V22.5L30.5 39H23.5L13.5 22.5V54Z';
const at = (x, y, scale = 1) => `transform="translate(${x} ${y})${scale === 1 ? '' : ` scale(${scale})`}"`;
/** The door is 96 by 96. Its latch sits at the right edge, where a fridge handle would be. */
const solid = ({ door, letter, latch }) =>
  `<rect width="96" height="96" rx="20" fill="${door}"/><path ${at(14, 21)} fill="${letter}" d="${m}"/><rect x="78" y="33" width="7" height="30" rx="2" fill="${latch}"/>`;
const outline = ({ door, latch }) =>
  `<path d="M91.5 32V21a16.5 16.5 0 0 0-16.5-16.5H21A16.5 16.5 0 0 0 4.5 21V75A16.5 16.5 0 0 0 21 91.5H75A16.5 16.5 0 0 0 91.5 75V64" fill="none" stroke="${door}" stroke-width="8"/><path ${at(21, 21)} fill="${door}" d="${m}"/><rect x="87.5" y="36" width="8" height="24" rx="2" fill="${latch}"/>`;
/** One shape with the letter and latch cut out, for a patch, a stamp or a single ink. */
const oneColor = `<path fill="${navy}" fill-rule="evenodd" d="M20 0H76A20 20 0 0 1 96 20V76A20 20 0 0 1 76 96H20A20 20 0 0 1 0 76V20A20 20 0 0 1 20 0ZM14 75V21H28.5L41 41.5 53.5 21H68V75H54.5V43.5L44.5 60H37.5L27.5 43.5V75ZM80 33H83A2 2 0 0 1 85 35V61A2 2 0 0 1 83 63H80A2 2 0 0 1 78 61V35A2 2 0 0 1 80 33Z"/>`;
const svg = (width, height, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${body}</svg>\n`;

const name = letters('Mendwell', { wght: 800, capital: 45, x: 116, y: 56, tracking: -0.8 });
const trade = letters('APPLIANCE REPAIR', { wght: 600, capital: 18.6, x: 117, y: 86, tracking: 2.6 });
const lockup = (mark, text) => svg(Math.ceil(Math.max(name.end, trade.end)) + 2, 96, `${mark}<path fill="${text}" d="${name.d}${trade.d}"/>`);
const light = { door: navy, letter: ivory, latch: brass };
const dark = { door: ivory, letter: navy, latch: brass };
// In a 16 px browser tab the latch would be a smudge, so there the M stands alone, larger and centered.
const icon = svg(
  96,
  96,
  `<style>.tiny{display:none}@media (max-width:20px){.full{display:none}.tiny{display:inline}}</style><g class="full">${solid(light)}</g><g class="tiny"><rect width="96" height="96" rx="18" fill="${navy}"/><path ${at(15, 15, 1.2222)} fill="${ivory}" d="${m}"/></g>`,
);

await mkdir(out, { recursive: true });
const files = {
  'mark-solid.svg': svg(96, 96, solid(light)),
  'mark-solid-dark.svg': svg(96, 96, solid(dark)),
  'mark-one-color.svg': svg(96, 96, oneColor),
  // The version that was compared and not chosen.
  'mark-outline.svg': svg(96, 96, outline(light)),
  'logo-light.svg': lockup(solid(light), navy),
  'logo-dark.svg': lockup(solid(dark), ivory),
  'logo-one-color.svg': lockup(oneColor, navy),
  'icon.svg': icon,
};
for (const [file, text] of Object.entries(files)) await writeFile(path.join(out, file), text);
// The page colors the mark itself, so one file serves light and dark grounds.
await writeFile(path.join(site, 'src/assets/mark.svg'), svg(96, 96, solid({ door: 'var(--logo-door)', letter: 'var(--logo-letter)', latch: brass })));
await writeFile(path.join(site, 'public/favicon.svg'), icon);
console.log(`Drew ${Object.keys(files).length} Mendwell logo files, the mark for the site and the favicon.`);
