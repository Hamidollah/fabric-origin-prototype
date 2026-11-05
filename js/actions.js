/*
 * js/actions.js
 *
 * Every change to the demo state goes through an action here. Screens
 * never write to the state themselves (team brief spec/10 section 2),
 * which keeps three things in one place: the preconditions, the history
 * entry, and the time-jump check.
 *
 * Each action returns { ok: true } or { ok: false, error: '<i18n key>' },
 * so a screen can show a neutral message without knowing the rules.
 */

window.FOC = window.FOC || {};

FOC.actions = (function () {
  function demo() {
    return FOC.state.demo();
  }

  function ok() {
    FOC.actions._afterChange();
    FOC.state.commit();
    return { ok: true };
  }

  function fail(errorKey) {
    return { ok: false, error: errorKey };
  }

  function itemDef(itemId) {
    return FOC.mockData.itemDefs[itemId];
  }

  function approvalOnFor(companyKey) {
    return !!demo().approvalSetting[companyKey];
  }

  /** Which company uploads a given item. */
  function uploaderCompany(itemId) {
    return itemDef(itemId).uploader === 'mill' ? 'contohrajut' : 'contohgarmen';
  }

  /** The persona allowed to upload a given item. */
  function uploaderPersona(itemId) {
    return itemDef(itemId).uploader;
  }

  // ------------------------------------------------------- the time jump

  /**
   * The demo jumps forward exactly once: the first time the early-check
   * evidence is complete AND the rule result is "meets the rule", the
   * story moves to 03.11.2028 and the shipment is registered (H12).
   *
   * While the result is anything else, the story stays in September, so
   * a problem can still be fixed. If the result later turns away from
   * MEETS again (for instance R6 after the E5 upload), the exporter
   * data and the export check close again on their own - they are
   * computed, never stored.
   */
  function checkTimeJump() {
    var d = demo();
    if (d.timeJumpDone || !d.style) {
      return;
    }
    if (FOC.rules.docStatus().state !== 'complete') {
      return;
    }
    if (FOC.rules.ruleResult('producer').result !== FOC.rules.MEETS) {
      return;
    }

    d.timeJumpDone = true;
    d.demoNow = '2028-11-03T01:00:00Z';
    d.shipment = {
      id: FOC.mockData.shipment.id,
      registeredAt: null,
      packCreatedAt: null,
      claimDate: null
    };
    d.shipment.registeredAt = FOC.state.addHistory('H12', null, {
      company: FOC.mockData.companies.contohgarmen.name,
      shipmentId: FOC.mockData.shipment.id,
      quantity: FOC.mockData.shipment.quantity,
      invoice: FOC.mockData.shipment.invoiceNumber
    });

    if (FOC.ui && FOC.ui.toast) {
      FOC.ui.toast(t('toast.timeJump'), { kind: 'info' });
    }
  }

  // --------------------------------------------------------- label actions

  /**
   * Creates the one clickable style file. The case fee is recorded at
   * once, whatever the result: the brief is explicit that a negative
   * self-check still costs the same, because the work is the same.
   */
  function createStyle(plan, country) {
    if (demo().style) {
      return fail('error.styleExists');
    }
    var at = FOC.state.addHistory('H1', 'anna', { fee: FOC.mockData.fees.caseFeeEur });
    demo().style = {
      createdAt: at,
      fabricPlan: plan,
      fabricCountry: country || null,
      planLocked: false,
      request: null,
      productionData: null,
      actualProduction: null
    };
    recordSelfCheck('H2');
    return ok();
  }

  /** A self-check line in the history, with the result it produced. */
  function recordSelfCheck(templateId, extraParams) {
    var r = FOC.rules.ruleResult('label');
    var params = Object.assign({ result: t('result.' + r.result) }, extraParams || {});
    FOC.state.addHistory(templateId, 'anna', params);
  }

  function changeFabricPlan(plan, country) {
    var s = demo().style;
    if (!s) {
      return fail('error.noStyle');
    }
    if (s.planLocked) {
      return fail('error.planLocked');
    }
    s.fabricPlan = plan;
    s.fabricCountry = country || null;
    var r = FOC.rules.ruleResult('label');
    FOC.state.addHistory('H3', 'anna', {
      plan: t(plan === 'imported' ? 'fabricPlan.importedWithCountry' : 'fabricPlan.' + plan,
        { country: country ? t('country.' + country) : '' }),
      result: t('result.' + r.result)
    });
    return ok();
  }

  /**
   * Sends the request to the producer. From here the fabric plan is
   * locked: the evidence being collected belongs to this plan, so
   * changing it afterwards would make the documents meaningless.
   */
  function sendRequest(dueAtUtc, messageText, messageLang) {
    var s = demo().style;
    if (!s) {
      return fail('error.noStyle');
    }
    if (s.fabricPlan !== 'indonesia') {
      return fail('error.planNotIndonesia');
    }
    if (s.request) {
      return fail('error.requestAlreadySent');
    }
    var prefill = FOC.mockData.requestMessage[messageLang];
    s.request = {
      sentAt: null,
      dueAt: dueAtUtc,
      message: {
        text: messageText,
        lang: messageLang,
        // Only an UNCHANGED prefill has a prepared translation.
        fixture: messageText === prefill
      }
    };
    s.planLocked = true;
    s.request.sentAt = FOC.state.addHistory('H4', 'anna', {
      company: FOC.mockData.companies.contohgarmen.name,
      deadline: dueAtUtc
    });
    return ok();
  }

  /** Undo for the request toast: puts the style back as it was. */
  function undoSendRequest() {
    var s = demo().style;
    if (!s || !s.request) {
      return fail('error.noRequest');
    }
    s.request = null;
    s.planLocked = false;
    demo().history = demo().history.filter(function (h) {
      return h.id !== 'H4';
    });
    FOC.state.refreshDemoNow();
    return ok();
  }

  // ------------------------------------------------------ producer actions

  /**
   * E0, the planned production data. They override the fabric plan for
   * the rule check: what the producer reports is closer to reality than
   * what the label planned. Changeable until the actual production is
   * confirmed (E4), and every change re-runs the self-check.
   */
  function saveProductionData(knittingCountry, makingUp) {
    var s = demo().style;
    if (!s) {
      return fail('error.noStyle');
    }
    if (!s.request) {
      return fail('error.noRequest');
    }
    if (s.actualProduction) {
      return fail('error.productionLocked');
    }
    var isChange = !!s.productionData;
    s.productionData = {
      knittingCountry: knittingCountry,
      makingUp: makingUp,
      savedAt: FOC.state.now()
    };
    var r = FOC.rules.ruleResult('producer');
    s.productionData.savedAt = FOC.state.addHistory('H5', 'dewi', {
      action: isChange ? t('history.changed') : t('history.provided'),
      result: t('result.' + r.result)
    });
    return ok();
  }

  /** Starts an upload draft. Nothing is stored on the item until submit. */
  function startUpload(itemId, persona) {
    var it = demo().items[itemId];
    if (!it) {
      return fail('error.unknownItem');
    }
    if (persona !== uploaderPersona(itemId)) {
      return fail('error.notYourUpload');
    }

    var allowedStates = itemId === 'E2' ? ['requested', 'returned'] : ['needed', 'returned'];
    if (allowedStates.indexOf(it.state) === -1) {
      return fail('error.itemNotOpen');
    }
    if (itemId === 'E5') {
      if (!FOC.rules.exporterData()) {
        return fail('error.exporterGateClosed');
      }
      if (!demo().style.actualProduction) {
        return fail('error.actualProductionNeeded');
      }
    }

    // A returned document keeps the fields the user had corrected, but
    // every confirmation is cleared: the owner asked for a new look.
    var fields = it.state === 'returned'
      ? clearConfirmations(it.fields)
      : FOC.mockData.freshFields(itemId);

    demo().draft = {
      itemId: itemId,
      step: 'choose',
      fields: fields,
      visibility: it.visibility
    };
    return ok();
  }

  function clearConfirmations(fields) {
    var out = {};
    Object.keys(fields).forEach(function (k) {
      out[k] = { value: fields[k].value, confirmed: false, edited: fields[k].edited };
    });
    return out;
  }

  function setDraftStep(step) {
    if (!demo().draft) {
      return fail('error.noDraft');
    }
    demo().draft.step = step;
    return ok();
  }

  function confirmField(fieldKey) {
    var draft = demo().draft;
    if (!draft || !draft.fields[fieldKey]) {
      return fail('error.noDraft');
    }
    draft.fields[fieldKey].confirmed = true;
    return ok();
  }

  function editField(fieldKey, value) {
    var draft = demo().draft;
    if (!draft || !draft.fields[fieldKey]) {
      return fail('error.noDraft');
    }
    draft.fields[fieldKey].value = value;
    draft.fields[fieldKey].edited = true;
    draft.fields[fieldKey].confirmed = true;
    return ok();
  }

  function setVisibility(value) {
    var draft = demo().draft;
    if (!draft) {
      return fail('error.noDraft');
    }
    if (itemDef(draft.itemId).visibilityOptions.indexOf(value) === -1) {
      return fail('error.visibilityFixed');
    }
    draft.visibility = value;
    return ok();
  }

  /** Leaving the flow without submitting throws the draft away. */
  function cancelDraft() {
    demo().draft = null;
    return ok();
  }

  /**
   * Submits the draft. Only now does the document exist: that is what
   * makes "leaving the flow discards the draft" honest rather than a
   * trick of the prototype.
   */
  function submitUpload() {
    var draft = demo().draft;
    if (!draft) {
      return fail('error.noDraft');
    }
    var it = demo().items[draft.itemId];
    var unconfirmed = Object.keys(draft.fields).filter(function (k) {
      return !draft.fields[k].confirmed;
    });
    if (unconfirmed.length) {
      return fail('error.fieldsNotConfirmed');
    }

    var wasReturned = it.state === 'returned';
    var company = uploaderCompany(draft.itemId);
    var needsApproval = itemDef(draft.itemId).needsApproval && approvalOnFor(company);

    it.fields = draft.fields;
    it.visibility = draft.visibility;
    it.state = needsApproval ? 'awaitingApproval' : 'complete';

    var confirmedCount = Object.keys(draft.fields).length;
    var correctedCount = Object.keys(draft.fields).filter(function (k) {
      return draft.fields[k].edited;
    }).length;

    var actor = uploaderPersona(draft.itemId) === 'mill' ? 'rina' : 'dewi';
    var templateId = wasReturned
      ? 'H11'
      : draft.itemId === 'E1'
      ? 'H6'
      : draft.itemId === 'E3'
      ? 'H8'
      : draft.itemId === 'E2'
      ? 'H9'
      : 'H14';

    it.submittedAt = FOC.state.addHistory(templateId, actor, {
      document: t('doc.' + it.docId + '.title'),
      fields: confirmedCount,
      corrected: correctedCount,
      visibility: t('visibility.' + it.visibility),
      followUp: needsApproval ? t('history.waitingApproval') : t('history.complete')
    });

    demo().draft = null;
    return ok();
  }

  /** The producer asks the mill for the knitting record (E2). */
  function sendMillRequest(dueAtUtc, messageText, messageLang) {
    var it = demo().items.E2;
    if (it.state !== 'needed') {
      return fail('error.itemNotOpen');
    }
    var prefill = FOC.mockData.millRequestMessage[messageLang];
    demo().millRequest = {
      sentAt: null,
      dueAt: dueAtUtc,
      message: { text: messageText, lang: messageLang, fixture: messageText === prefill }
    };
    it.state = 'requested';
    demo().millRequest.sentAt = FOC.state.addHistory('H7', 'dewi', {
      mill: FOC.mockData.companies.contohrajut.name
    });
    return ok();
  }

  /**
   * "Withdraw and check again". This is how R6 can always be fixed: if
   * two documents contradict each other, the company that uploaded one
   * of them can take it back, look at the fields again and resubmit.
   * Closed once the document has gone into an evidence pack.
   */
  function withdrawDocument(itemId, persona) {
    if (!FOC.rules.canWithdraw(itemId, persona)) {
      return fail('error.cannotWithdraw');
    }
    var it = demo().items[itemId];
    it.state = 'returned';
    it.fields = clearConfirmations(it.fields);
    var actor = persona === 'mill' ? 'rina' : 'dewi';
    FOC.state.addHistory('HX_withdraw', actor, { document: t('doc.' + it.docId + '.title') });
    return ok();
  }

  // --------------------------------------------------------- owner actions

  /**
   * The owner approves or returns a document. A return clears every
   * confirmation on that document and hands it back to the uploader
   * with a comment - it never deletes anything.
   */
  function decideApproval(itemId, decision, commentText, commentLang) {
    var it = demo().items[itemId];
    if (!it || it.state !== 'awaitingApproval') {
      return fail('error.nothingToApprove');
    }
    if (decision === 'return' && !commentText) {
      return fail('error.commentNeeded');
    }

    it.decisions.push({
      decision: decision,
      comment: decision === 'return' ? { text: commentText, lang: commentLang } : null,
      at: FOC.state.now()
    });

    if (decision === 'approve') {
      it.state = 'complete';
    } else {
      it.state = 'returned';
      it.fields = clearConfirmations(it.fields);
    }

    FOC.state.addHistory('H10', 'budi', {
      decisionKind: decision,
      decision: decision === 'approve' ? t('history.approved') : t('history.returned'),
      document: t('doc.' + it.docId + '.title')
    });
    return ok();
  }

  /**
   * The owner approval switch. A change applies only to documents
   * submitted after it: anything already waiting stays waiting, because
   * the staff member submitted it expecting an approval step.
   */
  function setApprovalSetting(companyKey, on, persona) {
    if (persona !== 'owner') {
      return fail('error.ownerOnly');
    }
    if (companyKey !== 'contohgarmen') {
      return fail('error.settingFixed');
    }
    demo().approvalSetting[companyKey] = !!on;
    FOC.state.addHistory('HX_approvalSetting', 'budi', {
      state: on ? t('common.on') : t('common.off')
    });
    return ok();
  }

  // ------------------------------------------------------ shipment actions

  /**
   * E4: the exporter confirms that cutting and sewing really happened
   * as planned. From here E0 is locked - the planned data have become
   * a statement about what was actually done.
   */
  function confirmActualProduction(asPlanned) {
    var s = demo().style;
    if (!s || !demo().shipment) {
      return fail('error.noShipment');
    }
    if (!FOC.rules.exporterData()) {
      return fail('error.exporterGateClosed');
    }
    if (!asPlanned) {
      return fail('error.notInPrototype');
    }
    s.actualProduction = { asPlanned: true, confirmedAt: null };
    s.actualProduction.confirmedAt = FOC.state.addHistory('H13', 'dewi', {});
    return ok();
  }

  /**
   * The label creates the evidence pack. The confirmation checkbox is
   * required: the importer, not the app, is responsible for the duty
   * claim, and the app must not let that pass unnoticed.
   */
  function createEvidencePack(confirmed) {
    if (!confirmed) {
      return fail('error.claimUseNotConfirmed');
    }
    var check = FOC.rules.exportCheck();
    if (!check.ok) {
      return fail('error.exportCheckBlocked');
    }
    var fee = FOC.mockData.shipmentFee(FOC.mockData.shipment.invoiceValueEur);
    demo().shipment.packCreatedAt = FOC.state.addHistory('H15', 'anna', {
      shipmentId: FOC.mockData.shipment.id,
      fee: FOC.format.eur(fee)
    });
    return ok();
  }

  /** The claim date comes from the customs broker, after the declaration. */
  function recordClaimDate(isoDate) {
    var ship = demo().shipment;
    if (!ship || !ship.packCreatedAt) {
      return fail('error.noPack');
    }
    ship.claimDate = isoDate;
    FOC.state.addHistory('H16', 'anna', { date: FOC.format.date(isoDate) });
    return ok();
  }

  // ------------------------------------------------------- circles and misc

  /**
   * A post written in the session. It keeps its text and the language
   * it was written in, and gets NO prepared translation: machine
   * translation is simulated for the demo texts only, and the app says
   * so rather than faking it.
   */
  function addPost(threadId, text, anonymous, persona) {
    if (!text || !text.trim()) {
      return fail('error.emptyPost');
    }
    var person = FOC.mockData.personaPerson(persona);
    demo().posts.push({
      threadId: threadId,
      author: person ? person.key : null,
      anonymous: !!anonymous,
      text: text.trim(),
      lang: FOC.i18n.current,
      at: FOC.state.now()
    });
    return ok();
  }

  function setProducerView(view) {
    demo().ui.producerView = view;
    return ok();
  }

  /** "Export my records": a printable list, free of charge, any result. */
  function exportOwnRecords(persona) {
    if (!demo().style) {
      return fail('error.noStyle');
    }
    var actor = persona === 'label' ? 'anna' : 'dewi';
    FOC.state.addHistory('HX_export', actor, {});
    return ok();
  }

  return {
    _afterChange: checkTimeJump,

    createStyle: createStyle,
    changeFabricPlan: changeFabricPlan,
    sendRequest: sendRequest,
    undoSendRequest: undoSendRequest,

    saveProductionData: saveProductionData,
    startUpload: startUpload,
    setDraftStep: setDraftStep,
    confirmField: confirmField,
    editField: editField,
    setVisibility: setVisibility,
    cancelDraft: cancelDraft,
    submitUpload: submitUpload,
    sendMillRequest: sendMillRequest,
    withdrawDocument: withdrawDocument,

    decideApproval: decideApproval,
    setApprovalSetting: setApprovalSetting,

    confirmActualProduction: confirmActualProduction,
    createEvidencePack: createEvidencePack,
    recordClaimDate: recordClaimDate,

    addPost: addPost,
    setProducerView: setProducerView,
    exportOwnRecords: exportOwnRecords
  };
})();
