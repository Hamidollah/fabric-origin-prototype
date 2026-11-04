/*
 * lang/de.js
 *
 * DRAFT, needs review by a native speaker.
 *
 * German strings, formal address ("Sie"), per spec section 7. Missing
 * keys here automatically fall back to English (see js/i18n.js) and are
 * listed by the start screen's "Translation check".
 */

window.FOC = window.FOC || {};
window.FOC.lang = window.FOC.lang || {};

FOC.lang.de = {
  app: {
    name: 'Fabric Origin Check & Learning Circles',
    shortName: 'Origin Check',
    tagline: 'Prüfen Sie, ob ein Kleidungsstück die CEPA-Ursprungsregeln erfüllt, und lernen Sie die Regeln gemeinsam.',
    demoBanner: 'Prototyp mit Demodaten',
    demoDataNote: 'Demodaten: Alle Firmen und Personen sind frei erfunden'
  },

  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia'
  },

  header: {
    viewingAs: 'Ansicht als {{role}}',
    switchRole: 'Rolle wechseln',
    feedback: 'Feedback geben'
  },

  role: {
    none: 'keine Rolle ausgewählt',
    label: 'Sourcing-Mitarbeiter(in) (deutsches Label)',
    producer: 'Merchandiser(in) (indonesischer Hersteller)',
    owner: 'Inhaber(in) (indonesischer Hersteller)',
    mill: 'Mitarbeiter(in) (Weberei/Strickerei)'
  },

  start: {
    roleCardLabelTitle: 'Deutsches Label',
    roleCardLabelDesc: 'Sourcing-Mitarbeiter(in). Optimiert für Laptops.',
    roleCardProducerTitle: 'Indonesischer Hersteller',
    roleCardProducerDesc: 'Merchandiser(in). Optimiert für Smartphones.',
    roleCardOwnerTitle: 'Inhaber(in) des Herstellers',
    roleCardOwnerDesc: 'Genehmigt und teilt Nachweise. Optimiert für Smartphones.',
    roleCardMillTitle: 'Stoffhersteller (Mill)',
    roleCardMillDesc: 'Mitarbeiter(in) der Mill. Optimiert für Smartphones.',
    moderatorToggle: 'Für Testmoderatoren',
    moderatorIntro: 'Diese Verknüpfungen setzen einen vorbereiteten Zustand und öffnen direkt den passenden Bildschirm.',
    task1: 'Aufgabe 1 starten',
    task1Desc: 'Label: Style KT-01 anlegen und Nachweise anfordern',
    task2: 'Aufgabe 2 starten',
    task2Desc: 'Merchandiser(in): Nachweise hochladen und bestätigen',
    task3: 'Aufgabe 3 starten',
    task3Desc: 'Inhaber(in): Dokument genehmigen oder zurückgeben',
    task4: 'Aufgabe 4 starten',
    task4Desc: 'Label: Evidence-Paket erstellen',
    resetDemo: 'Demo zurücksetzen',
    resetConfirmTitle: 'Demo zurücksetzen?',
    resetConfirmMessage: 'Dadurch werden alle Änderungen gelöscht und die ursprünglichen Demodaten auf diesem Gerät wiederhergestellt.',
    translationCheck: 'Übersetzungsprüfung',
    translationCheckHeading: 'Übersetzungsprüfung',
    translationCheckAllGood: '0 fehlende Schlüssel. Alle Texte liegen in dieser Sprache vor.',
    translationCheckMissing: '{{count}} fehlende(r) Schlüssel in {{lang}}, hier auf Englisch angezeigt:',
    memoryFallbackNotice: 'Ihr Browser blockiert den lokalen Speicher. Änderungen werden nach dem Schließen dieses Tabs nicht gespeichert.'
  },

  nav: {
    dashboard: 'Dashboard',
    evidencePacks: 'Evidence-Pakete',
    learn: 'Lernen',
    circles: 'Circles',
    company: 'Unternehmen',
    tasks: 'Aufgaben',
    approvals: 'Genehmigungen',
    styles: 'Styles',
    profile: 'Profil'
  },

  common: {
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    undo: 'Rückgängig',
    close: 'Schließen',
    back: 'Zurück',
    save: 'Speichern',
    loading: 'Wird geladen…'
  },

  placeholder: {
    comingSoon: 'Dieser Bildschirm wird in einer späteren Stufe des Prototyps gebaut.'
  }
};
