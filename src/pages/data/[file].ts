import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { DATA_DIR } from '../../lib/stats';

/** Publishes every CSV in data/ so judges can download our raw logs. */
export function getStaticPaths() {
  if (!fs.existsSync(DATA_DIR)) return [];
  return fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.toLowerCase().endsWith('.csv'))
    .map((file) => ({ params: { file } }));
}

export const GET: APIRoute = ({ params }) =>
  new Response(fs.readFileSync(path.join(DATA_DIR, String(params.file))), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
