/**
 * Pre-flight checks on the built site (dist/). Runs after every build.
 *   node scripts/check.ts            → checks
 *   node scripts/check.ts --external → also pings every external link
 * Errors (exit 1): banned words, em dashes, missing alt, broken internal
 * links/anchors, oversized video, noindex mismatch.
 * Errors also: draft notes or building instructions in the public build.
 * Warnings: placeholders still on the page.
 */
import fs from 'node:fs';
import path from 'node:path';
import { site } from '../site.config.ts';
import { media } from '../content/media.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.resolve(ROOT, process.env.CHECK_DIST ?? 'dist');
const BASE = (process.env.BASE_PATH ?? site.basePath ?? '/').replace(/\/?$/, '/');
const errors: string[] = [];
const warnings: string[] = [];

const BANNED = [
  /\brevolutioni[sz]\w*/i,
  /\bgame[- ]changer\w*/i,
  /\bcutting[- ]edge\b/i,
  /\bseamless\w*/i,
  /\bunlock\w*/i,
  /\bharness\w*/i,
  /\bempower\w*/i,
  /\bleverag\w*/i,
  /\bnext[- ]generation\b/i,
  /in today['’]s fast[- ]paced world/i,
];

if (!fs.existsSync(DIST)) {
  console.error(`No ${DIST}. Run the build first.`);
  process.exit(1);
}

function files(dir: string, ext: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p, ext) : p.endsWith(ext) ? [p] : [];
  });
}

const visibleText = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');

const pages = files(DIST, '.html');
const ids = new Map<string, Set<string>>();
for (const p of pages) {
  const html = fs.readFileSync(p, 'utf8');
  ids.set(p, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const external = new Set<string>();
let placeholderCount = 0;

for (const p of pages) {
  const rel = path.relative(DIST, p);
  const html = fs.readFileSync(p, 'utf8');
  const text = visibleText(html);

  for (const re of BANNED) {
    const m = text.match(re);
    if (m) errors.push(`${rel}: banned word "${m[0]}"`);
  }
  const dashes = text.match(/[^\n]{0,30}—[^\n]{0,30}/g);
  if (dashes) errors.push(`${rel}: em dash in copy (use a period): ${dashes.slice(0, 3).map((d) => `"${d.trim()}"`).join(', ')}`);

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(m[0])) errors.push(`${rel}: <img> without alt: ${m[0].slice(0, 100)}`);
  }

  placeholderCount += (html.match(/class="tbd"/g) ?? []).length + (html.match(/class="ph-slot ph-slot--public"/g) ?? []).length;

  // Building notes must never reach the public build (they belong to `npm run dev` / build:draft).
  if (/<mark class="ph|class="ph-note"|class="ph-slot"/.test(html)) errors.push(`${rel}: draft notes in the public build (yellow highlights or shot notes). Build without --mode draft.`);
  const leak = text.match(/[^\n]{0,40}(?:site\.config\.ts|content\/\w+\.ts|public\/media|in data\/|\.csv files? (?:are|is) in|[Ff]ind and cite|[Cc]heck the exact)[^\n]{0,40}/);
  if (leak) errors.push(`${rel}: building instructions visible on the page: "${leak[0].trim()}"`);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(mailto:|tel:|data:)/.test(u)) continue;
    if (/^https?:/.test(u)) {
      external.add(u);
      continue;
    }
    const [pathPart, hash] = u.split('#');
    let target = p;
    if (pathPart) {
      let local = pathPart.split('?')[0];
      if (local.startsWith('/')) {
        if (!local.startsWith(BASE)) {
          errors.push(`${rel}: link "${u}" is outside the base path ${BASE}`);
          continue;
        }
        local = local.slice(BASE.length);
        target = path.join(DIST, decodeURIComponent(local));
      } else target = path.join(path.dirname(p), decodeURIComponent(local));
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) {
        errors.push(`${rel}: broken link "${u}"`);
        continue;
      }
    }
    if (hash && target.endsWith('.html')) {
      const set = ids.get(target);
      if (set && !set.has(hash)) errors.push(`${rel}: link "${u}" points to missing anchor #${hash}`);
    }
  }
}

// Media manifest: alt text for filled slots, video size.
for (const m of media) {
  if (m.src && !m.alt.trim() && m.kind !== 'embed') errors.push(`content/media.ts: "${m.id}" has a src but no alt text.`);
  if (m.kind === 'video' && m.src.startsWith('/')) {
    const f = path.join(ROOT, 'public', m.src);
    if (fs.existsSync(f) && fs.statSync(f).size > 5 * 1024 * 1024) errors.push(`public${m.src}: video is over 5 MB (${(fs.statSync(f).size / 1048576).toFixed(1)} MB).`);
  }
}
const pubMedia = path.join(ROOT, 'public', 'media');
if (fs.existsSync(pubMedia))
  for (const f of files(pubMedia, '.mp4'))
    if (fs.statSync(f).size > 5 * 1024 * 1024) errors.push(`${path.relative(ROOT, f)}: MP4 over 5 MB.`);

// noindex switch is consistent
const index = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const robots = fs.existsSync(path.join(DIST, 'robots.txt')) ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8') : '';
const hasMeta = /<meta name="robots" content="noindex/.test(index);
if (site.noindex !== hasMeta) errors.push(`noindex is ${site.noindex} in site.config.ts but the meta tag is ${hasMeta ? 'present' : 'missing'}.`);
if (site.noindex !== /Disallow: \/\s*$/m.test(robots)) errors.push('robots.txt does not match the noindex switch.');

if (placeholderCount) warnings.push(`${placeholderCount} placeholders still visible on the site (see TODO.md / MEDIA_SHOTLIST.md).`);

if (process.argv.includes('--external')) {
  for (const u of external) {
    try {
      const res = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (res.status >= 400) errors.push(`external link ${u} → HTTP ${res.status}`);
    } catch (e) {
      warnings.push(`external link ${u} could not be reached (${(e as Error).message}).`);
    }
  }
} else if (external.size) {
  warnings.push(`${external.size} external links not pinged (run: npm run check -- --external).`);
}

for (const w of warnings) console.warn(`  warn  ${w}`);
for (const e of errors) console.error(`  ERROR ${e}`);
console.log(`[check] ${pages.length} pages · ${errors.length} errors · ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
