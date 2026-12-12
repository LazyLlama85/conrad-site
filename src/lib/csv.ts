/** CSV helpers. Run at build time only. */

function splitLine(line: string): string[] {
  if (line.includes(',')) return line.split(',');
  if (line.includes('\t')) return line.split('\t');
  if (line.includes(';')) return line.split(';');
  return line.trim().split(/\s+/);
}

function isComment(line: string): boolean {
  const s = line.trim();
  return s === '' || s.startsWith('%') || s.startsWith('#');
}

export interface Series {
  t: number[]; // seconds, shifted so the first sample is 0
  z: number[]; // ohms
}

/**
 * Parse a BioZ log. Comment lines start with %. `timeCol`/`biozCol` are 1-based.
 * Non-numeric rows (headers) are skipped.
 */
export function parseBioZ(text: string, timeCol: number, biozCol: number): Series {
  const t: number[] = [];
  const z: number[] = [];
  for (const raw of text.split(/\r?\n/)) {
    if (isComment(raw)) continue;
    const cells = splitLine(raw).map((c) => c.trim().replace(/^"|"$/g, ''));
    const tv = Number.parseFloat(cells[timeCol - 1]);
    const zv = Number.parseFloat(cells[biozCol - 1]);
    if (!Number.isFinite(tv) || !Number.isFinite(zv)) continue;
    t.push(tv);
    z.push(zv);
  }
  if (t.length) {
    // Sort by time in case the logger wrote out of order, then zero the clock.
    const idx = t.map((_, i) => i).sort((a, b) => t[a] - t[b]);
    const t0 = t[idx[0]];
    return { t: idx.map((i) => t[i] - t0), z: idx.map((i) => z[i]) };
  }
  return { t, z };
}

/** Parse a CSV with a header row into objects keyed by lower-case header names. */
export function parseTable(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter((l) => !isComment(l));
  if (!lines.length) return [];
  const head = splitLine(lines[0]).map((h) => h.trim().toLowerCase().replace(/^"|"$/g, ''));
  return lines.slice(1).map((l) => {
    const cells = splitLine(l).map((c) => c.trim().replace(/^"|"$/g, ''));
    const row: Record<string, string> = {};
    head.forEach((h, i) => (row[h] = cells[i] ?? ''));
    return row;
  });
}

/**
 * Largest-Triangle-Three-Buckets downsampling: keeps the visual shape of a
 * long trace with a few hundred points, so the SVG stays light.
 */
export function lttb(xs: number[], ys: number[], threshold: number): [number, number][] {
  const n = xs.length;
  if (threshold >= n || threshold < 3) return xs.map((x, i) => [x, ys[i]]);
  const out: [number, number][] = [[xs[0], ys[0]]];
  const every = (n - 2) / (threshold - 2);
  let a = 0;
  for (let i = 0; i < threshold - 2; i++) {
    const avgStart = Math.floor((i + 1) * every) + 1;
    const avgEnd = Math.min(Math.floor((i + 2) * every) + 1, n);
    let ax = 0;
    let ay = 0;
    for (let j = avgStart; j < avgEnd; j++) {
      ax += xs[j];
      ay += ys[j];
    }
    const len = Math.max(avgEnd - avgStart, 1);
    ax /= len;
    ay /= len;
    const start = Math.floor(i * every) + 1;
    const end = Math.floor((i + 1) * every) + 1;
    let maxArea = -1;
    let next = start;
    for (let j = start; j < end; j++) {
      const area = Math.abs((xs[a] - ax) * (ys[j] - ys[a]) - (xs[a] - xs[j]) * (ay - ys[a]));
      if (area > maxArea) {
        maxArea = area;
        next = j;
      }
    }
    out.push([xs[next], ys[next]]);
    a = next;
  }
  out.push([xs[n - 1], ys[n - 1]]);
  return out;
}
