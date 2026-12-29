/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MEDIA MANIFEST: every photo, render, drawing, video and chart slot.
 *
 *  To fill a slot:
 *    1. Put the file in  src/assets/media/   (photos, renders, drawings: jpg/png/webp)
 *       or in            public/media/       (MP4 loops, PDFs)
 *    2. Write its file name in `src` below, e.g. src: 'hero-prototype.jpg'
 *       (MP4/PDF: src: '/media/hero-loop.mp4')
 *    3. Check `alt` describes what is IN the picture (for screen readers).
 *
 *  Empty src = a dashed placeholder that shows the id, size and shot note.
 *  Run `npm run docs` to regenerate MEDIA_SHOTLIST.md from this file.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type MediaKind = 'image' | 'video' | 'embed' | 'chart';

export interface MediaEntry {
  id: string;
  kind: MediaKind;
  /** width/height, e.g. '16/9', '4/3', '1/1', '420/297' (A3 landscape) */
  aspect: string;
  /** Short name shown in the placeholder */
  label: string;
  /** Where it appears on the site (for the shot list) */
  where: string;
  /** Recommended pixel width of the file you export. Height follows the aspect. */
  width: number;
  /** What to photograph / export. Specific: subject, angle, light, background. */
  shotNote: string;
  /** Screen-reader description of what is in the picture. Required once src is set. */
  alt: string;
  /** Caption under the media. States the benefit, not just the subject. */
  caption: string;
  /** File name in src/assets/media/, or a /media/… path in public/, or a URL. Empty = placeholder. */
  src: string;
  /** Optional: a different file to open when clicked (e.g. a full-size PDF drawing). */
  href?: string;
  /** Optional: poster image (file in src/assets/media/) for a video loop. */
  poster?: string;
}

