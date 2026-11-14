/*
 * js/rules.js
 *
 * The demo rule engine and every read-only view onto the demo state.
 * Screens never work out a status for themselves: they ask here, so the
 * visibility rules of the team brief (spec/02 section 8) live in exactly
 * one place and cannot drift between the label view and the mobile view.
 *
 * Two results are produced, and they are NEVER merged (brief spec/01
 * product rule 1):
 *
 *   ruleResult()  - does the garment meet the CEPA rule of origin?
 *   docStatus()   - are the documents complete?
 *
 * The rule itself is the demo rule set R61-CS v0.1 (CEPA Annex 3-B,
 * Chapter 61): "Knitting and making-up (including cutting)". The engine
 * only ever reports a self-check. It never decides anything legally.
 *
 * Decision table (brief spec/02 section 7):
 *
 *   no production data yet
 *     fabric plan "imported"   -> DOES_NOT_MEET  (R1)
 *     fabric plan "undecided"  -> UNCLEAR        (R2)
 *     fabric plan "indonesia"  -> UNCLEAR        (R3)
 *   production data present (they override the plan)
 *     knitting outside ID, or making-up not in own factory -> DOES_NOT_MEET (R5)
 *     confirmed document fields contradict each other      -> UNCLEAR       (R6)
 *     otherwise                                            -> MEETS         (R4)
 */

window.FOC = window.FOC || {};

