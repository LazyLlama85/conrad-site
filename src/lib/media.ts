import type { ImageMetadata } from 'astro';
import { media, type MediaEntry } from '../../content/media';
import { url } from './text';

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/media/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG}', { eager: true });
const brand = import.meta.glob<{ default: ImageMetadata }>('/src/assets/brand/*.{jpg,jpeg,png,webp,svg}', { eager: true });

const byId = new Map(media.map((m) => [m.id, m]));

export function getMedia(id: string): MediaEntry {
  const m = byId.get(id);
  if (!m) throw new Error(`Media slot "${id}" is not in content/media.ts. Add it there (ids must match).`);
  return m;
}

/** Resolve a manifest src to an optimizable image, or null if it's a public path / URL. */
export function resolveImage(src: string): ImageMetadata | null {
  if (!src || /^(https?:)?\//.test(src)) return null;
  const hit = images[`/src/assets/media/${src}`];
  if (!hit) throw new Error(`Media file "${src}" not found in src/assets/media/. Check the file name in content/media.ts.`);
  return hit.default;
}

export function resolveBrand(file: string): ImageMetadata | null {
  if (!file) return null;
  const hit = brand[`/src/assets/brand/${file}`];
  if (!hit) throw new Error(`Logo "${file}" not found in src/assets/brand/.`);
  return hit.default;
}

/** Public path or URL → final href (adds the deploy base to /paths). */
export function publicHref(src: string): string {
  if (/^https?:/.test(src)) return src;
  return url(src);
}

export function parseAspect(a: string): [number, number] {
  const [w, h] = a.split('/').map((n) => Number.parseFloat(n));
  return [w || 16, h || 9];
}
