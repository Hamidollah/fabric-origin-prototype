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
    loading: 'Loading…',
    selectOption: 'Select…'
  },

  placeholder: {
    comingSoon: 'This screen is built in a later stage of the prototype.'
  },

  dashboard: {
    colStyle: 'Style',
    colProducer: 'Producer',
    colRuleResult: 'Rule result',
    colDocStatus: 'Documents',
    colDeadline: 'Next deadline',
    newStyle: 'New style',
    empty: 'No styles yet. Create your first style to get started.',
    noDeadline: 'Not requested yet'
  },

  newStyle: {
    title: 'New style',
    sectionIdentity: 'Style',
    styleId: 'Style number',
    styleName: 'Style name',
    styleNamePlaceholder: 'e.g. Basic knit T-shirt',
    sectionGarment: 'Garment',
    garmentType: 'Garment type',
    hsHeading: 'HS heading',
    hsHint: 'Suggested for this garment type: {{code}}. You can change it.',
    sectionMaterials: 'Materials',
    materials: 'Materials',
    materialsPlaceholder: 'e.g. 100% cotton single jersey, 180 g/m²',
    plannedOrderQty: 'Planned order quantity',
    sectionProduction: 'Production steps',
    stepFabric: 'Fabric made (knitted or woven)',
    stepCutSew: 'Garment made up (cut and sewn)',
    country: 'Country',
    region: 'Region',
    regionPlaceholder: 'e.g. West Java',
    sectionProducer: 'Producer',
    producerHint: 'Only one producer is set up in this demo.',
    submit: 'Create style',
    errorRequired: 'Please fill in this field.',
    errorQty: 'Enter a quantity of at least 1.',
    errorDuplicateId: 'A style with this number already exists.',
    createdToast: 'Style {{id}} created.'
  },

  garmentType: {
    knitTshirt: 'T-shirt, knitted',
    knitPolo: 'Polo shirt, knitted',
    wovenShirt: 'Shirt, woven',
    wovenDress: 'Dress, woven'
  },

  country: {
    indonesia: 'Indonesia',
    eu: 'European Union',
    other: 'Other country'
  },

  productionStep: {
    knitting: 'knitting',
    weaving: 'weaving',
    cuttingSewing: 'cutting and sewing'
  },

  styleFile: {
    overview: 'Overview',
    productionSteps: 'Production steps:',
    ruleSelfCheck: 'Rule self-check',
    evidenceChecklist: 'Evidence checklist',
    history: 'History',
    notFound: 'This style could not be found.',
    requestEvidence: 'Request evidence',
    createEvidencePack: 'Create evidence pack',
    learnMore: 'Learn more about this rule'
  },

  rule: {
    result: {
      meets: 'Meets the rule',
      unclear: 'Unclear',
      fail: 'Does not meet the rule'
    },
    reason: {
      unclear: 'Unclear because {{missing}}.',
      missingBoth: 'the knitting location and the cutting and sewing location are not yet confirmed by evidence',
      missingFabric: 'the knitting location is not yet confirmed by evidence',
      missingCutSew: 'the cutting and sewing location is not yet confirmed by evidence',
      meets: 'Meets the rule because the fabric is made in {{fabricCountry}} and the garment is cut and sewn in {{cutSewCountry}}.',
      fail: 'Does not meet the rule because the {{step}} happens in {{country}}, outside Indonesia and the EU.'
    },
    selfCheckNote: 'Self-check, not a legal decision',
    seeAlternatives: 'See alternatives'
  },

  docStatus: {
    complete: 'Complete',
    partial: '{{confirmed}} of {{total}} complete',
    itemComplete: 'Confirmed',
    itemNeeded: 'Document still needed'
  },

  evidence: {
    productionRecord: 'Production record',
    fabricInvoice: 'Fabric invoice',
    millStatement: 'Mill statement',
    responsible: 'Responsible',
    dueOn: 'due {{date}}'
  },

  visibility: {
    labelAndBroker: 'Also the label and its customs broker',
    producerExporterOnly: 'Producer and exporter only (the label sees only the status)',
    title: 'Who may see this document',
    customsNote: 'Lawful customs checks remain possible either way.',
    submit: 'Submit'
  },

  requestEvidence: {
    title: 'Request evidence',
    dueDate: 'Due date',
    message: 'Message to the producer',
    messageTemplate: 'Dear {{producer}} team, to complete the origin check for this style we kindly ask you to provide the evidence listed below. Thank you for your support.',
    responsibleCompany: 'Responsible company',
    send: 'Send request',
    sentToast: 'Evidence requested.'
  },

  evidencePack: {
    title: 'Evidence pack',
    dutyClaimCheckbox: 'I decide to use this evidence for a duty claim. The self-check is not a legal decision.',
    feeInfo: 'Fee information only: 1% of the invoice value, at most €1,500 (here {{fee}}).',
    printButton: 'Print or save as PDF',
    copyLinkButton: 'Copy share link (demo)',
    coverPage: 'Cover page',
    invoiceValue: 'Invoice value',
    index: 'Index',
    includedDocuments: 'Included documents',
    noneIncluded: 'No documents are shared with the label for this shipment.',
    restrictedDocuments: 'Restricted documents',
    heldByExporter: 'Held by the exporter',
    noneRestricted: 'None',
    noneEligible: 'No evidence pack is ready yet. A style needs to meet the rule with complete documents first.',
    notEligible: 'This evidence pack is available once the rule self-check meets the rule and all documents are complete.',
    linkCopiedToast: 'Link copied (demo).',
    copyFallbackHint: 'Copying is blocked in this preview. Select and copy the link below:'
  },

  history: {
    styleCreated: 'created the style',
    evidenceRequested: 'requested evidence',
    evidenceUploaded: 'uploaded a document',
    approved: 'approved and shared',
    returned: 'returned a document with a comment',
    fieldCorrectedDetail: 'corrected {{field}} from "{{from}}" to "{{to}}"'
  },

  company: {
    identityConfidential: 'identity confidential',
    vatChecked: 'VAT ID checked ({{vatId}})',
    team: 'Team'
  },

  deadline: {
    jakarta: 'Jakarta',
    berlin: 'Berlin'
  },

  tasks: {
    title: 'My tasks',
    empty: 'No open requests right now.',
    nextStep: 'Next step',
    viewDetails: 'View details',
    showFullChecklist: 'Show full checklist'
  },

  request: {
    why: {
      productionRecord: 'We need proof of where the garment was cut and sewn.',
      fabricInvoice: 'We need the fabric invoice to confirm the fabric purchase.',
      millStatement: 'We need a statement from the mill on where the fabric was knitted.'
    },
    learnLink: 'Learn more about this rule',
    dueDate: 'Due date',
    notRequestedYet: 'This has not been requested yet.',
    machineTranslation: 'Machine translation',
    original: 'Original ({{lang}})',
    start: 'Start',
    waitingApproval: 'Waiting for owner approval',
    shared: 'Shared',
    returnedBadge: 'Returned with comment',
    returnedComment: 'Comment from the owner',
    uploadNewVersion: 'Upload new version',
    submittedSummary: 'Submitted {{date}}',
    fileLabel: 'File',
    notFound: 'This request could not be found.'
  },

  upload: {
    title: 'Upload',
    takePhoto: 'Take photo',
    chooseFile: 'Choose file',
    useSample: 'Use sample document',
    deviceNote: 'The file never leaves this device.',
    progress: 'Uploading…',
    offline: 'Waiting for connection. Your upload continues automatically.'
  },

  checkFields: {
    title: 'Check fields',
    aiUnconfirmed: 'AI · unconfirmed',
    pleaseCheck: 'Please check',
    tapToEnlarge: 'Tap to enlarge',
    confirmCheckbox: 'I compared all fields with the original document',
    confirmButton: 'Confirm and continue'
  },

  aiField: {
    cutSewLocation: 'Cutting and sewing location',
    productionDate: 'Production date',
    invoiceAmount: 'Invoice amount (IDR)',
    invoiceDate: 'Invoice date',
    knitLocation: 'Knitting location',
    fabricWeight: 'Fabric weight',
    knitDate: 'Knitting date'
  },

  approvals: {
    title: 'Approvals',
    empty: 'No approvals waiting right now.',
    summary: 'Summary',
    approveShare: 'Approve and share',
    returnComment: 'Return with comment',
    approvedToast: 'Approved and shared.',
    returnDialogTitle: 'Return with comment',
    returnPlaceholder: 'Add a short, polite comment…',
    returnSend: 'Send',
    returnedToast: 'Returned to the merchandiser.',
    uploadedBy: 'Submitted by',
    chip1: 'Please use the sample document template.',
    chip2: 'The photo is a little blurry - could you retake it?',
    chip3: 'Please double-check the date on this document.'
  },

  profile: {
    nibChecked: 'NIB checked by the community manager ({{nib}})',
    ownerApprovalSwitch: 'Owner approves before sharing',
    language: 'Language'
  },

  learn: {
    glossaryLink: 'Glossary',
    casesLink: 'Case library',
    searchLabel: 'Search',
    glossaryEmpty: 'No terms match your search.',
    notFound: 'This could not be found.'
  },

  cases: {
    filterLabel: 'Filter by result',
    filterAll: 'All results',
    empty: 'No cases match your search.'
  },

  circles: {
    writeTitle: 'Write a post',
    postingAs: 'Posting as {{name}}',
    placeholder: 'Share a question or tip with the circle…',
    localOnly: 'Saved on this device only.',
    postButton: 'Post',
    postedToast: 'Posted.',
    anonymous: 'Anonymous',
    turnedIntoCase: 'Turned into a case'
  }
};
