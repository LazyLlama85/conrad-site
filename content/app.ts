/**
 * "The HydraSense App": the nine smartwatch screens from our Stitch concept design.
 * Images live in public/assets/app/ (made by `npm run app-screens` from the Stitch export in design/).
 * Each needs a caption (shown under the screen) and alt text that says what is on it.
 */
export interface AppScreen {
  file: string;
  caption: string;
  alt: string;
}

export const app = {
  kicker: 'On your wrist',
  title: 'The {{PRODUCT_NAME}} App',
  lead: "What you'd see on your watch. {{PRODUCT_NAME}} turns its sensor readings into a simple hydration score and tells you when and how much to drink.",
  note: 'Concept design. Screens are non-functional mockups with sample values.',
  screens: [
    {
      file: '01-home.png',
      caption: 'Home: hydration at a glance',
      alt: 'Watch home screen: a ring shows estimated hydration at 92%, labelled Well hydrated, with Last drink 25 min ago underneath.',
    },
    {
      file: '02-hydration-detail.png',
      caption: 'Detail: the last six hours',
      alt: 'Hydration detail screen: estimated level 92% with a Well hydrated badge and a line chart of the last six hours up to now, marked Sample estimate, not medical advice.',
    },
    {
      file: '03-live-sensors.png',
      caption: 'Live sensors: the readings behind the score',
      alt: 'Live sensors screen with four tiles: bioimpedance 512 ohms, skin temperature 33.1 degrees Celsius, sweat level Moderate and heart rate 128 beats per minute.',
    },
    {
      file: '04-workout.png',
      caption: 'Workout: estimated fluid lost',
      alt: 'Workout screen: elapsed time 32:10, estimated hydration 85% and falling with a Drink soon tag, about 450 mL of fluid lost and a High sweat rate.',
    },
    {
      file: '05-drink-reminder.png',
      caption: 'Reminder: how much to drink',
      alt: 'Drink reminder screen: Time to drink, about 250 mL, because estimated hydration is 85% during the workout, with Done and Snooze 10 min buttons.',
    },
    {
      file: '06-low-hydration-warning.png',
      caption: 'Warning: hydration low',
      alt: "Dehydration warning on a dark red screen: Hydration low, 78%. Drink about 500 mL and rest. Estimated level, pause activity. An I'm OK button.",
    },
    {
      file: '07-daily-history.png',
      caption: 'History: your day so far',
      alt: 'Daily history screen: colored bars for estimated hydration at 8 am, 10 am, noon, 2 pm and 4 pm, and total intake of 1.8 L out of a 2.5 L goal, shown as 72%.',
    },
    {
      file: '08-log-drink.png',
      caption: 'Log a drink: one tap',
      alt: 'Log drink screen titled Add Water Intake, with buttons for 100 mL, 250 mL (highlighted), 500 mL and Custom.',
    },
    {
      file: '09-setup.png',
      caption: 'Setup: your weight before exercise',
      alt: 'Setup screen, step 2 of 3: Welcome to HydraSense, enter your weight before exercise, with a scroll picker set to 127.6 lb and a Next button.',
    },
  ] satisfies AppScreen[],
};
