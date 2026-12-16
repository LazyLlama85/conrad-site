/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  REFERENCES: shown on /references and linked from superscript citations.
 *
 *  In the copy, cite with [^key], e.g. "…performance.[^sawka2015]"
 *  The number shown is `n`. Set `n` to match the Brief's reference list,
 *  so the website and the Brief use the same numbers.
 *
 *  `verify`: a note for us. While it is set, the reference shows it in draft
 *  mode (`npm run dev`, hidden on the public site) and is listed in TODO.md. Delete the line once checked.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface Reference {
  key: string;
  n: number;
  text: string;
  url?: string;
  verify?: string;
}

export const references: Reference[] = [
  {
    key: 'sawka2015',
    n: 1,
    text: 'Sawka, M. N., Cheuvront, S. N., & Kenefick, R. W. (2015). Hypohydration and human performance: Impact of environment and physiological mechanisms. Sports Medicine, 45(Suppl 1), S51-S60.',
    url: 'https://doi.org/10.1007/s40279-015-0395-7',
    verify: 'Check the exact page and the "about 2% of body weight" wording against the paper, and match the Brief\'s number.',
  },
  {
    key: 'max30001g',
    n: 2,
    text: 'Analog Devices. MAX30001G: Ultra-low-power, single-channel integrated biopotential (ECG, R-to-R) and bioimpedance (BioZ) AFE. Product page and data sheet.',
    url: 'https://www.analog.com/en/products/max30001g.html',
    verify: 'Open the link, confirm the title, and confirm the 8-96 µA BioZ current range in the data sheet table you cite.',
  },
  {
    key: 'samsungbia',
    n: 3,
    text: '[SOURCE: Samsung page or review describing Galaxy Watch body-composition (BIA) measurement as a spot check]',
    verify: 'Find and cite.',
  },
  {
    key: 'gatoradegx',
    n: 4,
    text: '[SOURCE: Gatorade Gx Sweat Patch product page, what it measures and its price]',
    verify: 'Find and cite.',
  },
  {
    key: 'aura',
    n: 5,
    text: '[SOURCE: Aura Strap product page, what it measures]',
    verify: 'Find and cite.',
  },
  {
    key: 'tritonx',
    n: 6,
    text: '[SOURCE: TritonX product page, what it measures]',
    verify: 'Find and cite.',
  },
  {
    key: 'urinecolor',
    n: 7,
    text: '[SOURCE: study on how well urine color tracks hydration]',
    verify: 'Find and cite, or remove the citation from the competition table.',
  },
  {
    key: 'labtest',
    n: 8,
    text: '[SOURCE: reference-standard hydration lab test, e.g. plasma osmolality, and what it costs]',
    verify: 'Find and cite.',
  },
  {
    key: 'olderadults',
    n: 9,
    text: '[SOURCE: study on thirst and hydration in older adults]',
    verify: 'Find and cite, or remove the claim.',
  },
  {
    key: 'market',
    n: 10,
    text: '[SOURCE: smartwatch shipments per year (analyst report)]',
    verify: 'Find and cite.',
  },
];
