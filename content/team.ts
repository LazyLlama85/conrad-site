/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TEAM: first names only. No school address, personal emails or personal
 *  social links (members are minors). `photo` is a media id from media.ts.
 *  Add or remove members by adding/removing entries.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface Member {
  firstName: string;
  role: string;
  built: string; // one line on what they built
  photo: string; // media id
}

export const members: Member[] = [
  { firstName: 'Jacob', role: 'Hardware & testing lead', built: 'Built the bench prototype, ran every test session and built our website and app screens.', photo: 'member-1' },
  { firstName: '[FIRST NAME]', role: '[ROLE: e.g. Data and model]', built: '[BUILT: one line, e.g. "Wrote the logging script and the steady-value averaging."]', photo: 'member-2' },
  { firstName: '[FIRST NAME]', role: '[ROLE: e.g. CAD and design]', built: '[BUILT: one line, e.g. "Modelled the watch, the module and the three drawing sheets."]', photo: 'member-3' },
  { firstName: '[FIRST NAME]', role: '[ROLE: e.g. Business and study lead]', built: '[BUILT: one line, e.g. "Built the Lean Canvas and ran the hydration study sign-ups."]', photo: 'member-4' },
];

/** Show the coach card on the Team page. Off for now; set to true to bring it back. */
export const showCoach = false;

export const coach = {
  name: '[COACH: name as they want it shown, e.g. "Ms. Lee"]',
  role: 'Coach',
  note: '[COACH NOTE: one line on how they support the team, e.g. supervises every test session]',
  photo: 'coach',
};
