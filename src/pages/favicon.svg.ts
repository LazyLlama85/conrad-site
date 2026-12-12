import type { APIRoute } from 'astro';
import { site } from '../../site.config';

/** Placeholder mark: a resistance trace on the accent color. Replace by setting site.logo (and see README). */
export const GET: APIRoute = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${site.colors.accent}"/><path d="M4 20h5l3-8 4 12 3.5-9 2 5H28" fill="none" stroke="${site.colors.paper}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
