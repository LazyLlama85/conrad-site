/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  COMPETITION TABLE: be fair. Every claim about another product needs a
 *  citation ([^key] from references.ts). Mark our own unproven cells honestly.
 *
 *  Each cell: { v: 'yes' | 'no' | 'partly' | 'unproven' | 'text', t: 'shown text' }
 *  `v` drives the small mark next to the text; the text is what judges read.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type CellMark = 'yes' | 'no' | 'partly' | 'unproven' | 'text';
export interface Cell {
  v: CellMark;
  t: string;
}
export interface CompetitorRow {
  name: string;
  ours?: boolean;
  continuous: Cell;
  noExtraDevice: Cell;
  cost: Cell;
  accuracy: Cell;
}

export const columns = {
  continuous: 'Continuous?',
  noExtraDevice: 'No extra device?',
  cost: 'Cost to user',
  accuracy: 'Accuracy status',
};

export const rows: CompetitorRow[] = [
  {
    name: 'Urine color chart',
    continuous: { v: 'no', t: 'Checked a few times a day, by eye.' },
    noExtraDevice: { v: 'yes', t: 'A printed chart.' },
    cost: { v: 'text', t: 'Free' },
    accuracy: { v: 'partly', t: 'Rough and subjective. Food and supplements change the color. [CHECK: confirm the source supports this][^urinecolor]' },
  },
  {
    name: 'Lab test',
    continuous: { v: 'no', t: 'One sample at one moment.' },
    noExtraDevice: { v: 'no', t: 'Needs a lab.' },
    cost: { v: 'text', t: '[COST: typical price, add source][^labtest]' },
    accuracy: { v: 'yes', t: 'The reference standard, but not something you can do at practice.' },
  },
  {
    name: 'Sweat patch (e.g. Gatorade Gx)',
    continuous: { v: 'partly', t: '[VERIFY: During one workout, single use.][^gatoradegx]' },
    noExtraDevice: { v: 'no', t: 'A patch plus a phone app.' },
    cost: { v: 'text', t: '[COST: price per patch, add source][^gatoradegx]' },
    accuracy: { v: 'partly', t: '[VERIFY: Estimates sweat loss and sodium, not body water directly.][^gatoradegx]' },
  },
  {
    name: 'Samsung Galaxy Watch BIA',
    continuous: { v: 'no', t: 'Spot checks you start by hand.[^samsungbia]' },
    noExtraDevice: { v: 'yes', t: 'If you already own the watch.' },
    cost: { v: 'text', t: 'Included with the watch' },
    accuracy: { v: 'partly', t: '[VERIFY: Built for body composition, not for tracking a hydration trend.][^samsungbia]' },
  },
  {
    name: '{{PRODUCT_NAME}} (us)',
    ours: true,
    continuous: { v: 'yes', t: 'By design. Wrist readings all day, checked against a daily baseline.' },
    noExtraDevice: { v: 'yes', t: 'Built into the watch.' },
    cost: { v: 'text', t: 'About $9 added hardware for the watch maker [VERIFY]. Retail price set by the watch maker.' },
    accuracy: { v: 'unproven', t: 'Bench data is repeatable. The hydration study is under way.' },
  },
];

/** Products we know of but haven't put in the table yet. */
export const alsoOnMarket: string[] = [
  'Smart water bottles track what you drink, not how much water your body has lost. [CHECK: name one smart bottle and add its source]',
  'Aura Strap: [DETAILS: what it measures and whether it is continuous][^aura]',
  'TritonX: [DETAILS: what it measures and whether it is continuous][^tritonx]',
];
