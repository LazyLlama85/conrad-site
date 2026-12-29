/**
 * Makes the nine watch screens for "The HydraSense App" from the Stitch export in design/.
 *
 *   npm run app-screens
 *
 * The Stitch page shows each screen as an <img>: the first five are embedded (data URIs),
 * the rest point at design/images/. Each is taken at its original resolution, resized to
 * 548 px wide (2x for a ~274 px display) and saved as a compressed PNG in public/assets/app/.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'design/HydraSense_Watch_Overview.html';
const OUT = 'public/assets/app';
const WIDTH = 548;
const MAX_BYTES = 200 * 1024;
const names = ['01-home', '02-hydration-detail', '03-live-sensors', '04-workout', '05-drink-reminder', '06-low-hydration-warning', '07-daily-history', '08-log-drink', '09-setup'];

const html = fs.readFileSync(SRC, 'utf8');
// Screen images are the ones whose alt starts with "1." to "9."; the frameless extra is skipped.
const imgs = [...html.matchAll(/<img src="([^"]+)" alt="(\d)\.[^"]*"/g)].map((m) => ({ src: m[1], n: Number(m[2]) }));
if (imgs.length !== names.length) throw new Error(`Expected ${names.length} screens in ${SRC}, found ${imgs.length}.`);

fs.mkdirSync(OUT, { recursive: true });
for (const { src, n } of imgs) {
  const input = src.startsWith('data:') ? Buffer.from(src.slice(src.indexOf(',') + 1), 'base64') : fs.readFileSync(path.join(path.dirname(SRC), src));
  const file = path.join(OUT, `${names[n - 1]}.png`);
  await sharp(input).resize({ width: WIDTH }).png({ compressionLevel: 9, effort: 10 }).toFile(file);
  const size = fs.statSync(file).size;
  console.log(`${file}  ${Math.round(size / 1024)} KB${size > MAX_BYTES ? '  (over 200 KB)' : ''}`);
}
