/**
 * Tiny SVG plotter for lab-style charts: thin lines, real axes, units.
 * Returns SVG strings at build time. Colors and fonts come from CSS classes
 * (see .plot rules in global.css) so print and theme stay consistent.
 */

export type Pt = [number, number];
export type LineStyle = 'accent' | 'ink' | 'muted' | 'dash';

export interface LineSeries {
  label: string;
  points: Pt[];
  style: LineStyle;
}

export interface Size {
  w: number;
  h: number;
  font: number;
}
export const WIDE: Size = { w: 1040, h: 420, font: 13 };
export const MEDIUM: Size = { w: 540, h: 360, font: 12 };
export const NARROW: Size = { w: 360, h: 300, font: 12 };

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const f = (n: number) => (Math.round(n * 10) / 10).toString();

/** "Nice" tick values covering [min, max]. */
export function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  const raw = span / Math.max(count - 1, 1);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= count) ?? 10 * mag;
  const start = Math.ceil(min / step - 1e-9) * step;
  const out: number[] = [];
  for (let v = start; v <= max + step * 1e-9; v += step) out.push(Math.round(v / step) * step);
  return out;
}

/** Format all ticks of an axis with the same number of decimals (from the step). */
function tickFormatter(ticks: number[]) {
  const step = ticks.length > 1 ? Math.abs(ticks[1] - ticks[0]) : 1;
  const dec = Math.min(3, String(Number(step.toPrecision(3))).split('.')[1]?.length ?? 0);
  const nf = new Intl.NumberFormat('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return (v: number) => nf.format(Math.abs(v) < 1e-9 ? 0 : v).replace('-', '−');
}

interface Frame {
  size: Size;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  xLabel: string;
  yLabel: string;
  xTicks?: number[];
  yTicks?: number[];
  title: string;
  desc: string;
  id: string;
}

function frame(fr: Frame) {
  const { w, h, font } = fr.size;
  const m = { l: font * 5.2, r: font * 2.4, t: 12, b: font * 3.6 };
  const pw = w - m.l - m.r;
  const ph = h - m.t - m.b;
  const sx = (x: number) => m.l + ((x - fr.x0) / (fr.x1 - fr.x0 || 1)) * pw;
  const sy = (y: number) => m.t + ph - ((y - fr.y0) / (fr.y1 - fr.y0 || 1)) * ph;
  const xt = fr.xTicks ?? niceTicks(fr.x0, fr.x1, w < 500 ? 4 : 7);
  const yt = fr.yTicks ?? niceTicks(fr.y0, fr.y1, 5);
  const fy = tickFormatter(yt);
  const fx = tickFormatter(xt);
  let g = '';
  for (const v of yt) {
    if (v < fr.y0 - 1e-9 || v > fr.y1 + 1e-9) continue;
    g += `<line class="grid" x1="${f(m.l)}" x2="${f(m.l + pw)}" y1="${f(sy(v))}" y2="${f(sy(v))}"/>`;
    g += `<text class="tick" x="${f(m.l - 6)}" y="${f(sy(v))}" text-anchor="end" dominant-baseline="middle">${fy(v)}</text>`;
  }
  for (const v of xt) {
    if (v < fr.x0 - 1e-9 || v > fr.x1 + 1e-9) continue;
    g += `<line class="axis" x1="${f(sx(v))}" x2="${f(sx(v))}" y1="${f(m.t + ph)}" y2="${f(m.t + ph + 5)}"/>`;
    g += `<text class="tick" x="${f(sx(v))}" y="${f(m.t + ph + font + 6)}" text-anchor="middle">${fx(v)}</text>`;
  }
  g += `<line class="axis" x1="${f(m.l)}" x2="${f(m.l + pw)}" y1="${f(m.t + ph)}" y2="${f(m.t + ph)}"/>`;
  g += `<line class="axis" x1="${f(m.l)}" x2="${f(m.l)}" y1="${f(m.t)}" y2="${f(m.t + ph)}"/>`;
  g += `<text class="axlabel" x="${f(m.l + pw)}" y="${f(h - 4)}" text-anchor="end">${esc(fr.xLabel)}</text>`;
  g += `<text class="axlabel" transform="translate(${f(font + 2)} ${f(m.t)}) rotate(-90)" text-anchor="end">${esc(fr.yLabel)}</text>`;
  const open = `<svg class="plot" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${fr.id}-t ${fr.id}-d" style="font-size:${font}px" xmlns="http://www.w3.org/2000/svg"><title id="${fr.id}-t">${esc(fr.title)}</title><desc id="${fr.id}-d">${esc(fr.desc)}</desc>`;
  return { open, g, sx, sy, m, pw, ph };
}

function pathD(points: Pt[], sx: (x: number) => number, sy: (y: number) => number) {
  return points.map(([x, y], i) => `${i ? 'L' : 'M'}${f(sx(x))} ${f(sy(y))}`).join('');
}

function pad(min: number, max: number, frac = 0.08): [number, number] {
  const s = max - min || Math.abs(max) * 0.1 || 1;
  return [min - s * frac, max + s * frac];
}

export interface LinePlotOpts {
  id: string;
  title: string;
  desc: string;
  series: LineSeries[];
  xLabel: string;
  yLabel: string;
  bands?: { x0: number; x1: number }[];
  hline?: { y: number; label: string };
  /** Start the y-axis at 0, for charts that compare sizes ("about half"). */
  yFromZero?: boolean;
}

export function linePlot(o: LinePlotOpts, size: Size): string {
  const xs = o.series.flatMap((s) => s.points.map((p) => p[0]));
  const ys = o.series.flatMap((s) => s.points.map((p) => p[1]));
  const [y0, y1] = pad(o.yFromZero ? Math.min(0, ...ys) : Math.min(...ys), Math.max(...ys));
  const x0 = Math.min(0, ...xs);
  const x1 = Math.max(...xs);
  const yt = niceTicks(y0, y1, 5);
  const fr = frame({ size, x0, x1, y0, y1, xLabel: o.xLabel, yLabel: o.yLabel, yTicks: yt, title: o.title, desc: o.desc, id: `${o.id}-${size.w}` });
  let body = '';
  for (const b of o.bands ?? []) {
    body += `<rect class="band" x="${f(fr.sx(b.x0))}" y="${f(fr.m.t)}" width="${f(Math.max(fr.sx(b.x1) - fr.sx(b.x0), 1))}" height="${f(fr.ph)}"/>`;
  }
  for (const s of o.series) {
    body += `<path class="line line--${s.style}" d="${pathD(s.points, fr.sx, fr.sy)}"/>`;
  }
  if (o.hline) {
    body += `<line class="ref" x1="${f(fr.m.l)}" x2="${f(fr.m.l + fr.pw)}" y1="${f(fr.sy(o.hline.y))}" y2="${f(fr.sy(o.hline.y))}"/>`;
  }
  return `${fr.open}${body}${fr.g}</svg>`;
}

export interface DotItem {
  label: string;
  value: number;
  valueText: string;
}

/** Horizontal dot plot with a mean line and a min-max band. */
export function dotPlot(o: { id: string; title: string; desc: string; items: DotItem[]; xLabel: string; meanText: string }, size: Size): string {
  const vals = o.items.map((i) => i.value);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const span = Math.max(hi - lo, mean * 0.02);
  const x0 = lo - span * 0.9;
  const x1 = hi + span * 0.9;
  const h = Math.max(size.h * 0.62, 70 + o.items.length * 44);
  const s2: Size = { ...size, h };
  const fr = frame({ size: s2, x0, x1, y0: 0, y1: o.items.length + 1, xLabel: o.xLabel, yLabel: '', yTicks: [], title: o.title, desc: o.desc, id: `${o.id}-${size.w}` });
  let body = `<rect class="band" x="${f(fr.sx(lo))}" y="${f(fr.m.t)}" width="${f(Math.max(fr.sx(hi) - fr.sx(lo), 1))}" height="${f(fr.ph)}"/>`;
  body += `<line class="ref" x1="${f(fr.sx(mean))}" x2="${f(fr.sx(mean))}" y1="${f(fr.m.t)}" y2="${f(fr.m.t + fr.ph)}"/>`;
  body += `<text class="tick tick--accent" x="${f(fr.sx(mean) + 5)}" y="${f(fr.m.t + size.font)}">${esc(o.meanText)}</text>`;
  o.items.forEach((it, i) => {
    const y = fr.sy(o.items.length - i);
    body += `<text class="tick" x="${f(fr.m.l - 8)}" y="${f(y)}" text-anchor="end" dominant-baseline="middle">${esc(it.label)}</text>`;
    body += `<line class="grid" x1="${f(fr.m.l)}" x2="${f(fr.m.l + fr.pw)}" y1="${f(y)}" y2="${f(y)}"/>`;
    body += `<circle class="dot" cx="${f(fr.sx(it.value))}" cy="${f(y)}" r="5"/>`;
    body += `<text class="tick tick--strong" x="${f(fr.sx(it.value))}" y="${f(y - 10)}" text-anchor="middle">${esc(it.valueText)}</text>`;
  });
  return `${fr.open}${body}${fr.g}</svg>`;
}

export interface ScatterPoint {
  x: number;
  y: number;
  label: string;
  group: string;
}

/** Scatter with zero lines; one marker shape per group. */
export function scatterPlot(o: { id: string; title: string; desc: string; points: ScatterPoint[]; xLabel: string; yLabel: string }, size: Size): string {
  const xs = o.points.map((p) => p.x);
  const ys = o.points.map((p) => p.y);
  const [x0, x1] = pad(Math.min(0, ...xs), Math.max(0, ...xs), 0.15);
  const [y0, y1] = pad(Math.min(0, ...ys), Math.max(0, ...ys), 0.15);
  const fr = frame({ size, x0, x1, y0, y1, xLabel: o.xLabel, yLabel: o.yLabel, title: o.title, desc: o.desc, id: `${o.id}-${size.w}` });
  const groups = [...new Set(o.points.map((p) => p.group))];
  let body = `<line class="ref" x1="${f(fr.sx(0))}" x2="${f(fr.sx(0))}" y1="${f(fr.m.t)}" y2="${f(fr.m.t + fr.ph)}"/>`;
  body += `<line class="ref" x1="${f(fr.m.l)}" x2="${f(fr.m.l + fr.pw)}" y1="${f(fr.sy(0))}" y2="${f(fr.sy(0))}"/>`;
  for (const p of o.points) {
    const gi = groups.indexOf(p.group);
    const cx = fr.sx(p.x);
    const cy = fr.sy(p.y);
    body +=
      gi % 2 === 0
        ? `<circle class="dot" cx="${f(cx)}" cy="${f(cy)}" r="5"/>`
        : `<rect class="dot dot--hollow" x="${f(cx - 4.5)}" y="${f(cy - 4.5)}" width="9" height="9"/>`;
    body += `<text class="tick" x="${f(cx + 8)}" y="${f(cy - 6)}">${esc(p.label)}</text>`;
  }
  return `${fr.open}${body}${fr.g}</svg>`;
}

/** Bare trace for the hero strip (no axes). */
export function sparkline(points: Pt[], w = 1000, h = 90): string {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [y0, y1] = pad(Math.min(...ys), Math.max(...ys), 0.12);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const d = points
    .map(([x, y], i) => `${i ? 'L' : 'M'}${f(((x - x0) / (x1 - x0 || 1)) * w)} ${f(h - ((y - y0) / (y1 - y0 || 1)) * h)}`)
    .join('');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><path pathLength="1" d="${d}"/></svg>`;
}
