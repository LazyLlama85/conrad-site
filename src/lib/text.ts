/**
 * Renders copy strings: name tokens, data tokens, citations, placeholders, bold.
 * Everything is HTML-escaped first, so copy can't break the page.
 */
import { site } from '../../site.config';
import { references } from '../../content/references';
import { computeData } from './stats';
import { DRAFT } from './draft';

export const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

/** Prefix an internal path with the deploy base (for GitHub Pages project sites). */
export function url(p: string): string {
  if (/^(https?:|mailto:|#)/.test(p)) return p;
  return BASE + p.replace(/^\//, '');
}

export const PLACEHOLDER_RE = /\[([A-Z][A-Z0-9_ ]{1,30})(?::\s*([^\]]*))?\]/g;
const CITE_RE = /\[\^([a-z0-9_-]+)\]/g;

const refByKey = new Map(references.map((r) => [r.key, r]));

function names(s: string): string {
  return s
    .replaceAll('{{TEAM_NAME}}', site.teamName)
    .replaceAll('{{PRODUCT_NAME}}', site.productName)
    .replaceAll('{{TAGLINE}}', site.tagline);
}

function dataTokens(s: string): string {
  if (!s.includes('{{data.')) return s;
  const { tokens } = computeData();
  return s.replace(/\{\{(data\.[a-zA-Z0-9]+)\}\}/g, (m, k: string) => {
    if (!(k in tokens)) throw new Error(`Unknown data token ${m}. Known: ${Object.keys(tokens).join(', ')}`);
    return tokens[k];
  });
}

function esc(s: string): string {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function human(kind: string): string {
  return kind.replaceAll('_', ' ');
}

/** Public names for kinds whose plain form reads badly. */
const PUBLIC_LABEL: Record<string, string> = {
  IP: 'IP details',
  BUILT: 'What they built',
  COACH: 'Coach name',
  'STORY BYLINE': 'Byline',
};

function sentence(kind: string): string {
  if (PUBLIC_LABEL[kind]) return PUBLIC_LABEL[kind];
  return human(kind)
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase());
}

/**
 * Placeholder kinds whose text is proposed copy: the public build shows the
 * text itself, with no highlight. A bare [VERIFY] and every [CHECK: note] are
 * notes to the team and vanish from the public build. Every other kind is
 * missing content and becomes a quiet grey box with its name ("Product name").
 */
const PROPOSED = new Set(['DRAFT', 'VERIFY']);
const NOTE_ONLY = new Set(['CHECK']);
/** Same as PLACEHOLDER_RE, plus the space before a note so removing it leaves clean text. */
const PUBLIC_RE = /\s?\[([A-Z][A-Z0-9_ ]{1,30})(?::\s*([^\]]*))?\]/g;

function publicPlaceholder(match: string, kind: string, text: string | undefined, k: string): string {
  const t = text?.trim() ?? '';
  const lead = /^\s/.test(match) ? match[0] : '';
  if (NOTE_ONLY.has(kind) || (kind === 'VERIFY' && !t)) return '';
  if (PROPOSED.has(kind)) return lead + t;
  return `${lead}<span class="tbd" data-kind="${k}">${sentence(kind)}</span>`;
}

/** Copy string → safe inline HTML. */
export function r(input: string | undefined | null): string {
  if (!input) return '';
  let s = esc(dataTokens(names(input)));
  s = s.replace(CITE_RE, (_m, key: string) => {
    const ref = refByKey.get(key);
    if (!ref) throw new Error(`Unknown citation [^${key}]. Add it to content/references.ts.`);
    return `<sup class="cite"><a href="${url('references/')}#ref-${ref.n}" aria-label="Reference ${ref.n}">${ref.n}</a></sup>`;
  });
  s = s.replace(DRAFT ? PLACEHOLDER_RE : PUBLIC_RE, (m, kind: string, text?: string) => {
    const k = esc(kind);
    if (!DRAFT) return publicPlaceholder(m, kind, text, k);
    if (text === undefined || text.trim() === '') {
      return `<mark class="ph ph--bare" data-kind="${k}">${human(k)}</mark>`;
    }
    return `<mark class="ph" data-kind="${k}"><span class="ph-k">${human(k)}</span> ${text.trim()}</mark>`;
  });
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return s;
}

/** Copy string → plain text (for <title>, meta, alt, OG image). */
export function plain(input: string | undefined | null): string {
  if (!input) return '';
  return dataTokens(names(input))
    .replace(CITE_RE, '')
    .replace(PLACEHOLDER_RE, (_m, kind: string, text?: string) => {
      const t = text?.trim() ?? '';
      if (NOTE_ONLY.has(kind) || (kind === 'VERIFY' && !t)) return '';
      if (t && (DRAFT || PROPOSED.has(kind))) return t;
      return sentence(kind);
    })
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hasPlaceholder(s: string): boolean {
  PLACEHOLDER_RE.lastIndex = 0;
  const yes = PLACEHOLDER_RE.test(s);
  PLACEHOLDER_RE.lastIndex = 0;
  return yes;
}
