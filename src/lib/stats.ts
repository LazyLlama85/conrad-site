/**
 * Reads data/*.csv at build time and computes every number the page shows.
 * Text tokens ({{data.*}}) and charts both come from computeData(), so they
 * can't disagree. If a CSV is missing, the logged value from content/tests.ts
 * is used for the text and the chart shows a placeholder.
 */
import fs from 'node:fs';
import path from 'node:path';
import { tests } from '../../content/tests';
import { parseBioZ, parseTable, type Series } from './csv';
import { DRAFT } from './draft';

// CONRAD_DATA_DIR lets you test with another folder of CSVs without touching data/.
export const DATA_DIR = path.resolve(process.cwd(), process.env.CONRAD_DATA_DIR ?? 'data');

export interface Steady {
  mean: number;
  sd: number;
  n: number;
  from: number; // window start (s)
  to: number; // window end (s)
}

export interface Measured {
  label: string;
  file: string;
  hasFile: boolean;
  series: Series | null;
  steady: Steady | null;
  logged: number;
  /** value used in text: computed if the CSV exists, else logged */
  value: number;
}

export interface StudyPoint {
  person: string;
  condition: string;
  dWeightPct: number;
  dBiozPct: number;
  before: { weight: number; bioz: number };
  after: { weight: number; bioz: number };
}

export interface DataSet {
  resistor: Measured;
  runs: Measured[];
  oneWrist: Measured;
  /** oneWrist plus oneWristRepeats */
  oneWristRuns: Measured[];
  spreadPct: number;
  runMean: number;
  anyRunCsv: boolean;
  allRunCsv: boolean;
  study: { hasFile: boolean; points: StudyPoint[]; people: number };
  tokens: Record<string, string>;
  warnings: string[];
  files: string[]; // CSV files present in data/
}

export function steadyValue(s: Series, lastS: number): Steady | null {
  if (!s.t.length) return null;
  const end = s.t[s.t.length - 1];
  const from = Math.max(0, end - lastS);
  const vals = s.z.filter((_, i) => s.t[i] >= from);
  if (!vals.length) return null;
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(vals.length - 1, 1));
  return { mean, sd, n: vals.length, from, to: end };
}

