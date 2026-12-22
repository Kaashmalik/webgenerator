// Measures text that sits on photos: hides the text, samples the pixels behind it, and reports the contrast ratio
// for the hardest 5% of them. Needs both previews running (ports 4501 and 4502).
// Usage: node tools/measure-contrast.mjs 390 Helps a person check; does not replace them.
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const checks = [
  ['Tally Home Repair home cards', 'http://localhost:4501/', '#services li h3 a, #services li p'],
  ['Tally Home Repair service cards', 'http://localhost:4501/services/', 'main li h3 a, main li p'],
  ...[0, 30, 58, 100].map((time) => [
    `Dusk hero, slider ${time}`,
    'http://localhost:4502/',
    'header a, header summary, .evening h1, .evening label:not(.swatch), .evening output, .evening .scene-name',
    time,
  ]),
  ['Dusk midnight section', 'http://localhost:4502/', 'main > section:nth-of-type(4) h2, main > section:nth-of-type(4) p'],
];
const light = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (r, g, b) => 0.2126 * light(r / 255) + 0.7152 * light(g / 255) + 0.0722 * light(b / 255);

const browser = await chromium.launch({ channel: 'chrome' });
const run = async ([name, url, selector, time], width) => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(url);
  if (time !== undefined) {
    await page.locator('#evening-time').fill(String(time));
    // Otherwise the slider's focus ring is measured as if it were the photo.
    await page.locator('#evening-time').blur();
  }
  // Load every photo first, then measure.
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  });
  const rows = [];
  for (const el of await page.locator(selector).all()) {
    if (!(await el.isVisible())) continue;
    await el.scrollIntoViewIfNeeded();
    const info = await el.evaluate((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      const { x, y, width, height } = range.getBoundingClientRect();
      const style = getComputedStyle(node);
      const canvas = document.createElement('canvas').getContext('2d');
      canvas.fillStyle = style.color;
      canvas.fillRect(0, 0, 1, 1);
      const size = parseFloat(style.fontSize);
      return {
        box: { x, y, width, height },
        text: node.textContent.trim().slice(0, 28),
        color: [...canvas.getImageData(0, 0, 1, 1).data],
        need: size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5,
      };
    });
    const bar = await page.locator('[data-mobile-bar]').boundingBox();
    if (info.box.width < 2 || (bar && info.box.y + info.box.height > bar.y)) continue;
    const hide = await page.addStyleTag({ content: '*{color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}' });
    const shot = await page.screenshot({ clip: info.box });
    await hide.evaluate((node) => node.remove());
    const { data, info: raw } = await sharp(shot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const text = luminance(...info.color.slice(0, 3));
    const ratios = [];
    for (let i = 0; i < data.length; i += raw.channels) {
      const back = luminance(data[i], data[i + 1], data[i + 2]);
      ratios.push((Math.max(text, back) + 0.05) / (Math.min(text, back) + 0.05));
    }
    ratios.sort((a, b) => a - b);
    rows.push({ ratio: ratios[Math.floor(ratios.length * 0.05)], need: info.need, text: info.text });
  }
  await page.close();
  const low = rows.filter((row) => row.ratio < row.need);
  const worst = rows.reduce((a, b) => (b.ratio / b.need < a.ratio / a.need ? b : a));
  return `${low.length ? 'LOW ' : 'ok  '} ${name}, ${width}px: ${rows.length} texts, lowest ${worst.ratio.toFixed(1)} (needs ${worst.need}) "${worst.text}"${
    low.length > 1
      ? `; also ${low
          .filter((r) => r !== worst)
          .map((r) => `"${r.text}" ${r.ratio.toFixed(1)}/${r.need}`)
          .join(', ')}`
      : ''
  }`;
};
const width = Number(process.argv[2] ?? 390);
for (let i = 0; i < checks.length; i += 3) console.log((await Promise.all(checks.slice(i, i + 3).map((check) => run(check, width)))).join('\n'));
await browser.close();
