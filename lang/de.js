/*
 * lang/de.js - German interface strings.
 *
 * DRAFT, needs review by the German team members.
 *
 * Where the team brief gives a German text word for word (the request
 * message in L-04, every glossary term in spec/06 section 6), that text
 * is used EXACTLY and is not a draft. Everything else is drafted with
 * the glossary and marked // REVIEW; the German members review it and
 * remove the mark.
 *
 * Glossary terms that must not be replaced by synonyms anywhere:
 *   Ursprungsregeln · Erklärung zum Ursprung · Selbstprüfung ·
 *   erfüllt die Regel (nicht) · unklar · noch benötigt · vollständig ·
 *   nicht angefordert · Freigabe durch den Inhaber · Nachweis ·
 *   Nachweispaket · Artikelakte · Stricken · Konfektionierung
 *   (einschließlich Zuschneiden) · Stoffhersteller · Strickprotokoll ·
 *   Einführer / Ausführer · Zollagent · Präferenzantrag ·
 *   Ab-Werk-Preis · Lernkreis · Fallbibliothek · Lernkarte ·
 *   maschinelle Übersetzung
 *
 * Wording rules: "Sie", short and factual. Never write: fehlt,
 * überfällig, fehlgeschlagen, verspätet, Fehler, Warnung, abgelehnt.
 */

window.FOC = window.FOC || {};
FOC.lang = FOC.lang || {};

