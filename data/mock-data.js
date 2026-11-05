/*
 * data/mock-data.js
 *
 * All demo content lives here: fictional company and people names, the
 * KT-01 style plus three static styles for dashboard realism, the
 * evidence checklist template, the demo rule engine, and the fixed
 * legal statements from spec section 7. Keeping it in one file means
 * the team can edit wording and numbers without touching app logic.
 *
 * Placeholders the team must fill in are marked "[TO BE INSERTED BY THE
 * TEAM: ...]" and are listed again in README.md.
 *
 * Dates are calculated relative to today (new Date()) every time the
 * app loads, so the demo never looks outdated (spec section 4).
 */

window.FOC = window.FOC || {};

(function () {
  function addDays(date, days) {
    var d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }

  function isoDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function today() {
    return new Date();
  }

  // ---------- Companies and people (all fictional, spec section 4) ----------

  var companies = {
    label: {
      id: 'company-label',
      name: 'Nordgrün Fashion GmbH',
      country: 'Germany',
      vatId: 'DE 123 456 789'
    },
    producer: {
      id: 'company-producer',
      name: 'Cahaya Mitra Garment',
      country: 'Indonesia',
      region: 'Central Java',
      nib: 'NIB 1234 5678 9012'
    },
    mill: {
      // The label only ever sees this company as "Mill A (identity confidential)".
      id: 'company-mill',
      displayNameToLabel: 'Mill A',
      realName: 'Tenun Makmur Sejahtera',
      country: 'Indonesia',
      region: 'West Java'
    }
  };

  var people = {
    sourcingStaff: { id: 'person-sourcing', name: 'Miriam Keller', companyId: 'company-label' },
    merchandiser: { id: 'person-merchandiser', name: 'Dewi Anggraini', companyId: 'company-producer' },
    owner: { id: 'person-owner', name: 'Budi Santoso', companyId: 'company-producer' },
    millStaff: { id: 'person-mill-staff', name: 'Siti Rahma', companyId: 'company-mill' },
    ftaAdvisor: { id: 'person-advisor', name: 'Hendra Wijaya', companyId: null }
  };

  // ---------- Fixed legal content (spec section 7: use only these statements) ----------

  var legal = {
    statements: {
      dutyFreeBasis:
        'A garment can only enter the EU duty-free if it meets the product-specific CEPA rules of origin. ' +
        'For most garments, this depends on where the fabric was knitted or woven.',
      mostGarmentsRule:
        'For most garments this means that the fabric is made (knitted or woven) and the garment is made up ' +
        '(cut and sewn) in Indonesia or the EU.',
      wovenAlternative:
        'Some woven garments have alternatives, for example printing the fabric as a standalone operation with ' +
        'at least two further preparation or finishing steps, if non-originating materials stay within 50% of ' +
        'the ex-works price. Simple logo printing is not enough.',
      noLegalDecision:
        'The app does not make legal decisions. Under the CEPA, the Indonesian exporter confirms the origin ' +
        'with a statement on the invoice. The German importer then claims the lower duty and is responsible ' +
        'for this claim.'
    },
    ruleVersionLabel: 'Rule set v0.1 (demo), based on the negotiated CEPA text, for information only until signature',
    exactRulePlaceholder: '[TO BE INSERTED BY THE TEAM: exact product-specific rule for HS 6109 from CEPA Annex 3-B]'
  };

  // ---------- Garment type -> HS heading suggestions, for the New style form (L2) ----------

  var garmentTypes = [
    { id: 'knit-tshirt', labelKey: 'garmentType.knitTshirt', hsSuggested: '6109.10', fabricType: 'knitted' },
    { id: 'knit-polo', labelKey: 'garmentType.knitPolo', hsSuggested: '6105.10', fabricType: 'knitted' },
    { id: 'woven-shirt', labelKey: 'garmentType.wovenShirt', hsSuggested: '6205.20', fabricType: 'woven' },
    { id: 'woven-dress', labelKey: 'garmentType.wovenDress', hsSuggested: '6204.42', fabricType: 'woven' }
  ];

  var countryOptions = [
    { id: 'ID', labelKey: 'country.indonesia', inOriginZone: true },
    { id: 'EU', labelKey: 'country.eu', inOriginZone: true },
    { id: 'OTHER', labelKey: 'country.other', inOriginZone: false }
  ];

  // ---------- Evidence checklist template (spec section 4: same 3 items for every style) ----------

  function freshEvidenceItemBase(id, type, responsibleCompanyId, visibility) {
    return {
      id: id,
      type: type,
      responsibleCompanyId: responsibleCompanyId,
      status: 'needed',
      requestedDate: null,
      dueDate: null,
      uploadedDate: null,
      confirmedDate: null,
      visibility: visibility,
      fileName: null,
      sampleUsed: false,
      aiFields: null,
      returnComment: null
    };
  }

  function freshEvidenceChecklist(responsibleCompanyId) {
    return [
      Object.assign(freshEvidenceItemBase('production-record', 'productionRecord', responsibleCompanyId, 'labelAndBroker'), {}),
      Object.assign(
        freshEvidenceItemBase('fabric-invoice', 'fabricInvoice', responsibleCompanyId, 'producerExporterOnly'),
        { currency: 'IDR' }
      ),
      Object.assign(freshEvidenceItemBase('mill-statement', 'millStatement', 'company-mill', 'producerExporterOnly'), {
        routedViaCompanyId: responsibleCompanyId
      })
    ];
  }

  /**
   * Simulated AI-read fields per evidence type (spec section 4 and P4):
   * every field is editable and starts as "AI - unconfirmed". The mill
   * statement's weight field is the spec's fixed low-confidence example
   * (real value 180 g/m², AI misreads "108").
   */
  function aiFieldsTemplate(type) {
    var templates = {
      productionRecord: [
        { key: 'cutSewLocation', labelKey: 'aiField.cutSewLocation', value: 'Central Java, Indonesia', confidence: 'high' },
        { key: 'productionDate', labelKey: 'aiField.productionDate', value: isoDate(addDays(today(), -2)), confidence: 'high' }
      ],
      fabricInvoice: [
        { key: 'invoiceAmount', labelKey: 'aiField.invoiceAmount', value: '184000000', confidence: 'high' },
        { key: 'invoiceDate', labelKey: 'aiField.invoiceDate', value: isoDate(addDays(today(), -5)), confidence: 'high' }
      ],
      millStatement: [
        { key: 'knitLocation', labelKey: 'aiField.knitLocation', value: 'West Java, Indonesia', confidence: 'high' },
        { key: 'fabricWeight', labelKey: 'aiField.fabricWeight', value: '108 g/m²', confidence: 'low' },
        { key: 'knitDate', labelKey: 'aiField.knitDate', value: isoDate(addDays(today(), -7)), confidence: 'high' }
      ]
    };
    // Deep-ish copy so editing one upload's fields never mutates the template.
    return (templates[type] || []).map(function (f) {
      return { key: f.key, labelKey: f.labelKey, value: f.value, confidence: f.confidence };
    });
  }

  // ---------- The four demo styles ----------

  function buildKT01() {
    return {
      id: 'KT-01',
      name: 'Basic knit T-shirt',
      hsHeadingSuggested: '6109.10',
      hsHeading: '6109.10',
      fabricType: 'knitted',
      materialSummary: '100% cotton single jersey, 180 g/m²',
      plannedOrderQty: 3000,
      producerId: 'company-producer',
      productionSteps: [
        { type: 'knitting', companyId: 'company-mill', country: 'ID', region: 'West Java', inOriginZone: true },
        { type: 'cuttingSewing', companyId: 'company-producer', country: 'ID', region: 'Central Java', inOriginZone: true }
      ],
      evidence: freshEvidenceChecklist('company-producer'),
      shipment: { invoiceValueEur: 40000 },
      createdDate: isoDate(today()),
      history: [{ dateIso: isoDate(today()), actorPersonId: 'person-sourcing', eventKey: 'styleCreated' }]
    };
  }

  function buildWV02() {
    var created = addDays(today(), -45);
    return {
      id: 'WV-02',
      name: 'Printed shirt (woven)',
      hsHeadingSuggested: '6205.20',
      hsHeading: '6205.20',
      fabricType: 'woven',
      materialSummary: '100% cotton poplin, printed, 120 g/m²',
      plannedOrderQty: 5000,
      producerId: 'company-producer',
      productionSteps: [
        { type: 'weaving', companyId: null, country: 'OTHER', countryName: 'Vietnam', region: null, inOriginZone: false },
        { type: 'cuttingSewing', companyId: 'company-producer', country: 'ID', region: 'Central Java', inOriginZone: true }
      ],
      evidence: confirmAll(freshEvidenceChecklist('company-producer'), addDays(today(), -20)),
      shipment: { invoiceValueEur: 62000 },
      createdDate: isoDate(created),
      history: [{ dateIso: isoDate(created), actorPersonId: 'person-sourcing', eventKey: 'styleCreated' }]
    };
  }

  function buildKT03() {
    var created = addDays(today(), -60);
    return {
      id: 'KT-03',
      name: 'Pique polo shirt',
      hsHeadingSuggested: '6105.10',
      hsHeading: '6105.10',
      fabricType: 'knitted',
      materialSummary: '95% cotton, 5% elastane pique, 210 g/m²',
      plannedOrderQty: 4200,
      producerId: 'company-producer',
      productionSteps: [
        { type: 'knitting', companyId: 'company-mill', country: 'ID', region: 'West Java', inOriginZone: true },
        { type: 'cuttingSewing', companyId: 'company-producer', country: 'ID', region: 'Central Java', inOriginZone: true }
      ],
      evidence: confirmAll(freshEvidenceChecklist('company-producer'), addDays(today(), -30)),
      shipment: { invoiceValueEur: 51000 },
      createdDate: isoDate(created),
      history: [{ dateIso: isoDate(created), actorPersonId: 'person-sourcing', eventKey: 'styleCreated' }]
    };
  }

  function buildKN04() {
    var created = addDays(today(), -10);
    var evidence = freshEvidenceChecklist('company-producer');
    // Requested a few days ago, due shortly - still unconfirmed (spec: "Unclear" with evidence requested).
    evidence.forEach(function (item) {
      item.requestedDate = isoDate(addDays(today(), -3));
      item.dueDate = isoDate(addDays(today(), 5));
    });
    return {
      id: 'KN-04',
      name: 'Fleece hoodie',
      hsHeadingSuggested: '6109.10',
      hsHeading: '6110.20',
      fabricType: 'knitted',
      materialSummary: '80% cotton, 20% polyester brushed fleece, 320 g/m²',
      plannedOrderQty: 2500,
      producerId: 'company-producer',
      productionSteps: [
        { type: 'knitting', companyId: 'company-mill', country: 'ID', region: 'West Java', inOriginZone: true },
        { type: 'cuttingSewing', companyId: 'company-producer', country: 'ID', region: 'Central Java', inOriginZone: true }
      ],
      evidence: evidence,
      shipment: { invoiceValueEur: 38000 },
      createdDate: isoDate(created),
      history: [
        { dateIso: isoDate(created), actorPersonId: 'person-sourcing', eventKey: 'styleCreated' },
        { dateIso: isoDate(addDays(today(), -3)), actorPersonId: 'person-sourcing', eventKey: 'evidenceRequested' }
      ]
    };
  }

  function confirmAll(evidence, confirmedDate) {
    evidence.forEach(function (item) {
      item.status = 'confirmed';
      item.uploadedDate = isoDate(confirmedDate);
      item.confirmedDate = isoDate(confirmedDate);
      item.fileName = item.sampleUsed === false ? sampleFileName(item.type) : item.fileName;
      item.sampleUsed = true;
      item.aiFields = aiFieldsTemplate(item.type);
    });
    return evidence;
  }

  function sampleFileName(type) {
    var names = {
      productionRecord: 'production-record-sample.svg',
      fabricInvoice: 'fabric-invoice-sample.svg',
      millStatement: 'mill-statement-sample.svg'
    };
    return names[type] || 'sample.svg';
  }

  // ---------- Demo rule engine (spec section 4) ----------

  /**
   * One sentence plus a result kind, computed purely from a style's
   * production steps and evidence status - no rule result is ever
   * stored, so it can never go stale relative to the evidence.
   * Returns { kind: 'unclear'|'meets'|'fail', reasonKey, reasonVars }.
   */
  function computeRuleResult(style) {
    var knitOrWeaveStep = findStep(style, ['knitting', 'weaving']);
    var cutSewStep = findStep(style, ['cuttingSewing']);

    var fabricConfirmed = isEvidenceConfirmed(style, 'millStatement');
    var cutSewConfirmed = isEvidenceConfirmed(style, 'productionRecord');

    if (!fabricConfirmed || !cutSewConfirmed) {
      return {
        kind: 'unclear',
        reasonKey: 'rule.reason.unclear',
        reasonVars: {
          missing: !fabricConfirmed && !cutSewConfirmed
            ? t('rule.reason.missingBoth')
            : !fabricConfirmed
            ? t('rule.reason.missingFabric')
            : t('rule.reason.missingCutSew')
        }
      };
    }

    if (knitOrWeaveStep.inOriginZone && cutSewStep.inOriginZone) {
      return {
        kind: 'meets',
        reasonKey: 'rule.reason.meets',
        reasonVars: {
          fabricCountry: stepCountryLabel(knitOrWeaveStep),
          cutSewCountry: stepCountryLabel(cutSewStep)
        }
      };
    }

    var outsideStep = !knitOrWeaveStep.inOriginZone ? knitOrWeaveStep : cutSewStep;
    return {
      kind: 'fail',
      reasonKey: 'rule.reason.fail',
      reasonVars: {
        step: t('productionStep.' + outsideStep.type),
        country: stepCountryLabel(outsideStep)
      }
    };
  }

  function findStep(style, types) {
    for (var i = 0; i < style.productionSteps.length; i++) {
      if (types.indexOf(style.productionSteps[i].type) !== -1) {
        return style.productionSteps[i];
      }
    }
    return null;
  }

  function isEvidenceConfirmed(style, type) {
    var item = style.evidence.filter(function (e) {
      return e.type === type;
    })[0];
    return !!item && item.status === 'confirmed';
  }

  function stepCountryLabel(step) {
    return step.countryName || t('country.' + (step.country === 'ID' ? 'indonesia' : step.country === 'EU' ? 'eu' : 'other'));
  }

  /** Document status (separate badge from the rule result, spec section 4). */
  function computeDocumentStatus(style) {
    var total = style.evidence.length;
    var confirmed = style.evidence.filter(function (e) {
      return e.status === 'confirmed';
    }).length;
    return { confirmed: confirmed, total: total, complete: confirmed === total };
  }

  /** Earliest upcoming due date among still-open evidence items, or null. */
  function nextDeadline(style) {
    var dueDates = style.evidence
      .filter(function (e) {
        return e.status !== 'confirmed' && e.dueDate;
      })
      .map(function (e) {
        return e.dueDate;
      })
      .sort();
    return dueDates.length ? dueDates[0] : null;
  }

  // ---------- Learn cards (K1) ----------

  /**
   * Resolves a value that may be a plain English-only string or a
   * {en, de, id} object, against the current UI language (falling back
   * to English). Spec section 8: content stays English by default;
   * only a few specific pieces (the main learn card, the label's
   * request message, the Indonesian forum post) are fully trilingual.
   */
  function localized(value) {
    if (typeof value === 'string') {
      return value;
    }
    return value[FOC.i18n.current] || value.en;
  }

  var learnCards = [
    {
      id: 'knitted',
      title: {
        en: 'Knitted garments (chapter 61)',
        de: 'Gestrickte Kleidungsstücke (Kapitel 61)',
        id: 'Pakaian rajut (bab 61)'
      },
      body: {
        en:
          legal.statements.dutyFreeBasis +
          ' ' +
          legal.statements.mostGarmentsRule +
          ' ' +
          legal.statements.noLegalDecision,
        de:
          'Ein Kleidungsstück kann nur dann zollfrei in die EU eingeführt werden, wenn es die produktspezifischen ' +
          'CEPA-Ursprungsregeln erfüllt. Für die meisten Kleidungsstücke hängt dies davon ab, wo der Stoff ' +
          'gestrickt oder gewebt wurde. Für die meisten Kleidungsstücke bedeutet dies, dass der Stoff hergestellt ' +
          '(gestrickt oder gewebt) und das Kleidungsstück konfektioniert (zugeschnitten und genäht) wird, und zwar ' +
          'in Indonesien oder der EU. Die App trifft keine Rechtsentscheidungen. Nach dem CEPA bestätigt der ' +
          'indonesische Exporteur den Ursprung mit einer Erklärung auf der Rechnung. Der deutsche Importeur ' +
          'beantragt dann den niedrigeren Zollsatz und ist für diesen Antrag verantwortlich.',
        id:
          'Pakaian hanya dapat masuk ke UE bebas bea jika memenuhi aturan asal barang (rules of origin) khusus ' +
          'produk berdasarkan CEPA. Untuk sebagian besar pakaian, ini bergantung pada tempat kain dirajut atau ' +
          'ditenun. Untuk sebagian besar pakaian, ini berarti kain dibuat (dirajut atau ditenun) dan pakaian ' +
          'dibuat jadi (dipotong dan dijahit) di Indonesia atau UE. Aplikasi ini tidak membuat keputusan hukum. ' +
          'Berdasarkan CEPA, eksportir Indonesia mengonfirmasi asal barang dengan pernyataan pada faktur. ' +
          'Importir Jerman kemudian mengklaim tarif bea yang lebih rendah dan bertanggung jawab atas klaim ini.'
      },
      exactRulePlaceholder: legal.exactRulePlaceholder,
      ruleVersionLabel: legal.ruleVersionLabel
    },
    {
      id: 'woven-alternatives',
      title: { en: 'Alternatives for woven garments' },
      body: { en: legal.statements.wovenAlternative + ' ' + legal.statements.noLegalDecision },
      exactRulePlaceholder: '[TO BE INSERTED BY THE TEAM: exact product-specific rule for woven garments from CEPA Annex 3-B]',
      ruleVersionLabel: legal.ruleVersionLabel
    }
  ];

  // ---------- Glossary (K2): ~15 terms, fully trilingual ----------

  var glossary = [
    {
      term: { en: 'CEPA', de: 'CEPA', id: 'CEPA' },
      definition: {
        en: 'The Comprehensive Economic Partnership Agreement between the EU and Indonesia.',
        de: 'Das umfassende Wirtschaftspartnerschaftsabkommen zwischen der EU und Indonesien.',
        id: 'Perjanjian Kemitraan Ekonomi Komprehensif antara UE dan Indonesia.'
      }
    },
    {
      term: { en: 'Rules of origin', de: 'Ursprungsregeln', id: 'Aturan asal barang' },
      definition: {
        en: 'The criteria used to determine which country a product counts as originating from.',
        de: 'Die Kriterien, mit denen bestimmt wird, aus welchem Land ein Produkt stammt.',
        id: 'Kriteria yang digunakan untuk menentukan negara asal suatu produk.'
      }
    },
    {
      term: { en: 'HS heading', de: 'HS-Position', id: 'Pos HS' },
      definition: {
        en: 'A 4-digit code in the Harmonized System used worldwide to classify traded products.',
        de: 'Ein vierstelliger Code im Harmonisierten System, der weltweit zur Klassifizierung von Handelswaren dient.',
        id: 'Kode 4 digit dalam Sistem Harmonisasi yang digunakan di seluruh dunia untuk mengklasifikasikan produk.'
      }
    },
    {
      term: { en: 'Preferential duty', de: 'Präferenzzoll', id: 'Bea preferensi' },
      definition: {
        en: 'A reduced or zero customs duty rate granted under a trade agreement like CEPA.',
        de: 'Ein reduzierter oder auf null gesetzter Zollsatz, der im Rahmen eines Handelsabkommens wie CEPA gewährt wird.',
        id: 'Tarif bea masuk yang dikurangi atau nol yang diberikan berdasarkan perjanjian dagang seperti CEPA.'
      }
    },
    {
      term: { en: 'Country of origin', de: 'Ursprungsland', id: 'Negara asal' },
      definition: {
        en: 'The country where a product is considered to have been produced, under the applicable rules of origin.',
        de: 'Das Land, in dem ein Produkt gemäß den geltenden Ursprungsregeln als hergestellt gilt.',
        id: 'Negara tempat suatu produk dianggap diproduksi, berdasarkan aturan asal barang yang berlaku.'
      }
    },
    {
      term: { en: 'Knitted fabric', de: 'Gestrickter Stoff', id: 'Kain rajut' },
      definition: {
        en: 'Fabric formed by interlooping yarn with needles, as on knitwear like T-shirts.',
        de: 'Stoff, der durch Verschlingen von Garn mit Nadeln entsteht, wie bei Strickware, zum Beispiel T-Shirts.',
        id: 'Kain yang dibentuk dengan menjalin benang menggunakan jarum, seperti pada pakaian rajut (misalnya kaos).'
      }
    },
    {
      term: { en: 'Woven fabric', de: 'Gewebter Stoff', id: 'Kain tenun' },
      definition: {
        en: 'Fabric formed by interlacing two sets of yarn at right angles on a loom.',
        de: 'Stoff, der durch Verkreuzen zweier Garnrichtungen im rechten Winkel auf einem Webstuhl entsteht.',
        id: 'Kain yang dibentuk dengan menyilangkan dua set benang pada sudut siku-siku menggunakan alat tenun.'
      }
    },
    {
      term: { en: 'Cut and sew', de: 'Zuschnitt und Naht', id: 'Potong dan jahit' },
      definition: {
        en: 'Turning finished fabric into a garment by cutting pattern pieces and sewing them together.',
        de: 'Das Umwandeln von fertigem Stoff in ein Kleidungsstück durch Zuschneiden der Schnittteile und Zusammennähen.',
        id: 'Mengubah kain jadi menjadi pakaian dengan memotong pola dan menjahitnya.'
      }
    },
    {
      term: { en: 'Ex-works price', de: 'Ab-Werk-Preis', id: 'Harga ex-works' },
      definition: {
        en: 'The price of a product paid to the manufacturer, not including transport or export costs.',
        de: 'Der an den Hersteller gezahlte Produktpreis, ohne Transport- oder Exportkosten.',
        id: 'Harga produk yang dibayarkan kepada produsen, tidak termasuk biaya transportasi atau ekspor.'
      }
    },
    {
      term: { en: 'Non-originating material', de: 'Nicht-ursprungserzeugnis', id: 'Bahan non-asal' },
      definition: {
        en: 'A material used in production that does not itself qualify as originating in Indonesia or the EU.',
        de: 'Ein in der Produktion verwendetes Material, das selbst nicht als in Indonesien oder der EU ursprungsbegründend gilt.',
        id: 'Bahan yang digunakan dalam produksi yang sendiri tidak memenuhi syarat sebagai berasal dari Indonesia atau UE.'
      }
    },
    {
      term: { en: 'Origin declaration', de: 'Ursprungserklärung', id: 'Pernyataan asal barang' },
      definition: {
        en: "The exporter's statement on the invoice confirming a product's origin under CEPA.",
        de: 'Die Erklärung des Exporteurs auf der Rechnung, die den Ursprung eines Produkts nach CEPA bestätigt.',
        id: 'Pernyataan eksportir pada faktur yang mengonfirmasi asal barang suatu produk berdasarkan CEPA.'
      }
    },
    {
      term: { en: 'Customs broker', de: 'Zollagent', id: 'Agen kepabeanan' },
      definition: {
        en: "A specialist who handles a company's customs declarations and import paperwork.",
        de: 'Ein Spezialist, der die Zollanmeldungen und Importunterlagen eines Unternehmens bearbeitet.',
        id: 'Spesialis yang menangani deklarasi kepabeanan dan dokumen impor suatu perusahaan.'
      }
    },
    {
      term: { en: 'Duty claim', de: 'Zollpräferenzantrag', id: 'Klaim bea masuk' },
      definition: {
        en: 'The importer\'s request to pay the lower, preferential duty rate instead of the standard rate.',
        de: 'Der Antrag des Importeurs, den niedrigeren Präferenzzollsatz statt des Standardsatzes zu zahlen.',
        id: 'Permintaan importir untuk membayar tarif bea preferensi yang lebih rendah, bukan tarif standar.'
      }
    },
    {
      term: { en: 'Self-check', de: 'Selbstprüfung', id: 'Pemeriksaan mandiri' },
      definition: {
        en: 'This app\'s own, non-binding check of the rule result - not a legal decision.',
        de: 'Die eigene, unverbindliche Prüfung des Regel-Ergebnisses durch diese App - keine Rechtsentscheidung.',
        id: 'Pemeriksaan mandiri non-mengikat dari aplikasi ini atas hasil aturan - bukan keputusan hukum.'
      }
    },
    {
      term: { en: 'Evidence pack', de: 'Evidence-Paket', id: 'Paket bukti' },
      definition: {
        en: 'The collected documents and summary a label prepares to support a duty claim for a shipment.',
        de: 'Die gesammelten Dokumente und die Zusammenfassung, die ein Label zur Unterstützung eines Zollpräferenzantrags für eine Sendung vorbereitet.',
        id: 'Kumpulan dokumen dan ringkasan yang disiapkan label untuk mendukung klaim bea masuk suatu pengiriman.'
      }
    }
  ];

  // ---------- Case library (K3): English only, per spec section 8 ----------

  var cases = [
    {
      id: 'case-1',
      product: 'Knitted cotton T-shirt',
      hsHeading: '6109.10',
      rule: 'Knitted garments (chapter 61)',
      ruleVersionLabel: legal.ruleVersionLabel,
      result: 'meets',
      summary:
        'The fabric was knitted and the garment was cut and sewn in Indonesia. Both production steps were ' +
        'confirmed by evidence, so the self-check showed the rule was met.'
    },
    {
      id: 'case-2',
      product: 'Woven cotton shirt, printed',
      hsHeading: '6205.20',
      rule: 'Woven garments (chapter 62)',
      ruleVersionLabel: legal.ruleVersionLabel,
      result: 'fail',
      summary:
        'The fabric was woven outside Indonesia and the EU. The alternative for woven garments (printing as a ' +
        'standalone operation with further finishing steps) did not apply, so the self-check showed the rule was ' +
        'not met.'
    }
  ];

  // ---------- Learning circles (K4) ----------

  var circles = [
    {
      id: 'circle-1',
      name: 'Knitwear producers West Java',
      posts: [
        {
          id: 'post-1',
          authorPersonId: 'person-merchandiser',
          anonymous: false,
          dateIso: null, // filled in by seedCirclePosts()
          text: {
            id: 'Apakah pernyataan dari mill harus menyebutkan berat kain secara spesifik, atau cukup lokasi perajutannya saja?',
            en: "Does the mill's statement need to state the fabric weight specifically, or is the knitting location enough?",
            de: 'Muss die Erklärung der Mill das Stoffgewicht konkret nennen, oder genügt der Strickort?'
          }
        },
        {
          id: 'post-2',
          authorPersonId: null,
          anonymous: true,
          dateIso: null,
          text: {
            en:
              'One of our shipments was delayed because the mill was slow to confirm its statement. Is there a ' +
              'way to follow up without naming the mill to the buyer?'
          }
        },
        {
          id: 'post-3',
          authorPersonId: 'person-advisor',
          anonymous: false,
          dateIso: null,
          replyToId: 'post-1',
          turnedIntoCase: 'case-1',
          text: {
            en:
              'The mill statement should state where the fabric was knitted - that is what the rule checks. ' +
              'Stating the exact weight is good practice for quality control, but it is not what decides origin.'
          }
        }
      ]
    }
  ];

  function seedCirclePosts() {
    circles[0].posts[0].dateIso = isoDate(addDays(today(), -6));
    circles[0].posts[1].dateIso = isoDate(addDays(today(), -4));
    circles[0].posts[2].dateIso = isoDate(addDays(today(), -3));
  }
  seedCirclePosts();

  // ---------- Public API ----------

  FOC.mockData = {
    companies: companies,
    people: people,
    legal: legal,
    garmentTypes: garmentTypes,
    countryOptions: countryOptions,

    freshEvidenceChecklist: freshEvidenceChecklist,
    aiFieldsTemplate: aiFieldsTemplate,
    computeRuleResult: computeRuleResult,
    computeDocumentStatus: computeDocumentStatus,
    nextDeadline: nextDeadline,

    /** Which company a given role belongs to - producer and owner share one company. */
    companyIdForRole: function (role) {
      return role === 'mill' ? 'company-mill' : 'company-producer';
    },

    localized: localized,
    learnCards: learnCards,
    glossary: glossary,
    cases: cases,
    circles: circles,

    getLearnCard: function (id) {
      return learnCards.filter(function (c) {
        return c.id === id;
      })[0];
    },

    /** Appends a new post to a circle in FOC.state - saved on this device only, per spec section 5. */
    addPost: function (circleId, authorName, text) {
      var statePosts = FOC.state.get('posts') || [];
      statePosts.push({
        id: 'local-post-' + statePosts.length + '-' + Date.now(),
        circleId: circleId,
        authorName: authorName,
        dateIso: isoDate(today()),
        text: { en: text }
      });
      FOC.state.set('posts', statePosts);
    },

    /** Writes the initial demo data into FOC.state, once, on first load. */
    seed: function () {
      if (FOC.state.get('styles') && FOC.state.get('styles').length > 0) {
        return;
      }
      FOC.state.set('styles', [buildWV02(), buildKT03(), buildKN04()]);
    },

    /** Builds a brand-new style record from the New style form (L2), KT-01-shaped. */
    createStyle: function (fields) {
      return {
        id: fields.id,
        name: fields.name,
        hsHeadingSuggested: fields.hsHeadingSuggested,
        hsHeading: fields.hsHeading,
        fabricType: fields.fabricType,
        materialSummary: fields.materialSummary,
        plannedOrderQty: fields.plannedOrderQty,
        producerId: 'company-producer',
        productionSteps: fields.productionSteps,
        evidence: freshEvidenceChecklist('company-producer'),
        shipment: { invoiceValueEur: fields.invoiceValueEur || 40000 },
        createdDate: isoDate(today()),
        history: [{ dateIso: isoDate(today()), actorPersonId: 'person-sourcing', eventKey: 'styleCreated' }]
      };
    },

    /** Moderator shortcuts (spec section 5): jump straight to each task's starting point. */
    buildTaskPresetKT01Requested: function () {
      var style = buildKT01();
      style.evidence.forEach(function (item) {
        item.requestedDate = isoDate(today());
        item.dueDate = isoDate(addDays(today(), 7));
        item.requestMessageOriginal = t('requestEvidence.messageTemplate', { producer: companies.producer.name });
        item.requestMessageLang = FOC.i18n.current;
      });
      style.history.push({ dateIso: isoDate(today()), actorPersonId: 'person-sourcing', eventKey: 'evidenceRequested' });
      return style;
    },

    /**
     * Task 3 preset: evidence uploaded by the merchandiser, waiting for
     * the owner's approval. The mill statement bypasses owner approval
     * (the mill's own "owner approves before sharing" switch is off),
     * same as it would via the real upload flow.
     */
    buildTaskPresetKT01PendingApproval: function () {
      var style = buildKT01();
      var uploadedIso = isoDate(addDays(today(), -1));
      style.evidence.forEach(function (item) {
        item.requestedDate = isoDate(addDays(today(), -4));
        item.dueDate = isoDate(addDays(today(), 3));
        item.uploadedDate = uploadedIso;
        item.fileName = sampleFileName(item.type);
        item.sampleUsed = true;
        item.aiFields = aiFieldsTemplate(item.type);
        if (item.responsibleCompanyId === 'company-mill') {
          item.status = 'confirmed';
          item.confirmedDate = uploadedIso;
        } else {
          item.status = 'uploaded';
        }
      });
      style.history.push({ dateIso: uploadedIso, actorPersonId: 'person-merchandiser', eventKey: 'evidenceUploaded' });
      return style;
    },

    /** Task 4 preset: evidence confirmed and complete, rule meets - ready for the evidence pack. */
    buildTaskPresetKT01Complete: function () {
      var style = buildKT01();
      confirmAll(style.evidence, addDays(today(), -2));
      return style;
    }
  };
})();
