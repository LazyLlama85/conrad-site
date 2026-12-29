/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ALL PAGE COPY. Edit text here; no layout code needed.
 *
 *  Little markup you can use inside any string:
 *    {{PRODUCT_NAME}} {{TEAM_NAME}} {{TAGLINE}}   names from site.config.ts
 *    {{data.run1}} {{data.runSpread}} …           numbers computed from data/ (see list below)
 *    [^sawka2015]                                 citation → superscript link to /references
 *    [KIND: text]                                 placeholder, listed in TODO.md. Public site:
 *                                                   [DRAFT: text] / [VERIFY: text] show the text plainly,
 *                                                   [VERIFY] and [CHECK: note] are hidden,
 *                                                   any other kind is a grey box ("Product name").
 *                                                   Yellow highlights + notes only in `npm run dev`.
 *    **bold**                                     bold
 *
 *  Data tokens: data.resistor, data.run1, data.run2, data.run3, data.runMean,
 *  data.runSpread, data.oneWrist, data.oneWristRuns, data.oneWristMean,
 *  data.oneWristSpread, data.oneWristCount, data.recordLength, data.source
 *
 *  Voice: "we", short sentences, concrete verbs, numbers with units.
 *  No em dashes. Banned words are checked by `npm run check`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const copy = {
  /** Top navigation: one page each, plus the button on the right. */
  nav: [
    { href: '/#app', label: 'App' },
    { href: 'technology/', label: 'Technology' },
    { href: 'validation/', label: 'Validation' },
    { href: 'business/', label: 'Business' },
    { href: 'team/', label: 'Team' },
  ],
  navCta: { href: 'team/#contact', label: 'Get in touch' },
  footerBlurb: 'A hydration sensor for smartwatches that warns you before your body water runs low.',

  /** Title block at the top of each inner page. */
  pages: {
    technology: { title: 'The technology', lead: 'How {{PRODUCT_NAME}} measures body water, and what is inside the module.' },
    validation: { title: 'Validation', lead: 'What our bench tests show so far, how we keep testing on people safe, and what we have not proven yet.' },
    business: { title: 'Business', lead: 'Who needs {{PRODUCT_NAME}} first, what already exists, and how we reach people through the companies that make watches.' },
    team: { title: 'Our team', lead: 'Who we are, why we started, and where the project goes next.' },
  },

  // ── HOME (Brief: Elevator Pitch) ──────────────────────────────────────────
  home: {
    introTitle: 'What is {{PRODUCT_NAME}}?',
    intro:
      '{{PRODUCT_NAME}} is a hydration sensor built to fit inside a smartwatch. It sends a tiny, safe current through the body and measures how easily it flows. Water carries current, so as you lose water the reading rises. The watch compares every reading with your own baseline and warns you early, while there is still time to drink.',
    pillars: [
      { title: 'Measure', text: 'A one-minute Morning Check, hand to hand, sets your baseline. Four electrodes on the back of the watch keep reading all day.' },
      { title: 'Correct', text: 'Skin temperature, heart rate, motion and sweat sensors filter out the things that fool a reading, like warm skin or movement.' },
      { title: 'Warn', text: 'The watch is designed to alert you at about [VERIFY: 1.5%] drift from your own normal, so you can drink before it costs you.' },
    ],
    factsTitle: 'At a glance',
    facts: [
      'Fits inside a smartwatch as one module, with no extra processor',
      'Test current starts at 8 µA and never goes above 96 µA',
      'Bench prototype repeats within {{data.runSpread}} across three runs on the same person',
      'About $9 of added hardware on a watch that already has heart-rate, motion and temperature sensors [VERIFY]',
      'Hydration study with real participants under way, Dec 7-20, 2026',
    ],
    // The small bar chart beside "At a glance": the three wrist-to-wrist runs, from the same CSVs as the Validation page.
    chartTitle: 'Same person, three runs',
    chartNote: 'The steady reading of each run, measured from 0 Ω. Highest and lowest are {{data.runSpread}} apart.',
    chartLink: 'See all our test data',
    exploreTitle: 'Explore {{PRODUCT_NAME}}',
    explore: [
      { href: 'technology/', label: 'Technology', text: 'Two ways of measuring, six sensors, and the model that ties them together.' },
      { href: 'validation/', label: 'Validation', text: 'Our bench data, every chart drawn from the raw logs, and the limits we have not solved yet.' },
      { href: 'business/', label: 'Business', text: 'Who needs it first, how it compares with what exists, and how we license it.' },
      { href: 'team/', label: 'Team', text: 'The people behind {{PRODUCT_NAME}}, our mission, and our roadmap.' },
    ],
    ctaTitle: 'Talk to the team',
    ctaText: 'Questions about the sensor, the data or a pilot are welcome.',
    ctaButton: 'Get in touch',
  },

  // ── HERO (Brief: Elevator Pitch) ──────────────────────────────────────────
  hero: {
    explain: [
      '{{PRODUCT_NAME}} is a small sensor module for smartwatches. It reads how easily a tiny, safe current passes through your body, compares that with your own normal, and warns you when your body water starts to drop.',
    ],
    eyebrow: 'Hydration sensing for smartwatches',
    /** This part of the tagline is shown in the accent color, if the tagline contains it. */
    accent: 'before you feel it.',
    status: 'Prototype stage. Bench tests done, hydration study under way (Dec 7-20, 2026).',
    ctaVideo: 'Watch the video',
    ctaData: 'See our test data',
  },

  // ── TECHNOLOGY PAGE: spec cards at the top ───────────────────────────────
  techSpecs: {
    title: 'Prototype at a glance',
    note: 'Bench data so far.',
    specs: [
      { label: 'Sensing', value: 'Bioimpedance', note: 'Hand to hand once a day, and at the wrist all day' },
      { label: 'Test current[^max30001g]', value: '8 to 96 µA', note: 'Starts at 8 µA and never goes above 96 µA' },
      { label: 'Accuracy check', value: '{{data.resistor}}', note: 'Reading on a 100 Ω reference resistor' },
      { label: 'Run-to-run spread', value: '{{data.runSpread}}', note: 'Three wrist-to-wrist runs, same person' },
      { label: 'Context sensors', value: '4', note: 'Skin temperature, heart rate, motion and sweat' },
      { label: 'Added processor', value: 'None', note: 'The model runs on the watch\'s own processor' },
    ],
  },

  // ── VIDEO ─────────────────────────────────────────────────────────────────
  video: {
    kicker: 'Innovation Video',
    title: 'The short version, from the people who built it',
    lead: 'What we built, why, and what our first data shows.',
    /** Added to the lead only once site.config.ts has a video link. */
    captionsNote: 'Captions are on.',
  },

  // ── PROBLEM (Brief: Opportunity) ──────────────────────────────────────────
  problem: {
    kicker: 'Opportunity',
    title: 'Dehydration starts before you notice it',
    story: [
      '[STORY: a teammate, athlete or coach who got dehydrated without noticing. 80-120 words, first name only, with their permission. Where were they, what were they doing, what did they notice first, and how late was that?]',
    ],
    storyByline: '[STORY BYLINE: e.g. "Told by Sam, cross-country, shared with permission"]',
    factsTitle: 'What the research says',
    facts: [
      {
        figure: '≈2%',
        text: 'Losing about 2% of body weight in water can hurt focus and physical performance.[^sawka2015]',
      },
      {
        figure: '',
        text: 'People usually notice only once symptoms show up. By then the water is already gone.[^sawka2015]',
      },
      {
        figure: '[NUMBER]',
        text: '[FACT: one number that shows how common this is for our customers, e.g. the share of athletes who start training already dehydrated. Add source.]',
      },
    ],
    gapCta: 'See how it works',
    gap: 'The tools people use today are either easy and rough, like a urine color chart, or accurate and out of reach, like a lab test. We want an early warning on a device people already wear.',
  },

  // ── HOW IT WORKS (Brief: Key Metrics, technology) ─────────────────────────
  how: {
    kicker: 'How it works',
    title: 'Water carries current. We measure how easily it flows.',
    simple:
      'Water conducts electricity, so the more water your body holds, the more easily a tiny current passes through it. When you lose water, the resistance goes up, and we see it.',
    modes: [
      {
        id: 'morning',
        name: 'Morning Check',
        meta: 'Once a day · about 1 minute',
        media: 'morning-check',
        text: 'Touch the two finger electrodes on the watch with your other hand and hold for about a minute. The current runs from hand to hand across your body. That reading becomes your baseline for the day.',
      },
      {
        id: 'allday',
        name: 'All-day tracking',
        meta: 'Continuous · while you wear it',
        media: 'all-day',
        text: 'Four steel electrodes on the back of the watch measure wrist bioimpedance all day. Skin temperature, heart rate, motion and sweat sensors correct for things that fool the reading, like warm skin or movement.',
      },
    ],
    model: {
      title: 'The model',
      text: 'A simple model combines these signals and estimates how much your body water has changed from your own baseline, not from a population average. It alerts at about [VERIFY: 1.5%] drift. It runs on the watch\'s own processor, so no extra processor is needed. The module does add real parts: the bioimpedance chip (MAX30001G) and the electrodes. The heart-rate, motion and temperature sensors can be shared with the ones a watch already has.',
    },
    sensorsTitle: 'The sensors and why each one is there',
    sensorColumns: ['Sensor', 'What it measures', 'Why we need it', 'In our prototype'],
    sensors: [
      ['Bioimpedance front end', 'How easily a tiny current passes through the body (Ω)', 'The main signal. Less water, higher reading.', 'MAX30001G kit (Analog Devices)[^max30001g]'],
      ['Finger electrodes (2)', 'Hand-to-hand bioimpedance', 'A daily baseline for the whole upper body', '3M Red Dot gel electrodes'],
      ['Back electrodes (4)', 'Wrist bioimpedance, all day', 'Continuous tracking without stickers', '3M Red Dot gel electrodes (steel in the watch design)'],
      ['Skin temperature', 'Skin temperature (°C)', 'Warm skin changes the reading on its own', 'TMP117'],
      ['Heart rate', 'Pulse (beats per minute)', 'Tells exercise from rest, so the model knows the context', 'MAX30102'],
      ['Motion', 'Movement (g)', 'Movement shifts the electrodes. We flag those moments.', 'LIS3DH'],
      ['Sweat (GSR)', 'Skin conductance', 'Sweat on the skin lowers resistance without any change in body water', 'Grove GSR sensor'],
      ['Processor', 'Runs the model', 'No extra processor needed on a real watch', 'ESP32 Feather V2 (watch processor in the product)'],
    ],
    ipTitle: 'What is new, and how we protect it',
    ip: [
      { label: 'What is new', text: 'Pairing a hand-to-hand daily baseline with continuous wrist readings, corrected by four context sensors and judged against the wearer\'s own normal.' },
      { label: 'What is ours', text: '[IP: what exactly is proprietary. The electrode layout? The correction model? The calibration routine?]' },
      { label: 'How it is protected', text: '[IP: e.g. "Provisional patent not filed yet. We keep the model weights and calibration data private." Be exact.]' },
    ],
  },

  // ── THE MODEL (required: model of the innovation) ─────────────────────────
  model: {
    kicker: 'The model',
    title: 'What it looks like inside a watch',
    lead: 'Our CAD renders, then the real prototype on our bench. Each caption says what that part does for the person wearing it.',
    footprint: 'Module footprint: [SIZE: in mm from drawing sheet 2, e.g. "30 × 18 mm"]',
    gallery: ['render-exploded', 'render-module', 'render-cross-section', 'render-back', 'render-finger-electrodes'],
    prototypeTitle: 'The bench prototype',
    prototype: ['prototype-breadboard', 'wiring-diagram'],
    drawingsTitle: 'Engineering drawings',
    drawingsNote: 'Three A3 sheets. Click a sheet to open it full size.',
    drawings: ['drawing-assembly', 'drawing-dimensions', 'drawing-pcb'],
  },

  // ── TESTING & RESULTS (Brief: Validation / Progress) ──────────────────────
  results: {
    kicker: 'Validation',
    title: 'What we have measured so far',
    lead: 'Every number here comes from our own logs. The charts are drawn from the raw CSV files, and the numbers in the text come from the same code, so they cannot disagree.',
    routine:
      'Our routine: put the electrodes on, wait 5 minutes, record for {{data.recordLength}}, and average the last 30 seconds. Readings drift in the first minutes while the electrode gel soaks into the skin, so we never use them.',
    readouts: [
      { label: 'Accuracy check', value: '{{data.resistor}}', text: 'A 100 Ω reference resistor read {{data.resistor}}. The kit measures what it should.' },
      { label: 'Repeatability', value: '{{data.runSpread}}', text: 'Wrist to wrist, same person, 3 runs: {{data.run1}}, {{data.run2}} and {{data.run3}}. That is the spread between highest and lowest.' },
      { label: 'One wrist', value: '{{data.oneWristMean}}', text: 'Both electrodes on one wrist, same person, {{data.oneWristCount}} runs: {{data.oneWristRuns}}, a spread of {{data.oneWristSpread}}. The value above is their mean.' },
    ],
    chartRuns: {
      title: 'Three wrist-to-wrist runs, same person',
      note: 'Shaded: the last 30 s of each run, which we average.',
    },
    chartCompare: {
      title: 'Wrist to wrist vs one wrist',
      note: 'The shorter path through one wrist reads about half the resistance.',
    },
    chartSteady: {
      title: 'Steady value of each run',
      note: 'Average of the last 30 s. Line: mean of the three runs.',
    },
    study: {
      title: 'Hydration study (Dec 7-20, 2026)',
      method:
        'We weigh people and take a reading before and after normal exercise, and after drinking water. Body weight change is our reference for water lost. Nobody restricts water or fasts.',
      result: '[RESULT: 2-3 sentences once the study is done. How many people, average weight change, average reading change, and did the reading follow weight? Say it plainly even if it did not.]',
      chartTitle: 'Change in reading vs change in body weight',
    },
    limitsTitle: 'What we have not proven yet',
    limits: [
      {
        issue: 'The signal is small. Losing 1-2% of body water should move the reading by only a few percent. That is about the size of our run-to-run spread today ({{data.runSpread}}).',
        next: 'The study measures the real shift, and we compare it with our noise. Averaging the daily Morning Check also cuts the noise.',
      },
      {
        issue: 'Wrist-only readings are dominated by skin contact.',
        next: 'We use the hand-to-hand Morning Check as the baseline and treat the wrist as a change signal, corrected by the sweat and temperature sensors.',
      },
      {
        issue: 'Steel electrodes on dry skin behave differently from gel stickers. All our data so far uses gel.',
        next: 'Dry-electrode test on the watch-form prototype.',
      },
      {
        issue: 'Our repeatability runs come from one person.',
        next: 'The study adds more people: [NUMBER: participants].',
      },
      {
        issue: 'The model is not trained yet. The 1.5% alert level is a target, not a result.',
        next: 'Model v1, trained on study data, after Dec 20.',
      },
    ],
  },

  // ── SAFETY ────────────────────────────────────────────────────────────────
  safety: {
    kicker: 'Safety',
    title: 'Small currents, supervised tests',
    lead: 'We treat testing on people as the serious part of this project. These rules apply to every session.',
    rules: [
      { k: 'Current', v: 'Starts at 8 µA and never goes above 96 µA, the range of the bioimpedance chip.[^max30001g]' },
      { k: 'Power', v: 'The laptop that powers the kit runs on battery during every test. It is never plugged into the wall while someone is connected.' },
      { k: 'Supervision', v: 'Our coach is present at every session.' },
      { k: 'Consent', v: 'Every participant has parental consent.' },
      { k: 'No stress tests', v: 'Nobody restricts water or fasts. People exercise as normal and drink when they want.' },
    ],
  },

  // ── MARKET (Brief: Market) ────────────────────────────────────────────────
  market: {
    kicker: 'Market',
    title: 'Who needs it first',
    customers: [
      { name: 'Athletes', need: 'They lose water fast in training and need to know before their performance drops.' },
      { name: 'Outdoor workers', need: 'Long shifts in the heat, with no time to stop and check how they are doing.' },
      { name: 'Older adults', need: 'Thirst can be a weaker signal with age, so a quiet early warning helps them and the people who care for them. [CHECK: confirm the source supports this][^olderadults]' },
    ],
    earlyTitle: 'Early adopters',
    early:
      'Endurance athletes and their coaches. They already wear watches, already track their training, and feel the cost of dehydration in their results. [CHECK: matches our Lean Canvas]',
    sizeTitle: 'How big it is',
    size: [
      { k: 'Smartwatches shipped per year', v: '[NUMBER: units per year, add source][^market]' },
      { k: 'Watches that already have heart-rate, motion and temperature sensors', v: '[NUMBER: share or units, add source]' },
      { k: 'Our first segment: endurance athletes', v: '[NUMBER: people in our first region, add source]' },
    ],
  },

  // ── COMPETITION (Brief: Competition) ──────────────────────────────────────
  competition: {
    kicker: 'Competition',
    title: 'What exists today, and where we fit',
    lead: 'We compared what people use now on the four things that matter for an early warning.',
    alsoTitle: 'Also on the market',
    difference:
      '**Our difference:** continuous readings on a watch people already wear, judged against their own baseline. **Our weakness:** accuracy is not proven yet. The study is how we find out.',
  },

  // ── BUSINESS (Brief: Go-To-Market, Business Model, Fundraising) ───────────
  business: {
    kicker: 'Business model',
    title: 'We license it to the people who make watches',
    model:
      'We do not plan to make watches. We license the sensor design and the algorithm to companies that do. They build it into their next model and pay us per watch shipped. [CHECK: per-unit royalty or one-time license]',
    costTitle: 'What the module costs',
    costs: [
      { k: 'Concept module, 1,000-5,000 units at distributor prices', v: 'about $25 [VERIFY]' },
      { k: 'Added cost on a watch that already has heart-rate, motion and temperature sensors (mainly the bioimpedance chip and electrodes)', v: 'about $9 [VERIFY]' },
      { k: 'Full bill of materials', v: 'Drawing sheet 1' },
    ],
    gtmTitle: 'Go-to-market',
    gtm: [
      { step: 'Prove it', text: 'Finish the hydration study and train model v1. Publish what we find, including what did not work.' },
      { step: 'Pilot', text: 'Put the prototype on endurance athletes and their coaches for a season. Pilot partner: [PILOT: e.g. a school athletics program].' },
      { step: 'Approach', text: 'Take the pilot data to the health-sensor teams at watch makers. [CHECK: which companies, and how we reach them]' },
      { step: 'License', text: 'Sign a first license for one watch model.' },
    ],
    fundingTitle: 'What funding is for',
    funding: [
      { k: 'Watch-form prototype with steel electrodes', v: '[AMOUNT]' },
      { k: 'Larger hydration study (more people, more sessions)', v: '[AMOUNT]' },
      { k: 'Patent filing', v: '[AMOUNT]' },
      { k: 'Parts and test supplies', v: '[AMOUNT]' },
    ],
    fundingTotal: { k: 'Total we are raising', v: '[AMOUNT: total]' },
  },

  // ── TEAM ──────────────────────────────────────────────────────────────────
  team: {
    kicker: 'Team',
    title: 'The people behind {{PRODUCT_NAME}}',
    story: [
      '[STORY: how the team formed and why this problem, 60-100 words. A real moment beats a summary.]',
    ],
    mvv: [
      { k: 'Mission', v: '[DRAFT: Give people an early, honest warning that they are drying out, on a device they already wear.]' },
      { k: 'Vision', v: '[DRAFT: Hydration becomes something your watch handles quietly, like counting steps, for everyone from athletes to grandparents.]' },
      { k: 'Values', v: '[DRAFT: Show the data. Say what we have not proven. Test safely. Build for real people.]' },
    ],
    contactLabel: 'Contact the team',
  },

  // ── ROADMAP ───────────────────────────────────────────────────────────────
  roadmap: {
    kicker: 'Roadmap',
    title: 'Where we are, and what comes next',
  },

  // ── REFERENCES PAGE ───────────────────────────────────────────────────────
  referencesPage: {
    title: 'References',
    lead: 'Numbered to match our Innovation Brief. Superscript numbers on the main page link here.',
  },
};
