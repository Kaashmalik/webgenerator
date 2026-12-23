// Draws every file of the Tally logo from one set of shapes: apps/demo-punch-list/src/brand/mark.json (the house) and the site's own font (the name).
// Run it after changing either one: node tools/brand-tally.mjs
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const app = path.join(root, 'apps/demo-punch-list');
const out = path.join(root, 'design/brand/tally');
const mark = JSON.parse(await readFile(path.join(app, 'src/brand/mark.json'), 'utf8'));

// The font reader comes with Astro. It is used here only, never on the site.
const store = path.join(root, 'node_modules/.pnpm');
const reader = (await readdir(store)).find((name) => name.startsWith('fontkitten@'));
const { create } = await import(pathToFileURL(path.join(store, reader, 'node_modules/fontkitten/dist/index.js')).href);
const data = await readFile(path.join(app, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'));
/** One weight and width of the variable font. The reader cannot make a variation of a packed (woff2) font itself, so its own processor is set by hand. */
function style({ wght, wdth }) {
  const font = create(data);
  const empty = font.getVariation({ wght, wdth });
  for (const table of ['fvar', 'gvar', 'avar', 'HVAR']) Object.defineProperty(empty, table, { value: font[table] });
  const Processor = empty._variationProcessor.constructor;
  const coords = font.fvar.axis.map(({ axisTag }) => ({ wght, wdth })[axisTag.trim()]);
  Object.defineProperty(font, '_variationProcessor', { value: new Processor(font, coords) });
  return font;
}

/** Letters as outlines, so the files look the same on every computer. `pairs` closes the gap under the arm of the T, as the browser does. */
function letters(text, { size, x, y, wght, wdth, tracking = 0, pairs = {} }) {
  const face = style({ wght, wdth });
  const scale = size / face.unitsPerEm;
  let at = x;
  let d = '';
  // Packed glyphs keep the default weight until their points are moved, once each.
  for (const letter of new Set(text.replace(' ', ''))) {
    const glyph = face.glyphForCodePoint(letter.codePointAt(0));
    const { points } = glyph._decode();
    const corners = [0, 1, 2, 3].map(() => Object.assign(points[0].copy(), { x: 0, y: 0, endContour: true }));
    face._variationProcessor.transformPoints(glyph.id, [...points, ...corners]);
  }
  [...text].forEach((letter, i) => {
    const glyph = face.glyphForCodePoint(letter.codePointAt(0));
    d += glyph.path
      .scale(scale, -scale)
      .translate(at, y)
      .toSVG()
      .replace(/-?\d+\.\d+/g, (n) => String(+(+n).toFixed(2)));
    at += (glyph.advanceWidth + tracking + (pairs[letter + (text[i + 1] ?? '')] ?? 0)) * scale;
  });
  return { d, end: at };
}

const colors = {
  dark: { line: '#f3f6f3', check: '#ffc629', text: '#f3f6f3', inside: 'none' },
  light: { line: '#143d33', check: '#ffc629', text: '#143d33', inside: '#143d33' },
  print: { line: '#143d33', check: '#143d33', text: '#143d33', inside: 'none' },
};
/** On light grounds the house is filled, so the yellow check never sits on white. The outline then shows as a cream line inside it. */
const house = ({ line, check, inside }) => {
  const stroke = `fill="none" stroke-width="${mark.stroke}" stroke-linecap="round" stroke-linejoin="round"`;
  return (
    (inside === 'none' ? '' : `<path d="${mark.fill}" fill="${inside}"/>`) +
    `<g ${stroke} stroke="${line}"><path d="${mark.walls}"/><path d="${mark.chimney}"/><path d="${mark.roof}"/></g><path d="${mark.check}" ${stroke} stroke="${check}"/>`
  );
};
const name = letters('Tally', { size: 42, x: 56, y: 38.5, wght: 900, wdth: 122, tracking: -14, pairs: { Ta: -62 } });
const nameUp = letters('Tally', { size: 33, x: 56, y: 25.5, wght: 900, wdth: 122, tracking: -14, pairs: { Ta: -62 } });
const trade = letters('Home Repair', { size: 15.5, x: 56.6, y: 45, wght: 600, wdth: 100 });
const svg = (width, body, height = 48) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${body}</svg>\n`;

await mkdir(out, { recursive: true });
const files = {};
for (const [tone, color] of Object.entries(colors)) {
  files[`compact-${tone}.svg`] = svg(Math.ceil(name.end) + 1, `${house(color)}<path d="${name.d}" fill="${color.text}"/>`);
  files[`full-${tone}.svg`] = svg(Math.ceil(Math.max(nameUp.end, trade.end)) + 1, `${house(color)}<path d="${nameUp.d}${trade.d}" fill="${color.text}"/>`);
}
files['icon.svg'] =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><rect width="60" height="60" rx="12" fill="#0f342b"/><g transform="translate(6 6)">${house(colors.dark)}</g></svg>\n`;
for (const [file, text] of Object.entries(files)) await writeFile(path.join(out, file), text);
await writeFile(path.join(app, 'public/favicon.svg'), files['icon.svg']);
console.log(`Drew ${Object.keys(files).length} logo files and the favicon.`);
