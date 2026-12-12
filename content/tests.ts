/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TEST DATA MAP: which CSV in data/ is which test, plus the values we
 *  wrote down from our logs.
 *
 *  How numbers reach the page:
 *    • If the CSV exists in data/, the site computes the value from it
 *      (average of the last `averageLastS` seconds) and draws the chart.
 *    • If it doesn't, the site shows `loggedOhm` (the value from our notes)
 *      and a placeholder where the chart goes.
 *    • If both exist and differ by more than 2 %, the build prints a warning,
 *      so text and charts can never quietly disagree.
 *
 *  CSV format: lines starting with % are comments. Column 1 = time (s),
 *  column 4 = BioZ (Ω). Comma, tab or semicolon separated.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const tests = {
  columns: { time: 1, bioz: 4 }, // 1-based column numbers

  routine: { settleMin: 5, recordS: 60, averageLastS: 30 },

  instrument: 'MAX30001G evaluation kit (Analog Devices), 3M Red Dot gel electrodes',

  resistor: {
    file: 'Resistor_100.csv', // optional; add it if you have the log
    nominalOhm: 100,
    loggedOhm: 100,
  },

  /** Wrist-to-wrist, same person, same routine */
  runs: [
    { file: 'Mike_1.csv', label: 'Run 1', loggedOhm: 1051 },
    { file: 'Mike_2.csv', label: 'Run 2', loggedOhm: 1037 },
    { file: 'Mike_3.csv', label: 'Run 3', loggedOhm: 1036 },
  ],

  /** Both electrodes on one wrist */
  oneWrist: { file: 'Mike_One_Wrist.csv', label: 'One wrist', loggedOhm: 520 },

  /** Hydration study (Dec 7-20). Columns: person, condition, weight_kg, bioz_ohm.
   *  condition is "before" or "after" (any other label, e.g. "after_drink", also works). */
  study: { file: 'study.csv', baselineCondition: 'before' },
};
