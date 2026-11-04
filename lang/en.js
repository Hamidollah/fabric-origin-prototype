/*
 * lang/en.js
 *
 * English strings. This is the fallback language: if a key is missing
 * from lang/de.js or lang/id.js, this value is shown instead (see
 * js/i18n.js). English is the reference copy — keep it complete.
 */

window.FOC = window.FOC || {};
window.FOC.lang = window.FOC.lang || {};

FOC.lang.en = {
  app: {
    name: 'Fabric Origin Check & Learning Circles',
    shortName: 'Origin Check',
    tagline: 'Check whether a garment meets the CEPA rules of origin, and learn the rules together.',
    demoBanner: 'Prototype with demo data',
    demoDataNote: 'Demo data: all companies and people are fictional'
  },

  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia'
  },

  header: {
    viewingAs: 'Viewing as {{role}}',
    switchRole: 'Switch role',
    feedback: 'Give feedback'
  },

  role: {
    none: 'no role selected',
    label: 'Sourcing staff (German label)',
    producer: 'Merchandiser (Indonesian producer)',
    owner: 'Owner (Indonesian producer)',
    mill: 'Staff (fabric mill)'
  },

  start: {
    roleCardLabelTitle: 'German label',
    roleCardLabelDesc: 'Sourcing staff. Optimized for laptops.',
    roleCardProducerTitle: 'Indonesian producer',
    roleCardProducerDesc: 'Merchandiser. Optimized for phones.',
    roleCardOwnerTitle: 'Producer owner',
    roleCardOwnerDesc: 'Approves and shares evidence. Optimized for phones.',
    roleCardMillTitle: 'Fabric mill',
    roleCardMillDesc: 'Mill staff. Optimized for phones.',
    moderatorToggle: 'For test moderators',
    moderatorIntro: 'These shortcuts set a prepared state and jump straight to the matching screen.',
    task1: 'Start task 1',
    task1Desc: 'Label: create style KT-01 and request evidence',
    task2: 'Start task 2',
    task2Desc: 'Merchandiser: upload and confirm evidence',
    task3: 'Start task 3',
    task3Desc: 'Owner: approve or return a document',
    task4: 'Start task 4',
    task4Desc: 'Label: build the evidence pack',
    resetDemo: 'Reset demo',
    resetConfirmTitle: 'Reset the demo?',
    resetConfirmMessage: 'This clears every change you made and restores the original demo data on this device.',
    translationCheck: 'Translation check',
    translationCheckHeading: 'Translation check',
    translationCheckAllGood: '0 missing keys. All UI strings exist in this language.',
    translationCheckMissing: '{{count}} missing key(s) in {{lang}}, shown in English as a fallback:',
    memoryFallbackNotice: 'Your browser is blocking local storage, so changes will not be saved after you close this tab.'
  },

  nav: {
    dashboard: 'Dashboard',
    evidencePacks: 'Evidence packs',
    learn: 'Learn',
    circles: 'Circles',
    company: 'Company',
    tasks: 'Tasks',
    approvals: 'Approvals',
    styles: 'Styles',
    profile: 'Profile'
  },

  common: {
    cancel: 'Cancel',
    confirm: 'Confirm',
    undo: 'Undo',
    close: 'Close',
    back: 'Back',
    save: 'Save',
    loading: 'Loading…'
  },

  placeholder: {
    comingSoon: 'This screen is built in a later stage of the prototype.'
  }
};
