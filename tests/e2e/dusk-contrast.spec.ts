import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import sharp from 'sharp';

// The headline sits on a photo whose brightness follows the slider, so ordinary contrast checkers cannot judge it.
// This hides the text, reads the pixels behind it, and compares white with the brightest 5% of them.
// EVIDENCE=folder also saves the numbers and screenshots.
const evidence = process.env['EVIDENCE'];
const NEEDED = 3; // WCAG AA for large text
const channel = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);

for (const [width, height] of [
  [360, 640],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1920, 1080],
] as const)
  test(`Dusk headline is readable at every time of evening, ${width}x${height}`, async ({ page }) => {
    // Takes a picture at every step of the slider.
    test.slow();
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('http://localhost:4502/');
    await page.evaluate(() => Promise.all([...document.querySelectorAll<HTMLImageElement>('.evening img')].map((image) => image.decode())));
    const slider = page.locator('#evening-time');
    const shoot = async (time: number) => {
      if (!evidence) return;
      mkdirSync(evidence, { recursive: true });
      await page.screenshot({ path: `${evidence}/${width}-slider-${time}.jpg`, type: 'jpeg', quality: 70 });
    };
    for (const time of [0, 30]) {
      await slider.fill(String(time));
      await slider.blur();
      await page.evaluate(() => scrollTo(0, 0));
      await shoot(time);
    }
    // Measures from the top of the page; moving the slider may have scrolled it.
    const toTop = () => page.evaluate(() => scrollTo(0, 0));
    await toTop();
    const box = await page.locator('.evening h1').evaluate((heading) => {
      const range = document.createRange();
      range.selectNodeContents(heading);
      const { x, y, width, height } = range.getBoundingClientRect();
      return { x, y, width, height };
    });
    await page.addStyleTag({ content: '.evening h1 { color: transparent !important }' });
    const ratios: Record<string, number> = {};
    for (let time = 0; time <= 100; time += 10) {
      await slider.fill(String(time));
      await slider.blur();
      await toTop();
      const { data, info } = await sharp(await page.screenshot({ clip: box }))
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const found: number[] = [];
      for (let i = 0; i < data.length; i += info.channels) {
        const [r, g, b] = [data[i]!, data[i + 1]!, data[i + 2]!].map((value) => channel(value / 255)) as [number, number, number];
        found.push(1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05));
      }
      found.sort((a, b) => a - b);
      ratios[time] = Math.round(found[Math.floor(found.length * 0.05)]! * 100) / 100;
    }
    if (evidence) writeFileSync(`${evidence}/${width}.json`, JSON.stringify(ratios));
    expect(Math.min(...Object.values(ratios)), JSON.stringify(ratios)).toBeGreaterThanOrEqual(NEEDED);
  });
