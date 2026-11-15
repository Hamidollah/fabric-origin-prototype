/*
 * js/views/producer.js
 *
 * The Indonesian company's account: PT Contoh Garmen Bandung, the
 * producer and exporter.
 *
 *   Tasks       the request, the next step, and every step in order
 *   Production  where the fabric is knitted, where the garment is sewn
 *   Upload      three short steps: document, check fields, visibility
 *   Mill        ask the fabric mill for the knitting record
 *   Approvals   the owner approves or returns a document
 *   Shipment    register it, confirm production, statement on origin
 *   Details     self-check, documents, history
 *
 * The home screen leads with ONE next step and keeps the full list
 * right below it: nobody has to read a checklist to find out what to
 * do, and nobody has to guess what comes after.
 *
 * Two parties of the story have no account of their own:
 *  - the fabric mill is simulated and answers a request automatically;
 *  - the owner's approval is given here, inside the company's account.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.producer = (function () {
  var VIEWER = 'producer';
  var HOME = '#/producer/tasks';
  var LOT = 'RJ-2028-0906';

  function esc(s) {
    return FOC.ui.esc(s);
  }

  function md() {
    return FOC.mockData;
  }

  function demo() {
    return FOC.state.get('demo');
  }

  function style() {
    return FOC.state.get('demo.style');
  }

  /** Where each step of the list leads. */
  function stepRoute(id) {
    var item = FOC.rules.item(id);
    if (id === 'E0') {
      return '#/producer/production';
    }
    if (id === 'E2') {
      return '#/producer/mill-request';
    }
    if (id === 'shipment' || id === 'E4') {
      return '#/producer/shipment';
    }
    if (item && (item.state === 'complete' || item.state === 'awaitingApproval')) {
      return '#/producer/details';
    }
    if (id === 'E5' && item && item.state === 'needed') {
      return '#/producer/shipment';
    }
    return '#/producer/upload/' + id + '/' + (item && item.state === 'returned' ? 'confirm' : 'choose');
  }

  function stepTitle(id) {
    return id === 'shipment' ? t('exp.step.shipment') : t('item.' + id + '.title');
  }

  // --------------------------------------------------------------- tasks

  function renderTasks() {
    var s = style();
    if (!s || !s.request) {
      FOC.ui.shell(
        'tasks',
        FOC.ui.pageTitle(t('nav.tasks')) +
          '<div class="empty-request">' + FOC.ui.emptyState('listChecks', t('exp.empty.title'), t('exp.empty.text', {
            importer: md().companies.musterlabel.name
          })) +
          '<p class="next-switch">' + FOC.icon('info', 'icon-small') + '<span>' +
          t('next.demoSwitch', { company: esc(md().companies.musterlabel.name) }) + ' ' +
          '<a href="#/signin/label">' + t('next.switchCta') + '</a></span></p></div>',
        { narrow: true }
      );
      return;
    }

    var steps = FOC.rules.producerSteps();
    var done = steps.filter(function (st) {
      return st.state === 'done';
    }).length;
    var anna = md().people.anna;

    FOC.ui.shell(
      'tasks',
      FOC.ui.pageTitle(t('nav.tasks'), {
        sub: esc(md().demoStyle.name) + ' · ' + FOC.format.number(md().demoStyle.quantity) + ' ' + t('unit.pcs')
      }) +
        '<div class="task-overview"><div class="task-main">' + nextStepCard() +
        FOC.ui.stepper(VIEWER) +
        '</div>' +
        '<section class="foc-card request-card">' +
        '<p class="eyebrow">' + t('exp.requestFrom') + '</p>' +
        FOC.ui.personCard('anna') +
        '<p class="request-due">' + FOC.icon('calendar', 'icon-small') + '<span>' +
        t('time.due', { when: FOC.format.timePair(s.request.dueAt, VIEWER) }) + '</span></p>' +
        '<details class="disclosure"><summary>' + t('exp.showMessage', { name: esc(anna.name) }) + '</summary>' +
        FOC.ui.requestMessageBlock(s.request.message) +
        '</details>' +
        '</section></div>' +
        '<div class="section-head">' +
        '<h2 class="section-title">' + t('exp.allSteps') + '</h2>' +
        '<span class="fine">' + t('exp.progress', { done: done, total: steps.length }) + '</span>' +
        '</div>' +
        stepGroup(steps, 'evidence') +
        stepGroup(steps, 'shipment') +
        '<p class="quiet-action"><a href="#/producer/details">' + t('exp.detailsLink') + '</a></p>',
      { narrow: true, pageClass: 'page-tasks' }
    );

    var registerBtn = document.getElementById('btn-next-register');
    if (registerBtn) {
      registerBtn.addEventListener('click', function () {
        FOC.router.navigate('#/producer/shipment');
      });
    }
  }

  /**
   * The next-step card: one sentence, one button. A returned document
   * comes first (a colleague is waiting), then approvals, then the
   * first open step.
   */
  function nextStepCard() {
    var next = FOC.rules.nextProducerStep();
    var title;
    var text;
    var cta = '';
    var cls = '';
    var extra = '';
    var eyebrow = t('mobile.tasks.nextStep');

    function button(route, label) {
      return '<a class="btn btn-primary" href="' + route + '">' + label + '</a>';
    }

    if (next.kind === 'returned') {
      var item = FOC.rules.item(next.id);
      var last = item.decisions[item.decisions.length - 1];
      title = t('exp.next.returned.title', { document: t('item.' + next.id + '.title') });
      text = t('exp.next.returned.text');
      if (last && last.comment) {
        extra = FOC.ui.translatedText({ text: last.comment.text, lang: last.comment.lang });
      }
      cta = button('#/producer/upload/' + next.id + '/confirm', t('mobile.submitted.uploadNewVersion'));
    } else if (next.kind === 'approval') {
      // The staff member cannot approve: the owner has the turn.
      eyebrow = t('next.waiting');
      cls = ' is-waiting';
      title = t('owner.waitTitle', { name: FOC.ui.greetingName('budi') });
      text = t('owner.waitText', { count: next.count });
      extra = switchUserHint('budi');
    } else if (next.kind === 'notMet') {
      title = t('exp.next.notMet.title');
      text = t('exp.next.notMet.text', { importer: md().companies.musterlabel.name });
      cta = button('#/producer/production', t('exp.next.notMet.cta'));
    } else if (next.kind === 'step') {
      title = stepTitle(next.id);
      text = t('exp.next.' + next.id + '.text', {
        importer: md().companies.musterlabel.name,
        mill: md().companies.contohrajut.name
      });
      cta = button(stepRoute(next.id), t('exp.next.' + next.id + '.cta'));
    } else if (next.kind === 'inconsistent') {
      title = t('exp.next.inconsistent.title');
      text = FOC.rules.reasonText(VIEWER);
      cta = button('#/producer/details', t('exp.next.inconsistent.cta'));
    } else if (next.kind === 'waitingMill') {
      eyebrow = t('next.waiting');
      cls = ' is-waiting';
      title = t('exp.next.waitingMill.title');
      text = t('exp.next.waitingMill.text', { mill: md().companies.contohrajut.name });
    } else if (next.kind === 'done') {
      eyebrow = t('exp.state.done');
      cls = ' is-done';
      title = t('exp.next.done.title');
      text = t('exp.next.done.text', { importer: md().companies.musterlabel.name });
      extra =
        '<p class="next-switch">' + FOC.icon('info', 'icon-small') + '<span>' +
        t('next.demoSwitch', { company: esc(md().companies.musterlabel.name) }) + ' ' +
        '<a href="#/signin/label">' + t('next.switchCta') + '</a></span></p>' + FOC.ui.feedbackLink();
    } else {
      return '';
    }

    return (
      '<section class="next-card' + cls + '">' +
      '<p class="eyebrow">' + eyebrow + '</p>' +
      '<h2>' + esc(title) + '</h2>' +
      '<p>' + esc(text) + '</p>' +
      extra +
      (cta ? '<div class="next-actions">' + cta + '</div>' : '') +
      '</section>'
    );
  }

  /** The demo's way from one person of the company to the other. */
  function switchUserHint(userKey) {
    var person = md().people[userKey];
    return (
      '<p class="next-switch">' + FOC.icon('info', 'icon-small') + '<span>' +
      t('owner.demoSwitch', { name: esc(person.name) }) + ' ' +
      '<a href="#/signin/producer?user=' + userKey + '">' + t('owner.switchCta', { name: esc(person.firstName) }) +
      '</a></span></p>'
    );
  }

  var STATE_BADGE = {
    open: 'needed',
    done: 'complete',
    locked: 'locked',
    returned: 'returned',
    waitingApproval: 'awaitingApproval',
    waitingMill: 'requested'
  };

  /**
   * For a document: who will see it and whether the owner approves it.
   * The exporter should know this before uploading, not after.
   */
  function stepMeta(id) {
    var def = md().itemDefs[id];
    if (!def) {
      return t('exp.meta.data');
    }
    var item = FOC.rules.item(id);
    var approval = def.needsApproval && !!demo().approvalSetting.contohgarmen;
    return t('exp.meta.doc', {
      visibility: t('visibility.' + item.visibility),
      approval: approval ? t('exp.meta.approvalYes') : t('exp.meta.approvalNo')
    });
  }

  function stepGroup(steps, group) {
    var rows = steps
      .filter(function (st) {
        return st.group === group;
      })
      .map(function (st) {
        var locked = st.state === 'locked';
        var inner =
          '<span class="step-mark is-' + st.state + '">' +
          (st.state === 'done' ? FOC.icon('check', 'icon-small') : locked ? FOC.icon('lock', 'icon-small') : '') +
          '</span>' +
          '<span class="list-row-main"><span class="list-row-title">' + stepTitle(st.id) + '</span>' +
          '<span class="list-row-sub">' + (locked ? t(st.lockKey) : stepMeta(st.id)) + '</span></span>' +
          '<span class="list-row-end">' +
          FOC.ui.badge(STATE_BADGE[st.state], t('exp.state.' + st.state)) +
          (locked ? '' : FOC.icon('chevronRight', 'icon-small row-chevron')) + '</span>';
        return locked
          ? '<li class="list-row is-locked">' + inner + '</li>'
          : '<li><a class="list-row list-row-link" href="' + stepRoute(st.id) + '">' + inner + '</a></li>';
      })
      .join('');
    return '<p class="group-label">' + t('exp.group.' + group) + '</p><ul class="list-card">' + rows + '</ul>';
  }

  // ---------------------------------------------------------- production

  /**
   * E0. Two questions, and the self-check runs on the answers rather
   * than on the importer's plan: what the factory says it will do is
   * closer to the truth than what the buyer hoped.
   */
  function renderProduction() {
    var s = style();
    if (!s || !s.request) {
      FOC.router.navigate(HOME);
      return;
    }
    var pd = s.productionData;
    var locked = !!s.actualProduction;
    var knitting = pd ? pd.knittingCountry : 'ID';
    var makingUp = pd ? pd.makingUp : 'OWN_FACTORY_ID';

    var result = pd
      ? FOC.ui.card(
          t('mobile.production.resultTitle'),
          '<div class="badge-row">' + FOC.ui.ruleBadge(FOC.rules.ruleResult(VIEWER).result) +
            FOC.ui.docBadge(FOC.rules.docStatus()) + '</div>' +
            '<p class="result-reason">' + esc(FOC.rules.reasonText(VIEWER)) + '</p>' +
            FOC.ui.legalNote() +
            '<div class="card-actions"><a class="btn btn-primary" href="' + HOME + '">' +
            t('exp.backToTasks') + '</a></div>'
        )
      : '';

    FOC.ui.shell(
      'tasks',
      FOC.ui.pageTitle(t('item.E0.title')) +
        FOC.ui.card(
          '',
          '<fieldset class="choice-group"' + (locked ? ' disabled' : '') + '>' +
            '<legend>' + t('mobile.production.knittingQuestion') + '</legend>' +
            choice('knitting', 'ID', t('mobile.production.knittingIndonesia'), knitting === 'ID') +
            '<p class="choice-detail" id="mill-detail"' + (knitting === 'ID' ? '' : ' hidden') + '>' +
            FOC.icon('factory', 'icon-small') + '<span>' +
            t('mobile.production.millOption', { name: esc(md().companies.contohrajut.name) }) + '</span></p>' +
            choice('knitting', 'OTHER', t('mobile.production.knittingOther'), knitting === 'OTHER') +
            '</fieldset>' +
            '<fieldset class="choice-group"' + (locked ? ' disabled' : '') + '>' +
            '<legend>' + t('mobile.production.makingUpQuestion') + '</legend>' +
            choice('makingup', 'OWN_FACTORY_ID', t('mobile.production.makingUpOwn'), makingUp === 'OWN_FACTORY_ID') +
            choice('makingup', 'OUTSIDE_ID', t('mobile.production.makingUpOutside'), makingUp === 'OUTSIDE_ID') +
            '</fieldset>' +
            FOC.ui.notice(t('mobile.production.millPrivacy'), 'lock') +
            (locked
              ? FOC.ui.notice(t('error.productionLocked'), 'lock')
              : '<div class="card-actions"><button type="button" class="btn ' + (pd ? 'btn-secondary' : 'btn-primary') +
                '" id="btn-save-production">' + t('common.saveAndCheck') + '</button></div>')
        ) +
        result,
      { narrow: true, back: HOME, backLabel: t('nav.tasks') }
    );

    Array.prototype.forEach.call(document.querySelectorAll('input[name="knitting"]'), function (el) {
      el.addEventListener('change', function () {
        document.getElementById('mill-detail').hidden = el.value !== 'ID';
      });
    });

    var saveBtn = document.getElementById('btn-save-production');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var k = document.querySelector('input[name="knitting"]:checked');
        var m = document.querySelector('input[name="makingup"]:checked');
        var res = FOC.actions.saveProductionData(k ? k.value : 'ID', m ? m.value : 'OWN_FACTORY_ID');
        if (FOC.ui.showActionResult(res, t('toast.productionSaved'))) {
          FOC.router.rerender();
        }
      });
    }
  }

  function choice(name, value, labelText, checked) {
    return (
      '<label class="choice">' +
      '<input type="radio" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + ' />' +
      '<span>' + esc(labelText) + '</span></label>'
    );
  }

  // -------------------------------------------------------------- upload

  var UPLOAD_STEPS = ['choose', 'confirm', 'visibility'];

  /** Where in the three upload steps the user is. */
  function uploadProgress(step) {
    var index = UPLOAD_STEPS.indexOf(step);
    return (
      '<ol class="wizard-steps">' +
      UPLOAD_STEPS.map(function (key, i) {
        var state = i < index ? 'done' : i === index ? 'current' : 'todo';
        return '<li class="is-' + state + '"' + (state === 'current' ? ' aria-current="step"' : '') + '>' +
          '<span class="wizard-num">' + (state === 'done' ? FOC.icon('check', 'icon-small') : i + 1) + '</span>' +
          '<span>' + t('exp.upload.' + key) + '</span></li>';
      }).join('') +
      '</ol>'
    );
  }

  /**
   * The upload flow. Nothing is stored until Submit: leaving the flow
   * or signing out throws the draft away and leaves the item exactly
   * as it was. An unfinished upload is not evidence.
   */
  function renderUpload(params) {
    var itemId = params.itemId;
    var step = UPLOAD_STEPS.indexOf(params.step) === -1 ? 'choose' : params.step;
    var draft = demo().draft;

    if (!draft || draft.itemId !== itemId) {
      var started = FOC.actions.startUpload(itemId);
      if (!started.ok) {
        FOC.ui.showActionResult(started);
        FOC.router.navigate(HOME);
        return;
      }
      draft = demo().draft;
      // A returned document already has its file: go straight to the fields.
      if (FOC.rules.item(itemId).state === 'returned') {
        step = 'confirm';
      } else {
        step = 'choose';
      }
    }

    var body = step === 'choose'
      ? chooseStep(itemId)
      : step === 'confirm'
      ? confirmStep(itemId, draft)
      : visibilityStep(itemId, draft);

    FOC.ui.shell(
      'tasks',
      FOC.ui.pageTitle(t('item.' + itemId + '.title')) + uploadProgress(step) + body,
      { narrow: true, back: HOME, backLabel: t('nav.tasks') }
    );

    wireUpload(itemId, step);
  }

  function cancelButton() {
    return '<button type="button" class="btn btn-secondary" id="btn-cancel-upload">' + t('common.cancel') + '</button>';
  }

  /** Step 1: the document. Photo and file both lead to the demo document. */
  function chooseStep(itemId) {
    var doc = md().documentForItem(itemId);
    return (
      FOC.ui.card(
        t('exp.upload.addTitle'),
        '<div class="upload-choices">' +
          '<button type="button" class="upload-choice" data-pick="photo">' + FOC.icon('camera') +
          '<span>' + t('doc.takePhoto') + '</span></button>' +
          '<button type="button" class="upload-choice" data-pick="file">' + FOC.icon('file') +
          '<span>' + t('doc.chooseFile') + '</span></button>' +
          '</div>' +
          '<div id="demo-doc" hidden>' +
          '<p class="eyebrow">' + t('doc.chooseDemo') + '</p>' +
          '<button type="button" class="doc-pick" id="btn-pick-demo">' +
          '<img src="' + doc.file + '" alt="" class="doc-thumb" width="600" height="850" decoding="async" />' +
          '<span class="list-row-main"><span class="list-row-title">' + t(doc.titleKey) + '</span>' +
          '<span class="list-row-sub">' + t('doc.demoOnly') + '</span></span>' +
          FOC.icon('chevronRight', 'icon-small') + '</button>' +
          '</div>' +
          FOC.ui.notice(t('doc.neverLeavesDevice'), 'lock')
      ) +
      '<div class="action-bar">' + cancelButton() + '</div>'
    );
  }

  /**
   * Step 2: every field against the document.
   *
   * There is deliberately NO hint on the field the demo AI read
   * wrongly. A prototype that flags its own planted error would test
   * nothing: the question is whether a real person notices a wrong
   * date when nothing points at it. For the same reason there is no
   * "confirm all" button.
   */
  function confirmStep(itemId, draft) {
    var doc = md().documentForItem(itemId);
    var doneCount = doc.fields.filter(function (f) {
      return draft.fields[f.key].confirmed;
    }).length;

    var rows = doc.fields
      .map(function (f) {
        var stored = draft.fields[f.key];
        return (
          '<li class="confirm-row' + (stored.confirmed ? ' is-confirmed' : '') + '">' +
          '<div class="confirm-row-text">' +
          '<span class="confirm-row-label">' + t(f.labelKey) + '</span>' +
          '<span class="confirm-row-value">' + esc(FOC.views.shared.formatFieldValue(f, stored.value)) + '</span>' +
          (stored.confirmed
            ? '<span class="confirm-row-state is-ok">' + FOC.icon('circleCheck', 'icon-small') +
              (stored.edited ? t('doc.correctedByYou') : t('doc.confirmedByYou')) + '</span>'
            : FOC.ui.badge('ai', t('doc.aiBadge'))) +
          '</div>' +
          '<div class="confirm-row-actions">' +
          (stored.confirmed
            ? ''
            : '<button type="button" class="btn btn-primary btn-small" data-confirm="' + f.key + '">' + t('common.confirm') + '</button>') +
          '<button type="button" class="btn btn-secondary btn-small" data-edit="' + f.key + '">' + t('common.edit') + '</button>' +
          '</div></li>'
        );
      })
      .join('');

    return (
      '<div class="confirm-layout">' +
      '<figure class="doc-figure">' +
      '<button type="button" class="doc-zoom" id="btn-zoom-doc" aria-label="' + esc(t('doc.tapToEnlarge')) + '">' +
      '<img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" width="600" height="850" decoding="async" /></button>' +
      '<figcaption class="fine">' + t('doc.tapToEnlarge') + '</figcaption>' +
      '</figure>' +
      '<div>' +
      FOC.ui.notice(t('doc.confirmBanner')) +
      '<ul class="list-card">' + rows + '</ul>' +
      '</div></div>' +
      '<div class="action-bar is-sticky">' +
      '<span class="fine">' + t('doc.confirmCount', { done: doneCount, total: doc.fields.length }) + '</span>' +
      '<button type="button" class="btn btn-primary" id="btn-to-visibility"' +
      (doneCount === doc.fields.length ? '' : ' disabled') + '>' + t('common.next') + '</button>' +
      '</div>'
    );
  }

  /**
   * Step 3: who may see the document. The company that uploads decides,
   * and the importer gets a status rather than the file. The note about
   * customs is there so the choice does not read as hiding something.
   */
  function visibilityStep(itemId, draft) {
    var def = md().itemDefs[itemId];
    var approval = def.needsApproval && !!demo().approvalSetting.contohgarmen;

    var choiceHtml = def.visibilityOptions.length > 1
      ? '<fieldset class="choice-group"><legend>' + t('visibility.question') + '</legend>' +
        choice('visibility', 'producer', t('visibility.producerOption'), draft.visibility === 'producer') +
        choice('visibility', 'producerAndLabel', t('visibility.producerAndLabelOption'), draft.visibility === 'producerAndLabel') +
        '</fieldset>'
      : FOC.ui.notice(t('visibility.fixedNote', { value: t('visibility.' + draft.visibility) }), 'lock');

    return (
      FOC.ui.card(
        '',
        choiceHtml +
          '<p class="visibility-preview" id="visibility-preview"></p>' +
          '<p class="fine">' + t('visibility.customsNote') + '</p>'
      ) +
      (approval
        ? FOC.ui.notice(t('exp.upload.goesToApproval', { name: esc(FOC.ui.greetingName('budi')) }))
        : '') +
      '<div class="action-bar is-sticky">' +
      '<button type="button" class="btn btn-secondary" id="btn-back-fields">' + t('common.back') + '</button>' +
      '<button type="button" class="btn btn-primary" id="btn-submit-upload">' + t('common.submit') + '</button>' +
      '</div>'
    );
  }

  function wireUpload(itemId, step) {
    var cancel = document.getElementById('btn-cancel-upload');
    if (cancel) {
      cancel.addEventListener('click', function () {
        FOC.actions.cancelDraft();
        FOC.router.navigate(HOME);
      });
    }

    if (step === 'choose') {
      Array.prototype.forEach.call(document.querySelectorAll('[data-pick]'), function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('demo-doc').hidden = false;
          document.getElementById('btn-pick-demo').focus();
        });
      });
      document.getElementById('btn-pick-demo').addEventListener('click', function () {
        simulateReading(itemId);
      });
      return;
    }

    if (step === 'confirm') {
      var doc = md().documentForItem(itemId);
      document.getElementById('btn-zoom-doc').addEventListener('click', function () {
        FOC.ui.dialog({
          title: t(doc.titleKey),
          wide: true,
          bodyHtml: '<img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" width="600" height="850" decoding="async" />',
          hideCancel: true,
          confirmLabel: t('common.close')
        });
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-confirm]'), function (btn) {
        btn.addEventListener('click', function () {
          FOC.actions.confirmField(btn.getAttribute('data-confirm'));
          keepScroll(FOC.router.rerender);
        });
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-edit]'), function (btn) {
        btn.addEventListener('click', function () {
          openEditFieldDialog(itemId, btn.getAttribute('data-edit'));
        });
      });
      document.getElementById('btn-to-visibility').addEventListener('click', function () {
        FOC.actions.setDraftStep('visibility');
        FOC.router.navigate('#/producer/upload/' + itemId + '/visibility');
      });
      return;
    }

    // visibility
    function updatePreview() {
      var chosen = document.querySelector('input[name="visibility"]:checked');
      var value = chosen ? chosen.value : demo().draft.visibility;
      var seen = value === 'producerAndLabel'
        ? t('visibility.labelSeesDocument')
        : t('visibility.labelSeesStatusOnly', {
            document: t('item.' + itemId + '.title'),
            state: t('itemState.complete')
          });
      document.getElementById('visibility-preview').innerHTML =
        FOC.icon('eye', 'icon-small') + '<span>' + t('visibility.labelWillSee', { value: esc(seen) }) + '</span>';
    }
    Array.prototype.forEach.call(document.querySelectorAll('input[name="visibility"]'), function (el) {
      el.addEventListener('change', function () {
        FOC.actions.setVisibility(el.value);
        updatePreview();
      });
    });
    updatePreview();

    document.getElementById('btn-back-fields').addEventListener('click', function () {
      FOC.router.navigate('#/producer/upload/' + itemId + '/confirm');
    });
    document.getElementById('btn-submit-upload').addEventListener('click', function () {
      var res = FOC.actions.submitUpload();
      if (!res.ok) {
        FOC.ui.showActionResult(res);
        return;
      }
      var waiting = FOC.rules.item(itemId).state === 'awaitingApproval';
      FOC.ui.toast(waiting
        ? t('mobile.submitted.sentForApproval', { name: FOC.ui.greetingName('budi') })
        : t('mobile.submitted.complete'));
      FOC.router.navigate(HOME);
    });
  }

  /** Re-renders without losing the reader's place in a long list. */
  function keepScroll(fn) {
    var y = window.scrollY;
    fn();
    window.scrollTo(0, y);
  }

  /**
   * The simulated document reading. It takes a visible moment on
   * purpose: the pause is what gives the "AI-read, not confirmed"
   * badges on the next screen their meaning.
   */
  function simulateReading(itemId) {
    document.getElementById('app-main').innerHTML =
      '<div class="page page-narrow"><div class="reading-state" role="status">' +
      '<span class="reading-spinner" aria-hidden="true"></span>' +
      '<p>' + t('doc.reading') + '</p></div></div>';
    window.setTimeout(function () {
      if (!demo().draft || demo().draft.itemId !== itemId) {
        return;
      }
      FOC.actions.setDraftStep('confirm');
      FOC.router.navigate('#/producer/upload/' + itemId + '/confirm');
    }, FOC.config.aiReadingMs);
  }

  /** The right input per field type: a date picker for a date, a select for a country. */
  function openEditFieldDialog(itemId, fieldKey) {
    var def = md().documentForItem(itemId).fields.filter(function (f) {
      return f.key === fieldKey;
    })[0];
    var stored = demo().draft.fields[fieldKey];
    var input;

    if (def.input === 'date') {
      input = '<input type="date" id="edit-value" value="' + esc(stored.value) + '" />';
    } else if (def.input === 'number') {
      input = '<input type="number" inputmode="decimal" id="edit-value" value="' + esc(stored.value) + '" />';
    } else if (def.input === 'country' || def.input === 'yesno') {
      var opts = def.input === 'country'
        ? [['ID', t('country.ID')], ['OTHER', t('country.OTHER')]]
        : [['yes', t('common.yes')], ['no', t('common.no')]];
      input = '<select id="edit-value">' + opts.map(function (o) {
        return '<option value="' + o[0] + '"' + (o[0] === stored.value ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select>';
    } else {
      input = '<input type="text" id="edit-value" value="' + esc(stored.value) + '" />';
    }

    FOC.ui.dialog({
      title: t(def.labelKey),
      bodyHtml: '<div class="field"><label for="edit-value">' + t(def.labelKey) + '</label>' + input + '</div>',
      confirmLabel: t('common.confirm'),
      onOpen: function () {
        document.getElementById('edit-value').focus();
      },
      onConfirm: function () {
        FOC.actions.editField(fieldKey, document.getElementById('edit-value').value);
        keepScroll(FOC.router.rerender);
        return true;
      }
    });
  }

  // ------------------------------------------------------------ the mill

  function renderMillRequest() {
    if (!style() || !style().request) {
      FOC.router.navigate(HOME);
      return;
    }
    var item = FOC.rules.item('E2');
    var mill = md().companies.contohrajut;
    var back = { narrow: true, back: HOME, backLabel: t('nav.tasks') };

    if (item.state !== 'needed') {
      FOC.ui.shell(
        'tasks',
        FOC.ui.pageTitle(t('item.E2.title')) +
          FOC.ui.card(
            '',
            FOC.ui.personCard('rina') +
              '<div class="badge-row">' + FOC.ui.itemBadge('E2', VIEWER) + '</div>' +
              (item.state === 'requested'
                ? '<p>' + t('exp.next.waitingMill.text', { mill: esc(mill.name) }) + '</p>'
                : '<p>' + t('mobile.mill.doneBody', { company: esc(md().companies.contohgarmen.name) }) + '</p>') +
              FOC.ui.millRequestMessageBlock(demo().millRequest && demo().millRequest.message) +
              FOC.ui.notice(t('mobile.millRequest.privacy'), 'lock')
          ),
        back
      );
      return;
    }

    var dueAt = FOC.format.deadlineFromJakarta('2028-09-14', '17:00');
    FOC.ui.shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.millRequest.title')) +
        FOC.ui.card(
          '',
          '<p class="eyebrow">' + t('mobile.millRequest.mill') + '</p>' +
            FOC.ui.personCard('rina') +
            '<dl class="data-list">' +
            FOC.ui.dataRow(t('rule.documents'), t('mobile.millRequest.item', {
              lot: LOT,
              quantity: FOC.format.number(1250)
            })) +
            FOC.ui.dataRow(t('mobile.millRequest.deadline'), FOC.format.timePair(dueAt, VIEWER)) +
            '</dl>' +
            '<div class="field"><label for="mill-message">' + t('mobile.millRequest.message') + '</label>' +
            '<textarea id="mill-message" rows="4" lang="id">' + esc(md().millRequestMessage.id) + '</textarea></div>' +
            FOC.ui.notice(t('mobile.millRequest.privacy'), 'lock') +
            '<p class="fine">' + t('exp.mill.simNote') + '</p>'
        ) +
        '<div class="action-bar">' +
        '<a class="btn btn-secondary" href="' + HOME + '">' + t('common.cancel') + '</a>' +
        '<button type="button" class="btn btn-primary" id="btn-send-mill">' + FOC.icon('send', 'icon-small') +
        '<span>' + t('mobile.millRequest.send') + '</span></button></div>',
      back
    );

    document.getElementById('btn-send-mill').addEventListener('click', function () {
      var res = FOC.actions.sendMillRequest(dueAt, document.getElementById('mill-message').value, 'id');
      if (FOC.ui.showActionResult(res, t('toast.millRequestSent', { name: md().people.rina.name }))) {
        FOC.router.navigate(HOME);
      }
    });
  }

  // ----------------------------------------------------------- approvals

  /**
   * Owner approval. In many Indonesian companies the owner decides what
   * leaves the company; the app supports that instead of assuming that
   * staff act alone. The owner has no account of his own in the
   * prototype, so the decision is taken here - and the screen says so.
   */
  function renderApprovals() {
    var pending = FOC.rules.pendingApprovals();
    var on = !!demo().approvalSetting.contohgarmen;

    var list = pending.length
      ? '<ul class="list-card">' +
        pending.map(function (id) {
          var item = FOC.rules.item(id);
          return (
            '<li><a class="list-row list-row-link" href="#/producer/approval/' + id + '">' +
            '<span class="list-row-main"><span class="list-row-title">' + t('item.' + id + '.title') + '</span>' +
            '<span class="list-row-sub">' + t('mobile.approvals.submittedBy', {
              name: esc(md().people.dewi.name),
              when: FOC.format.stamp(item.submittedAt, VIEWER)
            }) + '</span></span>' +
            '<span class="list-row-end">' + FOC.ui.itemBadge(id, VIEWER) +
            FOC.icon('chevronRight', 'icon-small row-chevron') + '</span></a></li>'
          );
        }).join('') +
        '</ul>'
      : FOC.ui.emptyState('shieldCheck', t('exp.approvals.emptyTitle'),
          on ? t('exp.approvals.emptyText') : t('exp.approvals.offText'));

    FOC.ui.shell(
      'approvals',
      FOC.ui.pageTitle(t('nav.approvals'), {
        sub: pending.length ? t('mobile.approvals.count', { count: pending.length }) : ''
      }) +
        list +
        FOC.ui.notice(t('owner.privateList')) +
        (pending.length ? '' : switchUserHint('dewi')) +
        '<p class="quiet-action"><a href="#/producer/company">' + t('exp.approvals.settingLink') + '</a></p>',
      { narrow: true }
    );
  }

  function renderApprovalDetail(params) {
    var itemId = params.itemId;
    var item = FOC.rules.item(itemId);
    if (!item || item.state !== 'awaitingApproval') {
      FOC.router.navigate('#/producer/approvals');
      return;
    }
    var doc = md().documentForItem(itemId);

    FOC.ui.shell(
      'approvals',
      FOC.ui.pageTitle(t('item.' + itemId + '.title'), {
        sub: t('mobile.approvals.usedFor', {
          style: esc(md().demoStyle.name),
          company: esc(md().companies.musterlabel.name)
        })
      }) +
        '<div class="confirm-layout">' +
        '<figure class="doc-figure"><img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" width="600" height="850" decoding="async" /></figure>' +
        '<div>' +
        FOC.ui.card(
          '',
          FOC.views.shared.fieldTable(itemId, { correctedBy: md().people.dewi.name }) +
            '<p class="fine">' + t('mobile.approvals.whoWillSee') + ': ' + t('visibility.' + item.visibility) + '</p>'
        ) +
        '</div></div>' +
        '<div class="action-bar is-sticky">' +
        '<button type="button" class="btn btn-secondary" id="btn-return">' + FOC.icon('cornerUpLeft', 'icon-small') +
        '<span>' + t('mobile.approvals.return') + '</span></button>' +
        '<button type="button" class="btn btn-primary" id="btn-approve">' + FOC.icon('circleCheck', 'icon-small') +
        '<span>' + t('mobile.approvals.approve') + '</span></button>' +
        '</div>',
      { back: '#/producer/approvals', backLabel: t('nav.approvals') }
    );

    document.getElementById('btn-approve').addEventListener('click', function () {
      var res = FOC.actions.decideApproval(itemId, 'approve', null, FOC.i18n.current);
      if (FOC.ui.showActionResult(res, t('toast.approved'))) {
        FOC.router.navigate('#/producer/approvals');
      }
    });

    // A return carries a comment; polite suggestions are one tap away.
    document.getElementById('btn-return').addEventListener('click', function () {
      FOC.ui.dialog({
        title: t('mobile.approvals.return'),
        bodyHtml:
          '<div class="field"><label for="return-comment">' + t('mobile.approvals.commentLabel') + '</label>' +
          '<textarea id="return-comment" rows="3" aria-required="true" placeholder="' +
          esc(t('mobile.approvals.commentPlaceholder')) + '"></textarea>' +
          '<p class="field-error" id="return-error" role="alert" hidden>' + t('mobile.approvals.commentNeeded') + '</p></div>' +
          '<div class="chip-row">' +
          ['checkDate', 'checkLot'].map(function (k) {
            return '<button type="button" class="chip" data-suggestion="' + k + '">' +
              t('mobile.approvals.suggestion.' + k) + '</button>';
          }).join('') + '</div>',
        confirmLabel: t('mobile.approvals.return'),
        onOpen: function () {
          Array.prototype.forEach.call(document.querySelectorAll('[data-suggestion]'), function (chip) {
            chip.addEventListener('click', function () {
              document.getElementById('return-comment').value =
                t('mobile.approvals.suggestion.' + chip.getAttribute('data-suggestion'));
            });
          });
        },
        onConfirm: function () {
          var comment = document.getElementById('return-comment').value;
          if (!comment.trim()) {
            FOC.ui.showFieldError('return-error', [document.getElementById('return-comment')]);
            return false;
          }
          var lang = FOC.i18n.current === 'xx' ? 'en' : FOC.i18n.current;
          if (!FOC.ui.showActionResult(FOC.actions.decideApproval(itemId, 'return', comment, lang), t('toast.returned'))) {
            return false;
          }
          FOC.router.navigate('#/producer/approvals');
          return true;
        }
      });
    });
  }

  // ------------------------------------------------------------ shipment

  /**
   * The shipment, in order: register it, confirm the actual production
   * (E4), take the prepared statement data, upload the commercial
   * invoice (E5).
   *
   * One gate runs through all of it: data for a statement on origin
   * exist only while the self-check says "meets the rule" AND the
   * documents are complete. The gate is computed, never stored, so it
   * closes again on its own if either changes.
   */
  function renderShipment() {
    var s = style();
    if (!s || !s.request) {
      FOC.router.navigate(HOME);
      return;
    }
    var ship = demo().shipment;
    var sd = md().shipment;
    var d = md().demoStyle;
    var opts = { narrow: true, back: HOME, backLabel: t('nav.tasks') };

    // 1. Not registered yet.
    if (!ship) {
      var ready = FOC.rules.readyForShipment();
      FOC.ui.shell(
        'tasks',
        FOC.ui.pageTitle(t('exp.step.shipment')) +
          FOC.ui.card(
            '',
            (ready
              ? '<p>' + t('exp.shipment.registerText', {
                  quantity: FOC.format.number(sd.quantity),
                  id: sd.id,
                  invoice: sd.invoiceNumber
                }) + '</p>' +
                '<dl class="data-list">' +
                FOC.ui.dataRow(t('style.id'), d.id + ' ' + d.name) +
                FOC.ui.dataRow(t('shipment.invoice'), sd.invoiceNumber + ' · ' + FOC.format.eur(sd.invoiceValueEur)) +
                FOC.ui.dataRow(t('shipment.broker'), md().people[sd.customsBroker].name + ', ' + md().companies.beispielzoll.name) +
                '</dl>' +
                '<p class="fine">' + t('exp.shipment.registerNote', { date: FOC.format.date(sd.invoiceDate) }) + '</p>' +
                '<div class="card-actions"><button type="button" class="btn btn-primary" id="btn-register">' +
                FOC.icon('truck', 'icon-small') + '<span>' + t('exp.next.shipment.cta') + '</span></button></div>'
              : FOC.ui.notice(t('exp.lock.shipment'), 'lock') +
                '<p class="result-reason">' + esc(FOC.rules.reasonText(VIEWER)) + '</p>')
          ),
        opts
      );
      var reg = document.getElementById('btn-register');
      if (reg) {
        reg.addEventListener('click', function () {
          if (FOC.ui.showActionResult(FOC.actions.registerShipment(), t('toast.shipmentRegistered', { id: sd.id }))) {
            FOC.router.rerender();
          }
        });
      }
      return;
    }

    // 2. Registered, but the gate is closed.
    var gate = FOC.rules.exporterData();
    if (!gate) {
      FOC.ui.shell(
        'tasks',
        FOC.ui.pageTitle(t('mobile.shipment.title', { id: ship.id })) +
          FOC.ui.card(
            '',
            FOC.ui.notice(t('mobile.shipment.gateClosed'), 'lock') +
              '<p class="result-reason">' + esc(FOC.rules.reasonText(VIEWER)) + '</p>' +
              FOC.ui.legalNote() +
              '<div class="card-actions"><a class="btn btn-secondary" href="#/producer/details">' +
              t('exp.detailsLink') + '</a></div>'
          ),
        opts
      );
      return;
    }

    // 3. E4, statement, E5.
    var e5 = FOC.rules.item('E5');
    var e4Card = s.actualProduction
      ? FOC.ui.card(
          '1 · ' + t('mobile.shipment.e4Title'),
          '<div class="badge-row">' + FOC.ui.badge('complete', t('itemState.complete')) + '</div>' +
            '<p class="muted">' + t('pack.e4Line', { date: FOC.format.date(s.actualProduction.confirmedAt) }) + '</p>'
        )
      : FOC.ui.card(
          '1 · ' + t('mobile.shipment.e4Title'),
          '<p>' + t('mobile.shipment.e4Text', {
            quantity: FOC.format.number(d.quantity),
            style: d.id,
            lot: LOT,
            from: FOC.format.date('2028-09-18'),
            to: FOC.format.date('2028-10-13')
          }) + '</p>' +
            '<div class="card-actions">' +
            '<button type="button" class="btn btn-primary" id="btn-e4-yes">' + t('mobile.shipment.e4Yes') + '</button>' +
            '<button type="button" class="btn btn-secondary" id="btn-e4-no">' + t('mobile.shipment.e4No') + '</button>' +
            '</div>'
        );

    var statementCard = FOC.ui.card(
      '2 · ' + t('legal.statementTitle') + FOC.ui.helpLink('LC3'),
      s.actualProduction
        ? '<dl class="data-list">' +
          FOC.ui.dataRow(t('shipment.invoice'), gate.invoiceNumber + ' · ' + FOC.format.date(gate.invoiceDate)) +
          FOC.ui.dataRow(t('style.id'), gate.styleName + ' · CN ' + gate.cnCode + ' · ' +
            FOC.format.number(gate.quantity) + ' ' + t('unit.pcs')) +
          FOC.ui.dataRow(t('mobile.shipment.preparedEvidence'), gate.evidence.join(', ') + ' · ' + gate.ruleSet) +
          '</dl>' +
          '<div class="statement-box">' +
          '<p class="eyebrow">' + t('legal.statementDraftLabel') + '</p>' +
          '<p class="statement-text" lang="en">' + esc(md().legal.statementOnOrigin) + '</p>' +
          '<p class="statement-text" lang="en">' + esc(md().legal.statementSignatureLine) + '</p>' +
          '</div>' +
          '<p class="fine">' + t('legal.statementFootnote') + '</p>' +
          FOC.ui.legalNote() +
          '<div class="card-actions"><button type="button" class="btn btn-secondary" id="btn-copy-statement">' +
          FOC.icon('link2', 'icon-small') + '<span>' + t('common.copy') + '</span></button></div>'
        : FOC.ui.notice(t('exp.lock.needE4'), 'lock'),
      s.actualProduction ? '' : 'is-muted'
    );

    var e5Open = e5.state === 'needed' || e5.state === 'returned';
    var e5Card = FOC.ui.card(
      '3 · ' + t('item.E5.title'),
      s.actualProduction
        ? '<div class="badge-row">' + FOC.ui.itemBadge('E5', VIEWER) + '</div>' +
          (e5Open
            ? '<div class="card-actions"><a class="btn btn-primary" href="#/producer/upload/E5/' +
              (e5.state === 'returned' ? 'confirm' : 'choose') + '">' + FOC.icon('upload', 'icon-small') +
              '<span>' + t('exp.next.E5.cta') + '</span></a></div>'
            : e5.state === 'awaitingApproval'
            ? switchUserHint('budi')
            : '')
        : FOC.ui.notice(t('exp.lock.needE4'), 'lock'),
      s.actualProduction ? '' : 'is-muted'
    );

    FOC.ui.shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.shipment.title', { id: ship.id }), {
        sub: esc(d.name) + ' · ' + FOC.format.number(sd.quantity) + ' ' + t('unit.pcs')
      }) +
        e4Card + statementCard + e5Card +
        FOC.ui.notice(t('mobile.shipment.responsibility')) +
        '<p class="fine">' + t('legal.retentionExporter', {
          date: FOC.format.date(FOC.views.label.retentionDate(sd.invoiceDate, md().legal.retentionExporterYears)),
          years: md().legal.retentionExporterYears
        }) + ' ' + t('legal.retentionStorageNote') + '</p>',
      opts
    );

    var yes = document.getElementById('btn-e4-yes');
    if (yes) {
      yes.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.confirmActualProduction(), t('toast.actualProductionConfirmed'))) {
          FOC.router.rerender();
        }
      });
      document.getElementById('btn-e4-no').addEventListener('click', function () {
        FOC.ui.dialog({
          title: t('mobile.shipment.e4No'),
          message: t('mobile.shipment.e4NoNote'),
          hideCancel: true,
          confirmLabel: t('common.close')
        });
      });
    }
    var copy = document.getElementById('btn-copy-statement');
    if (copy) {
      copy.addEventListener('click', function () {
        FOC.ui.copyText(md().legal.statementOnOrigin + '\n' + md().legal.statementSignatureLine);
      });
    }
  }

  // ------------------------------------------------------------- details

  /**
   * Self-check, documents and history in one place. This is also where
   * "Withdraw and check again" lives - the way a consistency problem
   * between documents gets fixed.
   */
  function renderDetails() {
    if (!style()) {
      FOC.router.navigate(HOME);
      return;
    }
    var rows = ['E1', 'E2', 'E3', 'E5']
      .map(function (id) {
        var item = FOC.rules.item(id);
        var hasDoc = item.state === 'complete' || item.state === 'awaitingApproval';
        return (
          '<li class="list-row">' +
          '<div class="list-row-main"><span class="list-row-title">' + t('item.' + id + '.title') + '</span>' +
          (hasDoc && item.visibility
            ? '<span class="list-row-sub">' + t('mobile.approvals.whoWillSee') + ': ' + t('visibility.' + item.visibility) + '</span>'
            : '') + '</div>' +
          '<div class="list-row-end">' + FOC.ui.itemBadge(id, VIEWER) +
          (hasDoc
            ? '<button type="button" class="btn btn-secondary btn-small" data-view-doc="' + id + '">' + t('common.view') + '</button>'
            : '') +
          (FOC.rules.canWithdraw(id, VIEWER) && !FOC.ui.isOwner()
            ? '<button type="button" class="btn btn-secondary btn-small" data-withdraw="' + id + '">' + t('doc.withdraw') + '</button>'
            : '') +
          '</div></li>'
        );
      })
      .join('');

    FOC.ui.shell(
      FOC.ui.isOwner() ? 'details' : 'tasks',
      FOC.ui.pageTitle(md().demoStyle.name, { sub: esc(md().demoStyle.id) + ' · ' + esc(md().companies.musterlabel.name) }) +
        FOC.ui.resultCards(VIEWER) +
        '<h2 class="section-title">' + t('rule.documents') + '</h2>' +
        '<ul class="list-card">' + rows + '</ul>' +
        '<p class="fine">' + t('doc.withdrawHint') + '</p>' +
        '<h2 class="section-title">' + t('history.title') + '</h2>' +
        FOC.ui.card('', FOC.ui.historyList(VIEWER)),
      FOC.ui.isOwner()
        ? { back: '#/producer/approvals', backLabel: t('nav.approvals') }
        : { back: HOME, backLabel: t('nav.tasks') }
    );

    Array.prototype.forEach.call(document.querySelectorAll('[data-view-doc]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.views.shared.openDocumentDialog(btn.getAttribute('data-view-doc'), VIEWER);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-withdraw]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-withdraw');
        if (FOC.ui.showActionResult(FOC.actions.withdrawDocument(id), t('toast.withdrawn'))) {
          FOC.router.navigate('#/producer/upload/' + id + '/confirm');
        }
      });
    });
  }

  function registerRoutes() {
    FOC.router.register('#/producer/tasks', renderTasks);
    FOC.router.register('#/producer/production', renderProduction);
    FOC.router.register('#/producer/upload/:itemId/:step', renderUpload);
    FOC.router.register('#/producer/mill-request', renderMillRequest);
    FOC.router.register('#/producer/approvals', renderApprovals);
    FOC.router.register('#/producer/approval/:itemId', renderApprovalDetail);
    FOC.router.register('#/producer/shipment', renderShipment);
    FOC.router.register('#/producer/details', renderDetails);
  }

  return { registerRoutes: registerRoutes };
})();
