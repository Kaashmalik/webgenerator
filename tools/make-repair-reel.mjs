/* global document, FontFace, Image, MediaRecorder, performance, requestAnimationFrame, FileReader, Blob */
// Makes Tally's short silent before/after video from the approved gallery photos. Needs Chrome. Records in real time, about 30 seconds.
// Chrome does not write the length at the front, so players show a growing time. Afterwards run, with FFmpeg, and replace the file:
//   ffmpeg -i repair-reel.mp4 -c copy -movflags +faststart fixed.mp4
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const app = path.resolve(import.meta.dirname, '../apps/demo-punch-list');
const titles = {
  gate: 'Leaning gate',
  gutter: 'Sagging gutter',
  drywall: 'Hole in the drywall',
  'interior-door': 'Sticking door',
  shelf: 'Crooked shelf',
  'cabinet-hinge': 'Loose cabinet door',
  faucet: 'Dripping faucet',
  'ceiling-fan': 'Dead ceiling fan',
  'pressure-washing': 'Stained driveway',
  'sliding-window': 'Crooked window',
  'garage-door': 'Uneven garage door',
};
const data = async (file, type) => `data:${type};base64,${(await readFile(file)).toString('base64')}`;
const photo = (id, side) => data(path.join(app, `src/assets/photos/gallery-${id}-${side}.jpg`), 'image/jpeg');
const slides = await Promise.all(
  Object.entries(titles).map(async ([id, title]) => ({ title, before: await photo(id, 'before'), after: await photo(id, 'after') })),
);
const font = await data(path.join(app, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2'), 'font/woff2');

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
page.on('pageerror', (error) => console.error(error.message));
const { video, poster } = await page.evaluate(
  async ({ slides, font }) => {
    document.fonts.add(await new FontFace('Reel', `url(${font})`, { weight: '100 900', stretch: '62% 125%' }).load());
    const load = async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return image;
    };
    const all = await Promise.all(slides.map(async (slide) => ({ ...slide, before: await load(slide.before), after: await load(slide.after) })));
    const canvas = Object.assign(document.createElement('canvas'), { width: 1280, height: 720 });
    document.body.append(canvas);
    const draw2d = canvas.getContext('2d');
    const cover = (image) => {
      const side = Math.min(image.width, image.height);
      draw2d.drawImage(image, image.width > image.height ? 0 : (image.width - side) / 2, 0, side, side, 0, 0, 720, 720);
    };
    const each = 2.7;
    const draw = (time) => {
      const index = Math.min(all.length - 1, Math.floor(time / each));
      const at = Math.min(1, Math.max(0, (time - index * each - 0.9) / 1));
      const eased = at < 0.5 ? 4 * at ** 3 : 1 - (-2 * at + 2) ** 3 / 2;
      const { title, before, after } = all[index];
      draw2d.fillStyle = '#0f342b';
      draw2d.fillRect(0, 0, 1280, 720);
      cover(before);
      draw2d.save();
      draw2d.beginPath();
      draw2d.rect(0, 0, 720 * eased, 720);
      draw2d.clip();
      cover(after);
      draw2d.restore();
      if (at > 0 && at < 1) {
        draw2d.fillStyle = '#fff';
        draw2d.fillRect(720 * eased - 2, 0, 4, 720);
      }
      draw2d.fillStyle = '#fff';
      draw2d.fontStretch = 'expanded';
      draw2d.font = '800 52px Reel';
      let line = '';
      let y = 290;
      for (const word of title.split(' ')) {
        if (line && draw2d.measureText(`${line} ${word}`).width > 460) {
          draw2d.fillText(line, 770, y);
          y += 60;
          line = word;
        } else line = line ? `${line} ${word}` : word;
      }
      draw2d.fillText(line, 770, y);
      draw2d.font = '600 30px Reel';
      draw2d.fillStyle = '#ffc629';
      draw2d.fillText(eased > 0.5 ? 'After' : 'Before', 770, y + 56);
      // A tape measure that pulls out by one mark for every repair.
      draw2d.fillRect(720, 640, 560 * Math.min(1, (index + eased) / all.length), 80);
      draw2d.fillStyle = '#0f342b';
      for (let i = 1; i <= index + 1; i++) draw2d.fillRect(720 + (560 / all.length) * i - 3, 640, 3, 34);
    };
    draw(1.4);
    const poster = canvas.toDataURL('image/jpeg', 0.86);
    draw(0);
    const type = 'video/mp4;codecs=avc1.4D401F';
    if (!MediaRecorder.isTypeSupported(type)) throw new Error('This Chrome cannot record MP4');
    const recorder = new MediaRecorder(canvas.captureStream(30), { mimeType: type, videoBitsPerSecond: 900_000 });
    const chunks = [];
    recorder.ondataavailable = (event) => chunks.push(event.data);
    const stopped = new Promise((resolve) => (recorder.onstop = resolve));
    recorder.start();
    const start = performance.now();
    await new Promise((resolve) => {
      const tick = () => {
        const time = (performance.now() - start) / 1000;
        draw(time);
        if (time < all.length * each) requestAnimationFrame(tick);
        else resolve();
      };
      tick();
    });
    recorder.stop();
    await stopped;
    const reader = new FileReader();
    reader.readAsDataURL(new Blob(chunks));
    await new Promise((resolve) => (reader.onload = resolve));
    return { video: reader.result, poster };
  },
  { slides, font },
);
await browser.close();
const save = (name, url) => writeFile(path.join(app, 'src/assets/video', name), Buffer.from(url.split(',')[1], 'base64'));
await Promise.all([save('repair-reel.mp4', video), save('repair-reel.jpg', poster)]);
console.log(`repair-reel.mp4: ${Math.round((video.length * 0.75) / 1024)} KB`);
