/*
 * js/presets.js
 *
 * The six start points A-F of the team brief (spec/07 section 3). Each
 * one rebuilds an exact state, so any situation in the demo story can be
 * shown in one click without replaying the earlier steps.
 *
 *   A  Mon 04.09.2028  the label's flow starts; ST-2028-014 does not exist
 *   B  Mon 04.09.2028  request sent, plan locked; the producer's turn
 *   C  Wed 13.09.2028  E1 and E3 waiting for the owner, E2 requested
 *   D  Fri 03.11.2028  evidence complete, shipment registered; E4/E5 open
 *   E  Fri 03.11.2028  E4 confirmed, E5 approved; ready for the pack
 *   F  Mon 06.11.2028  pack created; the claim date is still open
 *
 * A preset RESETS all demo data and KEEPS the chosen language.
 *
 * The history is written entry by entry in story order, so the demo
 * clock's "later of the scripted time and the previous event + 2 min"
 * rule produces exactly the times the brief lists for H1-H15.
 */

window.FOC = window.FOC || {};

FOC.presets = (function () {
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function demo() {
    return FOC.state.demo();
  }

  function md() {
    return FOC.mockData;
  }

  /** The style record as it is right after creation. */
  function makeStyle(plan, country, createdAt) {
    return {
      createdAt: createdAt,
      fabricPlan: plan,
      fabricCountry: country || null,
      planLocked: false,
      request: null,
      productionData: null,
      actualProduction: null
    };
  }

  /** Fields of an upload as a user who checked everything would leave them. */
  function checkedFields(itemId) {
    return md().freshFields(itemId, { confirmed: true, corrected: true });
  }

  // --------------------------------------------------- the story, in steps

  /** H1 + H2: the style file is created with the imported-fabric plan. */
  function stepCreateStyle() {
    var at = FOC.state.addHistory('H1', 'anna', { fee: md().fees.caseFeeEur });
    demo().style = makeStyle('imported', 'CN', at);
    FOC.state.addHistory('H2', 'anna', { result: t('result.DOES_NOT_MEET') });
  }

  /** H3: Anna reads the learn card and switches to fabric knitted in Indonesia. */
  function stepChangePlanToIndonesia() {
    demo().style.fabricPlan = 'indonesia';
    demo().style.fabricCountry = null;
    FOC.state.addHistory('H3', 'anna', {
      plan: t('fabricPlan.indonesia'),
      result: t('result.UNCLEAR')
    });
  }

  /** H4: the request goes to Dewi, due Fri 15.09.2028 17:00 WIB. */
  function stepSendRequest() {
    var dueAt = FOC.format.deadlineFromJakarta('2028-09-15', '17:00');
    var lang = FOC.i18n.current === 'de' ? 'de' : 'en';
    demo().style.request = {
      sentAt: null,
      dueAt: dueAt,
      message: { text: md().requestMessage[lang], lang: lang, fixture: true }
    };
    demo().style.planLocked = true;
    demo().style.request.sentAt = FOC.state.addHistory('H4', 'anna', {
      company: md().companies.contohgarmen.name,
      deadline: dueAt
    });
  }

  /** H5: Dewi enters the planned production data; the result turns to MEETS. */
  function stepProductionData() {
    demo().style.productionData = {
      knittingCountry: 'ID',
      makingUp: 'OWN_FACTORY_ID',
      savedAt: null
    };
    demo().style.productionData.savedAt = FOC.state.addHistory('H5', 'dewi', {
      action: t('history.provided'),
      result: t('result.MEETS')
    });
  }

  /**
   * H6: the fabric invoice (E1), with the wrongly read date already
   * corrected, kept visible to the producer's own company only.
   */
  function stepSubmitE1(approvalOn) {
    var it = demo().items.E1;
    it.fields = checkedFields('E1');
    it.visibility = 'producer';
    it.state = approvalOn ? 'awaitingApproval' : 'complete';
    it.submittedAt = FOC.state.addHistory('H6', 'dewi', {
      document: t('doc.D1.title'),
      fields: Object.keys(it.fields).length,
      corrected: 1,
      visibility: t('visibility.producer'),
      followUp: approvalOn ? t('history.waitingApproval') : t('history.complete')
    });
  }

  /** H7: Dewi asks the mill for the knitting record. */
  function stepAskMill() {
    var dueAt = FOC.format.deadlineFromJakarta('2028-09-14', '17:00');
    demo().millRequest = {
      sentAt: null,
      dueAt: dueAt,
      message: { text: md().millRequestMessage.id, lang: 'id', fixture: true }
    };
    demo().items.E2.state = 'requested';
    demo().millRequest.sentAt = FOC.state.addHistory('H7', 'dewi', {
      mill: md().companies.contohrajut.name
    });
  }

  /** H8: the production order confirmation (E3), shared with the label. */
  function stepSubmitE3(approvalOn) {
    var it = demo().items.E3;
    it.fields = checkedFields('E3');
    it.visibility = 'producerAndLabel';
    it.state = approvalOn ? 'awaitingApproval' : 'complete';
    it.submittedAt = FOC.state.addHistory('H8', 'dewi', {
      document: t('doc.D3.title'),
      fields: Object.keys(it.fields).length,
      corrected: 0,
      visibility: t('visibility.producerAndLabel'),
      followUp: approvalOn ? t('history.waitingApproval') : t('history.complete')
    });
  }

  /** H9: the mill submits the knitting record. No approval step at the mill. */
  function stepSubmitE2() {
    var it = demo().items.E2;
    it.fields = checkedFields('E2');
    it.visibility = 'millAndProducer';
    it.state = 'complete';
    it.submittedAt = FOC.state.addHistory('H9', 'rina', {
      document: t('doc.D2.title'),
      fields: Object.keys(it.fields).length,
      corrected: 0,
      visibility: md().companies.contohgarmen.name,
      followUp: t('history.complete')
    });
  }

  /** H10: Budi approves the two documents that were waiting. */
  function stepOwnerApproves(itemIds) {
    itemIds.forEach(function (id) {
      var it = demo().items[id];
      if (it.state !== 'awaitingApproval') {
        return;
      }
      it.state = 'complete';
      it.decisions.push({ decision: 'approve', comment: null, at: FOC.state.now() });
      FOC.state.addHistory('H10', 'budi', {
        decisionKind: 'approve',
        decision: t('history.approved'),
        document: t('doc.' + it.docId + '.title')
      });
    });
  }

  /** H12: the time jump - production finished, shipment registered. */
  function stepTimeJump() {
    demo().timeJumpDone = true;
    demo().demoNow = '2028-11-03T01:00:00Z';
    demo().shipment = { id: md().shipment.id, registeredAt: null, packCreatedAt: null, claimDate: null };
    demo().shipment.registeredAt = FOC.state.addHistory('H12', null, {
      company: md().companies.contohgarmen.name,
      shipmentId: md().shipment.id,
      quantity: md().shipment.quantity,
      invoice: md().shipment.invoiceNumber
    });
  }

  /** H13: E4, the confirmation that production ran as planned. */
  function stepConfirmActualProduction() {
    demo().style.actualProduction = { asPlanned: true, confirmedAt: null };
    demo().style.actualProduction.confirmedAt = FOC.state.addHistory('H13', 'dewi', {});
  }

  /** H14: E5, the commercial invoice carrying the statement on origin. */
  function stepSubmitE5(approvalOn) {
    var it = demo().items.E5;
    it.fields = checkedFields('E5');
    it.visibility = 'producerAndLabel';
    it.state = approvalOn ? 'awaitingApproval' : 'complete';
    it.submittedAt = FOC.state.addHistory('H14', 'dewi', {
      document: t('doc.D4.title'),
      fields: Object.keys(it.fields).length,
      corrected: 0,
      visibility: t('visibility.producerAndLabel'),
      followUp: approvalOn ? t('history.waitingApproval') : t('history.complete')
    });
  }

  /** H15: the label creates the evidence pack and confirms the claim use. */
  function stepCreatePack() {
    var fee = md().shipmentFee(md().shipment.invoiceValueEur);
    demo().shipment.packCreatedAt = FOC.state.addHistory('H15', 'anna', {
      shipmentId: md().shipment.id,
      fee: FOC.format.eur(fee)
    });
  }

  // ------------------------------------------------------------ the presets

  var builders = {
    /** A: nothing created yet. The L-02 form prefills imported / China. */
    A: function () {},

    /** B: the producer has just received the request. */
    B: function () {
      stepCreateStyle();
      stepChangePlanToIndonesia();
      stepSendRequest();
    },

    /** C: two documents wait for the owner, the mill has been asked. */
    C: function () {
      builders.B();
      stepProductionData();
      stepSubmitE1(true);
      stepAskMill();
      stepSubmitE3(true);
    },

    /** D: everything approved, the shipment exists, E4 and E5 are open. */
    D: function () {
      builders.C();
      stepSubmitE2();
      stepOwnerApproves(['E1', 'E3']);
      stepTimeJump();
    },

    /** E: the exporter is done; the label can build the pack. */
    E: function () {
      builders.D();
      stepConfirmActualProduction();
      stepSubmitE5(true);
      stepOwnerApproves(['E5']);
    },

    /** F: the pack exists; only the claim date is still open. */
    F: function () {
      builders.E();
      stepCreatePack();
    }
  };

  /**
   * Builds a start point into the current (already reset) demo slice.
   * Called by FOC.state.applyPreset, which handles the reset itself.
   */
  function build(letter) {
    var builder = builders[letter] || builders.A;
    builder();
    demo().preset = letter;
    FOC.state.refreshDemoNow();
  }

  /** Where each start point should open: persona and screen. */
  var entryPoints = {
    A: { persona: 'label', route: '#/label/dashboard' },
    B: { persona: 'producer', route: '#/producer/tasks' },
    C: { persona: 'owner', route: '#/owner/approvals' },
    D: { persona: 'producer', route: '#/producer/shipment/SH-2028-031' },
    E: { persona: 'label', route: '#/label/shipments' },
    F: { persona: 'label', route: '#/label/shipments' }
  };

  return {
    LETTERS: LETTERS,
    build: build,
    entryPoints: entryPoints,

    /** Applies a preset and navigates to its entry point. */
    apply: function (letter) {
      FOC.state.applyPreset(letter);
      var entry = entryPoints[letter] || entryPoints.A;
      FOC.state.set('persona', entry.persona);
      FOC.router.navigate(entry.route);
    }
  };
})();
