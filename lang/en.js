/*
 * lang/en.js - English interface strings (the master language).
 *
 * English is always complete: it is the course language and the
 * fallback for every other language (team brief spec/06 section 4).
 *
 * House rules for the wording (brief spec/06 section 8). Never write:
 * missing, overdue, failed, late, error, warning, rejected. Write
 * instead: still needed, due on, not yet, returned with comment. Thank
 * the user after a completed action. No rankings or comparisons between
 * suppliers anywhere.
 *
 * One sentence per key, with {placeholders}. Never join fragments into
 * a sentence in code: word order differs between languages.
 */

window.FOC = window.FOC || {};
FOC.lang = FOC.lang || {};

FOC.lang.en = {
  design: {
    examples: 'Explore example styles',
    costDetails: 'View calculation',
    workspace: 'Workspace',
    checksComplete: '{complete} of {total} complete',
    customsHelp: 'What does customs need?'
  },
  app: {
    name: 'Fabric Origin Check & Learning Circles',
    tagline:
      'Check one garment against the CEPA rules of origin together, collect the evidence, and learn the rules.',
    protoBar: 'Prototype · fictional data',
    controls: 'Controls'
  },

  lang: {
    en: 'English',
    de: 'Deutsch',
    id: 'Bahasa Indonesia',
    xx: 'Pseudo-locale (text expansion)'
  },

  common: {
    skipToMain: 'Skip to main content',
    primaryNav: 'Main navigation',
    pageTitle: 'Origin Check – Fabric Origin Check & Learning Circles (prototype)',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    saveAndCheck: 'Save and run the self-check',
    close: 'Close',
    back: 'Back',
    next: 'Continue',
    submit: 'Submit',
    send: 'Send',
    open: 'Open',
    view: 'View',
    edit: 'Edit',
    print: 'Print or save as PDF',
    copy: 'Copy text',
    copied: 'Copied.',
    copyFallback: 'Please select the text and copy it.',
    undo: 'Undo',
    yes: 'Yes',
    no: 'No',
    on: 'on',
    off: 'off',
    none: '–',
    optional: 'optional',
    required: 'required',
    readOnly: 'Read-only',
    thanks: 'Thank you.',
    notInPrototype: 'Not part of the prototype.',
    selfCheckNote: 'Self-check, not a legal decision.',
    importerResponsible: 'Self-check, not a legal decision. The importer is responsible for the duty claim.',
    demoData: 'Demo data: all companies, people and documents are fictional.',
    showMore: 'Show more',
    showLess: 'Show less',
    search: 'Search',
    searchPlaceholder: 'Search…',
    noResults: 'Nothing matches your search yet.',
    heldLock: 'Held by the producer',
    language: 'Language'
  },

  nav: {
    styles: 'Styles',
    shipments: 'Shipments',
    learn: 'Learn',
    glossary: 'Glossary',
    cases: 'Case library',
    circles: 'Learning circles',
    company: 'Company',
    tasks: 'Tasks',
    approvals: 'Approvals',
    profile: 'Profile'
  },

  header: {
    viewingAs: 'Viewing as {role}',
    switchPersona: 'Switch persona',
    feedback: 'Give feedback',
    verified: 'Verified'
  },

  time: {
    berlin: 'Berlin',
    jakarta: 'Jakarta',
    wib: 'WIB',
    due: 'Due {when}',
    on: 'on {date}',
    at: 'at {when}'
  },

  country: {
    ID: 'Indonesia',
    DE: 'Germany',
    EU: 'European Union',
    CN: 'China',
    VN: 'Vietnam',
    TR: 'Türkiye',
    IN: 'India',
    OTHER: 'another country'
  },

  unit: {
    kg: 'kg',
    pcs: 'pcs',
    gsm: 'g/m²'
  },

  result: {
    MEETS: 'Meets the rule',
    DOES_NOT_MEET: 'Does not meet the rule',
    UNCLEAR: 'Unclear'
  },

  docStatus: {
    complete: 'Complete ({complete} of {total})',
    partial: 'Still needed ({complete} of {total} complete)',
    notRequested: 'Not requested'
  },

  itemState: {
    needed: 'Still needed',
    requested: 'Requested from the mill',
    awaitingApproval: 'Waiting for owner approval',
    returned: 'Returned with comment',
    complete: 'Complete',
    completeHeld: 'Complete · held by the producer',
    labelInProgress: 'In progress at the producer',
    labelAwaitingApproval: 'Waiting for approval at the producer'
  },

  visibility: {
    producer: 'PT Contoh Garmen Bandung only',
    producerAndLabel: 'PT Contoh Garmen Bandung and Musterlabel GmbH',
    millAndProducer: 'PT Contoh Rajut Majalaya and PT Contoh Garmen Bandung',
    question: 'Who can see this document?',
    producerOption: 'Only PT Contoh Garmen Bandung (our company)',
    producerAndLabelOption: 'PT Contoh Garmen Bandung and Musterlabel GmbH',
    fixedNote: 'For this document the visibility is fixed: {value}',
    labelWillSee: 'Musterlabel will see: {value}',
    labelSeesStatusOnly: '{document} – {state} – held by you',
    labelSeesDocument: 'the document with all confirmed fields',
    customsNote:
      'If customs needs the document later, you can share it yourself, or the request comes to you through the ' +
      'Indonesian authorities (CEPA Art. 3.25).',
    millNote:
      'Visible to: PT Contoh Garmen Bandung (your customer). Further sharing needs your consent (not part of the ' +
      'prototype).'
  },

  // ------------------------------------------------------------ the rule

  rule: {
    selfCheck: 'Rule self-check',
    documents: 'Documents',
    name: {
      ch61: 'Chapter 61, knitting and making-up',
      ch62: 'Chapter 62, weaving and making-up, or making-up preceded by printing'
    },
    ruleLine: 'Rule: CEPA Annex 3-B, Chapter 61 – knitting and making-up (including cutting)',
    versionLine: 'Rule text: negotiated text of 2025 (demo) · rule set {ruleSet}',
    productType: 'Product type',
    ruleText: 'Rule',
    plainLanguage: 'In plain language',
    plainText:
      'The fabric must be knitted in Indonesia, and the garment must be cut and sewn in Indonesia. The yarn may ' +
      'be imported. Materials originating in the EU also count (CEPA Art. 3.3), but this case is not checked in ' +
      'the prototype.',
    othersRule: 'Other rule in this chapter',
    othersNotApplicable: 'Not applicable: this garment is cut and sewn.',

    part: {
      knitting: 'knitting',
      makingUp: 'making-up',
      both: 'knitting and making-up'
    },

    knitting: {
      indonesiaWithMill: 'Indonesia ({mill})',
      indonesiaMillHeld: 'Indonesia (mill name held by the producer)'
    },

    makingUp: {
      indonesiaOwnFactory: 'Indonesia ({producer})'
    },

    reason: {
      R1:
        'The planned fabric is knitted in {country} and not further processed in Indonesia. For this cut-and-sewn ' +
        'garment, knitting and making-up must take place in Indonesia.',
      R2: 'The fabric is not decided yet. The result depends on where the fabric is knitted.',
      R3:
        'Production data from {producer} are still needed: where is the fabric knitted, and where is the garment ' +
        'cut and sewn?',
      R4:
        'Knitting: {knittingText}. Making-up including cutting: {makingUpText}. This meets the rule, based on the ' +
        'data provided by {producer} on {date}.',
      R5:
        'Based on the data provided by {producer} on {date}, {failedPart} does not take place in Indonesia.',
      R6:
        "The documents do not match each other or the production data yet ({checkList}). Please check the fields " +
        "and use “Withdraw and check again” on the document concerned.",
      R6Label: 'The documents do not match each other or the production data yet. The producer is checking.',
      R6Mill: 'Please check the knitting record again.'
    },

    check: {
      sameLot: 'same fabric lot',
      sameFabricQuantity: 'same fabric quantity',
      knittingLocation: 'knitting location',
      makingUpLocation: 'cutting and sewing location',
      sameStyleAndQuantity: 'same style and quantity'
    }
  },

  legal: {
    ruleSource: 'Negotiated text of 2025 (demo). To be replaced by the text published in the Official Journal.',
    statementTitle: 'Statement on origin (CEPA Annex 3-C)',
    statementDraftLabel: 'Draft – the exporter completes, signs and is responsible',
    statementFootnote:
      'Exporter reference number: the field may be left blank if no number has been assigned under Indonesian ' +
      'rules (Annex 3-C, footnote 4). If a number has been assigned, a signature is not required (footnote 7). ' +
      'The Indonesian rules for the CEPA are not yet published.',
    dutyLine:
      'Duty without CEPA preference: {without} %. With CEPA preference: {with} %. Please confirm the code with ' +
      'your customs broker.',
    retentionImporter:
      'Keep the statement on origin at least until {date} ({years} years from the claim, CEPA Art. 3.22; ' +
      'national law may require longer).',
    retentionExporter:
      'Keep your records at least until {date} ({years} years from the statement, CEPA Art. 3.22; national law may require ' +
      'longer).',
    retentionStorageNote:
      'In the real app the records stay stored for the retention period. In this prototype they are stored only ' +
      'in your browser.'
  },

  // -------------------------------------------------- items and documents

  item: {
    E0: { title: 'Planned production data', short: 'Enter data' },
    E1: { title: 'Fabric purchase invoice', short: 'Upload' },
    E2: { title: 'Knitting record of the fabric lot', short: 'Ask your mill' },
    E3: { title: 'Production order confirmation', short: 'Upload' },
    E4: { title: 'Confirmation of actual production', short: 'Confirm' },
    E5: { title: 'Commercial invoice with the statement on origin', short: 'Upload' },
    providedBy: 'Provided by',
    responsible: 'Responsible company',
    millViaProducer: 'your producer asks its mill',
    requiredForRule: 'Required for this rule'
  },

  doc: {
    D1: { title: 'Fabric invoice' },
    D2: { title: 'Knitting record' },
    D3: { title: 'Production order confirmation' },
    D4: { title: 'Commercial invoice with statement on origin' },
    demoOnly: 'Prototype: demo documents only.',
    chooseDemo: 'Choose a demo document',
    takePhoto: 'Take a photo',
    chooseFile: 'Choose a file',
    neverLeavesDevice: 'The file never leaves your device. Nothing is uploaded to a server.',
    reading: 'Reading the document … (AI)',
    tapToEnlarge: 'Tap the document to enlarge it.',
    aiBadge: 'AI-read · not confirmed',
    confirmedByYou: 'Confirmed by you',
    correctedByYou: 'Corrected by you',
    correctedBy: 'Corrected by {name}',
    confirmBanner: 'Please compare each field with the document. Only confirmed fields count.',
    confirmCount: '{done} of {total} confirmed',
    withdraw: 'Withdraw and check again',
    withdrawHint: 'You can take the document back, check the fields again and submit it once more.'
  },

  field: {
    supplier: 'Supplier',
    mill: 'Fabric mill',
    invoiceNumber: 'Invoice number',
    invoiceDate: 'Invoice date',
    orderNumber: 'Order number',
    buyerPo: "Buyer and buyer's PO",
    fabric: 'Fabric',
    fabricLot: 'Fabric lot',
    lotNumber: 'Lot number',
    fabricQuantityKg: 'Quantity',
    quantityPcs: 'Quantity',
    totalValue: 'Total value',
    knittingPeriod: 'Knitting period',
    knittingLocation: 'Knitting location',
    knittingCountry: 'Knitting country',
    makingUpCountry: 'Cutting and sewing country',
    plannedPeriod: 'Planned production period',
    style: 'Style',
    statementFound: 'Statement on origin found'
  },

  // ----------------------------------------------------- people and roles

  role: {
    label: 'Sourcing manager, German label',
    producer: 'Export and merchandising staff, Indonesian producer',
    owner: 'Owner, Indonesian producer',
    mill: 'Admin, Indonesian fabric mill',
    none: 'No persona chosen'
  },

  person: {
    role: {
      sourcing: 'Sourcing manager',
      compliance: 'Compliance',
      exportStaff: 'Export and merchandising',
      owner: 'Owner',
      productionManager: 'Production manager',
      millAdmin: 'Admin',
      knittingSupervisor: 'Knitting supervisor',
      customsBroker: 'Customs broker',
      communityManager: 'Community manager',
      ftaAdvisor: 'FTA advisor'
    },
    twoStepActive: 'Two-step sign-in active',
    anonymousMember: 'Anonymous member (verified company)'
  },

  honorific: {
    ibu: 'Ibu',
    bapak: 'Bapak',
    tip:
      "Many Indonesians use one name or are addressed by their first name with “Ibu” (Ms) or “Bapak” (Mr)."
  },

  company: {
    type: {
      label: 'Fashion label (importer)',
      producer: 'Garment producer and exporter',
      mill: 'Fabric mill',
      broker: 'Customs broker'
    },
    typeLabel: 'Type',
    location: 'Location',
    identifiers: 'Identifiers',
    verification: 'Verification',
    verifiedOn: 'Verified {date}',
    team: 'Team',
    ownerApprovalTitle: 'Owner approval before sharing',
    ownerApprovalExplain:
      'In many companies the owner decides what is shared with customers. You can switch this on or off.',
    ownerApprovalOwnerOnly: 'Changed only by the owner.',
    ownerApprovalFixedOff: 'Owner approval: off (fixed in the prototype).',
    ownerApprovalEffect:
      'A change applies to documents submitted after the change. Documents already waiting stay waiting until ' +
      'the owner decides.',
    inviteColleague: 'Invite colleague (not in prototype)'
  },

  verify: {
    method: {
      musterlabel:
        'VAT ID checked automatically (EU VIES); EORI and commercial register checked by hand; authority of the ' +
        'admin checked by Sari Putri (community manager).',
      contohgarmen:
        'NIB document compared with the OSS search by Sari Putri; authority of the admin checked (video call).',
      contohrajut: 'NIB document compared with the OSS search by Sari Putri; authority of the admin checked.',
      contohbusana: 'NIB document compared with the OSS search by Sari Putri.'
    }
  },

  // ------------------------------------------------------------- history

  history: {
    title: 'History',
    provided: 'provided',
    changed: 'changed',
    approved: 'approved',
    returned: 'returned',
    waitingApproval: 'Waiting for owner approval.',
    complete: 'Complete.',
    H1: '{user} created the style file. Case fee {fee} recorded.',
    H2: 'Self-check: {result}.',
    H3: '{user} changed the fabric plan to “{plan}”. Self-check: {result}.',
    H4: 'Request sent to {company}, due {deadline}. Fabric plan locked.',
    H5: '{user} {action} the production data. Self-check: {result}.',
    H6: '{user} submitted the {document} ({fields} fields confirmed, {corrected} corrected). Visible to: {visibility}. {followUp}',
    H7: '{user} asked {mill} for the knitting record.',
    H8: '{user} submitted the {document} ({fields} fields confirmed, {corrected} corrected). Visible to: {visibility}. {followUp}',
    H9: '{user} submitted the {document}. Visible to: {visibility}.',
    H10: '{user} {decision} the {document}.',
    H11: '{user} confirmed the {document} again and submitted it.',
    H12: '{company} registered shipment {shipmentId} ({quantity} pcs, invoice {invoice}).',
    H13: '{user} confirmed the actual production (completed as planned).',
    H14: '{user} submitted the {document}. {followUp}',
    H15: '{user} created the evidence pack for {shipmentId} and confirmed its use for a duty claim. Fee {fee}.',
    H16: '{user} recorded the claim date {date}.',
    HX_withdraw: '{user} withdrew the {document} to check it again.',
    HX_approvalSetting: '{user} switched the owner approval {state}.',
    HX_export: '{user} exported own records.',
    HX_customsSent: '{user} sent the data for the import declaration of {shipmentId} to {name} ({company}).',
    // The importer's view: the mill is never named.
    H7Label: '{user} asked the fabric mill for the knitting record.',
    H9Label: 'The fabric mill submitted the knitting record. Visible to: {visibility}.',
    theFabricMill: 'the fabric mill',
    labelApprovedByProducer: 'Document approved by the producer.',
    empty: 'Nothing has happened in this style file yet.'
  },

  // --------------------------------------------- machine-translation block

  mt: {
    label: 'Machine translation',
    fromLang: 'Original language: {lang}',
    showOriginal: 'Show original',
    hideOriginal: 'Hide original',
    original: 'Original',
    simulatedOnly: 'Machine translation is simulated only for the demo texts.'
  },

  // ---------------------------------------------------- S-00 start page

  // ------------------------------------------------------- S-01 sign in

  // -------------------------------------------------- learn, glossary etc.

  learn: {
    title: 'Learn cards',
    intro: 'Short cards on the rules, written for people who are not customs experts.',
    read: 'Read',
    example: 'Example',
    source: 'Source',
    related: 'Related cards',
    contentNote: 'Self-check content, not legal advice.',
    notTranslated: 'This text is not yet available in your language. It is shown in English.',
    tag: { ch61: 'Chapter 61', ch62: 'Chapter 62', procedures: 'Procedures' }
  },

  glossary: {
    title: 'Glossary',
    intro: 'The terms this app uses, in all three languages. Use these words, not synonyms.',
    localTerms: 'Local fabric and trade words',
    needsReview: 'Indonesian term to be confirmed by the Indonesian team',
    colEn: 'English',
    colDe: 'Deutsch',
    colId: 'Bahasa Indonesia'
  },

  cases: {
    title: 'Case library',
    intro: 'Anonymised demo cases, reviewed before publishing.',
    filterAll: 'All',
    filterCh61: 'Chapter 61',
    filterCh62: 'Chapter 62',
    filterCurrent: 'Current',
    filterOutdated: 'Outdated',
    statusCurrent: 'Current',
    statusOutdated: 'Outdated',
    situation: 'Situation',
    whatHappened: 'What happened',
    lesson: 'Lesson',
    ruleSet: 'Rule set: {ruleSet}',
    review: 'Demo review: {name} ({role}, fictional) · rule set {ruleSet}',
    outdatedBanner:
      'Outdated: this case is based on the demo rule set {ruleSet}. Do not use it for new decisions.',
    tag: {
      ch61: 'Chapter 61',
      ch62: 'Chapter 62',
      knitting: 'knitting',
      printing: 'printing',
      westJava: 'West Java',
      valueLimit: 'value limit',
      outdated: 'outdated'
    }
  },

  circles: {
    title: 'Learning circles',
    intro: 'Ask questions and read what others have learned. Moderated by advisors.',
    members: '{count} members',
    lastActivity: 'Last activity {date}',
    languages: 'Languages: {list}',
    newQuestion: 'New question',
    goodAnswer: 'Good answer · suggested for the case library',
    moderatorBadge: 'Moderator',
    postPlaceholder: 'Write your question or answer…',
    anonymousToggle: 'Post anonymously to other users',
    anonymousNote:
      'Your company stays verified in the background. Moderators can see who you are.',
    post: 'Post',
    savedLocally: 'Saved on this device only.',
    emptyThread: 'No posts in this thread yet.'
  },

  thread: {
    thread1: { title: 'Knitted in Majalaya from imported yarn – does it still meet the rule?' },
    thread2: { title: 'Our customs broker is asking for the statement on origin' },
    thread3: { title: 'Is a printed logo enough for the printing rule?' },
    thread4: { title: 'How long do we keep the statement on origin?' },
    thread5: { title: 'What helped us: ask for the value data before the order' }
  },

  // --------------------------------------------------- the style and demo

  style: {
    garmentType: { knitTeeCutSewn: 'T-shirt, knitted, cut and sewn' },
    garmentTypeLabel: 'Garment type',
    shipmentMonth: { nov2028: 'Shipment November 2028' },
    name: 'Name',
    id: 'Style',
    hs: 'HS subheading',
    cn: 'CN code',
    material: 'Material',
    producer: 'Producer (exporter)',
    order: 'Order',
    fabricPlan: 'Fabric plan',
    createdBy: 'Created {date} by {name}',
    lastUpdate: 'Last update',
    fixedInPrototype: 'In the prototype these data are fixed.',
    caseFeeRecorded: 'Case fee {fee} recorded.',
    planLocked: 'The fabric plan is locked because the request has been sent.'
  },

  fabricPlan: {
    imported: 'Imported knitted fabric, not further processed in Indonesia',
    importedWithCountry: 'Imported knitted fabric from {country}, not further processed in Indonesia',
    indonesia: 'Fabric knitted in Indonesia (the producer chooses the mill)',
    undecided: 'Not decided yet',
    countryLabel: 'Country the fabric is knitted in',
    helper: 'Where the fabric is knitted decides the result for knitted garments.',
    change: 'Change fabric plan'
  },

  shipment: {
    terms: { fobTanjungPriok: 'FOB Tanjung Priok, Jakarta' },
    id: 'Shipment',
    invoice: 'Commercial invoice',
    value: 'Invoice value',
    broker: 'Customs broker',
    quantity: 'Quantity',
    registered: 'Registered {when}',
    claimDate: 'Claim date',
    claimDateNotRecorded: 'not yet recorded',
    recordClaimDate: 'Record claim date',
    claimDateHint: 'Date of the import declaration with the preference claim (from your customs broker).',
    statementOnInvoice: 'Statement on origin: on commercial invoice {invoice} (made out by the exporter)'
  },

  readonly: {
    note: 'Read-only demo style.',
    'ST-2028-009': {
      reason:
        'Knitting in Indonesia and making-up in Indonesia confirmed. Shipment SH-2028-024 used for a duty claim ' +
        '(confirmed 18.08.2028).'
    },
    'ST-2028-011': {
      reason:
        "Woven garment (Chapter 62). The alternative rule “making-up preceded by printing (as standalone " +
        "operation)” needs at least two preparatory or finishing operations, and the value of all non-originating " +
        'materials may be at most 50 % of the ex-works price. Value data are still needed.'
    },
    'ST-2028-012': {
      reason:
        'The fabric is knitted in China and not further processed in Indonesia. Decision by Musterlabel: no duty ' +
        'claim for this style.'
    }
  },

  // ------------------------------------------------- L-screens (the label)

  label: {
    dashboard: {
      title: 'Styles',
      newStyle: 'New style file',
      alreadyCreated: '(already created)',
      counterStyles: 'Styles',
      counterMeets: 'Meets the rule',
      counterUnclear: 'Unclear',
      counterNotMeet: 'Does not meet the rule',
      counterOpenItems: 'Open evidence items',
      filterAll: 'All',
      filterDocsNeeded: 'Documents still needed',
      colStyle: 'Style',
      colHs: 'HS',
      colProducer: 'Producer',
      colRule: 'Rule self-check',
      colDocs: 'Documents',
      colDeadline: 'Next deadline',
      colUpdate: 'Last update',
      empty: 'No style files yet. Create the first one to run a self-check.',
      narrowHint: 'This view is made for desktop screens.'
    },

    newStyle: {
      title: 'New style file',
      summary: 'Style data',
      feeBox: 'A new style case costs {fee}. It is charged once, whatever the result.',
      create: 'Create style file and run self-check'
    },

    styleFile: {
      tabOverview: 'Overview',
      tabRule: 'Rule',
      tabChecklist: 'Evidence checklist',
      tabHistory: 'History',
      openChecklist: 'Open evidence checklist',
      howToMeet: 'How can this style meet the rule?',
      howToMeetBody:
        'The fabric decides the result. Change the fabric plan before you place the order, or ship without the ' +
        'CEPA preference.',
      requestEvidence: 'Request production data and evidence',
      requestSent: 'Request sent to {name} ({company}) on {date} · due {deadline}',
      sendReminder: 'Send a reminder',
      reminderBody:
        'In the real app, a reminder goes to {name} only during her working hours ({from}–{to} {zone}), not on ' +
        'public holidays.',
      doesNotMeetAfterData:
        "The producer's data do not meet the rule. Options: ask the producer whether the data are correct, or " +
        'decide not to claim the CEPA preference for this style.',
      unclearR6: 'The documents do not match yet. The producer is checking.',
      readyForShipment: 'Ready for a shipment.',
      openShipment: 'Open shipment {id}',
      exportRecords: 'Export my records',
      exportRecordsNote: 'Free of charge. Also possible when the result is negative or unclear.',
      e0Text: 'Knitting: {knitting}. Cutting and sewing: {makingUp}.',
      e0Needed: 'Production data from the producer are still needed.'
    },

    request: {
      title: 'Request production data and evidence',
      recipient: 'Recipient',
      items: 'Required items',
      deadline: 'Deadline',
      deadlineZoneNote: 'The time is always read as Jakarta time (WIB), whatever time zone you are in.',
      deadlineResult: '= {timePair}',
      message: 'Message',
      translationHint:
        'Dewi reads the app in Bahasa Indonesia. She sees a machine translation and your original text.',
      send: 'Send request'
    },

    shipments: {
      emptyTitle: 'No shipment yet',
      title: 'Shipments',
      previous: 'Use for a duty claim confirmed {date}',
      noPackView: 'Summary only in the prototype.',
      statusRuleNotMet: 'Self-check: {result} – no evidence pack possible',
      statusWaitingExporter: 'Waiting for the exporter',
      statusReady: 'Ready for evidence pack',
      statusPackCreated: 'Evidence pack created',
      checkReadiness: 'Check readiness',
      createPack: 'Create evidence pack',
      viewPack: 'View pack',
      empty: 'No shipments yet. A shipment appears once production is finished.'
    },

    company: { title: 'Company' }
  },

  // ------------------------------------------- the evidence pack (L-06/07)

  pack: {
    checkTitle: 'Check',
    checkRule: 'Rule self-check: meets the rule.',
    checkItems: 'Evidence {items} complete.',
    checkActualProduction: 'Actual production confirmed by the exporter.',
    checkInvoice: 'Commercial invoice with statement on origin received.',
    checkRuleVersion: 'Rule version unchanged since the self-check (simulated in the prototype: the rule set never changes).',
    blockersTitle: 'Still open',
    blocker: {
      noShipment: 'A shipment is not registered yet.',
      ruleNotMet: 'The rule self-check does not show “meets the rule” yet.',
      noActualProduction: 'Actual production: not confirmed by the exporter yet.',
      noCommercialInvoice: 'Commercial invoice with statement on origin: not received yet.',
      item: {
        E1: {
          needed: 'Fabric purchase invoice: still needed.',
          labelInProgress: 'Fabric purchase invoice: in progress at the producer.',
          labelAwaitingApproval: 'Fabric purchase invoice: waiting for approval at the producer.',
          completeHeld: 'Fabric purchase invoice: complete.'
        },
        E2: {
          needed: 'Knitting record: still needed.',
          labelInProgress: 'Knitting record: in progress at the producer.',
          labelAwaitingApproval: 'Knitting record: waiting for approval at the producer.',
          completeHeld: 'Knitting record: complete.'
        },
        E3: {
          needed: 'Production order confirmation: still needed.',
          labelInProgress: 'Production order confirmation: in progress at the producer.',
          labelAwaitingApproval: 'Production order confirmation: waiting for approval at the producer.',
          completeHeld: 'Production order confirmation: complete.'
        }
      }
    },
    confirmTitle: 'Confirm',
    feeBox:
      'Fee for this shipment: {rate} % of {value} = {fee} (at most {cap} per shipment). It is charged once. ' +
      'Exporting the same pack again is free.',
    claimCheckbox:
      'We will use this evidence for a duty claim. The self-check is not a legal decision; as importer we are ' +
      'responsible for the claim.',
    create: 'Create evidence pack',

    title: 'Evidence pack – CEPA origin, EU–Indonesia',
    coverLanguage: 'Language of the cover page',
    share: 'Share with customs broker',
    shareDialogTitle: 'Share with customs broker',
    shareDialogBody: 'Secure link for {name} ({company}), valid 30 days.',
    shareDialogNote: 'In the prototype the link does not work.',
    importer: 'Importer',
    exporter: 'Exporter',
    createdBy: 'Created {date} by {name}',
    preparedFor: 'Self-check, not a legal decision. Prepared for the importer and its customs broker.',
    statementIncluded: 'Statement on origin: on the commercial invoice (included, page 3)',
    sectionProductRule: 'Product and rule',
    sectionInvoice: 'Commercial invoice with the statement on origin',
    sectionIndex: 'Evidence index',
    sectionHistory: 'History',
    sectionRecords: 'Record keeping',
    included: 'Included',
    heldByExporter:
      'Held by the exporter. The exporter can share it with authorised recipients, for example customs on request.',
    recordsNote:
      'The importer keeps the statement on origin at least three years from the claim (CEPA Art. 3.22; national ' +
      'law may require longer). We recommend keeping this pack for the same time.',
    e0Line: 'Planned production data: knitting {knitting}, cutting and sewing {makingUp}.',
    e4Line: 'Actual production confirmed on {date}.'
  },

  // ----------------------------------- mobile screens (P-, O-, M-screens)

  mobile: {
    tasks: {
      title: 'Tasks',
      viewNext: 'Next step',
      viewAll: 'All tasks',
      nextStep: 'Your next step',
      emptyNext: 'You have no open tasks. Thank you!',
      emptyApprovals: 'No documents are waiting for your approval. Thank you!',
      start: 'Start',
      requestCard: 'Request from {name} ({company})',
      requestCardBody: '{style} · production data and 3 documents',
      returnedCard: 'Returned with a comment from {name}',
      shipmentCard: 'Shipment {id}: actual production and statement on origin',
      millCard: 'Request from {name} ({company})',
      millCardBody: 'Knitting record for fabric lot {lot}',
      groupStyle: 'Style {style}',
      openItem: 'Open'
    },

    request: {
      title: 'Request',
      requester: 'Requested by',
      steps: 'Your steps',
      progress: '{done} of {total} of your steps done',
      whatAndWhy:
        'Musterlabel needs to know where the fabric is knitted and where the garment is cut and sewn, and the ' +
        'documents that show it.',
      learnMore: 'Read the learn card'
    },

    production: {
      title: 'Production data',
      knittingQuestion: 'Where is the fabric knitted?',
      knittingIndonesia: 'Indonesia',
      knittingOther: 'Another country',
      knittingEu: 'In the EU – not checked in the prototype',
      millQuestion: 'Which mill?',
      millOption: '{name} (verified)',
      addMill: 'Add a new mill (not in prototype)',
      makingUpQuestion: 'Where is the garment cut and sewn?',
      makingUpOwn: 'In our factory in Bandung (Indonesia)',
      makingUpOutside: 'Outside Indonesia',
      makingUpOther: 'At another company in Indonesia – not in prototype',
      millPrivacy: 'Musterlabel sees the countries, not the name of your mill.',
      resultTitle: 'Self-check result',
      nextStep: 'Next step'
    },

    millRequest: {
      title: 'Ask your mill',
      mill: 'Mill',
      contact: 'Contact',
      item: 'Knitting record for fabric lot {lot} (single jersey, {quantity} kg)',
      deadline: 'Deadline',
      message: 'Message',
      privacy: "The mill's document is visible only to your company and the mill.",
      send: 'Send request'
    },

    submitted: {
      title: 'Submitted',
      sentForApproval: 'Sent to {name} for approval. Thank you!',
      complete: 'Thank you. The document is complete.',
      waitingApproval: 'Waiting for owner approval',
      shared: 'Shared',
      returnedTitle: 'Returned with a comment',
      uploadNewVersion: 'Check the fields again',
      backToTasks: 'Back to tasks'
    },

    shipment: {
      title: 'Shipment {id}',
      gateClosed:
        'The data for a statement on origin are not available, because the self-check does not show “meets the ' +
        'rule” with complete documents.',
      e4Title: 'Confirm actual production',
      e4Text:
        'Cutting and sewing of {quantity} pcs (style {style}, fabric lot {lot}) were completed in our factory in ' +
        'Bandung, Indonesia, from {from} to {to}.',
      e4Yes: 'Yes, completed as planned',
      e4No: 'No, something changed',
      e4NoNote: 'Please contact Musterlabel. Not part of the prototype.',
      preparedTitle: 'Prepared data for the statement',
      preparedOrigin: 'Origin: Indonesia',
      preparedEvidence: 'Evidence',
      e5Title: 'Upload the commercial invoice with your statement',
      responsibility:
        'You make out and sign the statement on origin on your invoice and you are responsible for it. The app ' +
        'only prepares the data.'
    },

    styles: {
      title: 'Styles',
      empty: 'No styles yet.'
    },

    approvals: {
      title: 'Approvals',
      needed: 'Your approval is needed',
      count: '{count} waiting',
      privateList: 'Only you see this list.',
      submittedBy: 'Submitted by {name}, {when}',
      usedFor: 'Used for: {style} for {company}',
      whoWillSee: 'Who will see it',
      approve: 'Approve',
      return: 'Return with a comment',
      commentLabel: 'Comment',
      commentPlaceholder: 'For example: please check the invoice date.',
      commentNeeded: 'Please write a short comment so your colleague knows what to look at.',
      doneTitle: 'Thank you, {name}. The documents are approved.',
      suggestion: { checkDate: 'Please check the invoice date.', checkLot: 'Please check the fabric lot.' }
    },

    companyTasks: { title: 'Company tasks', note: 'The task list of your company, read-only.' },

    mill: {
      doneTitle: 'Thank you, {name}.',
      doneBody: '{company} has received the knitting record.'
    },

    profile: { title: 'Profile' }
  },

  // ------------------------------------------------------ prototype controls

  // ---- two-account interface: sign-in, shell, process, next steps ----

  brand: {
    short: 'Origin Check',
    demo: 'Demo'
  },

  auth: {
    heroTitle: 'Check the origin before you order.',
    heroText: 'One garment, two companies, one shared file: check the CEPA rule of origin early, collect the evidence together and prepare the duty claim.',
    chooseAccount: 'Sign in with a demo account',
    importerRole: 'German company · importer',
    exporterRole: 'Indonesian company · exporter',
    importerDoes: 'Check a style, request the evidence, create the evidence pack.',
    exporterDoes: 'Answer the request, upload documents, make out the statement on origin.',
    title: 'Sign in',
    email: 'E-mail',
    password: 'Password',
    submit: 'Sign in',
    signInAs: 'Sign in as {name}',
    prefilled: 'Demo account: the sign-in data are already filled in.',
    twoStepNote: 'The real product adds two-step sign-in here.',
    otherAccount: 'Other account',
    resetDemo: 'Reset demo',
    resetTitle: 'Reset the demo?',
    resetBody: 'All progress is cleared for both accounts and the demo starts from the beginning.',
    resetDone: 'The demo starts from the beginning.',
    footer: 'Case study Global Information and Knowledge Management · Hochschule Ruhr West and Telkom University · 2026',
    memoryNotice: 'Your browser is not storing the demo, so progress is kept for this visit only.',
    progress: 'Demo in progress: step {n} of {total}, {stage}. Next: {company}.',
    progressDone: 'Demo in progress: the process is complete. Reset the demo to start again.'
  },

  shell: {
    circlesShort: 'Circles',
    menu: {
      company: 'Company profile',
      switch: 'Switch account'
    },
    feedback: 'Give feedback'
  },

  flow: {
    title: 'Process',
    stage: {
      fabric: 'Check fabric',
      evidence: 'Collect evidence',
      shipment: 'Shipment',
      pack: 'Evidence pack',
      claim: 'Duty claim'
    },
    stepOf: 'Step {n} of {total}',
    yourTurn: 'Your turn',
    withCompany: 'With {company}',
    finished: 'Process complete'
  },

  next: {
    heading: 'Next step',
    waiting: 'Waiting',
    openStyle: 'Open style file',
    demoSwitch: 'In this demo you play both companies. To continue, sign in as {company}.',
    switchCta: 'Switch account',
    create: {
      title: 'Check a new style',
      text: 'Create the style file for the {style} and see at once whether the planned fabric meets the CEPA rule.',
      cta: 'Create style file'
    },
    notMet: {
      title: 'The fabric plan does not meet the rule',
      text: 'Change the fabric plan before you order, or ship without the CEPA preference.',
      cta: 'Open style file'
    },
    undecided: {
      title: 'Decide the fabric plan',
      text: 'The result depends on where the fabric is knitted. Choose a fabric plan to continue.',
      cta: 'Open style file'
    },
    request: {
      title: 'Request the evidence',
      text: 'The result stays unclear until {producer} provides the production data and the documents.',
      cta: 'Open style file'
    },
    waitEvidence: {
      title: 'Waiting for {producer}',
      text: 'The producer is collecting the production data and documents. {complete} of {total} documents are complete.'
    },
    notMetData: {
      title: 'The producer\'s data do not meet the rule',
      text: 'Ask the producer whether the data are correct, or decide not to claim the CEPA preference.',
      cta: 'Open style file'
    },
    waitShipment: {
      title: 'The evidence is complete',
      text: 'The rule is met and all documents are complete. {producer} registers the shipment once production is finished.'
    },
    waitExporter: {
      title: 'Waiting for the exporter',
      text: 'The shipment is registered. {producer} still confirms the production and uploads the commercial invoice.',
      cta: 'Check readiness'
    },
    pack: {
      title: 'Create the evidence pack',
      text: 'Everything is complete. Check the shipment and create the pack for your customs broker.',
      cta: 'Create evidence pack'
    },
    claim: {
      title: 'Record the claim date',
      text: 'The evidence pack exists. Record the date of the import declaration once your customs broker has filed it.',
      cta: 'Open shipments'
    },
    done: {
      title: 'Everything is done',
      text: 'The claim date is recorded. Keep the statement on origin at least until {date}.'
    }
  },

  imp: {
    allStyles: 'All styles',
    docsAfterRequest: 'The documents appear here once you have requested the evidence.'
  },

  exp: {
    meta: {
      data: 'Data you enter yourself. The importer sees the countries, not the name of your mill.',
      doc: 'Visible to: {visibility}. Owner approval: {approval}.',
      approvalYes: 'yes',
      approvalNo: 'no'
    },
    approvalCount: '{count} waiting for approval',
    empty: {
      title: 'No request yet',
      text: 'When {importer} requests evidence for a style, your tasks appear here.'
    },
    requestFrom: 'Request from',
    showMessage: 'Message from {name}',
    allSteps: 'All steps',
    progress: '{done} of {total} done',
    detailsLink: 'Self-check, documents and history',
    backToTasks: 'Back to tasks',
    step: {
      shipment: 'Register the shipment'
    },
    group: {
      evidence: 'Evidence for the early check',
      shipment: 'Shipment and statement on origin'
    },
    state: {
      open: 'To do',
      done: 'Done',
      locked: 'Later',
      returned: 'Returned',
      waitingApproval: 'Waiting for approval',
      waitingMill: 'Requested'
    },
    lock: {
      shipment: 'Available when all documents are complete and the self-check shows “meets the rule”.',
      gate: 'Available when the self-check shows “meets the rule” with complete documents.',
      needShipment: 'Available after the shipment is registered.',
      needE4: 'Available after the actual production is confirmed.'
    },
    next: {
      returned: {
        title: 'Returned: {document}',
        text: 'The owner returned the document with a comment. Please check the fields again.'
      },
      approval: {
        title: 'Owner approval needed',
        text: 'Documents waiting for the owner\'s approval before they count: {count}.',
        cta: 'Open approvals'
      },
      notMet: {
        title: 'The production data do not meet the rule',
        text: 'Please check the data. If they are correct, {importer} decides how to continue.',
        cta: 'Check production data'
      },
      E0: {
        text: 'Tell {importer} where the fabric is knitted and where the garment is cut and sewn.',
        cta: 'Enter production data'
      },
      E1: {
        text: 'Upload the invoice of your fabric mill. You decide who can see it.',
        cta: 'Upload fabric invoice'
      },
      E2: {
        text: 'Ask {mill} for the knitting record of the fabric lot.',
        cta: 'Ask the fabric mill'
      },
      E3: {
        text: 'Upload your production order confirmation for this style.',
        cta: 'Upload confirmation'
      },
      shipment: {
        text: 'All evidence is complete and the rule is met. Register the shipment once production is finished.',
        cta: 'Register shipment'
      },
      E4: {
        text: 'Confirm that cutting and sewing were completed as planned.',
        cta: 'Confirm production'
      },
      E5: {
        text: 'Make out the statement on origin on your commercial invoice and upload it.',
        cta: 'Upload commercial invoice'
      },
      inconsistent: {
        title: 'The documents do not match yet',
        cta: 'Open documents'
      },
      waitingMill: {
        title: 'Waiting for your fabric mill',
        text: '{mill} has received your request. In this demo the mill answers automatically after a moment.'
      },
      done: {
        title: 'Everything is done. Thank you!',
        text: '{importer} can now create the evidence pack.'
      }
    },
    upload: {
      choose: 'Document',
      confirm: 'Check fields',
      visibility: 'Visibility',
      addTitle: 'Add the document',
      goesToApproval: 'After you submit, {name} approves the document before it counts.'
    },
    mill: {
      simNote: 'Demo: the fabric mill has no account here. Its answer arrives automatically after a moment.'
    },
    approvals: {
      emptyTitle: 'Nothing to approve',
      emptyText: 'Documents appear here after they are submitted.',
      offText: 'Owner approval is switched off. Submitted documents count at once.',
      demoNote: 'In the real app the owner, {name}, approves in his own account. In this demo you decide for him.',
      settingLink: 'Switch owner approval on or off'
    },
    shipment: {
      registerText: 'Production of {quantity} pcs is finished. Register shipment {id} with commercial invoice {invoice}.',
      registerNote: 'Demo: the story continues on {date}, after production.'
    }
  },

  toast: {
    shipmentRegistered: 'Shipment {id} registered.',
    millReplied: '{mill} uploaded the knitting record.',
    requestSent: 'Request sent to {name}.',
    millRequestSent: 'Request sent to {name}.',
    styleCreated: 'Style file created.',
    planChanged: 'Fabric plan changed. The self-check has run again.',
    productionSaved: 'Thank you. The production data are saved.',
    documentSubmitted: 'Thank you. The document is submitted.',
    approved: 'Document approved.',
    returned: 'Document returned with your comment.',
    withdrawn: 'Document withdrawn. Please check the fields again.',
    actualProductionConfirmed: 'Thank you. The actual production is confirmed.',
    packCreated: 'Evidence pack created.',
    claimDateRecorded: 'Claim date recorded.',
    approvalSetting: 'Owner approval switched {state}.',
    posted: 'Your post is saved on this device only.',
    exported: 'Your records are ready to print.',
    timeJump: 'Demo: time jumps to 03.11.2028 – production finished, shipment registered.',
    languageSwitched: 'Language switched to {lang}.'
  },

  error: {
    ownerOnly: 'Only the owner can do this.',
    shipmentExists: 'The shipment is already registered.',
    shipmentNotReady: 'The shipment can be registered once all documents are complete and the rule is met.',
    styleExists: 'The style file already exists.',
    noStyle: 'There is no style file yet.',
    planLocked: 'The fabric plan is locked because the request has been sent.',
    planNotIndonesia: 'A request can only be sent when the fabric is to be knitted in Indonesia.',
    requestAlreadySent: 'The request has already been sent.',
    noRequest: 'There is no request yet.',
    productionLocked: 'The production data are locked because the actual production is confirmed.',
    unknownItem: 'This evidence item does not exist.',
    notYourUpload: 'This document is uploaded by another company.',
    itemNotOpen: 'This document is not open for upload right now.',
    noDraft: 'There is no upload in progress.',
    fieldsNotConfirmed: 'Please confirm every field before you submit.',
    visibilityFixed: 'For this document the visibility is fixed.',
    nothingToApprove: 'This document is not waiting for approval.',
    commentNeeded: 'Please write a short comment.',
    ownerOnly: 'Only the owner can change this setting.',
    settingFixed: 'This setting is fixed in the prototype.',
    noShipment: 'There is no shipment yet.',
    exporterGateClosed:
      'The statement data are not available while the self-check does not show “meets the rule” with complete ' +
      'documents.',
    actualProductionNeeded: 'Please confirm the actual production first.',
    claimUseNotConfirmed: 'Please confirm that you will use this evidence for a duty claim.',
    exportCheckBlocked: 'Some items are still open. Please check the list.',
    noPack: 'The evidence pack does not exist yet.',
    cannotWithdraw: 'This document cannot be withdrawn right now.',
    emptyPost: 'Please write something before you post.',
    notInPrototype: 'Not part of the prototype.',
    requiredField: 'Please fill in this field.'
  },

  owner: {
    navDetails: 'Documents',
    whoSignsIn: 'Who is signing in?',
    does: {
      dewi: 'Enters the production data, uploads the documents, prepares the shipment.',
      budi: 'Approves or returns documents before they are shared with the customer.'
    },
    waitTitle: 'Waiting for {name}',
    waitText: 'Documents waiting for the owner\'s approval: {count}. They count only after he has approved them.',
    demoSwitch: 'In this demo you can also play {name}.',
    switchCta: 'Sign in as {name}',
    privateList: 'Only you see this list. Your decision goes to your colleague, not to the customer.',
    switchOwnerOnly: 'Changed only by the owner.'
  },

  overview: {
    nav: 'Overview',
    hello: 'Hello, {name}',
    today: 'Demo date: {date}',
    orderEyebrow: 'Order being checked',
    readyTitle: 'Ready for customs?',
    readyIntro: 'What your customs broker ({name}, {company}) needs for the duty claim.',
    ready: {
      rule: 'Rule self-check shows “meets the rule”',
      evidence: 'Evidence from the producer and the mill ({complete} of {total} complete)',
      production: 'Actual production confirmed by the exporter',
      invoice: 'Commercial invoice with the statement on origin',
      pack: 'Evidence pack created for the customs broker',
      claim: 'Claim date recorded'
    },
    done: 'Done',
    open: 'Open',
    dutyTitle: 'What is at stake',
    saving: 'possible saving after fees (estimate)',
    orderValue: 'Invoice value of the order',
    dutyWithout: 'Duty without CEPA preference ({rate} %)',
    dutyWith: 'Duty with CEPA preference ({rate} %)',
    fees: 'Fees of this app',
    feesDetail: 'Fees: {caseFee} for the style case and {shipFee} when you use the evidence for a duty claim.',
    dutyNote:
      'Estimate on the invoice value. The customs value can differ, and the preference applies only if customs ' +
      'accepts the claim. Not a legal statement.',
    activity: 'What happened last',
    allActivity: 'Show the full history'
  },

  help: {
    open: 'Help: {title}'
  },

  course: {
    title: 'Courses',
    listIntro: 'Short courses: read two cards, then check yourself with three questions.',
    meta: '{cards} cards · {questions} questions',
    notStarted: 'Not started',
    started: 'Started',
    score: '{correct} of {total} correct',
    read: '1. Read',
    check: '2. Check yourself',
    right: 'Correct',
    notQuite: 'Not quite',
    again: 'Try again',
    course1: {
      title: 'CEPA origin for knitted garments',
      intro: 'Which rule applies to a cut-and-sewn T-shirt, and what you can do if the fabric is imported.',
      q1: {
        text: 'A T-shirt is sewn in Bandung from jersey that was knitted in China and not further processed in Indonesia. Does it meet the rule?',
        o1: 'Yes, because it is sewn in Indonesia.',
        o2: 'No, the fabric must also be knitted in Indonesia.',
        explain: 'For cut-and-sewn knitted garments the rule is knitting and making-up (including cutting). Sewing alone is not enough.'
      },
      q2: {
        text: 'The jersey is knitted in Majalaya, but the yarn is imported. Can the rule be met?',
        o1: 'Yes, the yarn may come from another country.',
        o2: 'No, the yarn must also be made in Indonesia.',
        explain: 'The rule asks for knitting and making-up in Indonesia. The yarn may be imported.'
      },
      q3: {
        text: 'The self-check shows “does not meet the rule” because the fabric is knitted abroad. What can the label do?',
        o1: 'Use fabric knitted in Indonesia or originating in the EU, or ship without the CEPA preference.',
        o2: 'Print a logo on the finished T-shirt.',
        o3: 'Nothing. The app decides, and the decision is final.',
        explain: 'The fabric can still be changed before the order. The app only shows a self-check; it does not decide.'
      }
    },
    course2: {
      title: 'Your first shipment with preference',
      intro: 'Who makes out the statement on origin, who claims the lower duty, and how long records are kept.',
      q1: {
        text: 'Who makes out the statement on origin?',
        o1: 'The importer in Germany.',
        o2: 'The exporter in Indonesia, on the invoice or another document that describes the product.',
        o3: 'The app.',
        explain: 'The exporter makes out the statement and is responsible that it is correct. The importer claims the lower duty.'
      },
      q2: {
        text: 'How long does the importer keep the statement on origin?',
        o1: 'Until the goods are released.',
        o2: 'At least three years from the claim.',
        o3: 'At least four years from the statement.',
        explain: 'Importers: at least three years from the claim. Exporters: at least four years from the statement. National law can require longer.'
      },
      q3: {
        text: 'All documents are “complete”. Does that mean customs will accept the claim?',
        o1: 'Yes, complete documents guarantee the lower duty.',
        o2: 'No. It is a self-check. Customs can check the claim before or after the goods are released.',
        explain: 'The importer is responsible for the claim, and customs can check it. “Complete” is not a legal decision.'
      }
    }
  },

  forum: {
    allCircles: 'All circles',
    ask: 'Ask or share',
    kind: { question: 'Question', experience: 'Experience' },
    kindQuestion: 'What do you want to post?',
    kindLong: {
      question: 'A question: I have a problem, can someone help?',
      experience: 'An experience: this helped us'
    },
    circle: 'Learning circle',
    titleLabel: 'Title',
    textLabel: 'Your text',
    needBoth: 'Please add a title and a text.',
    solved: 'Answered',
    replies: 'Replies: {count}',
    reply: 'Reply',
    helpful: 'Helpful ({count})',
  },

  // --------------------------------------- who is involved (all parties)

  parties: {
    nav: 'Who is involved',
    title: 'Who is involved',
    sub: 'One order, six parties. Each one sees what its step needs, and no more.',
    chainTitle: 'How the evidence travels',
    chainIntro: 'From the knitting machine to the import declaration, in the order it happens.',
    chain: {
      mill: { title: 'Fabric mill', text: 'Knits the fabric and sends the knitting record.' },
      exporter: { title: 'Exporter', text: 'Collects the documents. The owner approves what leaves the company.' },
      app: { title: 'WeaveBridge', text: 'Checks the rule and keeps the shared file and its history.' },
      importer: { title: 'Importer', text: 'Creates the evidence pack and the data for the declaration.' },
      broker: { title: 'Customs broker', text: 'Files the import declaration with the preference claim.' },
      customs: { title: 'German customs', text: 'Receives the declaration in ATLAS and decides on the preference.' }
    },
    listTitle: 'Who sees what',
    you: 'You',
    does: 'Role',
    delivers: 'Delivers',
    sees: 'Sees',
    hidden: 'Does not see',
    status: {
      account: 'Own account in the demo',
      secondUser: 'Own sign-in in the exporter’s account',
      simulated: 'Simulated in the demo',
      receives: 'Receives a link and a data file',
      noAccess: 'No access to WeaveBridge',
      moderates: 'Moderates the learning circles'
    },
    label: {
      does: 'Checks whether a style can use the CEPA preference and claims the lower duty.',
      delivers: 'The style, the fabric plan, the request for evidence and the evidence pack.',
      sees: 'The rule result, the status of every document and the documents the exporter shares.',
      hidden: 'The name of the fabric mill and the documents the exporter keeps to itself.'
    },
    exporter: {
      does: 'Enters the production data, uploads the documents and makes out the statement on origin.',
      delivers: 'Production data, fabric purchase invoice, production order confirmation and the commercial invoice with the statement on origin.',
      sees: 'The whole order, including the name of the fabric mill.',
      hidden: 'The importer’s other styles and suppliers.'
    },
    owner: {
      does: 'Approves documents before they leave the company. Only the owner can switch this step off.',
      delivers: 'Approval, or a return with a comment.',
      sees: 'Everything the exporter sees, plus the list of approvals.',
      hidden: 'Nothing in this order.'
    },
    mill: {
      does: 'Knits the fabric and answers the exporter’s request for the knitting record.',
      delivers: 'The knitting record and the fabric purchase invoice.',
      sees: 'Only the request from the exporter.',
      hidden: 'The importer and the rest of the order.'
    },
    millName: 'The fabric mill',
    millPerson: 'Name and place stay with {exporter}',
    broker: {
      does: 'Files the import declaration in ATLAS for the importer and claims the CEPA preference.',
      delivers: 'The import declaration and its date, the claim date.',
      sees: 'The evidence pack and the data for the declaration, once the importer sends them.',
      hidden: 'The documents the exporter keeps to itself and the history of the style file.'
    },
    customs: {
      name: 'German customs (Zoll)',
      person: 'Customs office of import',
      does: 'Decides whether the preference applies. Can ask for the statement on origin and start a check with Indonesia.',
      delivers: 'The decision on the declaration.',
      sees: 'What the broker declares in ATLAS. On request: the statement on origin and the evidence.',
      hidden: 'WeaveBridge itself. Customs is not a user of the app.'
    },
    team: {
      name: 'WeaveBridge',
      person: 'Community manager and FTA advisor',
      does: 'Verifies each company before it joins and moderates the learning circles.',
      delivers: 'Company checks, learn cards and answers in the learning circles.',
      sees: 'The learning circles.',
      hidden: 'The style files and their documents.'
    },
    confidentialTitle: 'The mill’s name stays with the exporter',
    confidentialText:
      'Many Indonesian producers protect their fabric suppliers. Musterlabel sees that the knitting record exists ' +
      'and that it meets the rule, but not who made the fabric. The exporter can show the document to customs on request.'
  },

  // ---------------------------- data for the import declaration (customs)

  customs: {
    open: 'Data for the import declaration',
    title: 'Data for the import declaration',
    intro:
      'WeaveBridge hands these data to your customs broker, so nobody types them in twice. The broker checks them ' +
      'and files the import declaration in ATLAS. WeaveBridge files nothing with customs.',
    statusNotSent: 'Not sent to the customs broker yet.',
    statusSent: 'Sent to {name} ({company}) on {date}.',
    simulatedNote: 'Simulated: in the prototype nothing leaves this browser.',
    fromAppTitle: 'From WeaveBridge, checked in this order',
    brokerTitle: 'Added by the customs broker',
    row: {
      importer: 'Importer',
      exporter: 'Exporter',
      goods: 'Goods',
      commodity: 'Commodity code (CN)',
      quantity: 'Quantity',
      origin: 'Country of origin',
      preference: 'Preference requested',
      proof: 'Proof of origin',
      invoiceValue: 'Invoice value',
      selfCheck: 'Rule self-check',
      evidence: 'Evidence pack',
      customsValue: 'Customs value',
      netMass: 'Net mass and packages',
      documentCode: 'Code for the proof of origin',
      exporterRef: 'Exporter reference number',
      transport: 'Transport and arrival'
    },
    value: {
      preference: 'CEPA EU–Indonesia, tariff preference (code 300, the broker confirms it)',
      proof: 'Statement on origin on commercial invoice {invoice} of {date}',
      evidence: '{id}, created {date}',
      customsValue: 'Invoice value plus freight and insurance up to the EU border. The terms are FOB, so these costs come on top.',
      netMass: 'From the packing list.',
      documentCode: 'Set by German customs once CEPA applies. The broker enters the current code.',
      exporterRef: 'As written in the statement on origin. Which number Indonesian exporters use under CEPA is still open.',
      transport: 'From the forwarder: bill of lading, vessel and port of arrival.'
    },
    duty: 'Duty on the invoice value: {without} without the preference, {with} with it (estimate).',
    handOver: 'Hand-over',
    send: 'Send to customs broker',
    sendHint: 'Simulated in the prototype. The data stay in this browser.',
    download: 'Download data file',
    downloadHint: 'A JSON file the broker’s customs software could read. The format is our own draft.',
    sent: 'Sent to the customs broker',
    pathTitle: 'How the data reach customs',
    path: {
      app: { title: 'WeaveBridge', text: 'Evidence pack and data, checked in this order.' },
      broker: { title: 'Customs broker', text: 'Today a file or a secure link. Planned: a direct interface to the broker’s customs software.' },
      atlas: { title: 'ATLAS, German customs', text: 'Import declaration with the preference claim.' },
      back: { title: 'Back to WeaveBridge', text: 'The broker reports the claim date, and you record it here.' }
    },
    hub:
      'Later: under the EU customs reform, customs data are to go to one EU Customs Data Hub. Voluntary use is ' +
      'planned from 2031. WeaveBridge would then deliver the same data there.',
    asOf: 'As of November 2026. Codes and dates have to be checked again once CEPA applies.',
    toastSent: 'Sent to {name}. Thank you.',
    toastDownloaded: 'Data file downloaded.'
  },

  demo: {
    title: 'Demo',
    chapters: 'Chapters of the demo story',
    people: 'Person',
    parties: 'Who is involved',
    close: 'Hide the demo bar',
    chapter: {
      A: 'Start',
      B: 'Request sent',
      C: 'Owner approves',
      D: 'Shipment',
      E: 'Evidence pack',
      F: 'Duty claim'
    }
  },
};
