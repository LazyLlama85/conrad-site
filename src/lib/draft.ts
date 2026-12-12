/**
 * Draft mode shows the team's building notes: yellow placeholder highlights,
 * shot notes in empty media frames, and "drop the CSV in data/" hints.
 *
 * On:  `npm run dev` (your own computer), or `npm run preview:draft`
 *      (a full build with notes, for screenshots and print checks).
 * Off: the normal `npm run build` that GitHub Pages runs. Judges get clean
 *      grey boxes and no instructions in the HTML at all.
 */
export const DRAFT: boolean = Boolean(import.meta.env?.DEV) || import.meta.env?.MODE === 'draft' || process.env.DRAFT === '1';
