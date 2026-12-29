/**
 * The HydraSense logo, matching the watch app: a water drop split by a pulse line,
 * and a two-part wordmark ("Hydra" in ink, "Sense" in blue). Drawn in code so the
 * header, footer, favicon and link-preview image always agree.
 * Colors live in site.config.ts (colors.logoTop / logoBottom / logoSense).
 */
import { site } from '../../site.config';

const DROP = 'M12 2C12 2 5 9.6 5 15a7 7 0 0 0 14 0C19 9.6 12 2 12 2Z';
// The lower half: the part of the drop's round base below the pulse line.
const DROP_LOW = 'M5.1 13.8A7 7 0 1 0 18.9 13.8Z';
const PULSE = 'M2 13.8H7.6L9 9.3L11.7 18.1L13.9 12.2L14.7 13.8H22';

/**
 * Inner SVG of the drop on a 24×24 grid (the drop spans x 5-19, y 2-22).
 * gap: color the pulse line is cut out in (the background it sits on), or
 * maskId: cut it out for real, transparent, when the background is unknown.
 */
export function dropMark(opts: { gap?: string; maskId?: string } = {}): string {
  const c = site.colors;
  const pulse = (stroke: string) => `<path d="${PULSE}" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="butt"/>`;
  const shape = `<path d="${DROP}" fill="${c.logoTop}"/><path d="${DROP_LOW}" fill="${c.logoBottom}"/>`;
  if (opts.maskId) {
    return `<mask id="${opts.maskId}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/>${pulse('#000')}</mask><g mask="url(#${opts.maskId})">${shape}</g>`;
  }
  return shape + pulse(opts.gap ?? c.paper);
}

/** "HydraSense" → ["Hydra", "Sense"]: split before the last capital. Anything else stays whole. */
export function splitWordmark(name: string): [string, string] | null {
  const m = /^([A-Za-z]*[a-z])([A-Z][a-z]+)$/.exec(name);
  return m ? [m[1], m[2]] : null;
}
