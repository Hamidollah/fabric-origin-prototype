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
   * Shown as "Give feedback" in the header. A placeholder page is fine
   * while building; replace it before anyone outside the team uses the
   * prototype.
   */
  feedbackUrl: 'https://forms.gle/REPLACE-WITH-YOUR-FORM',

  /**
   * localStorage key and schema version. Bumping the version discards
   * an older saved state instead of trying to migrate it - this is a
   * prototype with demo data, so a clean start is always correct.
   */
  stateStorageKey: 'foc-state',
  stateVersion: 4,

  /** How long an Undo stays available in a toast. */
  undoWindowMs: 6000,

  /** How long the simulated document reading takes, in ms. */
  aiReadingMs: 1500,

  /**
   * Which languages each persona can switch to (brief spec/06 §4). This
   * is a documented reduction against NFR01, which requires all three
   * languages everywhere in the real product: the label side is fully
   * specified in EN and DE, and the mobile side stays EN until the
   * Indonesian team supplies its Indonesian interface strings.
   */
  languagesByPersona: {
    label: ['en', 'de'],
    producer: ['en', 'id'],
    owner: ['en', 'id'],
    mill: ['en', 'id'],
    // The start page offers all three.
    none: ['en', 'de', 'id']
  },

  /**
   * The pseudo-locale for testing text expansion (NFR05). Only reachable
   * from the control panel, never from the normal language switch.
   */
  pseudoLocale: 'xx',
  pseudoLocaleStretch: 1.4,

  /** Working hours used in the reminder note (NFR08). */
  reminderHours: { from: '08:00', to: '20:00', zone: 'WIB' }
};
