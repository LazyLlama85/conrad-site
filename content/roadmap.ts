/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ROADMAP: edit dates and status here. status: 'done' | 'now' | 'next'.
 *  `date` is free text so you can write "Nov 2026" or "Dec 7-20, 2026".
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type MilestoneStatus = 'done' | 'now' | 'next';

export interface Milestone {
  date: string;
  title: string;
  detail: string;
  status: MilestoneStatus;
}

export const roadmap: Milestone[] = [
  {
    date: '[DATE]',
    title: 'Lean Canvas',
    detail: 'Mapped customers, early adopters, channels and costs on one page.',
    status: 'done',
  },
  {
    date: '[DATE]',
    title: 'Wiring and resistor test',
    detail: 'Built the bench prototype. A 100 Ω resistor read about 100 Ω.',
    status: 'done',
  },
  {
    date: '[DATE]',
    title: 'First repeatability data',
    detail: 'Three wrist-to-wrist runs on one person, spread {{data.runSpread}} (highest minus lowest, over the mean). Fixed measurement routine.',
    status: 'done',
  },
  {
    date: 'Dec 7-20, 2026',
    title: 'Hydration study',
    detail: 'Body weight and bioimpedance before and after normal exercise and drinking water.',
    status: 'now',
  },
  {
    date: 'Jan 7, 2027',
    title: 'Conrad Innovation Stage submission',
    detail: 'Brief, video and this website.',
    status: 'next',
  },
  {
    date: '[DATE]',
    title: 'Model v1',
    detail: 'First model trained on study data, combining bioimpedance with temperature, heart rate, motion and sweat.',
    status: 'next',
  },
  {
    date: '[DATE]',
    title: 'Dry-electrode test',
    detail: 'Steel electrodes on dry skin compared with gel stickers on the same person.',
    status: 'next',
  },
  {
    date: '[DATE]',
    title: 'Watch-form prototype',
    detail: 'The module in a wrist-worn case, worn through a full training session.',
    status: 'next',
  },
];
