/*
 * data/mock-data.js
 *
 * All demo content lives here: company and people names, the KT-01
 * style, evidence checklists, learn cards, glossary terms, cases and
 * forum posts (spec section 7). Keeping it in one file means the team
 * can edit wording and numbers without touching any app logic.
 *
 * Placeholders the team must fill in are marked "[TO BE INSERTED BY THE
 * TEAM: ...]" and are listed again in README.md.
 *
 * This file is filled in during stages 2-4 of the build. Stage 1 only
 * provides the seed() hook so js/app.js has something to call.
 */

window.FOC = window.FOC || {};

FOC.mockData = {
  /** Writes the initial demo data into FOC.state, once, on first load. */
  seed: function () {
    // Populated in later stages (styles, requests, posts, learn content).
  }
};
