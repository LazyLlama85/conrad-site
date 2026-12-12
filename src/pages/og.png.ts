/**
 * Open Graph image (1200×630) for link previews, generated at build time from
 * the config. If site.logo is set, the logo is placed top left.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { site } from '../../site.config';
import { plain } from '../lib/text';

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function wrap(text: string, max: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

export const GET: APIRoute = async () => {
  const c = site.colors;
  const product = plain(site.productName);
  const tagline = wrap(plain(site.tagline), 44);
  const team = plain(site.teamName);
  // A stylised trace (decorative, not data).
  const trace = 'M80 520 L260 520 L300 470 L340 560 L380 500 L420 515 L1120 515';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${c.paper}"/>
  <g stroke="${c.rule}" stroke-width="1">${Array.from({ length: 11 }, (_, i) => `<line x1="${80 + i * 104}" y1="40" x2="${80 + i * 104}" y2="590"/>`).join('')}</g>
  <rect x="0" y="0" width="1200" height="10" fill="${c.accent}"/>
  <text x="80" y="${site.logo ? 160 : 110}" font-family="IBM Plex Mono, DejaVu Sans Mono, monospace" font-size="22" letter-spacing="2" fill="${c.inkMuted}">${esc(`${site.competition} · ${site.category}`.toUpperCase())}</text>
  <text x="76" y="${site.logo ? 250 : 210}" font-family="IBM Plex Sans, DejaVu Sans, Arial, sans-serif" font-weight="600" font-size="84" fill="${c.ink}">${esc(product)}</text>
  ${tagline.map((l, i) => `<text x="80" y="${(site.logo ? 310 : 275) + i * 46}" font-family="IBM Plex Sans, DejaVu Sans, Arial, sans-serif" font-size="38" fill="${c.ink}">${esc(l)}</text>`).join('')}
  <path d="${trace}" fill="none" stroke="${c.accent}" stroke-width="4" stroke-linejoin="round"/>
  <text x="80" y="580" font-family="IBM Plex Mono, DejaVu Sans Mono, monospace" font-size="22" fill="${c.inkMuted}">${esc(team)}</text>
</svg>`;
  let img = sharp(Buffer.from(svg));
  if (site.logo) {
    const logoPath = path.resolve(process.cwd(), 'src/assets/brand', site.logo);
    if (fs.existsSync(logoPath)) {
      const logo = await sharp(logoPath).resize({ height: 64, width: 320, fit: 'inside' }).png().toBuffer();
      img = img.composite([{ input: logo, left: 80, top: 56 }]);
    }
  }
  const png = await img.png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
