/*
 * js/config.js
 *
 * Editable settings for the prototype. Keep this the single place for
 * values the team needs to change without touching app logic.
 */

window.FOC = window.FOC || {};

FOC.config = {
  /**
   * [TO BE INSERTED BY THE TEAM: Google Forms link]
   * Shown as "Give feedback" in the menu and on each task's success screen.
   * A placeholder page is fine for the usability test; replace before
   * running it with real participants.
   */
  feedbackUrl: 'https://forms.gle/REPLACE-WITH-YOUR-FORM',

  /** localStorage key and schema version for the demo state (see js/state.js). */
  stateStorageKey: 'foc-demo-state',
  stateVersion: 1,

  /** Duration (ms) a toast's Undo action stays available. */
  undoWindowMs: 6000,

  /** Duty claim fee shown as information only (demo shipment, see data/mock-data.js). */
  dutyFeeRatePercent: 1,
  dutyFeeCapEur: 1500
};
