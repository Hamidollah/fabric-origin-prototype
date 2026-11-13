/*
 * js/presets.js
 *
 * Six prepared states of the demo story, for development and testing
 * only. They are NOT part of the interface: the app is used the way a
 * real web app is used - sign in, start the process, carry it through.
 *
 * A prepared state can only be reached through the address bar, e.g.
 *
 *   index.html?preset=C&persona=producer
 *
 * which is how the screenshots in docs/ are produced and how a team
 * member can jump to one situation while testing a change.
 *
 *   A  Mon 04.09.2028  nothing created yet
 *   B  Mon 04.09.2028  request sent; the exporter's turn
 *   C  Wed 13.09.2028  two documents wait for the owner's approval
 *   D  Fri 03.11.2028  evidence complete, shipment registered
 *   E  Fri 03.11.2028  exporter finished; the importer can build the pack
 *   F  Mon 06.11.2028  pack created; the claim date is still open
 *
 * The history is written entry by entry in story order, with the same
 * key-based parameters the real actions use.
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

  /** Fields of an upload as a user who checked everything would leave them. */
  function checkedFields(itemId) {
    return md().freshFields(itemId, { confirmed: true, corrected: true });
  }

  // --------------------------------------------------- the story, in steps

  function stepCreateStyle() {
    var at = FOC.state.addHistory('H1', 'anna', { fee: md().fees.caseFeeEur });
    demo().style = {
      createdAt: at,
      fabricPlan: 'imported',
      fabricCountry: 'CN',
      planLocked: false,
      request: null,
      productionData: null,
      actualProduction: null
    };
    FOC.state.addHistory('H2', 'anna', { resultKey: 'result.DOES_NOT_MEET' });
  }

  function stepChangePlanToIndonesia() {
    demo().style.fabricPlan = 'indonesia';
    demo().style.fabricCountry = null;
    FOC.state.addHistory('H3', 'anna', {
      planKey: 'fabricPlan.indonesia',
      countryCode: null,
      resultKey: 'result.UNCLEAR'
    });
  }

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

  function stepProductionData() {
    demo().style.productionData = { knittingCountry: 'ID', makingUp: 'OWN_FACTORY_ID', savedAt: null };
    demo().style.productionData.savedAt = FOC.state.addHistory('H5', 'dewi', {
      actionKey: 'history.provided',
      resultKey: 'result.MEETS'
    });
  }

  function stepSubmit(itemId, templateId, visibility, approvalOn, corrected) {
    var it = demo().items[itemId];
    it.fields = checkedFields(itemId);
    it.visibility = visibility;
    it.state = approvalOn ? 'awaitingApproval' : 'complete';
    it.submittedAt = FOC.state.addHistory(templateId, 'dewi', {
      documentKey: 'doc.' + it.docId + '.title',
      fields: Object.keys(it.fields).length,
      corrected: corrected,
      visibilityKey: 'visibility.' + visibility,
      followUpKey: approvalOn ? 'history.waitingApproval' : 'history.complete'
    });
  }

  function stepAskMill() {
    demo().millRequest = {
      sentAt: null,
      dueAt: FOC.format.deadlineFromJakarta('2028-09-14', '17:00'),
      // A prepared state shows the mill as already asked; its answer
      // arrives the moment the app is opened.
      replyDueAt: 0,
      message: { text: md().millRequestMessage.id, lang: 'id', fixture: true }
    };
    demo().items.E2.state = 'requested';
    demo().millRequest.sentAt = FOC.state.addHistory('H7', 'dewi', {
      mill: md().companies.contohrajut.name
    });
  }

  function stepMillAnswers() {
    var it = demo().items.E2;
    it.fields = checkedFields('E2');
    it.visibility = 'millAndProducer';
    it.state = 'complete';
    it.submittedAt = FOC.state.addHistory('H9', 'rina', {
      documentKey: 'doc.D2.title',
      visibility: md().companies.contohgarmen.name
    });
  }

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
        documentKey: 'doc.' + it.docId + '.title'
      });
    });
  }

  function stepRegisterShipment() {
    demo().demoNow = FOC.state.SCRIPTED_TIMES.H12;
    demo().shipment = { id: md().shipment.id, registeredAt: null, packCreatedAt: null, claimDate: null };
    demo().shipment.registeredAt = FOC.state.addHistory('H12', null, {
      company: md().companies.contohgarmen.name,
      shipmentId: md().shipment.id,
      quantity: md().shipment.quantity,
      invoice: md().shipment.invoiceNumber
    });
  }

  function stepConfirmActualProduction() {
    demo().style.actualProduction = { asPlanned: true, confirmedAt: null };
    demo().style.actualProduction.confirmedAt = FOC.state.addHistory('H13', 'dewi', {});
  }

  function stepCreatePack() {
    demo().shipment.packCreatedAt = FOC.state.addHistory('H15', 'anna', {
      shipmentId: md().shipment.id,
      fee: md().shipmentFee(md().shipment.invoiceValueEur)
    });
  }

  // ------------------------------------------------------------ the states

  var builders = {
    A: function () {},

    B: function () {
      stepCreateStyle();
      stepChangePlanToIndonesia();
      stepSendRequest();
    },

    C: function () {
      builders.B();
      stepProductionData();
      stepSubmit('E1', 'H6', 'producer', true, 1);
      stepAskMill();
      stepSubmit('E3', 'H8', 'producerAndLabel', true, 0);
    },

    D: function () {
      builders.C();
      stepMillAnswers();
      stepOwnerApproves(['E1', 'E3']);
      stepRegisterShipment();
    },

    E: function () {
      builders.D();
      stepConfirmActualProduction();
      stepSubmit('E5', 'H14', 'producerAndLabel', true, 0);
      stepOwnerApproves(['E5']);
    },

    F: function () {
      builders.E();
      stepCreatePack();
    }
  };

  /** Builds a prepared state into the current (already reset) demo slice. */
  function build(letter) {
    (builders[letter] || builders.A)();
    demo().preset = letter;
    FOC.state.refreshDemoNow();
  }

  return {
    LETTERS: LETTERS,
    build: build
  };
})();
