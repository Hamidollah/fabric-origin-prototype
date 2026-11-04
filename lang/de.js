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
    loading: 'Wird geladen…',
    selectOption: 'Auswählen…'
  },

  placeholder: {
    comingSoon: 'Dieser Bildschirm wird in einer späteren Stufe des Prototyps gebaut.'
  },

  dashboard: {
    colStyle: 'Style',
    colProducer: 'Hersteller',
    colRuleResult: 'Regel-Ergebnis',
    colDocStatus: 'Dokumente',
    colDeadline: 'Nächste Frist',
    newStyle: 'Neuer Style',
    empty: 'Noch keine Styles. Legen Sie Ihren ersten Style an.',
    noDeadline: 'Noch nicht angefordert'
  },

  newStyle: {
    title: 'Neuer Style',
    sectionIdentity: 'Style',
    styleId: 'Style-Nummer',
    styleName: 'Style-Name',
    styleNamePlaceholder: 'z. B. Basic-Strick-T-Shirt',
    sectionGarment: 'Kleidungsstück',
    garmentType: 'Art des Kleidungsstücks',
    hsHeading: 'HS-Position',
    hsHint: 'Vorschlag für diese Art: {{code}}. Sie können ihn ändern.',
    sectionMaterials: 'Material',
    materials: 'Material',
    materialsPlaceholder: 'z. B. 100 % Baumwolle Single Jersey, 180 g/m²',
    plannedOrderQty: 'Geplante Bestellmenge',
    sectionProduction: 'Produktionsschritte',
    stepFabric: 'Stoffherstellung (gestrickt oder gewebt)',
    stepCutSew: 'Konfektion (Zuschnitt und Naht)',
    country: 'Land',
    region: 'Region',
    regionPlaceholder: 'z. B. West-Java',
    sectionProducer: 'Hersteller',
    producerHint: 'In dieser Demo ist nur ein Hersteller hinterlegt.',
    submit: 'Style anlegen',
    errorRequired: 'Bitte füllen Sie dieses Feld aus.',
    errorQty: 'Geben Sie mindestens 1 ein.',
    errorDuplicateId: 'Ein Style mit dieser Nummer existiert bereits.',
    createdToast: 'Style {{id}} angelegt.'
  },

  garmentType: {
    knitTshirt: 'T-Shirt, gestrickt',
    knitPolo: 'Polo-Shirt, gestrickt',
    wovenShirt: 'Hemd, gewebt',
    wovenDress: 'Kleid, gewebt'
  },

  country: {
    indonesia: 'Indonesien',
    eu: 'Europäische Union',
    other: 'Anderes Land'
  },

  productionStep: {
    knitting: 'Stricken',
    weaving: 'Weben',
    cuttingSewing: 'Zuschnitt und Naht'
  },

  styleFile: {
    overview: 'Übersicht',
    productionSteps: 'Produktionsschritte:',
    ruleSelfCheck: 'Regel-Selbstprüfung',
    evidenceChecklist: 'Nachweis-Checkliste',
    history: 'Verlauf',
    notFound: 'Dieser Style wurde nicht gefunden.',
    requestEvidence: 'Nachweise anfordern',
    createEvidencePack: 'Evidence-Paket erstellen',
    learnMore: 'Mehr zu dieser Regel erfahren'
  },

  rule: {
    result: {
      meets: 'Erfüllt die Regel',
      unclear: 'Unklar',
      fail: 'Erfüllt die Regel nicht'
    },
    reason: {
      unclear: 'Unklar, weil {{missing}}.',
      missingBoth: 'der Strickort und der Ort von Zuschnitt und Naht noch nicht durch Nachweise bestätigt sind',
      missingFabric: 'der Strickort noch nicht durch Nachweise bestätigt ist',
      missingCutSew: 'der Ort von Zuschnitt und Naht noch nicht durch Nachweise bestätigt ist',
      meets: 'Erfüllt die Regel, weil der Stoff in {{fabricCountry}} hergestellt und das Kleidungsstück in {{cutSewCountry}} zugeschnitten und genäht wird.',
      fail: 'Erfüllt die Regel nicht, weil {{step}} in {{country}} stattfindet, außerhalb Indonesiens und der EU.'
    },
    selfCheckNote: 'Selbstprüfung, keine Rechtsentscheidung',
    seeAlternatives: 'Alternativen ansehen'
  },

  docStatus: {
    complete: 'Vollständig',
    partial: '{{confirmed}} von {{total}} vollständig',
    itemComplete: 'Bestätigt',
    itemNeeded: 'Dokument noch benötigt'
  },

  evidence: {
    productionRecord: 'Produktionsnachweis',
    fabricInvoice: 'Stoffrechnung',
    millStatement: 'Erklärung der Mill',
    responsible: 'Zuständig',
    dueOn: 'fällig am {{date}}'
  },

  visibility: {
    labelAndBroker: 'Auch das Label und sein Zollagent',
    producerExporterOnly: 'Nur Hersteller und Exporteur (das Label sieht nur den Status)'
  },

  requestEvidence: {
    title: 'Nachweise anfordern',
    dueDate: 'Fälligkeitsdatum',
    message: 'Nachricht an den Hersteller',
    messageTemplate: 'Liebes Team von {{producer}}, zur Vervollständigung der Ursprungsprüfung für diesen Style bitten wir Sie um die unten aufgeführten Nachweise. Vielen Dank für Ihre Unterstützung.',
    responsibleCompany: 'Zuständiges Unternehmen',
    send: 'Anfrage senden',
    sentToast: 'Nachweise angefordert.'
  },

  evidencePack: {
    title: 'Evidence-Paket',
    dutyClaimCheckbox: 'Ich entscheide, diese Nachweise für eine Zollpräferenz zu nutzen. Die Selbstprüfung ist keine Rechtsentscheidung.',
    feeInfo: 'Nur zur Information: Gebühr 1 % des Rechnungswerts, höchstens 1.500 € (hier {{fee}}).',
    printButton: 'Drucken oder als PDF speichern',
    copyLinkButton: 'Freigabelink kopieren (Demo)',
    coverPage: 'Deckblatt',
    invoiceValue: 'Rechnungswert',
    index: 'Inhaltsverzeichnis',
    includedDocuments: 'Enthaltene Dokumente',
    noneIncluded: 'Für diese Sendung sind dem Label keine Dokumente freigegeben.',
    restrictedDocuments: 'Eingeschränkte Dokumente',
    heldByExporter: 'Beim Exporteur hinterlegt',
    noneRestricted: 'Keine',
    noneEligible: 'Noch kein Evidence-Paket verfügbar. Ein Style muss die Regel erfüllen und vollständige Dokumente haben.',
    notEligible: 'Dieses Evidence-Paket ist verfügbar, sobald die Regel-Selbstprüfung die Regel erfüllt und alle Dokumente vollständig sind.',
    linkCopiedToast: 'Link kopiert (Demo).',
    copyFallbackHint: 'Kopieren ist in dieser Vorschau blockiert. Markieren und kopieren Sie den Link unten:'
  },

  history: {
    styleCreated: 'hat den Style angelegt',
    evidenceRequested: 'hat Nachweise angefordert'
  },

  company: {
    identityConfidential: 'Identität vertraulich',
    vatChecked: 'USt-IdNr. geprüft ({{vatId}})',
    team: 'Team'
  },

  deadline: {
    jakarta: 'Jakarta',
    berlin: 'Berlin'
  }
};