FOC.lang.de = {
  design: {
    examples: 'Beispielartikel ansehen',
    costDetails: 'Berechnung ansehen',
    workspace: 'Arbeitsbereich',
    checksComplete: '{complete} von {total} erledigt',
    customsHelp: 'Was wird für den Zoll benötigt?'
  },
  app: {
    name: 'Fabric Origin Check & Learning Circles',
    tagline:
      'Prüfen Sie ein Kleidungsstück gemeinsam gegen die CEPA-Ursprungsregeln, sammeln Sie die Nachweise und ' +
      'lernen Sie die Regeln kennen.',
    protoBar: 'Prototyp · fiktive Daten',
    controls: 'Steuerung'
  },

  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia',
    xx: 'Pseudo-Sprache (Textlänge)'
  },

  common: {
    skipToMain: 'Zum Hauptinhalt springen',
    primaryNav: 'Hauptnavigation',
    pageTitle: 'Origin Check – Fabric Origin Check & Learning Circles (Prototyp)',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    save: 'Speichern',
    saveAndCheck: 'Speichern und Selbstprüfung ausführen',
    close: 'Schließen',
    back: 'Zurück',
    next: 'Weiter',
    submit: 'Absenden',
    send: 'Senden',
    open: 'Öffnen',
    view: 'Ansehen',
    edit: 'Bearbeiten',
    print: 'Drucken oder als PDF speichern',
    copy: 'Text kopieren',
    copied: 'Kopiert.',
    copyFallback: 'Bitte markieren Sie den Text und kopieren Sie ihn.',
    undo: 'Rückgängig',
    yes: 'Ja',
    no: 'Nein',
    on: 'ein',
    off: 'aus',
    none: '–',
    optional: 'optional',
    required: 'Pflichtfeld',
    readOnly: 'Nur Lesen',
    thanks: 'Vielen Dank.',
    notInPrototype: 'Nicht Teil des Prototyps.',
    selfCheckNote: 'Selbstprüfung, keine rechtliche Entscheidung.',
    importerResponsible:
      'Selbstprüfung, keine rechtliche Entscheidung. Der Einführer ist für den Präferenzantrag verantwortlich.',
    demoData: 'Demo-Daten: alle Unternehmen, Personen und Dokumente sind fiktiv.',
    showMore: 'Mehr anzeigen',
    showLess: 'Weniger anzeigen',
    search: 'Suche',
    searchPlaceholder: 'Suchen…',
    noResults: 'Zu Ihrer Suche gibt es noch keine Treffer.',
    heldLock: 'Liegt beim Produzenten',
    language: 'Sprache'
  },

  nav: {
    styles: 'Artikel',
    shipments: 'Sendungen',
    learn: 'Lernen',
    glossary: 'Glossar',
    cases: 'Fallbibliothek',
    circles: 'Lernkreise',
    company: 'Unternehmen',
    tasks: 'Aufgaben',
    approvals: 'Freigaben',
    profile: 'Profil'
  },

  header: {
    viewingAs: 'Ansicht als {role}',
    switchPersona: 'Persona wechseln',
    feedback: 'Feedback geben',
    verified: 'Geprüft'
  },

  time: {
    berlin: 'Berlin',
    jakarta: 'Jakarta',
    wib: 'WIB',
    due: 'Fällig {when}',
    on: 'am {date}',
    at: 'am {when}'
  },

  country: {
    ID: 'Indonesien',
    DE: 'Deutschland',
    EU: 'Europäische Union',
    CN: 'China',
    VN: 'Vietnam',
    TR: 'Türkei',
    IN: 'Indien',
    OTHER: 'einem anderen Land'
  },

  unit: { kg: 'kg', pcs: 'Stk', gsm: 'g/m²' },

  result: {
    MEETS: 'Erfüllt die Regel',
    DOES_NOT_MEET: 'Erfüllt die Regel nicht',
    UNCLEAR: 'Unklar'
  },

  docStatus: {
    complete: 'Vollständig ({complete} von {total})',
    partial: 'Noch benötigt ({complete} von {total} vollständig)',
    notRequested: 'Nicht angefordert'
  },

  itemState: {
    needed: 'Noch benötigt',
    requested: 'Beim Stoffhersteller angefordert',
    awaitingApproval: 'Wartet auf Freigabe durch den Inhaber',
    returned: 'Mit Kommentar zurückgegeben',
    complete: 'Vollständig',
    completeHeld: 'Vollständig · liegt beim Produzenten',
    labelInProgress: 'In Bearbeitung beim Produzenten',
    labelAwaitingApproval: 'Wartet auf Freigabe beim Produzenten'
  },

  visibility: {
    producer: 'nur PT Contoh Garmen Bandung',
    producerAndLabel: 'PT Contoh Garmen Bandung und Musterlabel GmbH',
    millAndProducer: 'PT Contoh Rajut Majalaya und PT Contoh Garmen Bandung',
    question: 'Wer darf dieses Dokument sehen?',
    producerOption: 'Nur PT Contoh Garmen Bandung (unser Unternehmen)',
    producerAndLabelOption: 'PT Contoh Garmen Bandung und Musterlabel GmbH',
    fixedNote: 'Für dieses Dokument ist die Sichtbarkeit festgelegt: {value}',
    labelWillSee: 'Musterlabel sieht: {value}',
    labelSeesStatusOnly: '{document} – {state} – liegt bei Ihnen',
    labelSeesDocument: 'das Dokument mit allen bestätigten Feldern',
    // REVIEW
    customsNote:
      'Wenn der Zoll das Dokument später benötigt, können Sie es selbst teilen, oder die Anfrage erreicht Sie ' +
      'über die indonesischen Behörden (CEPA Art. 3.25).',
    // REVIEW
    millNote:
      'Sichtbar für: PT Contoh Garmen Bandung (Ihr Kunde). Eine Weitergabe braucht Ihre Zustimmung (nicht Teil ' +
      'des Prototyps).'
  },

  rule: {
    selfCheck: 'Selbstprüfung',
    documents: 'Dokumente',
    name: {
      ch61: 'Kapitel 61, Stricken und Konfektionierung',
      ch62: 'Kapitel 62, Weben und Konfektionierung oder Konfektionierung nach Bedrucken'
    },
    ruleLine:
      'Regel: CEPA Anhang 3-B, Kapitel 61 – Stricken und Konfektionierung (einschließlich Zuschneiden)',
    versionLine: 'Regeltext: Verhandlungstext von 2025 (Demo) · Regelsatz {ruleSet}',
    productType: 'Warenart',
    ruleText: 'Regel',
    plainLanguage: 'In einfachen Worten',
    // REVIEW
    plainText:
      'Der Stoff muss in Indonesien gestrickt und das Kleidungsstück in Indonesien zugeschnitten und genäht ' +
      'werden. Das Garn darf importiert sein. Vormaterialien mit Ursprung in der EU zählen ebenfalls (CEPA ' +
      'Art. 3.3); dieser Fall wird im Prototyp nicht geprüft.',
    othersRule: 'Andere Regel in diesem Kapitel',
    othersNotApplicable: 'Nicht anwendbar: dieses Kleidungsstück wird zugeschnitten und genäht.',

    part: {
      knitting: 'das Stricken',
      makingUp: 'die Konfektionierung',
      both: 'Stricken und Konfektionierung'
    },

    knitting: {
      indonesiaWithMill: 'Indonesien ({mill})',
      indonesiaMillHeld: 'Indonesien (Name des Stoffherstellers liegt beim Produzenten)'
    },

    makingUp: { indonesiaOwnFactory: 'Indonesien ({producer})' },

    reason: {
      // REVIEW
      R1:
        'Der geplante Stoff wird in {country} gestrickt und in Indonesien nicht weiterverarbeitet. Für dieses ' +
        'zugeschnittene und genähte Kleidungsstück müssen Stricken und Konfektionierung in Indonesien erfolgen.',
      // REVIEW
      R2: 'Der Stoff ist noch nicht entschieden. Das Ergebnis hängt davon ab, wo der Stoff gestrickt wird.',
      // REVIEW
      R3:
        'Produktionsdaten von {producer} werden noch benötigt: Wo wird der Stoff gestrickt, und wo wird das ' +
        'Kleidungsstück zugeschnitten und genäht?',
      // REVIEW
      R4:
        'Stricken: {knittingText}. Konfektionierung einschließlich Zuschneiden: {makingUpText}. Damit ist die ' +
        'Regel erfüllt, auf Grundlage der Daten von {producer} vom {date}.',
      // REVIEW
      R5:
        'Nach den Daten von {producer} vom {date} findet {failedPart} nicht in Indonesien statt.',
      // REVIEW
      R6:
        'Die Dokumente passen noch nicht zueinander oder nicht zu den Produktionsdaten ({checkList}). Bitte ' +
        'prüfen Sie die Felder und nutzen Sie beim betroffenen Dokument „Zurückziehen und erneut prüfen“.',
      // REVIEW
      R6Label:
        'Die Dokumente passen noch nicht zueinander oder nicht zu den Produktionsdaten. Der Produzent prüft.',
      R6Mill: 'Bitte prüfen Sie das Strickprotokoll erneut.'
    },

    check: {
      sameLot: 'gleiches Stoff-Lot',
      sameFabricQuantity: 'gleiche Stoffmenge',
      knittingLocation: 'Strickort',
      makingUpLocation: 'Ort des Zuschneidens und Nähens',
      sameStyleAndQuantity: 'gleicher Artikel und gleiche Menge'
    }
  },

  legal: {
    ruleSource:
      'Verhandlungstext von 2025 (Demo). Wird durch den im Amtsblatt veröffentlichten Text ersetzt.',
    statementTitle: 'Erklärung zum Ursprung (CEPA Anhang 3-C)',
    statementDraftLabel: 'Entwurf – der Ausführer vervollständigt, unterschreibt und ist verantwortlich',
    // REVIEW
    statementFootnote:
      'Referenznummer des Ausführers: Das Feld darf leer bleiben, wenn nach indonesischen Vorschriften keine ' +
      'Nummer zugeteilt wurde (Anhang 3-C, Fußnote 4). Ist eine Nummer zugeteilt, ist keine Unterschrift ' +
      'erforderlich (Fußnote 7). Die indonesischen Vorschriften zum CEPA sind noch nicht veröffentlicht.',
    // REVIEW
    dutyLine:
      'Zoll ohne CEPA-Präferenz: {without} %. Mit CEPA-Präferenz: {with} %. Bitte bestätigen Sie den Code mit ' +
      'Ihrem Zollagenten.',
    // REVIEW
    retentionImporter:
      'Bewahren Sie die Erklärung zum Ursprung mindestens bis {date} auf ({years} Jahre ab dem ' +
      'Präferenzantrag, CEPA Art. 3.22; nationales Recht kann längere Fristen verlangen).',
    // REVIEW
    retentionExporter:
      'Bewahren Sie Ihre Unterlagen mindestens bis {date} auf ({years} Jahre ab der Erklärung, CEPA Art. 3.22; nationales ' +
      'Recht kann längere Fristen verlangen).',
    // REVIEW
    retentionStorageNote:
      'In der echten App bleiben die Unterlagen für die Aufbewahrungsfrist gespeichert. In diesem Prototyp ' +
      'liegen sie nur in Ihrem Browser.'
  },

  item: {
    E0: { title: 'Geplante Produktionsdaten', short: 'Daten eingeben' },
    E1: { title: 'Stoff-Einkaufsrechnung', short: 'Hochladen' },
    E2: { title: 'Strickprotokoll des Stoff-Lots', short: 'Stoffhersteller fragen' },
    E3: { title: 'Produktionsauftragsbestätigung', short: 'Hochladen' },
    E4: { title: 'Bestätigung der tatsächlichen Produktion', short: 'Bestätigen' },
    E5: { title: 'Handelsrechnung mit der Erklärung zum Ursprung', short: 'Hochladen' },
    providedBy: 'Bereitgestellt von',
    responsible: 'Zuständiges Unternehmen',
    millViaProducer: 'Ihr Produzent fragt seinen Stoffhersteller',
    requiredForRule: 'Für diese Regel erforderlich'
  },

  doc: {
    D1: { title: 'Stoffrechnung' },
    D2: { title: 'Strickprotokoll' },
    D3: { title: 'Produktionsauftragsbestätigung' },
    D4: { title: 'Handelsrechnung mit Erklärung zum Ursprung' },
    demoOnly: 'Prototyp: nur Demo-Dokumente.',
    chooseDemo: 'Demo-Dokument auswählen',
    takePhoto: 'Foto aufnehmen',
    chooseFile: 'Datei auswählen',
    // REVIEW
    neverLeavesDevice: 'Die Datei verlässt Ihr Gerät nicht. Es wird nichts auf einen Server geladen.',
    reading: 'Dokument wird gelesen … (KI)',
    tapToEnlarge: 'Tippen Sie auf das Dokument, um es zu vergrößern.',
    aiBadge: 'Von KI gelesen · nicht bestätigt',
    confirmedByYou: 'Von Ihnen bestätigt',
    correctedByYou: 'Von Ihnen korrigiert',
    correctedBy: 'Von {name} korrigiert',
    // REVIEW
    confirmBanner:
      'Bitte vergleichen Sie jedes Feld mit dem Dokument. Nur bestätigte Felder zählen.',
    confirmCount: '{done} von {total} bestätigt',
    withdraw: 'Zurückziehen und erneut prüfen',
    // REVIEW
    withdrawHint:
      'Sie können das Dokument zurückziehen, die Felder erneut prüfen und es noch einmal absenden.'
  },

  field: {
    supplier: 'Lieferant',
    mill: 'Stoffhersteller',
    invoiceNumber: 'Rechnungsnummer',
    invoiceDate: 'Rechnungsdatum',
    orderNumber: 'Auftragsnummer',
    buyerPo: 'Käufer und Bestellnummer',
    fabric: 'Stoff',
    fabricLot: 'Stoff-Lot',
    lotNumber: 'Lot-Nummer',
    fabricQuantityKg: 'Menge',
    quantityPcs: 'Menge',
    totalValue: 'Gesamtwert',
    knittingPeriod: 'Strickzeitraum',
    knittingLocation: 'Strickort',
    knittingCountry: 'Strickland',
    makingUpCountry: 'Land des Zuschneidens und Nähens',
    plannedPeriod: 'Geplanter Produktionszeitraum',
    style: 'Artikel',
    statementFound: 'Erklärung zum Ursprung gefunden'
  },

  role: {
    label: 'Sourcing-Managerin, deutsches Label',
    producer: 'Export und Merchandising, indonesischer Produzent',
    owner: 'Inhaber, indonesischer Produzent',
    mill: 'Verwaltung, indonesischer Stoffhersteller',
    none: 'Keine Persona gewählt'
  },

  person: {
    role: {
      sourcing: 'Sourcing-Managerin',
      compliance: 'Compliance',
      exportStaff: 'Export und Merchandising',
      owner: 'Inhaber',
      productionManager: 'Produktionsleiter',
      millAdmin: 'Verwaltung',
      knittingSupervisor: 'Strickmeister',
      customsBroker: 'Zollagent',
      communityManager: 'Community-Managerin',
      ftaAdvisor: 'FTA-Berater'
    },
    twoStepActive: 'Zwei-Schritt-Anmeldung aktiv',
    anonymousMember: 'Anonymes Mitglied (geprüftes Unternehmen)'
  },

  honorific: {
    ibu: 'Ibu',
    bapak: 'Bapak',
    // REVIEW
    tip:
      'Viele Indonesierinnen und Indonesier führen einen Namen oder werden mit dem Vornamen und „Ibu“ (Frau) ' +
      'oder „Bapak“ (Herr) angesprochen.'
  },

  company: {
    type: {
      label: 'Modelabel (Einführer)',
      producer: 'Konfektionsbetrieb und Ausführer',
      mill: 'Stoffhersteller',
      broker: 'Zollagent'
    },
    typeLabel: 'Art',
    location: 'Standort',
    identifiers: 'Kennungen',
    verification: 'Prüfung',
    verifiedOn: 'Geprüft am {date}',
    team: 'Team',
    ownerApprovalTitle: 'Freigabe durch den Inhaber vor der Weitergabe',
    // REVIEW
    ownerApprovalExplain:
      'In vielen Unternehmen entscheidet der Inhaber, was an Kunden weitergegeben wird. Sie können das ein- ' +
      'oder ausschalten.',
    ownerApprovalOwnerOnly: 'Wird nur vom Inhaber geändert.',
    ownerApprovalFixedOff: 'Freigabe durch den Inhaber: aus (im Prototyp festgelegt).',
    // REVIEW
    ownerApprovalEffect:
      'Eine Änderung gilt für Dokumente, die nach der Änderung abgesendet werden. Dokumente, die bereits ' +
      'warten, warten weiter, bis der Inhaber entscheidet.',
    inviteColleague: 'Kollegin oder Kollegen einladen (nicht im Prototyp)'
  },

  verify: {
    method: {
      // The brief fixes these texts.
      musterlabel:
        'USt-IdNr. automatisch geprüft (EU VIES); EORI und Handelsregister von Hand geprüft; Berechtigung der ' +
        'Administratorin durch Sari Putri (Community-Managerin) geprüft.',
      contohgarmen:
        'NIB-Dokument von Sari Putri mit der OSS-Suche verglichen; Berechtigung des Administrators geprüft ' +
        '(Videoanruf).',
      contohrajut:
        'NIB-Dokument von Sari Putri mit der OSS-Suche verglichen; Berechtigung der Administratorin geprüft.',
      contohbusana: 'NIB-Dokument von Sari Putri mit der OSS-Suche verglichen.'
    }
  },

  history: {
    title: 'Verlauf',
    provided: 'angegeben',
    changed: 'geändert',
    approved: 'freigegeben',
    returned: 'mit Kommentar zurückgegeben',
    waitingApproval: 'Wartet auf Freigabe durch den Inhaber.',
    complete: 'Vollständig.',
    // REVIEW - all history templates
    H1: '{user} hat die Artikelakte angelegt. Fallgebühr {fee} erfasst.',
    H2: 'Selbstprüfung: {result}.',
    H3: '{user} hat den Stoffplan auf „{plan}“ geändert. Selbstprüfung: {result}.',
    H4: 'Anfrage an {company} gesendet, fällig {deadline}. Stoffplan gesperrt.',
    H5: '{user} hat die Produktionsdaten {action}. Selbstprüfung: {result}.',
    H6: '{user} hat die {document} abgesendet ({fields} Felder bestätigt, {corrected} korrigiert). Sichtbar für: {visibility}. {followUp}',
    H7: '{user} hat {mill} um das Strickprotokoll gebeten.',
    H8: '{user} hat die {document} abgesendet ({fields} Felder bestätigt, {corrected} korrigiert). Sichtbar für: {visibility}. {followUp}',
    H9: '{user} hat das {document} abgesendet. Sichtbar für: {visibility}.',
    H10: '{user} hat die {document} {decision}.',
    H11: '{user} hat die {document} erneut bestätigt und abgesendet.',
    H12: '{company} hat die Sendung {shipmentId} angemeldet ({quantity} Stk, Rechnung {invoice}).',
    H13: '{user} hat die tatsächliche Produktion bestätigt (wie geplant abgeschlossen).',
    H14: '{user} hat die {document} abgesendet. {followUp}',
    H15: '{user} hat das Nachweispaket für {shipmentId} erstellt und die Nutzung für einen Präferenzantrag bestätigt. Gebühr {fee}.',
    H16: '{user} hat das Antragsdatum {date} erfasst.',
    HX_withdraw: '{user} hat die {document} zur erneuten Prüfung zurückgezogen.',
    HX_approvalSetting: '{user} hat die Freigabe durch den Inhaber {state}geschaltet.',
    HX_export: '{user} hat eigene Unterlagen exportiert.',
    HX_customsSent: '{user} hat die Daten für die Einfuhranmeldung von {shipmentId} an {name} ({company}) gesendet.',
    // Sicht des Einführers: Der Stoffhersteller wird nie beim Namen genannt.
    H7Label: '{user} hat den Stoffhersteller um das Strickprotokoll gebeten.',
    H9Label: 'Der Stoffhersteller hat das Strickprotokoll abgesendet. Sichtbar für: {visibility}.',
    theFabricMill: 'der Stoffhersteller',
    labelApprovedByProducer: 'Dokument vom Produzenten freigegeben.',
    empty: 'In dieser Artikelakte ist noch nichts passiert.'
  },

  mt: {
    label: 'Maschinelle Übersetzung',
    fromLang: 'Originalsprache: {lang}',
    showOriginal: 'Original anzeigen',
    hideOriginal: 'Original ausblenden',
    original: 'Original',
    // REVIEW
    simulatedOnly: 'Die maschinelle Übersetzung ist nur für die Demo-Texte simuliert.'
  },

  learn: {
    title: 'Lernkarten',
    // REVIEW
    intro: 'Kurze Karten zu den Regeln, geschrieben für Menschen ohne Zoll-Fachwissen.',
    read: 'Lesen',
    example: 'Beispiel',
    source: 'Quelle',
    related: 'Verwandte Karten',
    contentNote: 'Inhalt zur Selbstprüfung, keine Rechtsberatung.',
    notTranslated: 'Dieser Text liegt noch nicht in Ihrer Sprache vor. Er wird auf Englisch angezeigt.',
    tag: { ch61: 'Kapitel 61', ch62: 'Kapitel 62', procedures: 'Verfahren' }
  },

  glossary: {
    title: 'Glossar',
    // REVIEW
    intro: 'Die Begriffe dieser App in allen drei Sprachen. Verwenden Sie diese Wörter, keine Synonyme.',
    localTerms: 'Lokale Stoff- und Handelswörter',
    needsReview: 'Indonesischer Begriff, vom indonesischen Team zu bestätigen',
    colEn: 'English',
    colDe: 'Deutsch',
    colId: 'Bahasa Indonesia'
  },

  cases: {
    title: 'Fallbibliothek',
    intro: 'Anonymisierte Demo-Fälle, vor der Veröffentlichung geprüft.',
    filterAll: 'Alle',
    filterCh61: 'Kapitel 61',
    filterCh62: 'Kapitel 62',
    filterCurrent: 'Aktuell',
    filterOutdated: 'Veraltet',
    statusCurrent: 'Aktuell',
    statusOutdated: 'Veraltet',
    situation: 'Situation',
    whatHappened: 'Was geschah',
    lesson: 'Erkenntnis',
    ruleSet: 'Regelsatz: {ruleSet}',
    review: 'Demo-Prüfung: {name} ({role}, fiktiv) · Regelsatz {ruleSet}',
    // REVIEW
    outdatedBanner:
      'Veraltet: Dieser Fall beruht auf dem Demo-Regelsatz {ruleSet}. Nutzen Sie ihn nicht für neue ' +
      'Entscheidungen.',
    tag: {
      ch61: 'Kapitel 61',
      ch62: 'Kapitel 62',
      knitting: 'Stricken',
      printing: 'Bedrucken',
      westJava: 'West-Java',
      valueLimit: 'Wertgrenze',
      outdated: 'veraltet'
    }
  },

  circles: {
    title: 'Lernkreise',
    // REVIEW
    intro: 'Stellen Sie Fragen und lesen Sie, was andere gelernt haben. Moderiert von Beraterinnen und Beratern.',
    members: '{count} Mitglieder',
    lastActivity: 'Letzte Aktivität {date}',
    languages: 'Sprachen: {list}',
    newQuestion: 'Neue Frage',
    goodAnswer: 'Gute Antwort · für die Fallbibliothek vorgeschlagen',
    moderatorBadge: 'Moderation',
    postPlaceholder: 'Schreiben Sie Ihre Frage oder Antwort…',
    anonymousToggle: 'Für andere Nutzende anonym veröffentlichen',
    // REVIEW
    anonymousNote:
      'Ihr Unternehmen bleibt im Hintergrund geprüft. Die Moderation kann sehen, wer Sie sind.',
    post: 'Veröffentlichen',
    savedLocally: 'Nur auf diesem Gerät gespeichert.',
    emptyThread: 'In diesem Thread gibt es noch keine Beiträge.'
  },

  thread: {
    // REVIEW
    thread1: { title: 'In Majalaya aus importiertem Garn gestrickt – ist die Regel erfüllt?' },
    thread2: { title: 'Unser Zollagent fragt nach der Erklärung zum Ursprung' },
    thread3: { title: 'Reicht ein Logo-Druck für die Druck-Regel?' },
    // REVIEW
    thread4: { title: 'Wie lange bewahren wir die Erklärung zum Ursprung auf?' },
    thread5: { title: 'Was uns geholfen hat: Wertangaben vor der Bestellung anfragen' }
  },

  style: {
    garmentType: { knitTeeCutSewn: 'T-Shirt, gestrickt, zugeschnitten und genäht' },
    garmentTypeLabel: 'Warenart',
    shipmentMonth: { nov2028: 'Versand November 2028' },
    name: 'Name',
    id: 'Artikel',
    hs: 'HS-Unterposition',
    cn: 'KN-Code',
    material: 'Material',
    producer: 'Produzent (Ausführer)',
    order: 'Bestellung',
    fabricPlan: 'Stoffplan',
    createdBy: 'Angelegt am {date} von {name}',
    lastUpdate: 'Letzte Änderung',
    fixedInPrototype: 'Im Prototyp sind diese Daten fest.',
    caseFeeRecorded: 'Fallgebühr {fee} erfasst.',
    planLocked: 'Der Stoffplan ist gesperrt, weil die Anfrage gesendet wurde.'
  },

  fabricPlan: {
    imported: 'Importierter Strickstoff, in Indonesien nicht weiterverarbeitet',
    importedWithCountry: 'Importierter Strickstoff aus {country}, in Indonesien nicht weiterverarbeitet',
    indonesia: 'In Indonesien gestrickter Stoff (der Produzent wählt den Stoffhersteller)',
    undecided: 'Noch nicht entschieden',
    countryLabel: 'Land, in dem der Stoff gestrickt wird',
    helper: 'Wo der Stoff gestrickt wird, entscheidet bei Strickbekleidung über das Ergebnis.',
    change: 'Stoffplan ändern'
  },

  shipment: {
    terms: { fobTanjungPriok: 'FOB Tanjung Priok, Jakarta' },
    id: 'Sendung',
    invoice: 'Handelsrechnung',
    value: 'Rechnungswert',
    broker: 'Zollagent',
    quantity: 'Menge',
    registered: 'Angemeldet {when}',
    claimDate: 'Antragsdatum',
    claimDateNotRecorded: 'noch nicht erfasst',
    recordClaimDate: 'Antragsdatum erfassen',
    // REVIEW
    claimDateHint: 'Datum der Einfuhranmeldung mit dem Präferenzantrag (von Ihrem Zollagenten).',
    statementOnInvoice:
      'Erklärung zum Ursprung: auf der Handelsrechnung {invoice} (abgegeben vom Ausführer)'
  },

  readonly: {
    note: 'Nur lesbarer Demo-Artikel.',
    // REVIEW - all three reasons
    'ST-2028-009': {
      reason:
        'Stricken in Indonesien und Konfektionierung in Indonesien bestätigt. Sendung SH-2028-024 für einen ' +
        'Präferenzantrag genutzt (bestätigt am 18.08.2028).'
    },
    'ST-2028-011': {
      reason:
        'Gewebtes Kleidungsstück (Kapitel 62). Die Alternativregel „Konfektionierung nach Bedrucken (als ' +
        'eigenständiger Arbeitsgang)“ verlangt mindestens zwei vorbereitende oder veredelnde Arbeitsgänge, und ' +
        'der Wert aller Vormaterialien ohne Ursprungseigenschaft darf höchstens 50 % des Ab-Werk-Preises ' +
        'betragen. Wertangaben werden noch benötigt.'
    },
    'ST-2028-012': {
      reason:
        'Der Stoff wird in China gestrickt und in Indonesien nicht weiterverarbeitet. Entscheidung von ' +
        'Musterlabel: kein Präferenzantrag für diesen Artikel.'
    }
  },

  label: {
    dashboard: {
      title: 'Artikel',
      newStyle: 'Neue Artikelakte',
      alreadyCreated: '(bereits angelegt)',
      counterStyles: 'Artikel',
      counterMeets: 'Erfüllt die Regel',
      counterUnclear: 'Unklar',
      counterNotMeet: 'Erfüllt die Regel nicht',
      counterOpenItems: 'Offene Nachweise',
      filterAll: 'Alle',
      filterDocsNeeded: 'Dokumente noch benötigt',
      colStyle: 'Artikel',
      colHs: 'HS',
      colProducer: 'Produzent',
      colRule: 'Selbstprüfung',
      colDocs: 'Dokumente',
      colDeadline: 'Nächste Frist',
      colUpdate: 'Letzte Änderung',
      // REVIEW
      empty: 'Noch keine Artikelakten. Legen Sie die erste an, um eine Selbstprüfung auszuführen.',
      narrowHint: 'Diese Ansicht ist für Desktop-Bildschirme gemacht.'
    },

    newStyle: {
      title: 'Neue Artikelakte',
      summary: 'Artikeldaten',
      feeBox: 'Eine neue Artikelakte kostet {fee}. Sie wird einmal berechnet, unabhängig vom Ergebnis.',
      create: 'Artikelakte anlegen und Selbstprüfung ausführen'
    },

    styleFile: {
      tabOverview: 'Überblick',
      tabRule: 'Regel',
      tabChecklist: 'Nachweisliste',
      tabHistory: 'Verlauf',
      openChecklist: 'Nachweisliste öffnen',
      howToMeet: 'Wie kann dieser Artikel die Regel erfüllen?',
      // REVIEW
      howToMeetBody:
        'Der Stoff entscheidet über das Ergebnis. Ändern Sie den Stoffplan, bevor Sie die Bestellung aufgeben, ' +
        'oder versenden Sie ohne CEPA-Präferenz.',
      requestEvidence: 'Produktionsdaten und Nachweise anfordern',
      requestSent: 'Anfrage an {name} ({company}) gesendet am {date} · fällig {deadline}',
      sendReminder: 'Erinnerung senden',
      // The brief fixes this text.
      reminderBody:
        'In der echten App geht eine Erinnerung nur innerhalb der Arbeitszeiten von {name} ({from}–{to} {zone}) ' +
        'und nicht an Feiertagen heraus.',
      // REVIEW
      doesNotMeetAfterData:
        'Die Daten des Produzenten erfüllen die Regel nicht. Möglichkeiten: beim Produzenten nachfragen, ob die ' +
        'Daten richtig sind, oder entscheiden, für diesen Artikel keine CEPA-Präferenz zu beantragen.',
      unclearR6: 'Die Dokumente passen noch nicht zueinander. Der Produzent prüft.',
      readyForShipment: 'Bereit für eine Sendung.',
      openShipment: 'Sendung {id} öffnen',
      exportRecords: 'Eigene Unterlagen exportieren',
      exportRecordsNote: 'Kostenlos. Auch möglich, wenn das Ergebnis negativ oder unklar ist.',
      e0Text: 'Stricken: {knitting}. Zuschneiden und Nähen: {makingUp}.',
      e0Needed: 'Produktionsdaten des Produzenten werden noch benötigt.'
    },

    request: {
      title: 'Produktionsdaten und Nachweise anfordern',
      recipient: 'Empfängerin',
      items: 'Erforderliche Positionen',
      deadline: 'Frist',
      // REVIEW
      deadlineZoneNote:
        'Die Uhrzeit wird immer als Jakarta-Zeit (WIB) gelesen, unabhängig von Ihrer Zeitzone.',
      deadlineResult: '= {timePair}',
      message: 'Nachricht',
      // The brief fixes this text.
      translationHint:
        'Dewi liest die App auf Bahasa Indonesia. Sie sieht eine maschinelle Übersetzung und Ihren ' +
        'Originaltext.',
      send: 'Anfrage senden'
    },

    shipments: {
      emptyTitle: 'Noch keine Sendung',
      title: 'Sendungen',
      previous: 'Nutzung für einen Präferenzantrag bestätigt am {date}',
      noPackView: 'Im Prototyp nur als Zusammenfassung.',
      statusRuleNotMet: 'Selbstprüfung: {result} – kein Nachweispaket möglich',
      statusWaitingExporter: 'Wartet auf den Ausführer',
      statusReady: 'Bereit für das Nachweispaket',
      statusPackCreated: 'Nachweispaket erstellt',
      checkReadiness: 'Bereitschaft prüfen',
      createPack: 'Nachweispaket erstellen',
      viewPack: 'Paket ansehen',
      // REVIEW
      empty: 'Noch keine Sendungen. Eine Sendung erscheint, sobald die Produktion abgeschlossen ist.'
    },

    company: { title: 'Unternehmen' }
  },

  pack: {
    checkTitle: 'Prüfung',
    checkRule: 'Selbstprüfung: erfüllt die Regel.',
    checkItems: 'Nachweise {items} vollständig.',
    checkActualProduction: 'Tatsächliche Produktion vom Ausführer bestätigt.',
    checkInvoice: 'Handelsrechnung mit Erklärung zum Ursprung erhalten.',
    checkRuleVersion: 'Regelversion seit der Selbstprüfung unverändert (im Prototyp simuliert: der Regelsatz ändert sich nicht).',
    blockersTitle: 'Noch offen',
    blocker: {
      noShipment: 'Es ist noch keine Sendung angemeldet.',
      ruleNotMet: 'Die Selbstprüfung zeigt noch nicht „erfüllt die Regel“.',
      noActualProduction: 'Tatsächliche Produktion: vom Ausführer noch nicht bestätigt.',
      noCommercialInvoice: 'Handelsrechnung mit Erklärung zum Ursprung: noch nicht erhalten.',
      item: {
        E1: {
          needed: 'Stoff-Einkaufsrechnung: noch benötigt.',
          labelInProgress: 'Stoff-Einkaufsrechnung: in Bearbeitung beim Produzenten.',
          labelAwaitingApproval: 'Stoff-Einkaufsrechnung: wartet auf Freigabe beim Produzenten.',
          completeHeld: 'Stoff-Einkaufsrechnung: vollständig.'
        },
        E2: {
          needed: 'Strickprotokoll: noch benötigt.',
          labelInProgress: 'Strickprotokoll: in Bearbeitung beim Produzenten.',
          labelAwaitingApproval: 'Strickprotokoll: wartet auf Freigabe beim Produzenten.',
          completeHeld: 'Strickprotokoll: vollständig.'
        },
        E3: {
          needed: 'Produktionsauftragsbestätigung: noch benötigt.',
          labelInProgress: 'Produktionsauftragsbestätigung: in Bearbeitung beim Produzenten.',
          labelAwaitingApproval: 'Produktionsauftragsbestätigung: wartet auf Freigabe beim Produzenten.',
          completeHeld: 'Produktionsauftragsbestätigung: vollständig.'
        }
      }
    },
    confirmTitle: 'Bestätigung',
    // REVIEW
    feeBox:
      'Gebühr für diese Sendung: {rate} % von {value} = {fee} (höchstens {cap} pro Sendung). Sie wird einmal ' +
      'berechnet. Ein erneuter Export des gleichen Pakets ist kostenlos.',
    // The brief fixes this text.
    claimCheckbox:
      'Wir nutzen diese Nachweise für einen Präferenzantrag. Die Selbstprüfung ist keine rechtliche ' +
      'Entscheidung; als Einführer sind wir für den Antrag verantwortlich.',
    create: 'Nachweispaket erstellen',

    title: 'Nachweispaket – CEPA-Ursprung, EU–Indonesien',
    coverLanguage: 'Sprache des Deckblatts',
    share: 'Mit dem Zollagenten teilen',
    shareDialogTitle: 'Mit dem Zollagenten teilen',
    shareDialogBody: 'Sicherer Link für {name} ({company}), 30 Tage gültig.',
    shareDialogNote: 'Im Prototyp funktioniert der Link nicht.',
    importer: 'Einführer',
    exporter: 'Ausführer',
    createdBy: 'Erstellt am {date} von {name}',
    preparedFor:
      'Selbstprüfung, keine rechtliche Entscheidung. Erstellt für den Einführer und seinen Zollagenten.',
    statementIncluded: 'Erklärung zum Ursprung: auf der Handelsrechnung (enthalten, Seite 3)',
    sectionProductRule: 'Ware und Regel',
    sectionInvoice: 'Handelsrechnung mit der Erklärung zum Ursprung',
    sectionIndex: 'Nachweisverzeichnis',
    sectionHistory: 'Verlauf',
    sectionRecords: 'Aufbewahrung',
    included: 'Enthalten',
    // REVIEW
    heldByExporter:
      'Liegt beim Ausführer. Der Ausführer kann es berechtigten Empfängern zur Verfügung stellen, zum Beispiel ' +
      'dem Zoll auf Anfrage.',
    // REVIEW
    recordsNote:
      'Der Einführer bewahrt die Erklärung zum Ursprung mindestens drei Jahre ab dem Präferenzantrag auf (CEPA ' +
      'Art. 3.22; nationales Recht kann längere Fristen verlangen). Wir empfehlen, dieses Paket ebenso lange ' +
      'aufzubewahren.',
    e0Line: 'Geplante Produktionsdaten: Stricken {knitting}, Zuschneiden und Nähen {makingUp}.',
    e4Line: 'Tatsächliche Produktion am {date} bestätigt.'
  },

  // ---- two-account interface: sign-in, shell, process, next steps ----

  brand: {
    short: 'Origin Check',
    demo: 'Demo'
  },

  auth: {
    heroTitle: 'Ursprung prüfen, bevor Sie bestellen.',
    heroText: 'Ein Kleidungsstück, zwei Unternehmen, eine gemeinsame Akte: CEPA-Ursprungsregel früh prüfen, Nachweise gemeinsam sammeln und den Präferenzantrag vorbereiten.',
    chooseAccount: 'Mit einem Demo-Konto anmelden',
    importerRole: 'Deutsches Unternehmen · Importeur',
    exporterRole: 'Indonesisches Unternehmen · Exporteur',
    importerDoes: 'Artikel prüfen, Nachweise anfordern, Nachweispaket erstellen.',
    exporterDoes: 'Anfrage beantworten, Dokumente hochladen, Erklärung zum Ursprung abgeben.',
    title: 'Anmelden',
    email: 'E-Mail',
    password: 'Passwort',
    submit: 'Anmelden',
    signInAs: 'Als {name} anmelden',
    prefilled: 'Demo-Konto: Die Zugangsdaten sind bereits ausgefüllt.',
    twoStepNote: 'Im echten Produkt folgt hier die Zwei-Schritt-Anmeldung.',
    otherAccount: 'Anderes Konto',
    resetDemo: 'Demo zurücksetzen',
    resetTitle: 'Demo zurücksetzen?',
    resetBody: 'Der gesamte Fortschritt wird für beide Konten gelöscht und die Demo beginnt von vorn.',
    resetDone: 'Die Demo beginnt von vorn.',
    footer: 'Fallstudie Global Information and Knowledge Management · Hochschule Ruhr West und Telkom University · 2026',
    memoryNotice: 'Ihr Browser speichert die Demo nicht; der Fortschritt bleibt nur für diesen Besuch erhalten.',
    progress: 'Demo läuft: Schritt {n} von {total}, {stage}. Als Nächstes: {company}.',
    progressDone: 'Demo läuft: Der Vorgang ist abgeschlossen. Setzen Sie die Demo zurück, um neu zu beginnen.'
  },

  shell: {
    circlesShort: 'Lernkreise',
    menu: {
      company: 'Unternehmensprofil',
      switch: 'Konto wechseln'
    },
    feedback: 'Feedback geben'
  },

  flow: {
    title: 'Vorgang',
    stage: {
      fabric: 'Stoff prüfen',
      evidence: 'Nachweise sammeln',
      shipment: 'Versand',
      pack: 'Nachweispaket',
      claim: 'Präferenzantrag'
    },
    stepOf: 'Schritt {n} von {total}',
    yourTurn: 'Sie sind dran',
    withCompany: 'Bei {company}',
    finished: 'Vorgang abgeschlossen'
  },

  next: {
    heading: 'Nächster Schritt',
    waiting: 'Warten',
    openStyle: 'Artikelakte öffnen',
    demoSwitch: 'In dieser Demo spielen Sie beide Unternehmen. Melden Sie sich als {company} an, um fortzufahren.',
    switchCta: 'Konto wechseln',
    create: {
      title: 'Neuen Artikel prüfen',
      text: 'Legen Sie die Artikelakte für das {style} an und sehen Sie sofort, ob der geplante Stoff die CEPA-Regel erfüllt.',
      cta: 'Artikelakte anlegen'
    },
    notMet: {
      title: 'Der Stoffplan erfüllt die Regel nicht',
      text: 'Ändern Sie den Stoffplan vor der Bestellung oder versenden Sie ohne CEPA-Präferenz.',
      cta: 'Artikelakte öffnen'
    },
    undecided: {
      title: 'Stoffplan festlegen',
      text: 'Das Ergebnis hängt davon ab, wo der Stoff gestrickt wird. Wählen Sie einen Stoffplan, um fortzufahren.',
      cta: 'Artikelakte öffnen'
    },
    request: {
      title: 'Nachweise anfordern',
      text: 'Das Ergebnis bleibt unklar, bis {producer} die Produktionsdaten und die Dokumente liefert.',
      cta: 'Artikelakte öffnen'
    },
    waitEvidence: {
      title: 'Warten auf {producer}',
      text: 'Der Produzent sammelt Produktionsdaten und Dokumente. {complete} von {total} Dokumenten sind vollständig.'
    },
    notMetData: {
      title: 'Die Daten des Produzenten erfüllen die Regel nicht',
      text: 'Fragen Sie beim Produzenten nach, ob die Daten stimmen, oder verzichten Sie auf die CEPA-Präferenz.',
      cta: 'Artikelakte öffnen'
    },
    waitShipment: {
      title: 'Die Nachweise sind vollständig',
      text: 'Die Regel ist erfüllt und alle Dokumente sind vollständig. {producer} meldet die Sendung an, sobald die Produktion abgeschlossen ist.'
    },
    waitExporter: {
      title: 'Warten auf den Ausführer',
      text: 'Die Sendung ist angemeldet. {producer} bestätigt noch die Produktion und lädt die Handelsrechnung hoch.',
      cta: 'Bereitschaft prüfen'
    },
    pack: {
      title: 'Nachweispaket erstellen',
      text: 'Alles ist vollständig. Prüfen Sie die Sendung und erstellen Sie das Paket für Ihren Zollagenten.',
      cta: 'Nachweispaket erstellen'
    },
    claim: {
      title: 'Antragsdatum erfassen',
      text: 'Das Nachweispaket liegt vor. Erfassen Sie das Datum der Einfuhranmeldung, sobald Ihr Zollagent sie abgegeben hat.',
      cta: 'Sendungen öffnen'
    },
    done: {
      title: 'Alles erledigt',
      text: 'Das Antragsdatum ist erfasst. Bewahren Sie die Erklärung zum Ursprung mindestens bis {date} auf.'
    }
  },

  imp: {
    allStyles: 'Alle Artikel',
    docsAfterRequest: 'Die Dokumente erscheinen hier, sobald Sie die Nachweise angefordert haben.'
  },

  exp: {
    // REVIEW
    meta: {
      data: 'Daten, die Sie selbst eintragen. Der Einführer sieht die Länder, nicht den Namen Ihres Stoffherstellers.',
      doc: 'Sichtbar für: {visibility}. Freigabe durch den Inhaber: {approval}.',
      approvalYes: 'ja',
      approvalNo: 'nein'
    },
    approvalCount: '{count} warten auf Freigabe',
    empty: {
      title: 'Noch keine Anfrage',
      text: 'Sobald {importer} Nachweise für einen Artikel anfordert, erscheinen Ihre Aufgaben hier.'
    },
    requestFrom: 'Anfrage von',
    showMessage: 'Nachricht von {name}',
    allSteps: 'Alle Schritte',
    progress: '{done} von {total} erledigt',
    detailsLink: 'Selbstprüfung, Dokumente und Verlauf',
    backToTasks: 'Zurück zu den Aufgaben',
    step: {
      shipment: 'Sendung anmelden'
    },
    group: {
      evidence: 'Nachweise für die frühe Prüfung',
      shipment: 'Versand und Erklärung zum Ursprung'
    },
    state: {
      open: 'Offen',
      done: 'Erledigt',
      locked: 'Später',
      returned: 'Zurückgegeben',
      waitingApproval: 'Wartet auf Freigabe',
      waitingMill: 'Angefordert'
    },
    lock: {
      shipment: 'Möglich, sobald alle Dokumente vollständig sind und die Selbstprüfung „erfüllt die Regel“ zeigt.',
      gate: 'Möglich, sobald die Selbstprüfung „erfüllt die Regel“ mit vollständigen Dokumenten zeigt.',
      needShipment: 'Möglich, nachdem die Sendung angemeldet ist.',
      needE4: 'Möglich, nachdem die tatsächliche Produktion bestätigt ist.'
    },
    next: {
      returned: {
        title: 'Zurückgegeben: {document}',
        text: 'Der Inhaber hat das Dokument mit einem Kommentar zurückgegeben. Bitte prüfen Sie die Felder erneut.'
      },
      approval: {
        title: 'Freigabe durch den Inhaber nötig',
        text: 'Dokumente, die auf die Freigabe durch den Inhaber warten, bevor sie zählen: {count}.',
        cta: 'Freigaben öffnen'
      },
      notMet: {
        title: 'Die Produktionsdaten erfüllen die Regel nicht',
        text: 'Bitte prüfen Sie die Daten. Wenn sie stimmen, entscheidet {importer}, wie es weitergeht.',
        cta: 'Produktionsdaten prüfen'
      },
      E0: {
        text: 'Teilen Sie {importer} mit, wo der Stoff gestrickt und wo das Kleidungsstück zugeschnitten und genäht wird.',
        cta: 'Produktionsdaten eingeben'
      },
      E1: {
        text: 'Laden Sie die Rechnung Ihres Stoffherstellers hoch. Sie entscheiden, wer sie sehen darf.',
        cta: 'Stoffrechnung hochladen'
      },
      E2: {
        text: 'Bitten Sie {mill} um das Strickprotokoll des Stoff-Lots.',
        cta: 'Stoffhersteller fragen'
      },
      E3: {
        text: 'Laden Sie Ihre Produktionsauftragsbestätigung für diesen Artikel hoch.',
        cta: 'Bestätigung hochladen'
      },
      shipment: {
        text: 'Alle Nachweise sind vollständig und die Regel ist erfüllt. Melden Sie die Sendung an, sobald die Produktion abgeschlossen ist.',
        cta: 'Sendung anmelden'
      },
      E4: {
        text: 'Bestätigen Sie, dass Zuschneiden und Nähen wie geplant abgeschlossen wurden.',
        cta: 'Produktion bestätigen'
      },
      E5: {
        text: 'Geben Sie die Erklärung zum Ursprung auf Ihrer Handelsrechnung ab und laden Sie sie hoch.',
        cta: 'Handelsrechnung hochladen'
      },
      inconsistent: {
        title: 'Die Dokumente passen noch nicht zueinander',
        cta: 'Dokumente öffnen'
      },
      waitingMill: {
        title: 'Warten auf Ihren Stoffhersteller',
        text: '{mill} hat Ihre Anfrage erhalten. In dieser Demo antwortet der Stoffhersteller nach einem Moment automatisch.'
      },
      done: {
        title: 'Alles erledigt. Vielen Dank!',
        text: '{importer} kann jetzt das Nachweispaket erstellen.'
      }
    },
    upload: {
      choose: 'Dokument',
      confirm: 'Felder prüfen',
      visibility: 'Sichtbarkeit',
      addTitle: 'Dokument hinzufügen',
      goesToApproval: 'Nach dem Absenden gibt {name} das Dokument frei, bevor es zählt.'
    },
    mill: {
      simNote: 'Demo: Der Stoffhersteller hat hier kein Konto. Seine Antwort trifft nach einem Moment automatisch ein.'
    },
    approvals: {
      emptyTitle: 'Nichts freizugeben',
      emptyText: 'Dokumente erscheinen hier, nachdem sie abgesendet wurden.',
      offText: 'Die Freigabe durch den Inhaber ist ausgeschaltet. Abgesendete Dokumente zählen sofort.',
      demoNote: 'In der echten App gibt der Inhaber, {name}, in seinem eigenen Konto frei. In dieser Demo entscheiden Sie für ihn.',
      settingLink: 'Freigabe durch den Inhaber ein- oder ausschalten'
    },
    shipment: {
      registerText: 'Die Produktion von {quantity} Stück ist abgeschlossen. Melden Sie die Sendung {id} mit der Handelsrechnung {invoice} an.',
      registerNote: 'Demo: Die Geschichte geht am {date} weiter, nach der Produktion.'
    }
  },

  toast: {
    shipmentRegistered: 'Sendung {id} angemeldet.',
    millReplied: '{mill} hat das Strickprotokoll hochgeladen.',
    requestSent: 'Anfrage an {name} gesendet.',
    millRequestSent: 'Anfrage an {name} gesendet.',
    styleCreated: 'Artikelakte angelegt.',
    planChanged: 'Stoffplan geändert. Die Selbstprüfung wurde erneut ausgeführt.',
    productionSaved: 'Vielen Dank. Die Produktionsdaten sind gespeichert.',
    documentSubmitted: 'Vielen Dank. Das Dokument ist abgesendet.',
    approved: 'Dokument freigegeben.',
    returned: 'Dokument mit Ihrem Kommentar zurückgegeben.',
    withdrawn: 'Dokument zurückgezogen. Bitte prüfen Sie die Felder erneut.',
    actualProductionConfirmed: 'Vielen Dank. Die tatsächliche Produktion ist bestätigt.',
    packCreated: 'Nachweispaket erstellt.',
    claimDateRecorded: 'Antragsdatum erfasst.',
    approvalSetting: 'Freigabe durch den Inhaber {state}geschaltet.',
    posted: 'Ihr Beitrag ist nur auf diesem Gerät gespeichert.',
    exported: 'Ihre Unterlagen sind druckfertig.',
    // The brief fixes this text.
    timeJump: 'Demo: Zeitsprung auf den 03.11.2028 – Produktion fertig, Sendung angemeldet.',
    languageSwitched: 'Sprache auf {lang} gewechselt.'
  },

  error: {
    ownerOnly: 'Das kann nur der Inhaber.',
    shipmentExists: 'Die Sendung ist bereits angemeldet.',
    shipmentNotReady: 'Die Sendung kann angemeldet werden, sobald alle Dokumente vollständig sind und die Regel erfüllt ist.',
    styleExists: 'Die Artikelakte gibt es schon.',
    noStyle: 'Es gibt noch keine Artikelakte.',
    planLocked: 'Der Stoffplan ist gesperrt, weil die Anfrage gesendet wurde.',
    planNotIndonesia:
      'Eine Anfrage ist erst möglich, wenn der Stoff in Indonesien gestrickt werden soll.',
    requestAlreadySent: 'Die Anfrage wurde schon gesendet.',
    noRequest: 'Es gibt noch keine Anfrage.',
    productionLocked:
      'Die Produktionsdaten sind gesperrt, weil die tatsächliche Produktion bestätigt ist.',
    unknownItem: 'Diese Nachweisposition gibt es nicht.',
    notYourUpload: 'Dieses Dokument wird von einem anderen Unternehmen hochgeladen.',
    itemNotOpen: 'Dieses Dokument ist gerade nicht zum Hochladen offen.',
    noDraft: 'Es läuft gerade kein Upload.',
    fieldsNotConfirmed: 'Bitte bestätigen Sie jedes Feld, bevor Sie absenden.',
    visibilityFixed: 'Für dieses Dokument ist die Sichtbarkeit festgelegt.',
    nothingToApprove: 'Dieses Dokument wartet nicht auf eine Freigabe.',
    commentNeeded: 'Bitte schreiben Sie einen kurzen Kommentar.',
    ownerOnly: 'Nur der Inhaber kann diese Einstellung ändern.',
    settingFixed: 'Diese Einstellung ist im Prototyp festgelegt.',
    noShipment: 'Es gibt noch keine Sendung.',
    exporterGateClosed:
      'Die Daten für die Erklärung stehen nicht zur Verfügung, solange die Selbstprüfung nicht „erfüllt die ' +
      'Regel“ mit vollständigen Dokumenten zeigt.',
    actualProductionNeeded: 'Bitte bestätigen Sie zuerst die tatsächliche Produktion.',
    claimUseNotConfirmed:
      'Bitte bestätigen Sie, dass Sie diese Nachweise für einen Präferenzantrag nutzen.',
    exportCheckBlocked: 'Einige Positionen sind noch offen. Bitte prüfen Sie die Liste.',
    noPack: 'Das Nachweispaket gibt es noch nicht.',
    cannotWithdraw: 'Dieses Dokument kann gerade nicht zurückgezogen werden.',
    emptyPost: 'Bitte schreiben Sie etwas, bevor Sie veröffentlichen.',
    notInPrototype: 'Nicht Teil des Prototyps.',
    requiredField: 'Bitte füllen Sie dieses Feld aus.'
  },

  // REVIEW - new block, added when the language switch stopped being
  // tied to persona (any role can now read German, including the
  // mobile side, which previously never needed a German translation).
  mobile: {
    tasks: {
      title: 'Aufgaben',
      viewNext: 'Nächster Schritt',
      viewAll: 'Alle Aufgaben',
      nextStep: 'Ihr nächster Schritt',
      emptyNext: 'Sie haben keine offenen Aufgaben. Vielen Dank!',
      emptyApprovals: 'Keine Dokumente warten auf Ihre Freigabe. Vielen Dank!',
      start: 'Starten',
      requestCard: 'Anfrage von {name} ({company})',
      requestCardBody: '{style} · Produktionsdaten und 3 Dokumente',
      returnedCard: 'Mit Kommentar zurückgegeben von {name}',
      shipmentCard: 'Sendung {id}: tatsächliche Produktion und Ursprungserklärung',
      millCard: 'Anfrage von {name} ({company})',
      millCardBody: 'Strickprotokoll für Stoffcharge {lot}',
      groupStyle: 'Style {style}',
      openItem: 'Öffnen'
    },

    request: {
      title: 'Anfrage',
      requester: 'Angefragt von',
      steps: 'Ihre Schritte',
      progress: '{done} von {total} Ihrer Schritte erledigt',
      whatAndWhy:
        'Musterlabel muss wissen, wo der Stoff gestrickt und wo das Kleidungsstück zugeschnitten und genäht ' +
        'wird, sowie die Dokumente, die das belegen.',
      learnMore: 'Lernkarte lesen'
    },

    production: {
      title: 'Produktionsdaten',
      knittingQuestion: 'Wo wird der Stoff gestrickt?',
      knittingIndonesia: 'Indonesien',
      knittingOther: 'Anderes Land',
      knittingEu: 'In der EU – im Prototyp nicht geprüft',
      millQuestion: 'Welche Mill?',
      millOption: '{name} (geprüft)',
      addMill: 'Neue Mill hinzufügen (nicht im Prototyp)',
      makingUpQuestion: 'Wo wird das Kleidungsstück zugeschnitten und genäht?',
      makingUpOwn: 'In unserer Fabrik in Bandung (Indonesien)',
      makingUpOutside: 'Außerhalb Indonesiens',
      makingUpOther: 'Bei einem anderen Unternehmen in Indonesien – nicht im Prototyp',
      millPrivacy: 'Musterlabel sieht die Länder, nicht den Namen Ihrer Mill.',
      resultTitle: 'Ergebnis der Selbstprüfung',
      nextStep: 'Nächster Schritt'
    },

    millRequest: {
      title: 'Mill anfragen',
      mill: 'Mill',
      contact: 'Kontakt',
      item: 'Strickprotokoll für Stoffcharge {lot} (Single Jersey, {quantity} kg)',
      deadline: 'Frist',
      message: 'Nachricht',
      privacy: 'Das Dokument der Mill ist nur für Ihr Unternehmen und die Mill sichtbar.',
      send: 'Anfrage senden'
    },

    submitted: {
      title: 'Eingereicht',
      sentForApproval: 'An {name} zur Freigabe gesendet. Vielen Dank!',
      complete: 'Vielen Dank. Das Dokument ist vollständig.',
      waitingApproval: 'Wartet auf Freigabe des Inhabers',
      shared: 'Freigegeben',
      returnedTitle: 'Mit Kommentar zurückgegeben',
      uploadNewVersion: 'Felder erneut prüfen',
      backToTasks: 'Zurück zu Aufgaben'
    },

    shipment: {
      title: 'Sendung {id}',
      gateClosed:
        'Die Daten für eine Ursprungserklärung sind nicht verfügbar, da die Selbstprüfung nicht „erfüllt die ' +
        'Regel“ mit vollständigen Dokumenten zeigt.',
      e4Title: 'Tatsächliche Produktion bestätigen',
      e4Text:
        'Zuschnitt und Naht von {quantity} Stück (Style {style}, Stoffcharge {lot}) wurden in unserer Fabrik in ' +
        'Bandung, Indonesien, von {from} bis {to} abgeschlossen.',
      e4Yes: 'Ja, wie geplant abgeschlossen',
      e4No: 'Nein, etwas hat sich geändert',
      e4NoNote: 'Bitte kontaktieren Sie Musterlabel. Nicht Teil des Prototyps.',
      preparedTitle: 'Vorbereitete Daten für die Erklärung',
      preparedOrigin: 'Ursprung: Indonesien',
      preparedEvidence: 'Nachweise',
      e5Title: 'Handelsrechnung mit Ihrer Erklärung hochladen',
      responsibility:
        'Sie erstellen und unterschreiben die Ursprungserklärung auf Ihrer Rechnung und sind dafür ' +
        'verantwortlich. Die App bereitet nur die Daten vor.'
    },

    styles: {
      title: 'Styles',
      empty: 'Noch keine Styles.'
    },

    approvals: {
      title: 'Freigaben',
      needed: 'Ihre Freigabe ist erforderlich',
      count: '{count} wartend',
      privateList: 'Nur Sie sehen diese Liste.',
      submittedBy: 'Eingereicht von {name}, {when}',
      usedFor: 'Verwendet für: {style} für {company}',
      whoWillSee: 'Wer wird es sehen',
      approve: 'Freigeben',
      return: 'Mit Kommentar zurückgeben',
      commentLabel: 'Kommentar',
      commentPlaceholder: 'Zum Beispiel: Bitte das Rechnungsdatum prüfen.',
      commentNeeded:
        'Bitte schreiben Sie einen kurzen Kommentar, damit Ihr Kollege weiß, worauf zu achten ist.',
      doneTitle: 'Vielen Dank, {name}. Die Dokumente sind freigegeben.',
      suggestion: {
        checkDate: 'Bitte das Rechnungsdatum prüfen.',
        checkLot: 'Bitte die Stoffcharge prüfen.'
      }
    },

    companyTasks: {
      title: 'Aufgaben des Unternehmens',
      note: 'Die Aufgabenliste Ihres Unternehmens, nur lesbar.'
    },

    mill: {
      doneTitle: 'Vielen Dank, {name}.',
      doneBody: '{company} hat das Strickprotokoll erhalten.'
    },

    profile: {
      title: 'Profil'
    }
  },

  // REVIEW
  owner: {
    navDetails: 'Dokumente',
    whoSignsIn: 'Wer meldet sich an?',
    does: {
      dewi: 'Trägt die Produktionsdaten ein, lädt die Dokumente hoch, bereitet die Sendung vor.',
      budi: 'Gibt Dokumente frei oder zurück, bevor sie mit dem Kunden geteilt werden.'
    },
    waitTitle: 'Wartet auf {name}',
    waitText: 'Dokumente, die auf die Freigabe durch den Inhaber warten: {count}. Sie zählen erst nach seiner Freigabe.',
    demoSwitch: 'In dieser Demo können Sie auch {name} spielen.',
    switchCta: 'Als {name} anmelden',
    privateList: 'Nur Sie sehen diese Liste. Ihre Entscheidung geht an Ihre Kollegin, nicht an den Kunden.',
    switchOwnerOnly: 'Nur der Inhaber kann das ändern.'
  },

  // REVIEW
  overview: {
    nav: 'Übersicht',
    hello: 'Hallo, {name}',
    today: 'Demo-Datum: {date}',
    orderEyebrow: 'Bestellung in Prüfung',
    readyTitle: 'Bereit für den Zoll?',
    readyIntro: 'Was Ihr Zollagent ({name}, {company}) für den Präferenzantrag braucht.',
    ready: {
      rule: 'Selbstprüfung zeigt „erfüllt die Regel“',
      evidence: 'Nachweise von Produzent und Stoffhersteller ({complete} von {total} vollständig)',
      production: 'Tatsächliche Produktion vom Ausführer bestätigt',
      invoice: 'Handelsrechnung mit der Erklärung zum Ursprung',
      pack: 'Nachweispaket für den Zollagenten erstellt',
      claim: 'Antragsdatum erfasst'
    },
    done: 'Erledigt',
    open: 'Offen',
    dutyTitle: 'Worum es geht',
    saving: 'mögliche Ersparnis nach Gebühren (Schätzung)',
    orderValue: 'Rechnungswert der Bestellung',
    dutyWithout: 'Zoll ohne CEPA-Präferenz ({rate} %)',
    dutyWith: 'Zoll mit CEPA-Präferenz ({rate} %)',
    fees: 'Gebühren dieser App',
    feesDetail: 'Gebühren: {caseFee} für den Artikelfall und {shipFee}, wenn Sie die Nachweise für einen Präferenzantrag nutzen.',
    dutyNote:
      'Schätzung auf Basis des Rechnungswerts. Der Zollwert kann abweichen, und die Präferenz gilt nur, wenn der ' +
      'Zoll den Antrag anerkennt. Keine rechtliche Aussage.',
    activity: 'Was zuletzt passiert ist',
    allActivity: 'Gesamten Verlauf anzeigen'
  },

  // REVIEW
  help: {
    open: 'Hilfe: {title}'
  },

  // REVIEW
  course: {
    title: 'Kurse',
    listIntro: 'Kurze Kurse: zwei Karten lesen, dann mit drei Fragen prüfen, ob es sitzt.',
    meta: '{cards} Karten · {questions} Fragen',
    notStarted: 'Nicht begonnen',
    started: 'Begonnen',
    score: '{correct} von {total} richtig',
    read: '1. Lesen',
    check: '2. Selbst prüfen',
    right: 'Richtig',
    notQuite: 'Nicht ganz',
    again: 'Noch einmal',
    course1: {
      title: 'CEPA-Ursprung für Strickbekleidung',
      intro: 'Welche Regel für ein zugeschnittenes und genähtes T-Shirt gilt und was Sie tun können, wenn der Stoff importiert ist.',
      q1: {
        text: 'Ein T-Shirt wird in Bandung aus Jersey genäht, der in China gestrickt und in Indonesien nicht weiterverarbeitet wurde. Erfüllt es die Regel?',
        o1: 'Ja, weil es in Indonesien genäht wird.',
        o2: 'Nein, der Stoff muss auch in Indonesien gestrickt sein.',
        explain: 'Für zugeschnittene und genähte Strickbekleidung lautet die Regel: Stricken und Konfektionierung (einschließlich Zuschneiden). Nähen allein reicht nicht.'
      },
      q2: {
        text: 'Der Jersey wird in Majalaya gestrickt, das Garn ist aber importiert. Kann die Regel erfüllt sein?',
        o1: 'Ja, das Garn darf aus einem anderen Land kommen.',
        o2: 'Nein, auch das Garn muss aus Indonesien stammen.',
        explain: 'Die Regel verlangt Stricken und Konfektionierung in Indonesien. Das Garn darf importiert sein.'
      },
      q3: {
        text: 'Die Selbstprüfung zeigt „erfüllt die Regel nicht“, weil der Stoff im Ausland gestrickt wird. Was kann das Label tun?',
        o1: 'In Indonesien gestrickten Stoff oder Stoff mit EU-Ursprung verwenden oder ohne CEPA-Präferenz liefern lassen.',
        o2: 'Ein Logo auf das fertige T-Shirt drucken.',
        o3: 'Nichts. Die App entscheidet, und die Entscheidung ist endgültig.',
        explain: 'Der Stoff lässt sich vor der Bestellung noch ändern. Die App zeigt nur eine Selbstprüfung, sie entscheidet nicht.'
      }
    },
    course2: {
      title: 'Ihre erste Sendung mit Präferenz',
      intro: 'Wer die Erklärung zum Ursprung abgibt, wer den Präferenzantrag stellt und wie lange Unterlagen aufbewahrt werden.',
      q1: {
        text: 'Wer gibt die Erklärung zum Ursprung ab?',
        o1: 'Der Einführer in Deutschland.',
        o2: 'Der Ausführer in Indonesien, auf der Rechnung oder einem anderen Dokument, das die Ware beschreibt.',
        o3: 'Die App.',
        explain: 'Der Ausführer gibt die Erklärung ab und ist dafür verantwortlich, dass sie stimmt. Der Einführer stellt den Präferenzantrag.'
      },
      q2: {
        text: 'Wie lange bewahrt der Einführer die Erklärung zum Ursprung auf?',
        o1: 'Bis die Ware überlassen ist.',
        o2: 'Mindestens drei Jahre ab dem Präferenzantrag.',
        o3: 'Mindestens vier Jahre ab der Erklärung.',
        explain: 'Einführer: mindestens drei Jahre ab dem Antrag. Ausführer: mindestens vier Jahre ab der Erklärung. Nationales Recht kann längere Fristen verlangen.'
      },
      q3: {
        text: 'Alle Dokumente sind „vollständig“. Heißt das, der Zoll erkennt den Antrag an?',
        o1: 'Ja, vollständige Dokumente garantieren den niedrigeren Zoll.',
        o2: 'Nein. Es ist eine Selbstprüfung. Der Zoll kann den Antrag vor oder nach der Überlassung der Ware prüfen.',
        explain: 'Der Einführer ist für den Antrag verantwortlich, und der Zoll kann ihn prüfen. „Vollständig“ ist keine rechtliche Entscheidung.'
      }
    }
  },

  // REVIEW
  forum: {
    allCircles: 'Alle Lernkreise',
    ask: 'Fragen oder teilen',
    kind: { question: 'Frage', experience: 'Erfahrung' },
    kindQuestion: 'Was möchten Sie schreiben?',
    kindLong: {
      question: 'Eine Frage: Ich habe ein Problem, kann jemand helfen?',
      experience: 'Eine Erfahrung: Das hat uns geholfen'
    },
    circle: 'Lernkreis',
    titleLabel: 'Titel',
    textLabel: 'Ihr Text',
    needBoth: 'Bitte ergänzen Sie Titel und Text.',
    solved: 'Beantwortet',
    replies: 'Antworten: {count}',
    reply: 'Antworten',
    helpful: 'Hilfreich ({count})',
  },

  // --------------------------------------- wer ist beteiligt (alle Parteien)

  parties: {
    nav: 'Wer ist beteiligt',
    title: 'Wer ist beteiligt',
    sub: 'Ein Auftrag, sechs Beteiligte. Jeder sieht, was sein Schritt braucht, und nicht mehr.',
    chainTitle: 'So wandern die Nachweise',
    chainIntro: 'Von der Strickmaschine bis zur Einfuhranmeldung, in der Reihenfolge des Ablaufs.',
    chain: {
      mill: { title: 'Stoffhersteller', text: 'Strickt den Stoff und schickt das Strickprotokoll.' },
      exporter: { title: 'Ausführer', text: 'Sammelt die Dokumente. Der Inhaber gibt frei, was das Unternehmen verlässt.' },
      app: { title: 'WeaveBridge', text: 'Prüft die Regel und führt die gemeinsame Akte mit Verlauf.' },
      importer: { title: 'Einführer', text: 'Erstellt das Nachweispaket und die Daten für die Anmeldung.' },
      broker: { title: 'Zollagent', text: 'Gibt die Einfuhranmeldung mit dem Präferenzantrag ab.' },
      customs: { title: 'Deutscher Zoll', text: 'Erhält die Anmeldung in ATLAS und entscheidet über die Präferenz.' }
    },
    listTitle: 'Wer sieht was',
    you: 'Sie',
    does: 'Aufgabe',
    delivers: 'Liefert',
    sees: 'Sieht',
    hidden: 'Sieht nicht',
    status: {
      account: 'Eigenes Konto in der Demo',
      secondUser: 'Eigene Anmeldung im Konto des Ausführers',
      simulated: 'In der Demo simuliert',
      receives: 'Erhält einen Link und eine Datendatei',
      noAccess: 'Kein Zugang zu WeaveBridge',
      moderates: 'Moderiert die Lernkreise'
    },
    label: {
      does: 'Prüft, ob ein Artikel die CEPA-Präferenz nutzen kann, und beantragt den niedrigeren Zoll.',
      delivers: 'Den Artikel, den Stoffplan, die Anfrage nach Nachweisen und das Nachweispaket.',
      sees: 'Das Prüfergebnis, den Stand jedes Dokuments und die Dokumente, die der Ausführer freigibt.',
      hidden: 'Den Namen des Stoffherstellers und Dokumente, die der Ausführer für sich behält.'
    },
    exporter: {
      does: 'Erfasst die Produktionsdaten, lädt die Dokumente hoch und gibt die Erklärung zum Ursprung ab.',
      delivers: 'Produktionsdaten, Stoff-Einkaufsrechnung, Produktionsauftragsbestätigung und die Handelsrechnung mit der Erklärung zum Ursprung.',
      sees: 'Den ganzen Auftrag, auch den Namen des Stoffherstellers.',
      hidden: 'Andere Artikel und Lieferanten des Einführers.'
    },
    owner: {
      does: 'Gibt Dokumente frei, bevor sie das Unternehmen verlassen. Nur der Inhaber kann diesen Schritt abschalten.',
      delivers: 'Freigabe oder Rückgabe mit Kommentar.',
      sees: 'Alles, was der Ausführer sieht, dazu die Liste der Freigaben.',
      hidden: 'Nichts in diesem Auftrag.'
    },
    mill: {
      does: 'Strickt den Stoff und beantwortet die Anfrage des Ausführers nach dem Strickprotokoll.',
      delivers: 'Das Strickprotokoll und die Stoff-Einkaufsrechnung.',
      sees: 'Nur die Anfrage des Ausführers.',
      hidden: 'Den Einführer und den übrigen Auftrag.'
    },
    millName: 'Der Stoffhersteller',
    millPerson: 'Name und Ort bleiben bei {exporter}',
    broker: {
      does: 'Gibt für den Einführer die Einfuhranmeldung in ATLAS ab und beantragt die CEPA-Präferenz.',
      delivers: 'Die Einfuhranmeldung und ihr Datum, das Antragsdatum.',
      sees: 'Das Nachweispaket und die Daten für die Anmeldung, sobald der Einführer sie sendet.',
      hidden: 'Dokumente, die der Ausführer für sich behält, und den Verlauf der Artikelakte.'
    },
    customs: {
      name: 'Deutscher Zoll',
      person: 'Zollstelle der Einfuhr',
      does: 'Entscheidet, ob die Präferenz gilt. Kann die Erklärung zum Ursprung anfordern und eine Prüfung mit Indonesien einleiten.',
      delivers: 'Die Entscheidung über die Anmeldung.',
      sees: 'Was der Zollagent in ATLAS anmeldet. Auf Anfrage: die Erklärung zum Ursprung und die Nachweise.',
      hidden: 'WeaveBridge selbst. Der Zoll nutzt die App nicht.'
    },
    team: {
      name: 'WeaveBridge',
      person: 'Community-Managerin und FTA-Berater',
      does: 'Prüft jedes Unternehmen vor der Aufnahme und moderiert die Lernkreise.',
      delivers: 'Unternehmensprüfungen, Lernkarten und Antworten in den Lernkreisen.',
      sees: 'Die Lernkreise.',
      hidden: 'Die Artikelakten und ihre Dokumente.'
    },
    confidentialTitle: 'Der Name des Stoffherstellers bleibt beim Ausführer',
    confidentialText:
      'Viele indonesische Hersteller schützen ihre Stofflieferanten. Musterlabel sieht, dass das Strickprotokoll ' +
      'vorliegt und die Regel erfüllt, aber nicht, wer den Stoff hergestellt hat. Der Ausführer kann das Dokument ' +
      'dem Zoll auf Anfrage zeigen.'
  },

  // --------------------------------------- Daten für die Einfuhranmeldung

  customs: {
    open: 'Daten für die Einfuhranmeldung',
    title: 'Daten für die Einfuhranmeldung',
    intro:
      'WeaveBridge übergibt diese Daten an Ihren Zollagenten, damit niemand sie doppelt eintippt. Der Zollagent ' +
      'prüft sie und gibt die Einfuhranmeldung in ATLAS ab. WeaveBridge meldet selbst nichts beim Zoll an.',
    statusNotSent: 'Noch nicht an den Zollagenten gesendet.',
    statusSent: 'Am {date} an {name} ({company}) gesendet.',
    simulatedNote: 'Simuliert: Im Prototyp verlässt nichts diesen Browser.',
    fromAppTitle: 'Aus WeaveBridge, in diesem Auftrag geprüft',
    brokerTitle: 'Ergänzt der Zollagent',
    row: {
      importer: 'Einführer',
      exporter: 'Ausführer',
      goods: 'Ware',
      commodity: 'Warennummer (KN)',
      quantity: 'Menge',
      origin: 'Ursprungsland',
      preference: 'Beantragte Präferenz',
      proof: 'Präferenznachweis',
      invoiceValue: 'Rechnungswert',
      selfCheck: 'Selbstprüfung der Regel',
      evidence: 'Nachweispaket',
      customsValue: 'Zollwert',
      netMass: 'Eigenmasse und Packstücke',
      documentCode: 'Codierung des Präferenznachweises',
      exporterRef: 'Referenznummer des Ausführers',
      transport: 'Transport und Ankunft'
    },
    value: {
      preference: 'CEPA EU–Indonesien, Zollpräferenz (Code 300, der Zollagent bestätigt ihn)',
      proof: 'Erklärung zum Ursprung auf Handelsrechnung {invoice} vom {date}',
      evidence: '{id}, erstellt am {date}',
      customsValue: 'Rechnungswert plus Fracht und Versicherung bis zur EU-Grenze. Die Lieferbedingung ist FOB, diese Kosten kommen also hinzu.',
      netMass: 'Aus der Packliste.',
      documentCode: 'Legt der deutsche Zoll fest, sobald CEPA gilt. Der Zollagent trägt die aktuelle Codierung ein.',
      exporterRef: 'Wie in der Erklärung zum Ursprung angegeben. Welche Nummer indonesische Ausführer unter CEPA nutzen, ist noch offen.',
      transport: 'Vom Spediteur: Konnossement, Schiff und Ankunftshafen.'
    },
    duty: 'Zoll auf den Rechnungswert: {without} ohne Präferenz, {with} mit Präferenz (Schätzung).',
    handOver: 'Übergabe',
    send: 'An Zollagenten senden',
    sendHint: 'Im Prototyp simuliert. Die Daten bleiben in diesem Browser.',
    download: 'Datendatei herunterladen',
    downloadHint: 'Eine JSON-Datei, die die Zollsoftware des Zollagenten lesen könnte. Das Format ist unser eigener Entwurf.',
    sent: 'An den Zollagenten gesendet',
    pathTitle: 'So kommen die Daten zum Zoll',
    path: {
      app: { title: 'WeaveBridge', text: 'Nachweispaket und Daten, in diesem Auftrag geprüft.' },
      broker: { title: 'Zollagent', text: 'Heute eine Datei oder ein sicherer Link. Geplant: eine direkte Schnittstelle zur Zollsoftware des Zollagenten.' },
      atlas: { title: 'ATLAS, deutscher Zoll', text: 'Einfuhranmeldung mit dem Präferenzantrag.' },
      back: { title: 'Zurück zu WeaveBridge', text: 'Der Zollagent meldet das Antragsdatum, und Sie erfassen es hier.' }
    },
    hub:
      'Später: Mit der EU-Zollreform sollen Zolldaten an einen gemeinsamen EU-Zolldatenknoten (EU Customs Data Hub) ' +
      'gehen. Die freiwillige Nutzung ist ab 2031 geplant. WeaveBridge würde dieselben Daten dann dorthin liefern.',
    asOf: 'Stand November 2026. Codierungen und Termine müssen neu geprüft werden, sobald CEPA gilt.',
    toastSent: 'An {name} gesendet. Vielen Dank.',
    toastDownloaded: 'Datendatei heruntergeladen.'
  },

  demo: {
    title: 'Demo',
    chapters: 'Kapitel der Demo-Geschichte',
    people: 'Person',
    parties: 'Wer ist beteiligt',
    close: 'Demo-Leiste ausblenden',
    chapter: {
      A: 'Start',
      B: 'Anfrage gesendet',
      C: 'Inhaber gibt frei',
      D: 'Sendung',
      E: 'Nachweispaket',
      F: 'Präferenzantrag'
    }
  },
};