FOC.rules = (function () {
  var MEETS = 'MEETS';
  var DOES_NOT_MEET = 'DOES_NOT_MEET';
  var UNCLEAR = 'UNCLEAR';

  /** The evidence items that make up the early-check document status. */
  var EARLY_ITEMS = ['E1', 'E2', 'E3'];

  function demo() {
    return FOC.state.get('demo') || {};
  }

  function style() {
    return demo().style || null;
  }

  function items() {
    return demo().items || {};
  }

  function item(id) {
    return items()[id] || null;
  }

  /** A field's value, but only if the user has confirmed or corrected it. */
  function confirmedField(itemId, fieldKey) {
    var it = item(itemId);
    if (!it || it.state === 'needed' || it.state === 'requested') {
      return undefined;
    }
    var f = it.fields && it.fields[fieldKey];
    if (!f || !f.confirmed) {
      return undefined;
    }
    return f.value;
  }

  /** An item counts towards "complete" only once it is through approval. */
  function isComplete(itemId) {
    var it = item(itemId);
    return !!it && it.state === 'complete';
  }

  // ---------------------------------------------------------------- rule

  /**
   * Consistency check (brief spec/02 section 7). Runs only on confirmed
   * fields, and deliberately does NOT check the invoice date: the date
   * is the one field the demo AI reads wrongly, and leaving it out of
   * the check is what makes the human confirmation step meaningful
   * rather than a formality.
   *
   * @returns {string[]} i18n keys of the checks that do not match yet
   */
  function consistencyProblems() {
    var problems = [];
    var s = style();
    if (!s || !s.productionData) {
      return problems;
    }

    function differs(a, b) {
      return a !== undefined && b !== undefined && String(a) !== String(b);
    }

    var d1Lot = confirmedField('E1', 'fabricLot');
    var d2Lot = confirmedField('E2', 'lotNumber');
    var d3Lot = confirmedField('E3', 'fabricLot');
    if (differs(d1Lot, d2Lot) || differs(d1Lot, d3Lot) || differs(d2Lot, d3Lot)) {
      problems.push('rule.check.sameLot');
    }

    if (differs(confirmedField('E1', 'quantity'), confirmedField('E2', 'quantity'))) {
      problems.push('rule.check.sameFabricQuantity');
    }

    if (differs(confirmedField('E2', 'knittingCountry'), s.productionData.knittingCountry)) {
      problems.push('rule.check.knittingLocation');
    }

    var d3Country = confirmedField('E3', 'makingUpCountry');
    if (d3Country !== undefined && d3Country !== 'ID') {
      problems.push('rule.check.makingUpLocation');
    }

    var styleId = FOC.mockData.demoStyle.id;
    var d3Style = confirmedField('E3', 'style');
    var d4Style = confirmedField('E5', 'style');
    var plannedQty = FOC.mockData.demoStyle.quantity;
    var d3Qty = confirmedField('E3', 'quantity');
    var d4Qty = confirmedField('E5', 'quantity');
    if (
      (d3Style !== undefined && d3Style !== styleId) ||
      (d4Style !== undefined && d4Style !== styleId) ||
      differs(d3Style, d4Style) ||
      (d3Qty !== undefined && String(d3Qty) !== String(plannedQty)) ||
      (d4Qty !== undefined && String(d4Qty) !== String(plannedQty)) ||
      differs(d3Qty, d4Qty)
    ) {
      problems.push('rule.check.sameStyleAndQuantity');
    }

    return problems;
  }

  /**
   * How the knitting place is described, which depends on WHO is asking:
   * the label never learns the mill's name unless the producer chose to
   * share the fabric invoice with it (brief spec/02 section 7).
   */
  function knittingText(viewer) {
    var millName = FOC.mockData.companies.contohrajut.name;
    if (viewer !== 'label') {
      return t('rule.knitting.indonesiaWithMill', { mill: millName });
    }
    var e1 = item('E1');
    var labelMaySeeInvoice = e1 && e1.state === 'complete' && e1.visibility === 'producerAndLabel';
    return labelMaySeeInvoice
      ? t('rule.knitting.indonesiaWithMill', { mill: millName })
      : t('rule.knitting.indonesiaMillHeld');
  }

  function makingUpText() {
    return t('rule.makingUp.indonesiaOwnFactory', { producer: FOC.mockData.companies.contohgarmen.name });
  }

  /**
   * The rule self-check. Returns the result, the reason code (R1-R6) and
   * the values the reason sentence needs. The sentence itself is an i18n
   * string, so word order can differ per language.
   */
  function ruleResult(viewer) {
    var s = style();
    var producerName = FOC.mockData.companies.contohgarmen.name;

    if (!s) {
      return { result: UNCLEAR, code: 'R2', params: {} };
    }

    if (!s.productionData) {
      if (s.fabricPlan === 'imported') {
        return {
          result: DOES_NOT_MEET,
          code: 'R1',
          params: { country: t('country.' + s.fabricCountry) }
        };
      }
      if (s.fabricPlan === 'undecided') {
        return { result: UNCLEAR, code: 'R2', params: {} };
      }
      return { result: UNCLEAR, code: 'R3', params: { producer: producerName } };
    }

    var pd = s.productionData;
    var knittingOk = pd.knittingCountry === 'ID';
    var makingUpOk = pd.makingUp === 'OWN_FACTORY_ID';

    if (!knittingOk || !makingUpOk) {
      var failedPart = !knittingOk && !makingUpOk
        ? t('rule.part.both')
        : !knittingOk
        ? t('rule.part.knitting')
        : t('rule.part.makingUp');
      return {
        result: DOES_NOT_MEET,
        code: 'R5',
        params: {
          producer: producerName,
          date: FOC.format.date(pd.savedAt),
          failedPart: failedPart
        }
      };
    }

    var problems = consistencyProblems();
    if (problems.length) {
      return {
        result: UNCLEAR,
        code: 'R6',
        params: {
          checkList: problems
            .map(function (k) {
              return t(k);
            })
            .join(', ')
        }
      };
    }

    return {
      result: MEETS,
      code: 'R4',
      params: {
        knittingText: knittingText(viewer),
        makingUpText: makingUpText(),
        producer: producerName,
        date: FOC.format.date(pd.savedAt)
      }
    };
  }

  /** The reason sentence for a rule result, in the reader's own wording. */
  function reasonText(viewer) {
    var r = ruleResult(viewer);
    if (r.code === 'R6') {
      return viewer === 'label' ? t('rule.reason.R6Label') : t('rule.reason.R6', r.params);
    }
    return t('rule.reason.' + r.code, r.params);
  }

  // ------------------------------------------------------- document status

  /**
   * Document status: the second, separate badge. "Not requested" before
   * a checklist exists at all, otherwise "n of 3 complete".
   */
  function docStatus() {
    var s = style();
    if (!s || !s.request) {
      return { state: 'notRequested', complete: 0, total: EARLY_ITEMS.length };
    }
    var done = EARLY_ITEMS.filter(isComplete).length;
    return {
      state: done === EARLY_ITEMS.length ? 'complete' : 'partial',
      complete: done,
      total: EARLY_ITEMS.length
    };
  }

  /** Can the label open this document, or does it only see the status? */
  function labelMaySee(itemId) {
    var it = item(itemId);
    if (!it || it.state !== 'complete') {
      return false;
    }
    return it.visibility === 'producerAndLabel';
  }

  /**
   * The state key a given reader sees for an item. The label sees
   * softer, neutral wording and never learns about a return (brief
   * spec/02 section 8): "In progress at the producer" instead.
   */
  function itemStateFor(itemId, viewer) {
    var it = item(itemId);
    if (!it) {
      return 'needed';
    }
    if (viewer !== 'label') {
      return it.state;
    }
    if (it.state === 'requested') {
      return 'needed';
    }
    if (it.state === 'returned') {
      return 'labelInProgress';
    }
    if (it.state === 'awaitingApproval') {
      return 'labelAwaitingApproval';
    }
    if (it.state === 'complete') {
      return labelMaySee(itemId) ? 'complete' : 'completeHeld';
    }
    return it.state;
  }

  /** Items the owner still has to decide on. */
  function pendingApprovals() {
    return Object.keys(items()).filter(function (id) {
      return items()[id].state === 'awaitingApproval';
    });
  }

  // --------------------------------------------------- shipment and export

  /**
   * The gate in front of the statement-on-origin data (brief spec/01
   * product rule 3: no positive statement without a positive check).
   * Returns null while the gate is closed - the screen then shows the
   * current reason instead of any statement text.
   */
  function exporterData() {
    var s = style();
    var ship = demo().shipment;
    if (!s || !ship) {
      return null;
    }
    if (ruleResult('producer').result !== MEETS) {
      return null;
    }
    if (docStatus().state !== 'complete') {
      return null;
    }
    var d = FOC.mockData.demoStyle;
    return {
      invoiceNumber: FOC.mockData.shipment.invoiceNumber,
      invoiceDate: FOC.mockData.shipment.invoiceDate,
      styleId: d.id,
      styleName: d.name,
      cnCode: d.cnCode,
      quantity: d.quantity,
      origin: 'ID',
      ruleSet: FOC.mockData.legal.ruleSet,
      evidence: EARLY_ITEMS.concat(['E4'])
    };
  }

  /**
   * The label's export check (L-06 step 1). Blockers are listed in
   * neutral words - never "missing" or "overdue" (brief spec/06 §8).
   */
  function exportCheck() {
    var blockers = [];
    var s = style();
    var ship = demo().shipment;

    if (!s || !ship) {
      blockers.push('pack.blocker.noShipment');
      return { ok: false, blockers: blockers };
    }

    if (ruleResult('label').result !== MEETS) {
      blockers.push('pack.blocker.ruleNotMet');
    }

    EARLY_ITEMS.forEach(function (id) {
      if (!isComplete(id)) {
        blockers.push('pack.blocker.item.' + id + '.' + itemStateFor(id, 'label'));
      }
    });

    if (!s.actualProduction) {
      blockers.push('pack.blocker.noActualProduction');
    }

    if (!isComplete('E5')) {
      blockers.push('pack.blocker.noCommercialInvoice');
    }

    return { ok: blockers.length === 0, blockers: blockers };
  }

  /** True once the evidence pack exists; documents then cannot be withdrawn. */
  function packCreated() {
    var ship = demo().shipment;
    return !!(ship && ship.packCreatedAt);
  }

  /**
   * "Withdraw and check again" is open to the company that uploaded the
   * document, as long as the document has not gone into an evidence
   * pack (brief spec/02 section 8).
   */
  function canWithdraw(itemId, persona) {
    var it = item(itemId);
    if (!it || packCreated()) {
      return false;
    }
    if (it.state !== 'awaitingApproval' && it.state !== 'complete') {
      return false;
    }
    // The knitting record belongs to the fabric mill, which has no
    // account in the prototype; only the producer's own uploads can be
    // taken back.
    return persona === 'producer' && itemId !== 'E2';
  }

  // ------------------------------------------------ the process as a whole

  /** Evidence complete AND rule met: production can run, a shipment can follow. */
  function readyForShipment() {
    return !!style() && docStatus().state === 'complete' && ruleResult('producer').result === MEETS;
  }

  /**
   * The five stages of the process. Both companies see the same five,
   * so "where are we, and whose turn is it?" has one answer everywhere.
   */
  var STAGES = [
    { key: 'fabric', owner: 'label' },
    { key: 'evidence', owner: 'producer' },
    { key: 'shipment', owner: 'producer' },
    { key: 'pack', owner: 'label' },
    { key: 'claim', owner: 'label' }
  ];

  /** Which stage the process is in. index 5 means: finished. */
  function stage() {
    var s = style();
    var ship = demo().shipment;
    var index;
    if (!s || !s.request) {
      index = 0;
    } else if (!ship) {
      index = readyForShipment() ? 2 : 1;
    } else if (ship.claimDate) {
      index = 5;
    } else if (ship.packCreatedAt) {
      index = 4;
    } else {
      index = exportCheck().ok ? 3 : 2;
    }
    return {
      index: index,
      stages: STAGES,
      finished: index >= STAGES.length,
      current: STAGES[index] || null
    };
  }

  /**
   * What the German importer should do next, as one keyword. The
   * screen turns it into a sentence and a button.
   */
  function nextLabelStep() {
    var s = style();
    var ship = demo().shipment;
    if (!s) {
      return 'create';
    }
    if (!s.request) {
      return { imported: 'notMet', undecided: 'undecided', indonesia: 'request' }[s.fabricPlan] || 'undecided';
    }
    if (!ship) {
      if (ruleResult('label').result === DOES_NOT_MEET) {
        return 'notMetData';
      }
      return readyForShipment() ? 'waitShipment' : 'waitEvidence';
    }
    if (ship.claimDate) {
      return 'done';
    }
    if (ship.packCreatedAt) {
      return 'claim';
    }
    return exportCheck().ok ? 'pack' : 'waitExporter';
  }

  /**
   * The Indonesian exporter's steps, in order, each with its state:
   *   open | done | locked | returned | waitingApproval | waitingMill
   */
  function producerSteps() {
    var s = style();
    if (!s || !s.request) {
      return [];
    }
    var ship = demo().shipment;
    var gateOpen = !!exporterData();

    function docStep(id) {
      return {
        needed: 'open',
        requested: 'waitingMill',
        awaitingApproval: 'waitingApproval',
        returned: 'returned',
        complete: 'done'
      }[item(id).state];
    }

    var e5 = docStep('E5');
    if (e5 === 'open' && !(s.actualProduction && gateOpen)) {
      e5 = 'locked';
    }

    return [
      { id: 'E0', group: 'evidence', state: s.productionData ? 'done' : 'open' },
      { id: 'E1', group: 'evidence', state: docStep('E1') },
      { id: 'E2', group: 'evidence', state: docStep('E2') },
      { id: 'E3', group: 'evidence', state: docStep('E3') },
      {
        id: 'shipment',
        group: 'shipment',
        state: ship ? 'done' : readyForShipment() ? 'open' : 'locked',
        lockKey: 'exp.lock.shipment'
      },
      {
        id: 'E4',
        group: 'shipment',
        state: s.actualProduction ? 'done' : ship && gateOpen ? 'open' : 'locked',
        lockKey: ship ? 'exp.lock.gate' : 'exp.lock.needShipment'
      },
      { id: 'E5', group: 'shipment', state: e5, lockKey: 'exp.lock.needE4' }
    ];
  }

  /**
   * The exporter's single next step. Order of priority: a returned
   * document first (someone is waiting on it), then approvals, then
   * the first open step of the list.
   */
  function nextProducerStep() {
    var steps = producerSteps();
    if (!steps.length) {
      return { kind: 'none' };
    }
    var returned = steps.filter(function (st) {
      return st.state === 'returned';
    })[0];
    if (returned) {
      return { kind: 'returned', id: returned.id };
    }
    var pending = pendingApprovals();
    if (pending.length) {
      return { kind: 'approval', count: pending.length };
    }
    var result = ruleResult('producer');
    if (style().productionData && result.result === DOES_NOT_MEET) {
      return { kind: 'notMet' };
    }
    var open = steps.filter(function (st) {
      return st.state === 'open';
    })[0];
    if (open) {
      return { kind: 'step', id: open.id };
    }
    if (result.code === 'R6') {
      return { kind: 'inconsistent' };
    }
    var waiting = steps.filter(function (st) {
      return st.state === 'waitingMill';
    })[0];
    if (waiting) {
      return { kind: 'waitingMill' };
    }
    var allDone = steps.every(function (st) {
      return st.state === 'done';
    });
    return { kind: allDone ? 'done' : 'none' };
  }

  /**
   * "Customs readiness": everything the importer's customs broker needs
   * for the duty claim, in the order it comes about. Each row says
   * whether it is done and, if not, which company has the turn.
   */
  function customsReadiness() {
    var s = style();
    var ship = demo().shipment;
    var requested = !!(s && s.request);
    var docs = docStatus();
    return [
      {
        key: 'rule',
        done: !!s && ruleResult('label').result === MEETS,
        owner: requested ? 'producer' : 'label'
      },
      {
        key: 'evidence',
        done: docs.state === 'complete',
        owner: requested ? 'producer' : 'label',
        due: requested && docs.state !== 'complete' ? s.request.dueAt : null,
        complete: docs.complete,
        total: docs.total
      },
      { key: 'production', done: !!(s && s.actualProduction), owner: 'producer' },
      { key: 'invoice', done: isComplete('E5'), owner: 'producer' },
      { key: 'pack', done: packCreated(), owner: 'label' },
      { key: 'claim', done: !!(ship && ship.claimDate), owner: 'label' }
    ];
  }

  /** Dashboard counters for the importer's overview. */
  function dashboardCounters(rows) {
    var counters = { total: rows.length, meets: 0, unclear: 0, notMeet: 0, openItems: 0 };
    rows.forEach(function (r) {
      if (r.result === MEETS) {
        counters.meets++;
      } else if (r.result === UNCLEAR) {
        counters.unclear++;
      } else {
        counters.notMeet++;
      }
      counters.openItems += r.openItems || 0;
    });
    return counters;
  }

  /** The next open deadline of the live style, as UTC, or null. */
  function nextDeadline() {
    var s = style();
    if (!s || !s.request) {
      return null;
    }
    if (docStatus().state === 'complete') {
      return null;
    }
    return s.request.dueAt;
  }

  return {
    MEETS: MEETS,
    DOES_NOT_MEET: DOES_NOT_MEET,
    UNCLEAR: UNCLEAR,
    EARLY_ITEMS: EARLY_ITEMS,

    item: item,
    confirmedField: confirmedField,
    isComplete: isComplete,

    ruleResult: ruleResult,
    reasonText: reasonText,
    consistencyProblems: consistencyProblems,
    knittingText: knittingText,
    makingUpText: makingUpText,

    docStatus: docStatus,
    labelMaySee: labelMaySee,
    itemStateFor: itemStateFor,
    pendingApprovals: pendingApprovals,

    exporterData: exporterData,
    exportCheck: exportCheck,
    packCreated: packCreated,
    canWithdraw: canWithdraw,

    readyForShipment: readyForShipment,
    stage: stage,
    nextLabelStep: nextLabelStep,
    producerSteps: producerSteps,
    nextProducerStep: nextProducerStep,

    customsReadiness: customsReadiness,
    dashboardCounters: dashboardCounters,
    nextDeadline: nextDeadline
  };
})();
