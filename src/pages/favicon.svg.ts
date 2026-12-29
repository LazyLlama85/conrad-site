import type { APIRoute } from 'astro';
import { dropMark } from '../lib/brandMark';

/** Browser-tab icon: the HydraSense drop, with the pulse line cut out (transparent). */
export const GET: APIRoute = () =>
  new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 2 20 20">${dropMark({ maskId: 'pulse' })}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