function readIfExists(file: string): string | null {
  const p = path.join(DATA_DIR, file);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

/** `logged` is the value from our notes; NaN when we only have the file. */
function measure(label: string, file: string, logged: number, warnings: string[]): Measured {
  const text = readIfExists(file);
  let series: Series | null = null;
  let steady: Steady | null = null;
  if (text !== null) {
    series = parseBioZ(text, tests.columns.time, tests.columns.bioz);
    steady = steadyValue(series, tests.routine.averageLastS);
    if (!steady) warnings.push(`data/${file}: no numeric rows found (check columns ${tests.columns.time} and ${tests.columns.bioz}).`);
  }
  const value = steady ? steady.mean : logged;
  if (steady && Math.abs(steady.mean - logged) / logged > 0.02) {
    warnings.push(
      `data/${file}: computed steady value ${steady.mean.toFixed(1)} Ω differs from logged ${logged} Ω by more than 2%. Update loggedOhm in content/tests.ts or check the file.`,
    );
  }
  return { label, file, hasFile: text !== null, series, steady, logged, value };
}

const fmtInt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
export const ohm = (v: number) => `${fmtInt.format(Math.round(v))}\u00a0Ω`;
export const pct = (v: number, d = 1) => `${v.toFixed(d)}%`;

function loadStudy(warnings: string[]) {
  const text = readIfExists(tests.study.file);
  if (text === null) return { hasFile: false, points: [], people: 0 };
  const rows = parseTable(text);
  const base = tests.study.baselineCondition.toLowerCase();
  // average duplicate rows per person+condition
  const acc = new Map<string, { w: number[]; z: number[] }>();
  for (const r of rows) {
    const person = (r.person ?? '').trim();
    const cond = (r.condition ?? '').trim().toLowerCase();
    const w = Number.parseFloat(r.weight_kg);
    const z = Number.parseFloat(r.bioz_ohm);
    if (!person || !cond || !Number.isFinite(w) || !Number.isFinite(z)) continue;
    const key = `${person}\u0000${cond}`;
    if (!acc.has(key)) acc.set(key, { w: [], z: [] });
    acc.get(key)!.w.push(w);
    acc.get(key)!.z.push(z);
  }
  const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
  const byPerson = new Map<string, Map<string, { weight: number; bioz: number }>>();
  for (const [key, v] of acc) {
    const [person, cond] = key.split('\u0000');
    if (!byPerson.has(person)) byPerson.set(person, new Map());
    byPerson.get(person)!.set(cond, { weight: avg(v.w), bioz: avg(v.z) });
  }
  const points: StudyPoint[] = [];
  for (const [person, conds] of byPerson) {
    const before = conds.get(base);
    if (!before) {
      warnings.push(`data/${tests.study.file}: ${person} has no "${base}" row, skipped.`);
      continue;
    }
    for (const [cond, after] of conds) {
      if (cond === base) continue;
      points.push({
        person,
        condition: cond,
        dWeightPct: ((after.weight - before.weight) / before.weight) * 100,
        dBiozPct: ((after.bioz - before.bioz) / before.bioz) * 100,
        before,
        after,
      });
    }
  }
  if (!points.length) warnings.push(`data/${tests.study.file}: found the file but no usable before/after pairs.`);
  return { hasFile: true, points, people: byPerson.size };
}

let cache: DataSet | null = null;

export function computeData(): DataSet {
  if (cache) return cache;
  const warnings: string[] = [];
  const resistor = measure('100 Ω resistor', tests.resistor.file, tests.resistor.loggedOhm, warnings);
  const runs = tests.runs.map((r) => measure(r.label, r.file, r.loggedOhm, warnings));
  const oneWrist = measure(tests.oneWrist.label, tests.oneWrist.file, tests.oneWrist.loggedOhm, warnings);
  // Repeats have no logged value, so they count only once their file exists.
  const oneWristRuns = [oneWrist, ...tests.oneWristRepeats.map((r) => measure(r.label, r.file, NaN, warnings)).filter((m) => m.hasFile && m.steady)];
  const owVals = oneWristRuns.map((m) => m.value);
  const owMean = owVals.reduce((a, b) => a + b, 0) / owVals.length;
  const owSpread = ((Math.max(...owVals) - Math.min(...owVals)) / owMean) * 100;
  const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
  // Real log lengths (seconds) once the CSVs exist, so the method text matches the downloads.
  const lengths = [...runs, ...oneWristRuns].filter((m) => m.series && m.series.t.length > 1).map((m) => m.series!.t[m.series!.t.length - 1]);
  const recordLength = lengths.length
    ? `${Math.round(Math.min(...lengths))} to ${Math.round(Math.max(...lengths))} seconds`
    : `${tests.routine.recordS} seconds`;
  const vals = runs.map((r) => r.value);
  const runMean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const spreadPct = ((Math.max(...vals) - Math.min(...vals)) / runMean) * 100;
  const anyRunCsv = runs.some((r) => r.hasFile);
  const allRunCsv = runs.every((r) => r.hasFile);
  const study = loadStudy(warnings);

  const files = fs.existsSync(DATA_DIR) ? fs.readdirSync(DATA_DIR).filter((f) => f.toLowerCase().endsWith('.csv')).sort() : [];

  const tokens: Record<string, string> = {
    'data.resistor': resistor.hasFile && resistor.steady ? `${resistor.value.toFixed(1)}\u00a0Ω` : `about ${ohm(resistor.value)}`,
    'data.run1': ohm(runs[0].value),
    'data.run2': ohm(runs[1].value),
    'data.run3': ohm(runs[2].value),
    'data.runMean': ohm(runMean),
    'data.runSpread': pct(spreadPct),
    'data.oneWrist': oneWrist.hasFile ? ohm(oneWrist.value) : `about ${ohm(oneWrist.value)}`,
    'data.oneWristCount': String(oneWristRuns.length),
    'data.oneWristRuns': list(oneWristRuns.map((m) => ohm(m.value))),
    'data.oneWristMean': oneWrist.hasFile ? ohm(owMean) : `about ${ohm(owMean)}`,
    'data.oneWristSpread': pct(owSpread),
    'data.recordLength': recordLength,
    'data.source': allRunCsv ? 'computed from our CSV logs' : DRAFT ? 'from our test log (charts appear once the CSV files are added)' : 'from our test log',
  };

  if (warnings.length && !cache) for (const w of warnings) console.warn(`[data] ${w}`);
  cache = { resistor, runs, oneWrist, oneWristRuns, spreadPct, runMean, anyRunCsv, allRunCsv, study, tokens, warnings, files };
  return cache;
}
