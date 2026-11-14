/*
 * data/mock-data.js
 *
 * Every piece of demo content lives here: companies, people, the demo
 * style, the four demo documents, the rule texts, learn cards, cases,
 * learning circles and the glossary. The team can change wording and
 * numbers in this one file without touching any app logic.
 *
 * All data come from the team brief (07_Prototype, spec version 1.4).
 * Do not invent companies, people, numbers or legal statements here:
 * the brief is the single source of truth, and the oral exam asks where
 * each number comes from.
 *
 * All companies, people and documents are FICTIONAL. "Muster", "Contoh"
 * and "Beispiel" all mean "example". Sign-in addresses use the reserved
 * .example domain so they can never reach a real mailbox.
 *
 * Language rule (brief spec/06 section 4):
 *   EN  complete, written here.
 *   DE  texts given in the brief are used exactly; others are drafts
 *       marked // REVIEW for the German members.
 *   ID  never written by Claude Code. Indonesian text only appears here
 *       where the brief supplies it verbatim, marked // REVIEW for the
 *       Indonesian members (spec/09 decides and then removes the mark).
 */

window.FOC = window.FOC || {};

(function () {
  // ------------------------------------------------ companies and people

  var companies = {
    musterlabel: {
      key: 'musterlabel',
      name: 'Musterlabel GmbH',
      country: 'DE',
      city: 'Cologne',
      typeKey: 'company.type.label',
      identifiers: ['VAT ID DE000000000 (demo)', 'EORI DE0000000000000 (demo)'],
      verifiedOn: '2028-01-11',
      verifyMethodKey: 'verify.method.musterlabel',
      ownerApproval: null
    },
    contohgarmen: {
      key: 'contohgarmen',
      name: 'PT Contoh Garmen Bandung',
      country: 'ID',
      city: 'Bandung (West Java)',
      typeKey: 'company.type.producer',
      identifiers: ['NIB 0000000000000 (demo)'],
      verifiedOn: '2028-01-12',
      verifyMethodKey: 'verify.method.contohgarmen',
      ownerApproval: true
    },
    contohrajut: {
      key: 'contohrajut',
      name: 'PT Contoh Rajut Majalaya',
      country: 'ID',
      city: 'Majalaya, Bandung Regency',
      typeKey: 'company.type.mill',
      identifiers: ['NIB 0000000000001 (demo)'],
      verifiedOn: '2028-01-13',
      verifyMethodKey: 'verify.method.contohrajut',
      // Fixed off in the prototype: the mill has no approval step.
      ownerApproval: false,
      ownerApprovalFixed: true
    },
    contohbusana: {
      key: 'contohbusana',
      name: 'PT Contoh Busana Solo',
      country: 'ID',
      city: 'Surakarta (Central Java)',
      typeKey: 'company.type.producer',
      identifiers: ['NIB 0000000000002 (demo)'],
      verifiedOn: '2028-01-14',
      verifyMethodKey: 'verify.method.contohbusana',
      ownerApproval: null
    },
    beispielzoll: {
      key: 'beispielzoll',
      name: 'Beispiel Zollservice GmbH',
      country: 'DE',
      city: 'Hamburg',
      typeKey: 'company.type.broker',
      identifiers: [],
      verifiedOn: null,
      ownerApproval: null
    }
  };

  /**
   * The four personas, plus the people who only appear inside content.
   * "persona" is set on the four that the start screen offers; the rest
   * are named in documents, history lines and forum threads only.
   */
  var people = {
    anna: {
      key: 'anna',
      name: 'Anna Becker',
      initials: 'AB',
      company: 'musterlabel',
      roleKey: 'person.role.sourcing',
      email: 'anna.becker@musterlabel.example',
      persona: 'label',
      admin: true
    },
    jonas: {
      key: 'jonas',
      name: 'Jonas Weber',
      initials: 'JW',
      company: 'musterlabel',
      roleKey: 'person.role.compliance'
    },
    dewi: {
      key: 'dewi',
      name: 'Dewi Lestari',
      initials: 'DL',
      company: 'contohgarmen',
      roleKey: 'person.role.exportStaff',
      email: 'dewi@contohgarmen.example',
      persona: 'producer',
      // Honorific used when a message greets this person (brief spec/06 §8).
      honorificKey: 'honorific.ibu',
      firstName: 'Dewi'
    },
    budi: {
      key: 'budi',
      name: 'Budi Santoso',
      initials: 'BS',
      company: 'contohgarmen',
      roleKey: 'person.role.owner',
      email: 'budi@contohgarmen.example',
      persona: 'owner',
      admin: true,
      honorificKey: 'honorific.bapak',
      firstName: 'Budi'
    },
    agus: {
      key: 'agus',
      name: 'Agus Pratama',
      initials: 'AP',
      company: 'contohgarmen',
      roleKey: 'person.role.productionManager'
    },
    rina: {
      key: 'rina',
      name: 'Rina Wulandari',
      initials: 'RW',
      company: 'contohrajut',
      roleKey: 'person.role.millAdmin',
      email: 'rina@contohrajut.example',
      persona: 'mill',
      admin: true,
      honorificKey: 'honorific.ibu',
      firstName: 'Rina'
    },
    yusuf: {
      key: 'yusuf',
      name: 'Yusuf Hidayat',
      initials: 'YH',
      company: 'contohrajut',
      roleKey: 'person.role.knittingSupervisor'
    },
    thomas: {
      key: 'thomas',
      name: 'Thomas Krüger',
      initials: 'TK',
      company: 'beispielzoll',
      roleKey: 'person.role.customsBroker'
    },
    // Moderators are shown with their role, never with a company
    // (brief spec/02 section 4).
    sari: {
      key: 'sari',
      name: 'Sari Putri',
      initials: 'SP',
      company: null,
      roleKey: 'person.role.communityManager',
      moderator: true
    },
    hendra: {
      key: 'hendra',
      name: 'Hendra Wijaya',
      initials: 'HW',
      company: null,
      roleKey: 'person.role.ftaAdvisor',
      moderator: true
    }
  };

  function personaPerson(persona) {
    var keys = Object.keys(people);
    for (var i = 0; i < keys.length; i++) {
      if (people[keys[i]].persona === persona) {
        return people[keys[i]];
      }
    }
    return null;
  }

  function companyOf(personKey) {
    var p = people[personKey];
    return p && p.company ? companies[p.company] : null;
  }

  function teamOf(companyKey) {
    return Object.keys(people)
      .map(function (k) {
        return people[k];
      })
      .filter(function (p) {
        return p.company === companyKey;
      });
  }

  // ------------------------------------------------------- the legal texts

  /**
   * The exact rule and statement texts from the team brief. These
   * replace the "[TO BE INSERTED BY THE TEAM]" placeholder the earlier
   * version of this prototype carried: the brief quotes the negotiated
   * CEPA text, so the quotes can now stand in the app.
   *
   * They remain provisional: the negotiated text was published by the
   * European Commission in 2025 and is not final until signature.
   */
  var legal = {
    ruleSet: 'R61-CS v0.1',
    ruleSetSourceKey: 'legal.ruleSource',
    annex: 'CEPA Annex 3-B, Chapter 61, headings 61.01-61.17',

    /** Quoted from the brief: the product type this rule applies to. */
    productTypeQuote:
      'Obtained by sewing together or otherwise assembling, two or more pieces of knitted or crocheted fabric ' +
      'which have been either cut to form or obtained directly to form',

    /** Quoted from the brief: the rule itself. */
    ruleQuote: 'Knitting and making-up (including cutting).',

    /** The other rule in the same chapter, shown as not applicable here. */
    othersRuleQuote:
      'Spinning of natural and/or man-made staple fibres or extrusion of man-made filament yarn, in each case ' +
      'accompanied by knitting (knitted to shape products); or Dyeing of yarn of natural fibres accompanied by ' +
      'knitting (knitted to shape products).',

    /**
     * The statement on origin, English version, CEPA Annex 3-C. Shown
     * as a DRAFT only: the exporter completes, signs and is responsible
     * for it. The app never makes it out.
     */
    statementOnOrigin:
      'The exporter of the products covered by this document (Exporter Reference No ...) declares that, except ' +
      'where otherwise clearly indicated, these products are of Indonesia preferential origin.',
    statementSignatureLine: '(Place and date) - (Printed name and signature of the exporter)',

    /** Duty rates for CN 6109 10 00 (CEPA Annex 2-A, staging category A). */
    dutyWithoutPreference: 12,
    dutyWithPreference: 0,

    /** Retention periods, CEPA Art. 3.22. */
    retentionImporterYears: 3,
    retentionExporterYears: 4
  };

  // ---------------------------------------------------------- the fee model

  var fees = {
    /** Charged once when a style file is created, whatever the result. */
    caseFeeEur: 150,
    /** Per shipment: 1 % of the invoice value, capped. */
    shipmentRatePercent: 1,
    shipmentCapEur: 1500
  };

  function shipmentFee(invoiceValueEur) {
    return Math.min((invoiceValueEur * fees.shipmentRatePercent) / 100, fees.shipmentCapEur);
  }

  // ------------------------------------------------------- the demo style

  /**
   * ST-2028-014, the one style that is fully clickable. Everything
   * except the fabric plan is fixed in the prototype, so the demo stays
   * on the one chain the brief describes.
   */
  var demoStyle = {
    id: 'ST-2028-014',
    name: 'Basic Tee, cotton jersey',
    garmentTypeKey: 'style.garmentType.knitTeeCutSewn',
    hsSubheading: '6109 10',
    cnCode: '6109 10 00',
    cnDescription: 'T-shirts, singlets and other vests of cotton, knitted or crocheted',
    material: '100 % cotton, single jersey, 160 g/m²',
    producer: 'contohgarmen',
    purchaseOrder: 'MUS-2028-044',
    quantity: 6000,
    shipmentMonthKey: 'style.shipmentMonth.nov2028'
  };

  /** The fabric plan options of L-02 and their effect on the rule. */
  var fabricPlans = [
    { key: 'imported', needsCountry: true },
    { key: 'indonesia', needsCountry: false },
    { key: 'undecided', needsCountry: false }
  ];

  var importedFabricCountries = ['CN', 'VN', 'TR', 'IN', 'OTHER'];

  /**
   * The three read-only styles that make the dashboard look like a real
   * account. They open the compact view (L-03R) and carry their own
   * fixed reason text; no logic runs on them.
   */
  var readOnlyStyles = [
    {
      id: 'ST-2028-009',
      name: 'Polo shirt, cotton piqué',
      hsSubheading: '6105 10',
      producer: 'contohgarmen',
      result: 'MEETS',
      docState: 'complete',
      docComplete: 3,
      docTotal: 3,
      nextDeadline: null,
      lastUpdate: '2028-08-18',
      ruleNameKey: 'rule.name.ch61',
      reasonKey: 'readonly.ST-2028-009.reason'
    },
    {
      id: 'ST-2028-011',
      name: 'Printed blouse, viscose, woven',
      hsSubheading: '6206 40',
      producer: 'contohbusana',
      result: 'UNCLEAR',
      docState: 'partial',
      docComplete: 1,
      docTotal: 4,
      // Fri 24.11.2028, 17:00 WIB
      nextDeadline: '2028-11-24T10:00:00Z',
      lastUpdate: '2028-08-30',
      ruleNameKey: 'rule.name.ch62',
      reasonKey: 'readonly.ST-2028-011.reason'
    },
    {
      id: 'ST-2028-012',
      name: 'Hoodie, cotton fleece',
      hsSubheading: '6110 20',
      producer: 'contohgarmen',
      result: 'DOES_NOT_MEET',
      docState: 'notRequested',
      docComplete: 0,
      docTotal: 3,
      nextDeadline: null,
      lastUpdate: '2028-08-21',
      ruleNameKey: 'rule.name.ch61',
      reasonKey: 'readonly.ST-2028-012.reason'
    }
  ];

  // ------------------------------------------------------------- shipments

  var shipment = {
    id: 'SH-2028-031',
    styleId: demoStyle.id,
    quantity: demoStyle.quantity,
    invoiceNumber: 'CGB/EXP/2028/118',
    invoiceDate: '2028-11-03',
    invoiceValueEur: 38400,
    unitPriceEur: 6.4,
    termsKey: 'shipment.terms.fobTanjungPriok',
    customsBroker: 'thomas',
    /** Filed by the broker in ATLAS; the label records this date (H16). */
    suggestedClaimDate: '2028-12-01'
  };

  /** The earlier shipment, shown as one summary row only. */
  var previousShipment = {
    id: 'SH-2028-024',
    styleId: 'ST-2028-009',
    styleName: 'Polo shirt, cotton piqué',
    confirmedOn: '2028-08-18',
    invoiceValueEur: 25600
  };

  // ------------------------------------------- the four demo documents

  /**
   * D1-D4. Each AI-read field carries the value the demo AI "read" and,
   * where they differ, the value actually printed on the document. The
   * user confirms or corrects every field; only confirmed fields count
   * (brief spec/01 product rule 4).
   *
   * "consistency: true" marks a field that the consistency check (R6)
   * compares across documents. The lot number RJ-2028-0906 is what ties
   * the whole chain together: fabric invoice -> knitting record ->
   * production order -> commercial invoice.
   *
   * D1's invoice date is read WRONGLY on purpose (the second "1" of
   * 11/09 read as a "7"), and it is deliberately NOT part of the
   * consistency check and carries NO low-confidence hint. It is there to
   * show why a human has to compare every field with the document.
   */
  var documents = {
    D1: {
      id: 'D1',
      itemId: 'E1',
      file: 'assets/docs/d1_fabric_invoice.svg',
      titleKey: 'doc.D1.title',
      issuer: 'contohrajut',
      fields: [
        { key: 'supplier', labelKey: 'field.supplier', ai: 'PT Contoh Rajut Majalaya', input: 'text' },
        { key: 'invoiceNumber', labelKey: 'field.invoiceNumber', ai: 'CRM/INV/2028/0457', input: 'text' },
        {
          key: 'invoiceDate',
          labelKey: 'field.invoiceDate',
          ai: '2028-09-17',
          correct: '2028-09-11',
          input: 'date'
        },
        {
          key: 'fabric',
          labelKey: 'field.fabric',
          ai: 'Single jersey, 100 % cotton, 160 g/m²',
          input: 'text'
        },
        { key: 'fabricLot', labelKey: 'field.fabricLot', ai: 'RJ-2028-0906', input: 'text', consistency: true },
        {
          key: 'quantity',
          labelKey: 'field.fabricQuantityKg',
          ai: 1250,
          input: 'number',
          unitKey: 'unit.kg',
          consistency: true
        },
        {
          key: 'totalValue',
          labelKey: 'field.totalValue',
          ai: 122500000,
          input: 'number',
          currency: 'IDR'
        }
      ]
    },

    D2: {
      id: 'D2',
      itemId: 'E2',
      file: 'assets/docs/d2_knitting_record.svg',
      titleKey: 'doc.D2.title',
      issuer: 'contohrajut',
      fields: [
        { key: 'mill', labelKey: 'field.mill', ai: 'PT Contoh Rajut Majalaya', input: 'text' },
        { key: 'lotNumber', labelKey: 'field.lotNumber', ai: 'RJ-2028-0906', input: 'text', consistency: true },
        {
          key: 'knittingPeriod',
          labelKey: 'field.knittingPeriod',
          ai: '06/09/2028 - 09/09/2028',
          input: 'text'
        },
        {
          key: 'knittingLocation',
          labelKey: 'field.knittingLocation',
          ai: 'Majalaya, Kabupaten Bandung',
          input: 'text'
        },
        {
          key: 'knittingCountry',
          labelKey: 'field.knittingCountry',
          ai: 'ID',
          input: 'country',
          consistency: true
        },
        { key: 'fabric', labelKey: 'field.fabric', ai: 'Single jersey 160 g/m²', input: 'text' },
        {
          key: 'quantity',
          labelKey: 'field.fabricQuantityKg',
          ai: 1250,
          input: 'number',
          unitKey: 'unit.kg',
          consistency: true
        }
      ]
    },

    D3: {
      id: 'D3',
      itemId: 'E3',
      file: 'assets/docs/d3_production_order.svg',
      titleKey: 'doc.D3.title',
      issuer: 'contohgarmen',
      fields: [
        { key: 'orderNumber', labelKey: 'field.orderNumber', ai: 'CGB/PO/2028/044', input: 'text' },
        {
          key: 'buyerPo',
          labelKey: 'field.buyerPo',
          ai: 'Musterlabel GmbH · MUS-2028-044',
          input: 'text'
        },
        { key: 'style', labelKey: 'field.style', ai: 'ST-2028-014', input: 'text', consistency: true },
        { key: 'fabricLot', labelKey: 'field.fabricLot', ai: 'RJ-2028-0906', input: 'text', consistency: true },
        {
          key: 'quantity',
          labelKey: 'field.quantityPcs',
          ai: 6000,
          input: 'number',
          unitKey: 'unit.pcs',
          consistency: true
        },
        {
          key: 'makingUpCountry',
          labelKey: 'field.makingUpCountry',
          ai: 'ID',
          input: 'country',
          consistency: true
        },
        {
          key: 'plannedPeriod',
          labelKey: 'field.plannedPeriod',
          ai: '18/09/2028 - 13/10/2028',
          input: 'text'
        }
      ]
    },

    D4: {
      id: 'D4',
      itemId: 'E5',
      file: 'assets/docs/d4_commercial_invoice.svg',
      titleKey: 'doc.D4.title',
      issuer: 'contohgarmen',
      fields: [
        { key: 'invoiceNumber', labelKey: 'field.invoiceNumber', ai: 'CGB/EXP/2028/118', input: 'text' },
        { key: 'invoiceDate', labelKey: 'field.invoiceDate', ai: '2028-11-03', input: 'date' },
        {
          key: 'buyerPo',
          labelKey: 'field.buyerPo',
          ai: 'Musterlabel GmbH · MUS-2028-044',
          input: 'text'
        },
        { key: 'style', labelKey: 'field.style', ai: 'ST-2028-014', input: 'text', consistency: true },
        {
          key: 'quantity',
          labelKey: 'field.quantityPcs',
          ai: 6000,
          input: 'number',
          unitKey: 'unit.pcs',
          consistency: true
        },
        { key: 'totalValue', labelKey: 'field.totalValue', ai: 38400, input: 'number', currency: 'EUR' },
        {
          key: 'statementFound',
          labelKey: 'field.statementFound',
          ai: 'yes',
          input: 'yesno'
        }
      ]
    }
  };

  function documentForItem(itemId) {
    var keys = Object.keys(documents);
    for (var i = 0; i < keys.length; i++) {
      if (documents[keys[i]].itemId === itemId) {
        return documents[keys[i]];
      }
    }
    return null;
  }

  /**
   * Fresh field state for an upload: every field starts as AI-read and
   * NOT confirmed. Pass "correct: true" to build the state as if the
   * user had already checked and corrected everything (used by presets
   * C to F, which start after the upload has happened).
   */
  function freshFields(itemId, opts) {
    opts = opts || {};
    var doc = documentForItem(itemId);
    var out = {};
    if (!doc) {
      return out;
    }
    doc.fields.forEach(function (f) {
      var useCorrected = opts.corrected && f.correct !== undefined;
      out[f.key] = {
        value: useCorrected ? f.correct : f.ai,
        confirmed: !!opts.confirmed,
        edited: !!useCorrected
      };
    });
    return out;
  }

  // -------------------------------------------------- the evidence items

  /**
   * E0-E5 (brief spec/02 section 8). E0 and E4 are data, not documents,
   * so they live on the style; E1, E2, E3 and E5 are the four uploads.
   */
  var itemDefs = {
    E1: {
      id: 'E1',
      docId: 'D1',
      titleKey: 'item.E1.title',
      phase: 'early',
      providedBy: 'producer',
      uploader: 'producer',
      defaultVisibility: 'producer',
      visibilityOptions: ['producer', 'producerAndLabel'],
      needsApproval: true
    },
    E2: {
      id: 'E2',
      docId: 'D2',
      titleKey: 'item.E2.title',
      phase: 'early',
      providedBy: 'mill',
      uploader: 'mill',
      defaultVisibility: 'millAndProducer',
      visibilityOptions: ['millAndProducer'],
      needsApproval: false
    },
    E3: {
      id: 'E3',
      docId: 'D3',
      titleKey: 'item.E3.title',
      phase: 'early',
      providedBy: 'producer',
      uploader: 'producer',
      defaultVisibility: 'producerAndLabel',
      visibilityOptions: ['producer', 'producerAndLabel'],
      needsApproval: true
    },
    E5: {
      id: 'E5',
      docId: 'D4',
      titleKey: 'item.E5.title',
      phase: 'shipment',
      providedBy: 'producer',
      uploader: 'producer',
      defaultVisibility: 'producerAndLabel',
      visibilityOptions: ['producerAndLabel'],
      needsApproval: true
    }
  };

  function freshItem(itemId) {
    var def = itemDefs[itemId];
    return {
      id: itemId,
      docId: def.docId,
      state: 'needed',
      visibility: def.defaultVisibility,
      fields: {},
      submittedAt: null,
      decisions: []
    };
  }

  function freshItems() {
    var out = {};
    Object.keys(itemDefs).forEach(function (id) {
      out[id] = freshItem(id);
    });
    return out;
  }

  // -------------------------------------------- the prefilled messages

  /**
   * The label's request message, prefilled per language. EN and DE are
   * given verbatim in the brief (spec/03, L-04). The ID line is the
   * brief's own proposed translation and is shown to Indonesian readers
   * as the simulated machine translation.
   */
  var requestMessage = {
    en:
      'Dear Ibu Dewi, for our new Basic Tee we would like to check the CEPA rule of origin. Could you please add ' +
      'the production data and the documents listed in this request? Thank you very much! Best regards, Anna Becker',
    de:
      'Liebe Ibu Dewi, für unser neues Basic Tee möchten wir die CEPA-Ursprungsregel prüfen. Könnten Sie bitte die ' +
      'Produktionsdaten und die in dieser Anfrage genannten Dokumente ergänzen? Vielen Dank! Viele Grüße, Anna Becker',
    // REVIEW - Indonesian team: proposal from the brief (spec/04, P-02)
    id:
      'Ibu Dewi yang terhormat, untuk Basic Tee baru kami, kami ingin memeriksa ketentuan asal barang CEPA. Mohon ' +
      'tambahkan data produksi dan dokumen yang tercantum dalam permintaan ini. Terima kasih banyak! Salam hormat, ' +
      'Anna Becker'
  };

  /**
   * The producer's request to the mill. The ORIGINAL is Indonesian here
   * (Dewi writes to Rina), with the brief's English translation for
   * English readers.
   */
  var millRequestMessage = {
    // REVIEW - Indonesian team: original from the brief (spec/04, P-07)
    id:
      'Ibu Rina, mohon unggah laporan produksi rajut untuk kain single jersey lot RJ-2028-0906 (1.250 kg) pesanan ' +
      'kami. Terima kasih banyak. Salam, Dewi',
    en:
      'Ibu Rina, please upload the knitting record for the single jersey fabric, lot RJ-2028-0906 (1,250 kg), of ' +
      'our order. Thank you very much. Regards, Dewi',
    // REVIEW - German members
    de:
      'Ibu Rina, bitte laden Sie das Strickprotokoll für den Single-Jersey-Stoff, Lot RJ-2028-0906 (1.250 kg), ' +
      'aus unserer Bestellung hoch. Vielen Dank. Grüße, Dewi'
  };

  /** The original language of each prepared message, for the MT block. */
  var messageOriginLang = {
    request: null, // whatever language Anna wrote it in
    millRequest: 'id'
  };

  // ------------------------------------------------- learn cards LC1-LC5

  /**
   * Five learn cards. Every sentence comes from the brief (spec/05);
   * no legal facts are added here. German is a draft except where the
   * brief fixes it; Indonesian is left to the Indonesian team.
   */
  var learnCards = [
    {
      id: 'LC1',
      tagKey: 'learn.tag.ch61',
      related: ['LC2', 'LC3'],
      title: {
        en: 'Knitted garments: knitting and making-up',
        // REVIEW - German members
        de: 'Strickbekleidung: Stricken und Konfektionierung'
      },
      summary: {
        en: 'The rule for cut-and-sewn knitted garments.',
        // REVIEW - German members
        de: 'Die Regel für zugeschnittene und genähte Strickbekleidung.'
      },
      body: {
        en:
          "For knitted clothing (Chapter 61) that is cut and sewn, the CEPA rule is 'knitting and making-up " +
          '(including cutting)\'. The fabric must be knitted in Indonesia, and the garment must be cut and sewn in ' +
          'Indonesia. The yarn may come from another country. Fabric originating in the EU also counts.',
        // REVIEW - German members
        de:
          'Für gestrickte Kleidung (Kapitel 61), die zugeschnitten und genäht wird, lautet die CEPA-Regel ' +
          '„Stricken und Konfektionierung (einschließlich Zuschneiden)“. Der Stoff muss in Indonesien gestrickt ' +
          'und das Kleidungsstück in Indonesien zugeschnitten und genäht werden. Das Garn darf aus einem anderen ' +
          'Land kommen. Stoff mit Ursprung in der EU zählt ebenfalls.'
      },
      example: {
        en:
          'A T-shirt is sewn in Bandung from jersey knitted in Majalaya with imported yarn: the rule can be met. ' +
          'The same T-shirt made from jersey knitted in China and not further processed in Indonesia does not meet ' +
          'the rule.',
        // REVIEW - German members
        de:
          'Ein T-Shirt wird in Bandung aus Jersey genäht, der in Majalaya aus importiertem Garn gestrickt wurde: ' +
          'Die Regel kann erfüllt sein. Dasselbe T-Shirt aus Jersey, der in China gestrickt und in Indonesien ' +
          'nicht weiterverarbeitet wurde, erfüllt die Regel nicht.'
      },
      source: {
        en:
          'CEPA Chapter 3, Annex 3-B (Chapter 61) and Art. 3.3 (cumulation). Rule text version of 2025 ' +
          '(negotiated text).',
        de:
          'CEPA Kapitel 3, Anhang 3-B (Kapitel 61) und Art. 3.3 (Kumulierung). Fassung des Regeltexts von 2025 ' +
          '(Verhandlungstext).'
      }
    },

    {
      id: 'LC2',
      tagKey: 'learn.tag.ch61',
      related: ['LC1'],
      title: {
        en: 'If your fabric is imported',
        // REVIEW - German members
        de: 'Wenn Ihr Stoff importiert ist'
      },
      summary: {
        en: 'What you can do if the fabric is knitted abroad.',
        // REVIEW - German members
        de: 'Was Sie tun können, wenn der Stoff im Ausland gestrickt wird.'
      },
      body: {
        en:
          'If the fabric of a cut-and-sewn knitted garment is knitted outside Indonesia and the EU, the garment ' +
          'does not meet the rule. Options: use fabric knitted in Indonesia, use fabric originating in the EU, or ' +
          'ship without the CEPA preference and pay the normal duty (up to 12 % for clothing). Check price, ' +
          'quality and delivery time before you change the fabric. Garments knitted to shape follow a different ' +
          'rule. In rare cases, further processing in Indonesia can give imported fabric its own origin (for ' +
          'example flocking together with dyeing or printing, CEPA Annex 3-B, Chapter 60); ask an expert before ' +
          'you rely on this.',
        // REVIEW - German members
        de:
          'Wird der Stoff eines zugeschnittenen und genähten Strickkleidungsstücks außerhalb Indonesiens und der ' +
          'EU gestrickt, erfüllt das Kleidungsstück die Regel nicht. Möglichkeiten: in Indonesien gestrickten ' +
          'Stoff verwenden, Stoff mit Ursprung in der EU verwenden oder ohne CEPA-Präferenz versenden und den ' +
          'normalen Zoll zahlen (bis zu 12 % für Bekleidung). Prüfen Sie Preis, Qualität und Lieferzeit, bevor ' +
          'Sie den Stoff wechseln. Formgestrickte Kleidungsstücke folgen einer anderen Regel. In seltenen Fällen ' +
          'kann eine Weiterverarbeitung in Indonesien importiertem Stoff einen eigenen Ursprung geben (zum ' +
          'Beispiel Beflocken zusammen mit Färben oder Bedrucken, CEPA Anhang 3-B, Kapitel 60); fragen Sie eine ' +
          'Fachperson, bevor Sie sich darauf verlassen.'
      },
      example: {
        en: 'A label changes from jersey knitted in China to jersey knitted in West Java before it places the order.',
        // REVIEW - German members
        de:
          'Ein Label wechselt von in China gestricktem Jersey zu in West-Java gestricktem Jersey, bevor es die ' +
          'Bestellung aufgibt.'
      },
      source: {
        en: 'CEPA Annex 3-B (Chapters 60 and 61); EU tariff (duty up to 12 % for clothing).',
        de: 'CEPA Anhang 3-B (Kapitel 60 und 61); EU-Zolltarif (Zoll bis zu 12 % für Bekleidung).'
      }
    },

    {
      id: 'LC3',
      tagKey: 'learn.tag.procedures',
      related: ['LC4'],
      title: {
        en: 'Statement on origin: who does what',
        // REVIEW - German members
        de: 'Erklärung zum Ursprung: Wer macht was'
      },
      summary: {
        en: 'Who writes the statement and who claims the duty.',
        // REVIEW - German members
        de: 'Wer die Erklärung abgibt und wer den Präferenzantrag stellt.'
      },
      body: {
        en:
          'The exporter in Indonesia makes out the statement on origin on the invoice or on any other document ' +
          'that describes the product, with at least one English version, and is responsible that it is correct. ' +
          'A statement is valid for 12 months. The importer in Germany claims the lower duty in the import ' +
          'declaration and is responsible for the claim. Customs can check the claim before or after the goods ' +
          'are released.',
        // REVIEW - German members
        de:
          'Der Ausführer in Indonesien gibt die Erklärung zum Ursprung auf der Rechnung oder einem anderen ' +
          'Dokument ab, das das Erzeugnis beschreibt, mit mindestens einer englischen Fassung, und ist dafür ' +
          'verantwortlich, dass sie richtig ist. Eine Erklärung gilt 12 Monate. Der Einführer in Deutschland ' +
          'stellt den Präferenzantrag in der Einfuhranmeldung und ist für diesen Antrag verantwortlich. Der Zoll ' +
          'kann den Antrag vor oder nach der Überlassung der Waren prüfen.'
      },
      example: {
        en:
          "PT Contoh Garmen writes the statement on its commercial invoice. Musterlabel's customs broker enters " +
          'the preference claim in the German customs system ATLAS.',
        // REVIEW - German members
        de:
          'PT Contoh Garmen gibt die Erklärung auf seiner Handelsrechnung ab. Der Zollagent von Musterlabel ' +
          'trägt den Präferenzantrag im deutschen Zollsystem ATLAS ein.'
      },
      source: {
        en: 'CEPA Art. 3.17, 3.19, 3.24, Annex 3-C.',
        de: 'CEPA Art. 3.17, 3.19, 3.24, Anhang 3-C.'
      }
    },

    {
      id: 'LC4',
      tagKey: 'learn.tag.procedures',
      related: ['LC3'],
      title: {
        en: 'Keep your records',
        // REVIEW - German members
        de: 'Bewahren Sie Ihre Unterlagen auf'
      },
      summary: {
        en: 'How long importers and exporters keep records.',
        // REVIEW - German members
        de: 'Wie lange Einführer und Ausführer Unterlagen aufbewahren.'
      },
      body: {
        en:
          'Importers keep the statement on origin at least three years from the claim. Exporters keep copies of ' +
          'the statement and all records that show the origin at least four years from the statement. National ' +
          'law can require longer periods. Records may be kept in electronic form.',
        // REVIEW - German members
        de:
          'Einführer bewahren die Erklärung zum Ursprung mindestens drei Jahre ab dem Präferenzantrag auf. ' +
          'Ausführer bewahren Kopien der Erklärung und alle Unterlagen, die den Ursprung belegen, mindestens vier ' +
          'Jahre ab der Erklärung auf. Nationales Recht kann längere Fristen verlangen. Unterlagen dürfen ' +
          'elektronisch aufbewahrt werden.'
      },
      example: {
        en:
          'An importer that claims the lower duty for a shipment in December 2028 keeps the statement on origin ' +
          'at least until December 2031.',
        // REVIEW - German members
        de:
          'Ein Einführer, der für eine Sendung im Dezember 2028 den niedrigeren Zoll beantragt, bewahrt die ' +
          'Erklärung zum Ursprung mindestens bis Dezember 2031 auf.'
      },
      source: { en: 'CEPA Art. 3.22.', de: 'CEPA Art. 3.22.' }
    },

    {
      id: 'LC5',
      tagKey: 'learn.tag.ch62',
      related: ['LC1'],
      title: {
        en: 'Woven garments: printing as a standalone operation',
        // REVIEW - German members
        de: 'Gewebte Bekleidung: Bedrucken als eigenständiger Arbeitsgang'
      },
      summary: {
        en: 'The printing alternative for woven garments.',
        // REVIEW - German members
        de: 'Die Druck-Alternative für gewebte Bekleidung.'
      },
      body: {
        en:
          'For most woven garments (Chapter 62) the rule is weaving and making-up in Indonesia. Alternative: ' +
          'making-up, including cutting, of fabric that was printed before as a standalone operation. Printing ' +
          'counts only together with at least two preparatory or finishing operations (for example scouring, ' +
          'bleaching or heat setting) and if the value of all non-originating materials together is at most 50 % ' +
          'of the ex-works price. Printing a logo on a finished garment is not enough. Embroidered garments for ' +
          'women, girls and babies have their own rule.',
        // REVIEW - German members
        de:
          'Für die meisten gewebten Kleidungsstücke (Kapitel 62) lautet die Regel: Weben und Konfektionierung in ' +
          'Indonesien. Alternative: Konfektionierung einschließlich Zuschneiden von Stoff, der zuvor als ' +
          'eigenständiger Arbeitsgang bedruckt wurde. Das Bedrucken zählt nur zusammen mit mindestens zwei ' +
          'vorbereitenden oder veredelnden Arbeitsgängen (zum Beispiel Abkochen, Bleichen oder Thermofixieren) ' +
          'und nur, wenn der Wert aller Vormaterialien ohne Ursprungseigenschaft zusammen höchstens 50 % des ' +
          'Ab-Werk-Preises ausmacht. Ein Logo-Druck auf einem fertigen Kleidungsstück genügt nicht. Bestickte ' +
          'Kleidungsstücke für Frauen, Mädchen und Babys haben eine eigene Regel.'
      },
      example: {
        en:
          'Imported woven viscose is printed, scoured and heat-set in Indonesia and then cut and sewn. If all ' +
          'non-originating materials together (fabric, thread, buttons) are 42 % of the ex-works price, the rule ' +
          'can be met.',
        // REVIEW - German members
        de:
          'Importierte gewebte Viskose wird in Indonesien bedruckt, abgekocht und thermofixiert und dann ' +
          'zugeschnitten und genäht. Machen alle Vormaterialien ohne Ursprungseigenschaft zusammen (Stoff, ' +
          'Nähgarn, Knöpfe) 42 % des Ab-Werk-Preises aus, kann die Regel erfüllt sein.'
      },
      source: {
        en: 'CEPA Annex 3-A, Note 6(d), and Annex 3-B (Chapter 62).',
        de: 'CEPA Anhang 3-A, Anmerkung 6(d), und Anhang 3-B (Kapitel 62).'
      }
    }
  ];

  // ------------------------------------------------ case library (3 cases)

  var cases = [
    {
      id: 'case1',
      status: 'current',
      ruleSet: 'R61-CS v0.1',
      tagKeys: ['cases.tag.ch61', 'cases.tag.knitting', 'cases.tag.westJava'],
      reviewer: 'hendra',
      title: {
        en: 'Knitted polo: local fabric chosen before the order',
        // REVIEW - German members
        de: 'Strick-Polo: lokaler Stoff vor der Bestellung gewählt'
      },
      situation: {
        en:
          'A German label planned a polo shirt from piqué knitted outside Indonesia. The self-check showed ' +
          "'does not meet the rule'.",
        // REVIEW - German members
        de:
          'Ein deutsches Label plante ein Polo-Shirt aus Piqué, der außerhalb Indonesiens gestrickt wurde. Die ' +
          'Selbstprüfung ergab „erfüllt die Regel nicht“.'
      },
      whatHappened: {
        en:
          'The producer offered piqué from a mill in West Java. Price and quality were tested with a sample. The ' +
          "style met the rule; the mill's documents stayed with the producer.",
        // REVIEW - German members
        de:
          'Der Produzent bot Piqué von einem Stoffhersteller in West-Java an. Preis und Qualität wurden mit ' +
          'einem Muster geprüft. Der Artikel erfüllte die Regel; die Dokumente des Stoffherstellers blieben beim ' +
          'Produzenten.'
      },
      lesson: {
        en: 'Check the fabric before the order and ask the producer early for local fabric options.',
        // REVIEW - German members
        de:
          'Prüfen Sie den Stoff vor der Bestellung und fragen Sie den Produzenten früh nach lokalen ' +
          'Stoffoptionen.'
      },
      source: {
        en:
          "From a discussion in the learning circle 'Knitwear producers Bandung' (not shown), published with the " +
          'consent of the companies involved (demo).',
        de:
          'Aus einer Diskussion im Lernkreis „Knitwear producers Bandung“ (nicht gezeigt), veröffentlicht mit ' +
          'Einverständnis der beteiligten Unternehmen (Demo).'
      }
    },

    {
      id: 'case2',
      status: 'current',
      ruleSet: 'R62-PR v0.1 (demo)',
      tagKeys: ['cases.tag.ch62', 'cases.tag.printing', 'cases.tag.valueLimit'],
      reviewer: 'hendra',
      title: {
        en: 'Printed woven blouse: value data needed',
        // REVIEW - German members
        de: 'Bedruckte Webbluse: Wertangaben nötig'
      },
      situation: {
        en:
          'A printed viscose blouse used imported fabric that was printed, scoured and heat-set in Indonesia.',
        // REVIEW - German members
        de:
          'Eine bedruckte Viskosebluse verwendete importierten Stoff, der in Indonesien bedruckt, abgekocht und ' +
          'thermofixiert wurde.'
      },
      whatHappened: {
        en:
          "The result stayed 'unclear' until the producer calculated the values: all non-originating materials " +
          'together (fabric, thread, buttons) were 42 % of the ex-works price, below the 50 % limit.',
        // REVIEW - German members
        de:
          'Das Ergebnis blieb „unklar“, bis der Produzent die Werte berechnete: alle Vormaterialien ohne ' +
          'Ursprungseigenschaft zusammen (Stoff, Nähgarn, Knöpfe) machten 42 % des Ab-Werk-Preises aus, unter ' +
          'der Grenze von 50 %.'
      },
      lesson: {
        en: 'Collect value data early: ex-works price and value of all non-originating materials.',
        // REVIEW - German members
        de:
          'Sammeln Sie Wertangaben früh: Ab-Werk-Preis und Wert aller Vormaterialien ohne Ursprungseigenschaft.'
      },
      source: { en: 'Demo case.', de: 'Demo-Fall.' }
    },

    {
      id: 'case3',
      status: 'outdated',
      ruleSet: 'R61-CS v0.0 (demo)',
      tagKeys: ['cases.tag.ch61', 'cases.tag.outdated'],
      reviewer: 'hendra',
      title: {
        en: 'Hoodie: case based on an older rule set',
        // REVIEW - German members
        de: 'Hoodie: Fall auf Basis eines älteren Regelsatzes'
      },
      situation: {
        en: 'Kept for history only.',
        // REVIEW - German members
        de: 'Nur zur Dokumentation aufbewahrt.'
      },
      whatHappened: { en: 'Kept for history only.', de: 'Nur zur Dokumentation aufbewahrt.' },
      lesson: { en: 'Kept for history only.', de: 'Nur zur Dokumentation aufbewahrt.' },
      source: { en: 'Demo case.', de: 'Demo-Fall.' }
    }
  ];

  // --------------------------------------- learning circles and threads

  var circles = [
    {
      id: 'circle1',
      name: 'Knitwear producers Bandung',
      languages: ['id'],
      members: 24,
      lastActivity: '2028-08-29',
      threads: ['thread1']
    },
    {
      id: 'circle2',
      name: 'German labels - first CEPA shipments',
      languages: ['de', 'en'],
      members: 17,
      lastActivity: '2028-08-31',
      threads: ['thread2', 'thread4']
    },
    {
      id: 'circle3',
      name: 'Woven garments and printing',
      languages: ['en', 'de', 'id'],
      members: 31,
      lastActivity: '2028-08-25',
      threads: ['thread3', 'thread5']
    }
  ];

  /**
   * The three demo threads. Each post stores its ORIGINAL language plus
   * the prepared translations, so the translated-text block can always
   * show "machine translation" on top and the original underneath
   * (brief spec/06 section 5). Translation is prepared data only: there
   * is no real translation service in the prototype.
   */
  var threads = {
    thread1: {
      id: 'thread1',
      circleId: 'circle1',
      titleKey: 'thread.thread1.title',
      kind: 'question',
      // The reviewed case that was written from this discussion.
      caseId: 'case1',
      posts: [
        {
          id: 'thread1-q',
          author: null,
          anonymous: true,
          originalLang: 'id',
          date: '2028-08-28',
          text: {
            // REVIEW - Indonesian team: original from the brief (spec/05)
            id:
              'Kain kami dirajut di Majalaya dari benang impor. Apakah kaos kami tetap memenuhi ketentuan CEPA?',
            en:
              'Our fabric is knitted in Majalaya from imported yarn. Does our T-shirt still meet the CEPA rule?',
            de:
              'Unser Stoff wird in Majalaya aus importiertem Garn gestrickt. Erfüllt unser T-Shirt trotzdem die ' +
              'CEPA-Regel?'
          }
        },
        {
          id: 'thread1-a',
          author: 'hendra',
          anonymous: false,
          originalLang: 'id',
          date: '2028-08-29',
          goodAnswer: true,
          text: {
            // REVIEW - Indonesian team: original from the brief (spec/05)
            id:
              'Ya, bisa. Untuk pakaian rajut yang dipotong dan dijahit, ketentuannya adalah perajutan dan ' +
              'penjahitan (termasuk pemotongan) di Indonesia. Benang boleh impor. Simpan laporan produksi rajut ' +
              'sebagai bukti.',
            en:
              'Yes, it can. For cut-and-sewn knitted garments, the rule is knitting and making-up (including ' +
              'cutting) in Indonesia. The yarn may be imported. Keep the knitting record as evidence.',
            de:
              'Ja, das ist möglich. Für zugeschnittene und genähte Strickbekleidung lautet die Regel: Stricken ' +
              'und Konfektionierung (einschließlich Zuschneiden) in Indonesien. Das Garn darf importiert sein. ' +
              'Bewahren Sie das Strickprotokoll als Nachweis auf.'
          }
        }
      ]
    },

    thread2: {
      id: 'thread2',
      circleId: 'circle2',
      titleKey: 'thread.thread2.title',
      kind: 'question',
      posts: [
        {
          id: 'thread2-q',
          author: 'jonas',
          anonymous: false,
          originalLang: 'de',
          date: '2028-08-30',
          text: {
            de: 'Unser Zollagent fragt nach der Erklärung zum Ursprung. Wo finde ich sie?',
            en: 'Our customs broker is asking for the statement on origin. Where do I find it?',
            // REVIEW - Indonesian team: proposal from the brief (spec/05)
            id: 'Agen kepabeanan kami menanyakan pernyataan asal barang. Di mana saya bisa menemukannya?'
          }
        },
        {
          id: 'thread2-a',
          author: 'sari',
          anonymous: false,
          originalLang: 'en',
          date: '2028-08-31',
          text: {
            en:
              'The exporter makes out the statement on origin on its commercial invoice. In the app the exporter ' +
              'uploads this invoice, and you find it in the evidence pack under Shipments.',
            de:
              'Der Ausführer gibt die Erklärung zum Ursprung auf seiner Handelsrechnung ab. In der App lädt der ' +
              'Ausführer diese Rechnung hoch, und Sie finden sie im Nachweispaket unter Sendungen.',
            // REVIEW - Indonesian team: proposal from the brief (spec/05)
            id:
              'Eksportir membuat pernyataan asal barang pada faktur komersialnya. Di aplikasi, eksportir ' +
              'mengunggah faktur tersebut, dan Anda dapat menemukannya di paket bukti pada menu Pengiriman.'
          }
        }
      ]
    },

    thread3: {
      id: 'thread3',
      circleId: 'circle3',
      titleKey: 'thread.thread3.title',
      kind: 'question',
      posts: [
        {
          id: 'thread3-q',
          author: null,
          anonymous: true,
          originalLang: 'id',
          date: '2028-08-24',
          text: {
            // REVIEW - Indonesian team: original from the brief (spec/05)
            id: 'Apakah sablon logo pada kaos sudah cukup untuk aturan pencetakan (printing)?',
            en: 'Is screen printing a logo on a T-shirt enough for the printing rule?',
            de: 'Reicht ein Siebdruck-Logo auf einem T-Shirt für die Druck-Regel?'
          }
        },
        {
          id: 'thread3-a',
          author: 'hendra',
          anonymous: false,
          originalLang: 'id',
          date: '2028-08-25',
          text: {
            // REVIEW - Indonesian team: original from the brief (spec/05)
            id:
              'Tidak. Sablon logo pada kaos jadi tidak menggantikan ketentuan yang berlaku. Kaos rajut yang ' +
              'dipotong dan dijahit (Bab 61) mengikuti ketentuan perajutan dan penjahitan. Alternatif pencetakan ' +
              '(printing) yang kita bahas di sini berlaku untuk pakaian tenun (Bab 62): kainnya harus dicetak ' +
              'sebelum dipotong, dengan minimal dua proses persiapan atau penyempurnaan, dan nilai seluruh bahan ' +
              'yang tidak berstatus asal paling banyak 50% dari harga ex-works.',
            en:
              'No. Printing a logo on a finished T-shirt does not replace the rule. A knitted T-shirt that is ' +
              "cut and sewn (Chapter 61) follows the rule 'knitting and making-up'. The printing alternative " +
              'discussed here belongs to woven garments (Chapter 62): the fabric must be printed before cutting, ' +
              'with at least two preparatory or finishing operations, and all non-originating materials together ' +
              'may be at most 50 % of the ex-works price.',
            de:
              'Nein. Ein Logo-Druck auf einem fertigen T-Shirt ersetzt die Regel nicht. Ein zugeschnittenes und ' +
              'genähtes Strick-T-Shirt (Kapitel 61) folgt der Regel „Stricken und Konfektionierung“. Die hier ' +
              'besprochene Druck-Alternative gehört zu gewebter Bekleidung (Kapitel 62): Dort muss der Stoff vor ' +
              'dem Zuschneiden bedruckt werden, mit mindestens zwei vorbereitenden oder veredelnden ' +
              'Arbeitsgängen, und alle Vormaterialien ohne Ursprungseigenschaft dürfen zusammen höchstens 50 % ' +
              'des Ab-Werk-Preises ausmachen.'
          }
        }
      ]
    }
  };


  /**
   * Two more demo threads, added for the forum view. Their content only
   * repeats what learn card LC4 (CEPA Art. 3.22) and case 2 already say;
   * no new legal statement is made here.
   */
  threads.thread4 = {
    id: 'thread4',
    circleId: 'circle2',
    titleKey: 'thread.thread4.title',
    kind: 'question',
    posts: [
      {
        id: 'thread4-q',
        author: 'jonas',
        anonymous: false,
        originalLang: 'de',
        date: '2028-08-30',
        text: {
          de: 'Wie lange müssen wir die Erklärung zum Ursprung aufbewahren, wenn wir die Präferenz beantragt haben?',
          en: 'How long do we have to keep the statement on origin after we have claimed the preference?',
          // REVIEW - Indonesian team: draft translation
          id: 'Berapa lama kami harus menyimpan pernyataan asal barang setelah kami mengajukan klaim preferensi?'
        }
      },
      {
        id: 'thread4-a',
        author: 'sari',
        anonymous: false,
        originalLang: 'en',
        date: '2028-08-31',
        goodAnswer: true,
        text: {
          en:
            'The importer keeps the statement on origin at least three years from the claim. The exporter keeps ' +
            'its records at least four years from the statement. National law can require longer periods ' +
            '(CEPA Art. 3.22, see the learn card "Keep your records").',
          de:
            'Der Einführer bewahrt die Erklärung zum Ursprung mindestens drei Jahre ab dem Präferenzantrag auf. ' +
            'Der Ausführer bewahrt seine Unterlagen mindestens vier Jahre ab der Erklärung auf. Nationales Recht ' +
            'kann längere Fristen verlangen (CEPA Art. 3.22, siehe Lernkarte „Bewahren Sie Ihre Unterlagen auf“).',
          // REVIEW - Indonesian team: draft translation
          id:
            'Importir menyimpan pernyataan asal barang setidaknya tiga tahun sejak klaim. Eksportir menyimpan ' +
            'catatannya setidaknya empat tahun sejak pernyataan. Hukum nasional dapat mensyaratkan jangka waktu ' +
            'lebih lama (CEPA Pasal 3.22).'
        }
      }
    ]
  };

  threads.thread5 = {
    id: 'thread5',
    circleId: 'circle3',
    titleKey: 'thread.thread5.title',
    kind: 'experience',
    posts: [
      {
        id: 'thread5-q',
        author: null,
        anonymous: true,
        originalLang: 'en',
        date: '2028-08-22',
        text: {
          en:
            'Our printed blouse stayed "unclear" until we had the value data. What helped: we now ask the ' +
            'producer for the ex-works price and the value of all non-originating materials before the order, ' +
            'not after it.',
          de:
            'Unsere bedruckte Bluse blieb „unklar“, bis wir die Wertangaben hatten. Was geholfen hat: Wir fragen ' +
            'den Produzenten jetzt vor der Bestellung nach dem Ab-Werk-Preis und dem Wert aller Vormaterialien ' +
            'ohne Ursprungseigenschaft, nicht erst danach.',
          // REVIEW - Indonesian team: draft translation
          id:
            'Blus bermotif kami tetap "belum jelas" sampai kami memiliki data nilai. Yang membantu: sekarang kami ' +
            'meminta harga ex-works dan nilai seluruh bahan yang tidak berstatus asal kepada produsen sebelum ' +
            'pesanan, bukan sesudahnya.'
        }
      }
    ]
  };

  // ---------------------------------------------------------------- courses

  /**
   * Two short courses. A course is a reading order for existing learn
   * cards plus three questions. Every question and its answer come from
   * the learn card named in "card"; the texts are in the language files
   * under course.<id>. "correct" is the index of the right option.
   */
  var courses = [
    {
      id: 'course1',
      cards: ['LC1', 'LC2'],
      questions: [
        { card: 'LC1', options: 2, correct: 1 },
        { card: 'LC1', options: 2, correct: 0 },
        { card: 'LC2', options: 3, correct: 0 }
      ]
    },
    {
      id: 'course2',
      cards: ['LC3', 'LC4'],
      questions: [
        { card: 'LC3', options: 3, correct: 1 },
        { card: 'LC4', options: 3, correct: 1 },
        { card: 'LC3', options: 2, correct: 1 }
      ]
    }
  ];

  // ------------------------------------------------------------- glossary

  /**
   * The glossary (brief spec/06 section 6). Three language columns and
   * nothing else: the brief's glossary screen shows no explanation
   * column, because these are the terms the whole app must use, not
   * definitions to read.
   *
   * English and German are FIXED by the team. The Indonesian column is
   * the brief's proposal; terms marked needsIdReview carry an asterisk
   * in the brief and must be confirmed by the Indonesian members before
   * any test.
   */
  var glossary = [
    { en: 'rules of origin', de: 'Ursprungsregeln', id: 'ketentuan asal barang' },
    { en: 'statement on origin', de: 'Erklärung zum Ursprung', id: 'pernyataan asal barang', needsIdReview: true },
    { en: 'self-check', de: 'Selbstprüfung', id: 'pemeriksaan mandiri', needsIdReview: true },
    {
      en: 'Self-check, not a legal decision',
      de: 'Selbstprüfung, keine rechtliche Entscheidung',
      id: 'Pemeriksaan mandiri, bukan keputusan hukum',
      needsIdReview: true
    },
    { en: 'meets the rule', de: 'erfüllt die Regel', id: 'memenuhi ketentuan' },
    { en: 'does not meet the rule', de: 'erfüllt die Regel nicht', id: 'tidak memenuhi ketentuan' },
    { en: 'unclear', de: 'unklar', id: 'belum jelas' },
    { en: 'still needed', de: 'noch benötigt', id: 'masih diperlukan' },
    { en: 'complete', de: 'vollständig', id: 'lengkap' },
    { en: 'not requested', de: 'nicht angefordert', id: 'belum diminta' },
    {
      en: 'waiting for owner approval',
      de: 'wartet auf Freigabe durch den Inhaber',
      id: 'menunggu persetujuan pemilik'
    },
    {
      en: 'waiting for approval at the producer (label view)',
      de: 'wartet auf Freigabe beim Produzenten',
      id: 'menunggu persetujuan di produsen',
      needsIdReview: true
    },
    {
      en: 'in progress at the producer (label view)',
      de: 'in Bearbeitung beim Produzenten',
      id: 'sedang diproses di produsen',
      needsIdReview: true
    },
    {
      en: 'requested from the mill',
      de: 'beim Stoffhersteller angefordert',
      id: 'sudah diminta ke pabrik kain',
      needsIdReview: true
    },
    {
      en: 'held by the producer / exporter',
      de: 'liegt beim Produzenten / Ausführer',
      id: 'disimpan oleh produsen / eksportir',
      needsIdReview: true
    },
    { en: 'Confirm (field)', de: 'Bestätigen', id: 'Konfirmasi', needsIdReview: true },
    { en: 'returned with comment', de: 'mit Kommentar zurückgegeben', id: 'dikembalikan dengan komentar' },
    {
      en: 'AI-read · not confirmed',
      de: 'von KI gelesen · nicht bestätigt',
      id: 'dibaca AI · belum dikonfirmasi',
      needsIdReview: true
    },
    { en: 'evidence', de: 'Nachweis', id: 'bukti' },
    { en: 'evidence pack', de: 'Nachweispaket', id: 'paket bukti' },
    { en: 'style file', de: 'Artikelakte', id: 'berkas model', needsIdReview: true },
    { en: 'knitting', de: 'Stricken', id: 'perajutan' },
    {
      en: 'making-up (including cutting)',
      de: 'Konfektionierung (einschließlich Zuschneiden)',
      id: 'penjahitan (termasuk pemotongan)',
      needsIdReview: true
    },
    { en: 'fabric mill', de: 'Stoffhersteller', id: 'pabrik kain' },
    { en: 'knitting record', de: 'Strickprotokoll', id: 'laporan produksi rajut' },
    { en: 'importer / exporter', de: 'Einführer / Ausführer', id: 'importir / eksportir' },
    { en: 'customs broker', de: 'Zollagent', id: 'agen kepabeanan (PPJK)', needsIdReview: true },
    { en: 'duty claim', de: 'Präferenzantrag', id: 'klaim tarif preferensi', needsIdReview: true },
    { en: 'ex-works price', de: 'Ab-Werk-Preis', id: 'harga ex-works', needsIdReview: true },
    { en: 'owner approval', de: 'Freigabe durch den Inhaber', id: 'persetujuan pemilik' },
    { en: 'learning circle', de: 'Lernkreis', id: 'kelompok belajar', needsIdReview: true },
    { en: 'case library', de: 'Fallbibliothek', id: 'pustaka kasus', needsIdReview: true },
    { en: 'learn card', de: 'Lernkarte', id: 'kartu belajar', needsIdReview: true },
    { en: 'machine translation', de: 'maschinelle Übersetzung', id: 'terjemahan mesin' }
  ];

  /**
   * Local fabric and trade words (function 7, "local fabric names").
   * These are the words producers actually use, listed Indonesian first
   * because that is the direction people look them up in.
   */
  var localFabricTerms = [
    { id: 'kaos', en: 'T-shirt', de: 'T-Shirt' },
    { id: 'kain rajut', en: 'knitted fabric', de: 'Strickstoff (Maschenware)' },
    { id: 'kain tenun', en: 'woven fabric', de: 'Webstoff' },
    { id: 'katun', en: 'cotton', de: 'Baumwolle' },
    { id: 'sablon', en: 'screen printing', de: 'Siebdruck' },
    { id: 'konveksi', en: 'small garment workshop', de: 'kleiner Konfektionsbetrieb' }
  ];

  // --------------------------------------------------------- public API

  function localized(value) {
    if (value == null) {
      return '';
    }
    if (typeof value === 'string') {
      return value;
    }
    var lang = FOC.i18n.current;
    // The pseudo-locale reads English content.
    if (lang === 'xx') {
      lang = 'en';
    }
    return value[lang] || value.en || '';
  }

  /** False when a content text has no version in the current language. */
  function isLocalized(value) {
    var lang = FOC.i18n.current === 'xx' ? 'en' : FOC.i18n.current;
    return !value || typeof value === 'string' || !!value[lang];
  }

  FOC.mockData = {
    companies: companies,
    people: people,
    legal: legal,
    fees: fees,
    shipmentFee: shipmentFee,

    demoStyle: demoStyle,
    fabricPlans: fabricPlans,
    importedFabricCountries: importedFabricCountries,
    readOnlyStyles: readOnlyStyles,

    shipment: shipment,
    previousShipment: previousShipment,

    documents: documents,
    documentForItem: documentForItem,
    freshFields: freshFields,

    itemDefs: itemDefs,
    freshItem: freshItem,
    freshItems: freshItems,

    requestMessage: requestMessage,
    millRequestMessage: millRequestMessage,
    messageOriginLang: messageOriginLang,

    learnCards: learnCards,
    cases: cases,
    circles: circles,
    threads: threads,
    glossary: glossary,
    localFabricTerms: localFabricTerms,

    personaPerson: personaPerson,
    companyOf: companyOf,
    teamOf: teamOf,
    localized: localized,
    isLocalized: isLocalized,
    courses: courses,

    getLearnCard: function (id) {
      return learnCards.filter(function (c) {
        return c.id === id;
      })[0];
    },

    getCase: function (id) {
      return cases.filter(function (c) {
        return c.id === id;
      })[0];
    },

    getCircle: function (id) {
      return circles.filter(function (c) {
        return c.id === id;
      })[0];
    },

    getThread: function (id) {
      return threads[id];
    }
  };
})();