export const media: MediaEntry[] = [
  // ── Hero ──────────────────────────────────────────────────────────────────
  {
    id: 'hero-prototype',
    kind: 'image',
    aspect: '4/3',
    label: 'Hero: the real prototype',
    where: 'Hero (top of page)',
    width: 2400,
    shotNote:
      'Breadboard + MAX30001G kit on a dark desk, electrodes and leads visible, natural side light, shot from 45° above. No hands, no faces. Alternative: a 6-10 s silent screen recording of the live BioZ plot (set kind to "video", MP4 under 5 MB).',
    alt: '',
    caption: 'Our working bench prototype.',
    src: '',
  },

  // ── Video ─────────────────────────────────────────────────────────────────
  {
    id: 'video-poster',
    kind: 'image',
    aspect: '16/9',
    label: 'Video poster frame',
    where: 'Innovation Video (shown before the video plays)',
    width: 1920,
    shotNote:
      'A still frame from the video that shows the hardware, not a title card. Export at 1920×1080 from the edit. Only needed for Vimeo (YouTube supplies its own thumbnail).',
    alt: '3D render of the HydraSense smartwatch coming apart into layers, with the sensor board and caseback lit in blue.',
    caption: '',
    src: 'video-poster.png',
  },

  // ── Problem ───────────────────────────────────────────────────────────────
  {
    id: 'story-photo',
    kind: 'image',
    aspect: '4/3',
    label: 'Story photo',
    where: 'The problem (next to the story)',
    width: 1600,
    shotNote:
      'The setting of the story: a practice field, track or job site in heat. A person from behind or at a distance, or just their gear (bottle, watch, shoes). Get permission; no faces of minors needed.',
    alt: '',
    caption: '',
    src: '',
  },

  // ── How it works ──────────────────────────────────────────────────────────
  {
    id: 'diagram-current-paths',
    kind: 'image',
    aspect: '16/9',
    label: 'Diagram: the two current paths',
    where: 'How it works',
    width: 2000,
    shotNote:
      'Flat diagram on the paper background (#F6F4EF), ink lines, blue (#096F99) for the current path. Left: Morning Check, current from one hand to the other across the body. Right: All-day tracking, current between the four back electrodes at the wrist. Label sensors in IBM Plex Mono. Export SVG or PNG.',
    alt: 'Two-panel diagram. Left: a person touching the watch on their left wrist with their right hand, with the current path running from the wrist up the arm, across the chest and down the other arm to the finger. Right: a side view of the wrist showing four electrodes on the back of the watch, with current lines curving through skin, fat and muscle between the outer pair and a voltmeter across the inner pair.',
    caption: 'Two ways to read body water. Hand to hand once a day for a baseline, and wrist only for all-day tracking.',
    src: 'diagram-current-paths.png',
  },
  {
    id: 'morning-check',
    kind: 'image',
    aspect: '4/3',
    label: 'Morning Check in use',
    where: 'How it works, Morning Check panel',
    width: 1600,
    shotNote:
      'Close-up: index finger and thumb of the right hand touching the two finger electrodes on the watch (or the prototype electrodes) worn on the left wrist. Plain background, daylight.',
    alt: '3D render of the watch from the front with both side buttons highlighted in blue and a blue arc between them showing current running hand to hand through the body.',
    caption: 'Touch both side buttons for about a minute: the current runs hand to hand for a daily baseline.',
    src: 'morning-check.png',
  },
  {
    id: 'all-day',
    kind: 'image',
    aspect: '4/3',
    label: 'All-day tracking in use',
    where: 'How it works, All-day tracking panel',
    width: 1600,
    shotNote:
      'Wrist with the prototype electrodes (or watch-form prototype) during light activity, e.g. tying a shoe or holding a bottle. Shows that it is worn, not held.',
    alt: '3D render of the back of the watch showing four electrodes in a line, with a blue current arc between the outer pair and a bracket showing the inner pair reading the voltage.',
    caption: 'Four electrodes on the back: the outer pair sends a tiny current and the inner pair reads the voltage.',
    src: 'all-day.png',
  },

  {
    id: 'diagram-system',
    kind: 'image',
    aspect: '16/9',
    label: 'Diagram: from signals to a drink alert',
    where: 'How it works, The model',
    width: 2000,
    shotNote: 'Flow diagram: four sensor chips feed the watch processor (baseline, clean, correct, estimate), which outputs a hydration score and drink alert.',
    alt: 'Flow diagram. Four sensor chips (MAX30001G, MAX30102, TMP117, LIS3DH) feed the watch processor, which sets a Morning Check baseline, removes moments of movement, corrects for skin temperature, sweat and exercise, and estimates the change in body water from your own baseline, then shows a hydration score and a drink alert.',
    caption: 'All of the processing runs on the watch\'s own processor, so the module needs no extra chip.',
    src: 'diagram-system.png',
  },
  // ── The model (CAD + prototype) ───────────────────────────────────────────
  {
    id: 'render-exploded',
    kind: 'image',
    aspect: '16/9',
    label: 'Render: labelled exploded watch',
    where: 'The model (large, first image)',
    width: 2400,
    shotNote: 'Our labelled exploded smartwatch render. Export at 2400 px wide on a light background so labels stay readable.',
    alt: 'Exploded 3D render of the smartwatch: cover glass, display, main board, battery and case in grey, and the HydraSense sensor board, spring contacts, seal and electrode caseback tinted blue, each labelled.',
    caption:
      'Exploded view with our module labelled. The model runs on the watch\'s own processor, so the module adds the bioimpedance chip and electrodes but no processor of its own.',
    src: 'render-exploded.png',
  },
  {
    id: 'render-module',
    kind: 'image',
    aspect: '4/3',
    label: 'Render: module detail',
    where: 'The model',
    width: 1600,
    shotNote: 'Our module detail render, 1600 px wide, light background.',
    alt: '3D render of the HydraSense sensor board with the MAX30001G, LIS3DH, clock crystal, protection parts and board connector labelled.',
    caption:
      'Module detail. The bioimpedance chip and electrodes are the core. Heart-rate, motion and temperature sensors can be shared with the watch, which keeps the added cost low.',
    src: 'render-module.png',
  },
  {
    id: 'render-cross-section',
    kind: 'image',
    aspect: '4/3',
    label: 'Render: cross-section',
    where: 'The model',
    width: 1600,
    shotNote: 'Our cross-section render, 1600 px wide. Make sure the back electrodes and skin side are visible.',
    alt: 'Side-view diagram of the watch on the wrist showing skin, fat, tendons and muscle, and bone, with bioimpedance current lines from the electrodes, green heart-rate light and the temperature contact labelled.',
    caption:
      'Cross-section. It shows how the back electrodes reach the skin. Steady skin contact matters more than anything else for a clean wrist reading.',
    src: 'render-cross-section.png',
  },
  {
    id: 'render-back',
    kind: 'image',
    aspect: '1/1',
    label: 'Render: back of the watch',
    where: 'The model',
    width: 1400,
    shotNote: 'Our back-of-watch render, square crop, electrodes centered.',
    alt: '3D render of the back of the watch with the four steel electrodes, two heart-rate windows and the temperature contact labelled.',
    caption: 'Back of the watch. Four steel electrodes take wrist readings all day, with no gel stickers.',
    src: 'render-back.png',
  },
  {
    id: 'render-finger-electrodes',
    kind: 'image',
    aspect: '1/1',
    label: 'Render: finger electrodes on the case',
    where: 'The model',
    width: 1400,
    shotNote: 'Crop from the CAD model showing the two finger electrodes on the watch case, square.',
    alt: '3D render of the side of the watch case showing a side button highlighted in blue as a finger electrode, next to the crown.',
    caption:
      'Two finger electrodes on the case. Touch them with the other hand and the current runs hand to hand, so the Morning Check needs no extra device.',
    src: 'render-finger-electrodes.png',
  },
  {
    id: 'prototype-breadboard',
    kind: 'image',
    aspect: '4/3',
    label: 'Photo: breadboard prototype',
    where: 'The model, prototype row',
    width: 1600,
    shotNote:
      'Top-down photo of the whole breadboard: MAX30001G kit, ESP32 Feather V2, MAX30102, TMP117, LIS3DH, Grove GSR. Even light, no glare, label tape on each board if you can.',
    alt: '',
    caption:
      'The real thing. MAX30001G bioimpedance kit, ESP32 Feather V2, and the heart-rate, temperature, motion and sweat sensors. Every number on this page came from this setup.',
    src: '',
  },
  {
    id: 'wiring-diagram',
    kind: 'image',
    aspect: '16/9',
    label: 'Breadboard wiring diagram',
    where: 'The model, prototype row',
    width: 2000,
    shotNote: 'Our breadboard wiring diagram (Fritzing or similar), exported at 2000 px wide on white.',
    alt: 'Block wiring diagram of the bench prototype: ESP32 Feather V2 wired to the LIS3DH, TMP117, MAX30102 and Grove GSR sensors, and the MAX30001G kit with red and black leads to gel electrodes on each wrist, both connected to a laptop on battery.',
    caption: 'Wiring diagram for the bench prototype, so anyone can rebuild our test setup.',
    src: 'wiring-diagram.png',
  },
  {
    id: 'drawing-assembly',
    kind: 'image',
    aspect: '420/297',
    label: 'Drawing sheet 1: assembly + BOM',
    where: 'The model, engineering drawings strip',
    width: 2400,
    shotNote: 'A3 sheet 1 (assembly + bill of materials). Export PNG at 2400 px wide for the thumbnail; put the PDF in public/media/ and set href.',
    alt: 'A3 engineering drawing: isometric exploded view of the watch with 19 numbered balloons and a parts list table.',
    caption: 'Sheet 1. Assembly and bill of materials.',
    src: 'drawing-assembly.png',
    href: '/media/drawing-assembly.pdf',
  },
  {
    id: 'drawing-dimensions',
    kind: 'image',
    aspect: '420/297',
    label: 'Drawing sheet 2: dimensions',
    where: 'The model, engineering drawings strip',
    width: 2400,
    shotNote: 'A3 sheet 2 (dimensions). PNG 2400 px wide + PDF in public/media/.',
    alt: 'A3 engineering drawing: top, side and skin-side views of the watch with dimensions, including 38 by 44 mm case, 12.6 mm stack, 22.8 mm and 11.2 mm electrode spacing, and the 30 by 18 mm sensor board.',
    caption: 'Sheet 2. Dimensions.',
    src: 'drawing-dimensions.png',
    href: '/media/drawing-dimensions.pdf',
  },
  {
    id: 'drawing-pcb',
    kind: 'image',
    aspect: '420/297',
    label: 'Drawing sheet 3: circuit-board assembly',
    where: 'The model, engineering drawings strip',
    width: 2400,
    shotNote: 'A3 sheet 3 (circuit-board assembly). PNG 2400 px wide + PDF in public/media/.',
    alt: 'A3 engineering drawing of the sensor board: top and bottom views with reference designators, a parts table, a 4-layer stack-up and the protection circuit on each electrode line.',
    caption: 'Sheet 3. Circuit-board assembly.',
    src: 'drawing-pcb.png',
    href: '/media/drawing-pcb.pdf',
  },

  // ── Testing ───────────────────────────────────────────────────────────────
  {
    id: 'test-electrodes',
    kind: 'image',
    aspect: '4/3',
    label: 'Photo: electrode placement',
    where: 'Testing & results',
    width: 1600,
    shotNote:
      'Two photos side by side or one composite: gel electrodes placed for the wrist-to-wrist test, and both on one wrist. Forearms only.',
    alt: '',
    caption: 'Electrode placement for the wrist-to-wrist and one-wrist tests.',
    src: '',
  },
  {
    id: 'study-chart',
    kind: 'chart',
    aspect: '16/9',
    label: 'Hydration study chart',
    where: 'Testing & results, study block',
    width: 1600,
    shotNote:
      'Drawn automatically once data/study.csv exists (columns: person, condition, weight_kg, bioz_ohm). Only set src if you want to use an exported image instead.',
    alt: '',
    caption: '',
    src: '',
  },

  // ── Safety ────────────────────────────────────────────────────────────────
  {
    id: 'safety-setup',
    kind: 'image',
    aspect: '4/3',
    label: 'Photo: supervised test session',
    where: 'Safety',
    width: 1600,
    shotNote:
      'The test table during a session: laptop visibly unplugged (no charger), prototype, scale, coach in frame from behind or at the edge. No student faces needed.',
    alt: '',
    caption: 'A test session. Laptop on battery, coach present.',
    src: '',
  },

  // ── Team ──────────────────────────────────────────────────────────────────
  {
    id: 'team-photo',
    kind: 'image',
    aspect: '16/9',
    label: 'Team photo',
    where: 'Team',
    width: 2000,
    shotNote: 'The team at the bench with the prototype, working (not posing in a row). Daylight. Check every parent is fine with it being public.',
    alt: '',
    caption: '',
    src: '',
  },
  { id: 'member-1', kind: 'image', aspect: '4/5', label: 'Member photo 1', where: 'Team, member card', width: 800, shotNote: 'Head-and-shoulders, plain wall, daylight, same framing for everyone. Or a hands-at-work photo if a teammate prefers not to show their face.', alt: 'Jacob, head and shoulders, in a dark jacket and white shirt against a plain light wall.', caption: '', src: 'member-jacob.jpg' },
  { id: 'member-2', kind: 'image', aspect: '4/5', label: 'Member photo 2', where: 'Team, member card', width: 800, shotNote: 'Same framing as member-1.', alt: '', caption: '', src: '' },
  { id: 'member-3', kind: 'image', aspect: '4/5', label: 'Member photo 3', where: 'Team, member card', width: 800, shotNote: 'Same framing as member-1.', alt: '', caption: '', src: '' },
  { id: 'member-4', kind: 'image', aspect: '4/5', label: 'Member photo 4', where: 'Team, member card', width: 800, shotNote: 'Same framing as member-1.', alt: '', caption: '', src: '' },
  { id: 'coach', kind: 'image', aspect: '4/5', label: 'Coach photo', where: 'Team, coach card', width: 800, shotNote: 'Same framing as the member photos.', alt: '', caption: '', src: '' },
];
