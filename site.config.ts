/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG: the ONE place for names, brand, video link and switches.
 *  Every page reads from here. Change a value, rebuild, done.
 *
 *  Anything in [SQUARE BRACKETS: like this] shows on the site as a yellow
 *  placeholder and is listed in TODO.md. Replace it with the real value.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  // ── Names (not final yet) ────────────────────────────────────────────────
  // Used wherever the copy says {{TEAM_NAME}} / {{PRODUCT_NAME}} / {{TAGLINE}}.
  teamName: '[TEAM_NAME]',
  productName: 'HydraSense',
  // One-line promise in plain words. The text after "DRAFT:" is a suggestion.
  tagline: '[DRAFT: Know you are drying out before you feel it.]',

  // ── Logo ─────────────────────────────────────────────────────────────────
  // Put the file in src/assets/brand/ and write its file name here,
  // e.g. 'logo.svg'. Empty = the product name is shown as a text wordmark.
  logo: '',

  // ── Contact (a TEAM address, never a student's personal email) ───────────
  contactEmail: '[EMAIL: team contact address]',

  // ── Innovation Video ─────────────────────────────────────────────────────
  // Paste a YouTube or Vimeo link (unlisted is fine). Empty = placeholder.
  // e.g. 'https://youtu.be/AbCdEf12345' or 'https://vimeo.com/123456789/abcdef1234'
  videoUrl: '',
  videoTitle: 'Our Innovation Video',
  captionLanguage: 'en',

  // ── Search engines ───────────────────────────────────────────────────────
  // true  = adds <meta name="robots" content="noindex"> AND a robots.txt that
  //         disallows crawling. Judges still open the site from the direct link.
  // false = normal, indexable site.
  noindex: true,

  // ── Dates ────────────────────────────────────────────────────────────────
  lastUpdated: '2026-12-12', // YYYY-MM-DD, shown in the footer

  // ── Where the site is hosted ─────────────────────────────────────────────
  // Used for absolute links (Open Graph image). CI can override both with the
  // SITE_URL and BASE_PATH environment variables (see README).
  siteUrl: 'https://example.github.io',
  basePath: '/', // '/repo-name/' for a GitHub Pages project site

  // ── Competition (fixed) ──────────────────────────────────────────────────
  competition: 'Conrad Challenge 2026-27',
  category: 'Health & Nutrition',

  // ── Brand colors ─────────────────────────────────────────────────────────
  // One accent only, the logo's blue. Check contrast (4.5:1 on paper and panels) if you change it.
  colors: {
    paper: '#FFFFFF', // page background
    paperDeep: '#F2F5F7', // panels, cards, table stripes (a cool grey, to sit with the blue)
    ink: '#14191C', // text
    inkMuted: '#4E585E', // secondary text (7:1 on white, 6.7:1 on panels)
    rule: '#E0E6EA', // hairlines
    accent: '#096F99', // the signal color: links, buttons, our row, chart lead line. The logo's blue, deepened for text (5.6:1 on white, 5.1:1 on panels)
    accentSoft: '#E0F2FA', // tint of the accent for highlights (accent text on it: 4.9:1)
    placeholder: '#FFF0B3', // highlighter for unfinished content
    // Logo, from the watch app's design (Stitch). Only used by the logo (src/lib/brandMark.ts).
    logoTop: '#12B5E5', // drop, upper half
    logoBottom: '#0C92C4', // drop, lower half
    logoSense: '#0B7FAE', // "Sense" in the wordmark: the app's blue, darkened to pass AA on white (4.5:1)
  },

  // ── Fonts ────────────────────────────────────────────────────────────────
  // Like most product sites (WiFind included), text uses each device's own UI font:
  // San Francisco on Apple, Segoe UI on Windows, Roboto on Android. Nothing to download.
  // Only the wordmark uses a web font, Nunito (as in the watch app's logo), self-hosted from @fontsource
  // (see src/layouts/Base.astro). To switch it, install the package and change both places.
  fonts: {
    sans: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    display: "'Nunito', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },

};

export type SiteConfig = typeof site;
