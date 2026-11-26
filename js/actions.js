/*
 * js/actions.js
 *
 * Every change to the demo state goes through an action here. Screens
 * never write to the state themselves, which keeps three things in one
 * place: the preconditions, the history entry, and the save.
 *
 * Each action returns { ok: true } or { ok: false, error: '<i18n key>' },
 * so a screen can show a neutral message without knowing the rules.
 *
 * Two accounts act in the prototype:
 *   'label'     the German importer (Musterlabel GmbH)
 *   'producer'  the Indonesian exporter (PT Contoh Garmen Bandung)
 *
 * Two other parties are part of the story but have no account, so the
 * app plays their part:
 *   - the fabric mill answers a request automatically after a moment
 *     (receiveMillDocument);
 *   - the owner's approval is given inside the exporter's own account.
 *
 * History entries store KEYS and raw values, never finished sentences:
 * the same entry must read correctly after the language is switched.
 */

window.FOC = window.FOC || {};

FOC.actions = (function () {
  function demo() {
    return FOC.state.demo();
  }

  function ok() {
    FOC.state.commit();
    return { ok: true };
  }

  function fail(errorKey) {
    return { ok: false, error: errorKey };
  }

  function itemDef(itemId) {
    return FOC.mockData.itemDefs[itemId];
  }

  function approvalOn() {
    return !!demo().approvalSetting.contohgarmen;
  }

  // --------------------------------------------------------- label actions

  /**
   * Creates the one clickable style file. The case fee is recorded at
   * once, whatever the result: a negative self-check costs the same,
   * because the work is the same.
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
    FOC.state.addHistory('H2', 'anna', { resultKey: resultKey('label') });
    return ok();
  }

  function resultKey(viewer) {
    return 'result.' + FOC.rules.ruleResult(viewer).result;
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
    s.fabricCountry = plan === 'imported' ? country || null : null;
    FOC.state.addHistory('H3', 'anna', {
      planKey: plan === 'imported' ? 'fabricPlan.importedWithCountry' : 'fabricPlan.' + plan,
      countryCode: s.fabricCountry,
      resultKey: resultKey('label')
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
      // Only an UNCHANGED prefill has a prepared translation.
      message: { text: messageText, lang: messageLang, fixture: messageText === prefill }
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
    if (!s || !s.request || s.productionData) {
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
    s.productionData.savedAt = FOC.state.addHistory('H5', 'dewi', {
      actionKey: isChange ? 'history.changed' : 'history.provided',
      resultKey: resultKey('producer')
    });
    return ok();
  }

  /** Starts an upload draft. Nothing is stored on the item until submit. */
  function startUpload(itemId) {
    var it = demo().items[itemId];
    if (!it || itemDef(itemId).uploader !== 'producer') {
      return fail('error.unknownItem');
    }
    if (!demo().style || !demo().style.request) {
      return fail('error.noRequest');
    }
    if (it.state !== 'needed' && it.state !== 'returned') {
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

    // A returned document keeps the values the user had corrected, but
    // every confirmation is cleared: someone asked for a new look.
    var fields = it.state === 'returned'
      ? clearConfirmations(it.fields)
      : FOC.mockData.freshFields(itemId);

    demo().draft = { itemId: itemId, step: 'choose', fields: fields, visibility: it.visibility };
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
    if (demo().draft) {
      demo().draft = null;
      FOC.state.commit();
    }
    return { ok: true };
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
    var needsApproval = itemDef(draft.itemId).needsApproval && approvalOn();

    it.fields = draft.fields;
    it.visibility = draft.visibility;
    it.state = needsApproval ? 'awaitingApproval' : 'complete';

    var templateId = wasReturned
      ? 'H11'
      : { E1: 'H6', E3: 'H8', E5: 'H14' }[draft.itemId];

    it.submittedAt = FOC.state.addHistory(templateId, 'dewi', {
      documentKey: 'doc.' + it.docId + '.title',
      fields: Object.keys(draft.fields).length,
      corrected: Object.keys(draft.fields).filter(function (k) {
        return draft.fields[k].edited;
      }).length,
      visibilityKey: 'visibility.' + it.visibility,
      followUpKey: needsApproval ? 'history.waitingApproval' : 'history.complete'
    });

    demo().draft = null;
    return ok();
  }

  /**
   * The producer asks the mill for the knitting record (E2). The mill
   * has no account here, so its answer is scheduled: replyDueAt is a
   * real clock time, and app.js delivers the answer once it has passed.
   */
  function sendMillRequest(dueAtUtc, messageText, messageLang) {
    var it = demo().items.E2;
    if (!demo().style || !demo().style.request) {
      return fail('error.noRequest');
    }
    if (it.state !== 'needed') {
      return fail('error.itemNotOpen');
    }
    var prefill = FOC.mockData.millRequestMessage[messageLang];
    demo().millRequest = {
      sentAt: null,
      dueAt: dueAtUtc,
      replyDueAt: Date.now() + FOC.config.millReplyMs,
      message: { text: messageText, lang: messageLang, fixture: messageText === prefill }
    };
    it.state = 'requested';
    demo().millRequest.sentAt = FOC.state.addHistory('H7', 'dewi', {
      mill: FOC.mockData.companies.contohrajut.name
    });
    return ok();
  }

  /**
   * The simulated answer of the fabric mill: the knitting record
   * arrives, checked and complete. It stays between the mill and the
   * producer - the label only ever sees its status.
   */
  function receiveMillDocument() {
    var it = demo().items.E2;
    if (it.state !== 'requested') {
      return fail('error.itemNotOpen');
    }
    it.fields = FOC.mockData.freshFields('E2', { confirmed: true, corrected: true });
    it.visibility = 'millAndProducer';
    it.state = 'complete';
    it.submittedAt = FOC.state.addHistory('H9', 'rina', {
      documentKey: 'doc.D2.title',
      visibility: FOC.mockData.companies.contohgarmen.name
    });
    return ok();
  }

  /**
   * "Withdraw and check again". This is how a consistency problem (R6)
   * can always be fixed: the producer takes a document back, looks at
   * the fields again and resubmits. Closed once the document has gone
   * into an evidence pack.
   */
  function withdrawDocument(itemId) {
    if (!FOC.rules.canWithdraw(itemId, 'producer')) {
      return fail('error.cannotWithdraw');
    }
    var it = demo().items[itemId];
    it.state = 'returned';
    it.fields = clearConfirmations(it.fields);
    FOC.state.addHistory('HX_withdraw', 'dewi', { documentKey: 'doc.' + it.docId + '.title' });
    return ok();
  }

  /**
   * The owner approves or returns a document. A return clears every
   * confirmation on that document and hands it back with a comment -
   * it never deletes anything.
   */
  function decideApproval(itemId, decision, commentText, commentLang) {
    var it = demo().items[itemId];
    if (!FOC.ui.isOwner()) {
      return fail('error.ownerOnly');
    }
    if (!it || it.state !== 'awaitingApproval') {
      return fail('error.nothingToApprove');
    }
    if (decision === 'return' && !(commentText || '').trim()) {
      return fail('error.commentNeeded');
    }

    it.decisions.push({
      decision: decision,
      comment: decision === 'return' ? { text: commentText.trim(), lang: commentLang } : null,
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
      documentKey: 'doc.' + it.docId + '.title'
    });
    return ok();
  }

  /**
   * The owner approval switch. A change applies only to documents
   * submitted after it: anything already waiting stays waiting,
   * because it was submitted expecting an approval step.
   */
  function setApprovalSetting(on) {
    if (!FOC.ui.isOwner()) {
      return fail('error.ownerOnly');
    }
    demo().approvalSetting.contohgarmen = !!on;
    FOC.state.addHistory('HX_approvalSetting', 'budi', { on: !!on });
    return ok();
  }

  // ------------------------------------------------------ shipment actions

  /**
   * The producer registers the shipment once production is finished.
   * This is also where the demo story moves forward in time: production
   * runs from mid-September to mid-October, so the registration is
   * dated 3 November 2028. Only possible when the evidence is complete
   * and the self-check says "meets the rule".
   */
  function registerShipment() {
    var d = demo();
    if (!d.style) {
      return fail('error.noStyle');
    }
    if (d.shipment) {
      return fail('error.shipmentExists');
    }
    if (!FOC.rules.readyForShipment()) {
      return fail('error.shipmentNotReady');
    }
    var ship = FOC.mockData.shipment;
    d.demoNow = FOC.state.SCRIPTED_TIMES.H12;
    d.shipment = { id: ship.id, registeredAt: null, packCreatedAt: null, claimDate: null };
    d.shipment.registeredAt = FOC.state.addHistory('H12', null, {
      company: FOC.mockData.companies.contohgarmen.name,
      shipmentId: ship.id,
      quantity: ship.quantity,
      invoice: ship.invoiceNumber
    });
    return ok();
  }

  /**
   * E4: the exporter confirms that cutting and sewing really happened
   * as planned. From here E0 is locked - the planned data have become
   * a statement about what was actually done.
   */
  function confirmActualProduction() {
    var s = demo().style;
    if (!s || !demo().shipment) {
      return fail('error.noShipment');
    }
    if (!FOC.rules.exporterData()) {
      return fail('error.exporterGateClosed');
    }
    s.actualProduction = { asPlanned: true, confirmedAt: null };
    s.actualProduction.confirmedAt = FOC.state.addHistory('H13', 'dewi', {});
    return ok();
  }

  /**
   * The label creates the evidence pack. The confirmation is required:
   * the importer, not the app, is responsible for the duty claim, and
   * the app must not let that pass unnoticed.
   */
  function createEvidencePack(confirmed) {
    if (!confirmed) {
      return fail('error.claimUseNotConfirmed');
    }
    if (!FOC.rules.exportCheck().ok) {
      return fail('error.exportCheckBlocked');
    }
    demo().shipment.packCreatedAt = FOC.state.addHistory('H15', 'anna', {
      shipmentId: FOC.mockData.shipment.id,
      fee: FOC.mockData.shipmentFee(FOC.mockData.shipment.invoiceValueEur)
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
    FOC.state.addHistory('H16', 'anna', { dateIso: isoDate });
    return ok();
  }

  /**
   * The importer hands the data for the import declaration to its
   * customs broker, so the broker does not type them in again. Only
   * after the evidence pack exists: the data come from the same checked
   * file. Simulated in the prototype - nothing leaves the browser, and
   * the screen says so. The broker, not the app, files the declaration.
   */
  function sendCustomsData() {
    var ship = demo().shipment;
    if (!ship || !ship.packCreatedAt) {
      return fail('error.noPack');
    }
    var broker = FOC.mockData.people[FOC.mockData.shipment.customsBroker];
    ship.customsSentAt = FOC.state.addHistory('HX_customsSent', 'anna', {
      shipmentId: FOC.mockData.shipment.id,
      name: broker.name,
      company: FOC.mockData.companies[broker.company].name
    });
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
    var person = FOC.ui.currentPerson();
    demo().posts.push({
      threadId: threadId,
      author: person ? person.key : null,
      anonymous: !!anonymous,
      text: text.trim(),
      lang: FOC.i18n.current === 'xx' ? 'en' : FOC.i18n.current,
      at: FOC.state.now()
    });
    return ok();
  }

  /** A new forum thread, kept in the browser like every session post. */
  function addThread(circleId, title, text, kind, anonymous) {
    if (!title || !title.trim() || !text || !text.trim()) {
      return fail('error.emptyPost');
    }
    var person = FOC.ui.currentPerson();
    var id = 'local' + (demo().threads.length + 1);
    demo().threads.push({
      id: id,
      circleId: circleId,
      title: title.trim(),
      kind: kind === 'experience' ? 'experience' : 'question',
      author: person ? person.key : null,
      anonymous: !!anonymous,
      text: text.trim(),
      lang: FOC.i18n.current === 'xx' ? 'en' : FOC.i18n.current,
      at: FOC.state.now()
    });
    FOC.state.commit();
    return { ok: true, id: id };
  }

  /** Marks a post as helpful, or takes the mark back. */
  function toggleHelpful(postId) {
    demo().helpful[postId] = !demo().helpful[postId];
    return ok();
  }

  /** Stores the answer to one course question. */
  function answerQuiz(courseId, questionIndex, optionIndex) {
    var answers = demo().quiz[courseId] || {};
    answers[questionIndex] = optionIndex;
    demo().quiz[courseId] = answers;
    return ok();
  }

  function resetQuiz(courseId) {
    delete demo().quiz[courseId];
    return ok();
  }

  /** "Export my records": a printable list, free of charge, any result. */
  function exportOwnRecords(persona) {
    if (!demo().style) {
      return fail('error.noStyle');
    }
    FOC.state.addHistory('HX_export', persona === 'label' ? 'anna' : 'dewi', {});
    return ok();
  }

  return {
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
    receiveMillDocument: receiveMillDocument,
    withdrawDocument: withdrawDocument,

    decideApproval: decideApproval,
    setApprovalSetting: setApprovalSetting,

    registerShipment: registerShipment,
    confirmActualProduction: confirmActualProduction,
    createEvidencePack: createEvidencePack,
    recordClaimDate: recordClaimDate,
    sendCustomsData: sendCustomsData,

    addPost: addPost,
    addThread: addThread,
    toggleHelpful: toggleHelpful,
    answerQuiz: answerQuiz,
    resetQuiz: resetQuiz,
    exportOwnRecords: exportOwnRecords
  };
})();
