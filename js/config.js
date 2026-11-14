/*
 * js/config.js
 *
 * Settings the team may need to change without touching app logic.
 * Keep this the only place for them.
 */

window.FOC = window.FOC || {};

FOC.config = {
  /** Version of the team brief (07_Prototype) this build follows. */
  specVersion: '1.4',

  /**
   * [TO BE INSERTED BY THE TEAM: feedback form link]
   * Shown as "Give feedback" at the end of a flow - but only once a
   * real link is entered here. While the placeholder below is in
   * place the link stays hidden, so no tester lands on a dead page.
   */
  feedbackUrl: 'https://forms.gle/REPLACE-WITH-YOUR-FORM',

  /**
   * localStorage key and schema version. Bumping the version discards
   * an older saved state instead of trying to migrate it - this is a
   * prototype with demo data, so a clean start is always correct.
   */
  stateStorageKey: 'foc-state',
  stateVersion: 6,

  /** How long an Undo stays available in a toast. */
  undoWindowMs: 6000,

  /** How long the simulated document reading takes, in ms. */
  aiReadingMs: 1200,

  /**
   * How long the simulated fabric mill takes to answer a request, in
   * ms. The mill is a third company and has no account in the
   * prototype, so its answer is played automatically.
   */
  millReplyMs: 3500,

  /**
   * The pseudo-locale for testing text expansion (NFR05). Only reachable
   * through the address bar (?lang=xx), never from the language menu.
   */
  pseudoLocale: 'xx',
  pseudoLocaleStretch: 1.4,

  /** Working hours used in the reminder note (NFR08). */
  reminderHours: { from: '08:00', to: '20:00', zone: 'WIB' }
};
