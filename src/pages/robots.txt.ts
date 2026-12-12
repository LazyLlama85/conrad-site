import type { APIRoute } from 'astro';
import { site } from '../../site.config';

/** Matches the noindex switch in site.config.ts. */
export const GET: APIRoute = () =>
  new Response(site.noindex ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
