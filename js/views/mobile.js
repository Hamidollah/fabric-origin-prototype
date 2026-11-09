/*
 * js/views/mobile.js
 *
 * The Indonesian side: producer, owner and fabric mill (team brief
 * spec/04).
 *
 *   P-01  Tasks (Next step / All tasks)      P-07  Ask your mill
 *   P-02  Request detail                     P-08  Styles, style detail
 *   P-03  Production data (E0)               P-09  Shipment: E4, statement, E5
 *   P-04  Upload: choose a document          O-01  Approvals (owner)
 *   P-05  Upload: confirm the fields         O-02  Approval detail
 *   P-06  Upload: who can see it, submit     O-03  Company tasks
 *                                            M-01..M-03  the mill
 *
 * WHO OWNS WHAT
 * -------------
 * Functions, content and logic of these screens are fixed by the brief.
 * Design, navigation, wording and all Indonesian terms belong to the
 * Indonesian team members (spec/09, spec/10 section 1).
 *
 * spec/09 is not filled in yet, so these screens are built as plain
 * functional placeholders: the neutral shared components, default
 * spacing, no colour or layout ideas of our own, and a visible note
 * saying the design is the Indonesian team's to make. NFR06 still
 * applies throughout: no blaming words, no ranking, reminders only to
 * the person responsible.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.mobile = (function () {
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

  function persona() {
    return FOC.state.get('persona');
  }

  /**
   * The mobile shell. The placeholder note is part of it on purpose: it
   * must be visible on every screen the Indonesian team has not yet
   * designed, not hidden on a settings page.
   */
  function shell(activeKey, html, opts) {
    opts = opts || {};
    FOC.ui.renderHeader();
    FOC.ui.renderSidebar(activeKey);
    FOC.ui.renderBottomNav(activeKey);
    document.getElementById('app-main').innerHTML =
      '<div class="mobile-frame">' +
      (opts.back
        ? '<nav class="breadcrumb"><a href="' + opts.back + '">' +
          FOC.icon('arrowLeft', 'icon-small') + '<span>' + t('common.back') + '</span></a></nav>'
        : '') +
      html +
      '<p class="placeholder-note">' + t('mobile.placeholderNote') + '</p>' +
      '</div>';
  }

  // ========================================================= P-01 tasks

  /**
   * One ordered task list, two views of it. "Next step" is the default
   * (NFR07): one card, the most urgent thing, so a merchandiser on a
   * phone between machines does not have to read a checklist to find
   * out what to do. "All tasks" is one tap away for anyone who wants
   * the whole picture.
   *
   * Priority: a returned document first (someone is waiting on it),
   * then the open steps of the request, then the shipment steps.
   */
  function producerTasks() {
    var view = FOC.state.get('demo.ui.producerView') || 'next';
    var tasks = producerTaskList();

    var toggle =
      '<div class="segmented" role="group">' +
      ['next', 'all']
        .map(function (v) {
          var active = v === view;
          return (
            '<button type="button" class="segmented-btn' + (active ? ' is-active' : '') + '" ' +
            'data-task-view="' + v + '"' + (active ? ' aria-current="true"' : '') + '>' +
            t('mobile.tasks.view' + (v === 'next' ? 'Next' : 'All')) + '</button>'
          );
        })
        .join('') +
      '</div>';

    var body;
    if (!tasks.length) {
      body = FOC.ui.emptyState('circleCheck', t('mobile.tasks.emptyNext'));
    } else if (view === 'next') {
      body = '<h2 class="next-step-heading">' + t('mobile.tasks.nextStep') + '</h2>' + taskCard(tasks[0], true);
    } else {
      body = '<ul class="task-list">' + tasks.map(function (task) {
        return '<li>' + taskCard(task, false) + '</li>';
      }).join('') + '</ul>';
    }

    shell('tasks', FOC.ui.pageTitle(t('mobile.tasks.title')) + toggle + body);

    Array.prototype.forEach.call(document.querySelectorAll('[data-task-view]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.actions.setProducerView(btn.getAttribute('data-task-view'));
        FOC.router.rerender();
      });
    });
    wireTaskCards();
  }

  function producerTaskList() {
    var tasks = [];
    var s = style();
    if (!s || !s.request) {
      return tasks;
    }

    var anna = md().people.anna;
    var budi = md().people.budi;

    // A returned document comes first: a colleague is waiting.
    ['E1', 'E3', 'E5'].forEach(function (id) {
      var item = FOC.rules.item(id);
      if (item && item.state === 'returned') {
        var last = item.decisions[item.decisions.length - 1];
        tasks.push({
          kind: 'returned',
          itemId: id,
          title: t('mobile.tasks.returnedCard', { name: FOC.ui.greetingName('budi') }),
          body: t('item.' + id + '.title'),
          comment: last && last.comment ? last.comment : null,
          route: '#/producer/upload/' + id + '/confirm'
        });
      }
    });

    // The request's own four steps, in the brief's order.
    if (!s.productionData) {
      tasks.push({
        kind: 'request',
        title: t('mobile.tasks.requestCard', { name: anna.name, company: md().companies.musterlabel.name }),
        body: t('mobile.tasks.requestCardBody', { style: md().demoStyle.name }),
        dueAt: s.request.dueAt,
        route: '#/producer/request/' + md().demoStyle.id
      });
    } else {
      ['E1', 'E3'].forEach(function (id) {
        var item = FOC.rules.item(id);
        if (item && item.state === 'needed') {
          tasks.push({
            kind: 'upload',
            itemId: id,
            title: t('item.' + id + '.title'),
            body: t('item.' + id + '.short'),
            dueAt: s.request.dueAt,
            route: '#/producer/upload/' + id + '/choose'
          });
        }
      });
      if (FOC.rules.item('E2').state === 'needed') {
        tasks.push({
          kind: 'millRequest',
          title: t('item.E2.title'),
          body: t('item.E2.short'),
          dueAt: s.request.dueAt,
          route: '#/producer/mill-request/' + md().demoStyle.id
        });
      }
    }

    // The shipment phase appears once the demo has jumped forward.
    var ship = demo().shipment;
    if (ship) {
      if (!s.actualProduction || !FOC.rules.isComplete('E5')) {
        tasks.push({
          kind: 'shipment',
          title: t('mobile.tasks.shipmentCard', { id: ship.id }),
          body: t('item.E4.title'),
          route: '#/producer/shipment/' + ship.id
        });
      }
    }

    return tasks;
  }

  function taskCard(task, isPrimary) {
    var comment = task.comment
      ? FOC.ui.translatedText({ text: task.comment.text, lang: task.comment.lang, fixture: false })
      : '';
    return (
      '<article class="task-card' + (isPrimary ? ' task-card-primary' : '') + '">' +
      '<h3>' + esc(task.title) + '</h3>' +
      '<p>' + esc(task.body) + '</p>' +
      (task.dueAt ? '<p class="task-due">' + t('time.due', {
        when: FOC.format.timePair(task.dueAt, persona())
      }) + '</p>' : '') +
      comment +
      '<button type="button" class="btn btn-primary btn-block" data-task-route="' + esc(task.route) + '">' +
      t('mobile.tasks.start') + '</button>' +
      '</article>'
    );
  }

  function wireTaskCards() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-task-route]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.router.navigate(btn.getAttribute('data-task-route'));
      });
    });
  }

  // ====================================================== P-02 request

  function producerRequest() {
    var s = style();
    if (!s || !s.request) {
      FOC.router.navigate('#/producer/tasks');
      return;
    }

    var progress = FOC.rules.producerProgress();
    var steps = [
      { id: 'E0', route: '#/producer/production/' + md().demoStyle.id, done: !!s.productionData },
      { id: 'E1', route: '#/producer/upload/E1/choose' },
      { id: 'E2', route: '#/producer/mill-request/' + md().demoStyle.id },
      { id: 'E3', route: '#/producer/upload/E3/choose' }
    ];

    var stepList =
      '<ol class="step-list">' +
      steps
        .map(function (st) {
          var stateHtml;
          if (st.id === 'E0') {
            stateHtml = st.done
              ? FOC.ui.badge('complete', t('itemState.complete'))
              : FOC.ui.badge('needed', t('itemState.needed'));
          } else {
            stateHtml = FOC.ui.itemBadge(st.id, persona());
          }
          return (
            '<li><div class="step-row">' +
            '<span class="step-title">' + t('item.' + st.id + '.title') + '</span>' +
            stateHtml +
            '<a class="btn btn-secondary btn-small" href="' + st.route + '">' +
            t('item.' + st.id + '.short') + '</a>' +
            '</div></li>'
          );
        })
        .join('') +
      '</ol>';

    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.request.title')) +
        FOC.ui.card(t('mobile.request.requester'), FOC.ui.personCard('anna')) +
        FOC.ui.card('', FOC.ui.requestMessageBlock(s.request.message)) +
        FOC.ui.card(
          t('label.request.deadline'),
          '<p>' + FOC.ui.timePair(s.request.dueAt) + '</p>'
        ) +
        FOC.ui.card(
          t('mobile.request.steps'),
          '<p>' + t('mobile.request.whatAndWhy') + '</p>' +
            '<p><a href="#/producer/learn/LC1">' + t('mobile.request.learnMore') + '</a></p>' +
            '<p class="progress-text">' + t('mobile.request.progress', {
              done: progress.done,
              total: progress.total
            }) + '</p>' +
            stepList
        ),
      { back: '#/producer/tasks' }
    );
  }

  // =================================================== P-03 production

  /**
   * E0. The producer answers two questions, and the self-check runs on
   * the answers rather than on the label's plan: what the factory says
   * it will do is closer to the truth than what the buyer hoped.
   */
  function producerProduction() {
    var s = style();
    if (!s || !s.request) {
      FOC.router.navigate('#/producer/tasks');
      return;
    }
    var pd = s.productionData;
    var locked = !!s.actualProduction;

    var knittingChoice = pd ? pd.knittingCountry : 'ID';
    var makingUpChoice = pd ? pd.makingUp : 'OWN_FACTORY_ID';

    var knittingFieldset =
      '<fieldset class="radio-group"><legend>' + t('mobile.production.knittingQuestion') + '</legend>' +
      radio('knitting', 'ID', t('mobile.production.knittingIndonesia'), knittingChoice === 'ID', locked) +
      radio('knitting', 'OTHER', t('mobile.production.knittingOther'), knittingChoice === 'OTHER', locked) +
      radio('knitting', 'EU', t('mobile.production.knittingEu'), false, true) +
      '<div class="field field-indent" id="mill-field"' + (knittingChoice === 'ID' ? '' : ' hidden') + '>' +
      '<p class="field-label">' + t('mobile.production.millQuestion') + '</p>' +
      '<p>' + t('mobile.production.millOption', { name: md().companies.contohrajut.name }) + '</p>' +
      '<button type="button" class="btn btn-secondary btn-small" disabled>' +
      t('mobile.production.addMill') + '</button>' +
      '</div></fieldset>';

    var makingUpFieldset =
      '<fieldset class="radio-group"><legend>' + t('mobile.production.makingUpQuestion') + '</legend>' +
      radio('makingup', 'OWN_FACTORY_ID', t('mobile.production.makingUpOwn'),
        makingUpChoice === 'OWN_FACTORY_ID', locked) +
      radio('makingup', 'OUTSIDE_ID', t('mobile.production.makingUpOutside'),
        makingUpChoice === 'OUTSIDE_ID', locked) +
      radio('makingup', 'OTHER_ID', t('mobile.production.makingUpOther'), false, true) +
      '</fieldset>';

    var resultBlock = pd
      ? FOC.ui.card(
          t('mobile.production.resultTitle'),
          '<div class="badge-row">' +
            FOC.ui.ruleBadge(FOC.rules.ruleResult(persona()).result) +
            FOC.ui.docBadge(FOC.rules.docStatus()) +
            '</div>' +
            '<p class="result-reason">' + esc(FOC.rules.reasonText(persona())) + '</p>' +
            FOC.ui.legalNote()
        )
      : '';

    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.production.title')) +
        FOC.ui.card(
          '',
          knittingFieldset + makingUpFieldset +
            FOC.ui.notice('info', FOC.icon('lock', 'icon-small') + ' ' + t('mobile.production.millPrivacy')) +
            (locked
              ? FOC.ui.notice('info', t('error.productionLocked'))
              : '<div class="form-actions"><button type="button" class="btn btn-primary btn-block" ' +
                'id="btn-save-production">' + t('common.saveAndCheck') + '</button></div>')
        ) +
        resultBlock,
      { back: '#/producer/request/' + md().demoStyle.id }
    );

    Array.prototype.forEach.call(document.querySelectorAll('input[name="knitting"]'), function (el) {
      el.addEventListener('change', function () {
        var field = document.getElementById('mill-field');
        if (field) {
          field.hidden = el.value !== 'ID';
        }
      });
    });

    var saveBtn = document.getElementById('btn-save-production');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var knitting = document.querySelector('input[name="knitting"]:checked');
        var makingUp = document.querySelector('input[name="makingup"]:checked');
        var result = FOC.actions.saveProductionData(
          knitting ? knitting.value : 'ID',
          makingUp ? makingUp.value : 'OWN_FACTORY_ID'
        );
        if (FOC.ui.showActionResult(result, t('toast.productionSaved'))) {
          FOC.router.rerender();
        }
      });
    }
  }

  function radio(name, value, labelText, checked, disabled) {
    var id = name + '-' + value;
    return (
      '<div class="radio-row">' +
      '<input type="radio" name="' + name + '" id="' + id + '" value="' + value + '"' +
      (checked ? ' checked' : '') + (disabled ? ' disabled' : '') + ' />' +
      '<label for="' + id + '">' + esc(labelText) + '</label></div>'
    );
  }

  // ============================================= P-04 / P-05 / P-06 upload

  /**
   * The upload flow, shared by the producer and the mill.
   *
   * Nothing is stored until Submit. Leaving the flow or switching
   * persona throws the draft away and leaves the item exactly as it was
   * - the brief is explicit about this, and it keeps the demo honest:
   * an unfinished upload is not evidence.
   */
  function uploadFlow(params) {
    var itemId = params.itemId;
    var step = params.step;
    var p = persona();

    var draft = demo().draft;
    if (!draft || draft.itemId !== itemId) {
      var started = FOC.actions.startUpload(itemId, p);
      if (!started.ok) {
        FOC.ui.showActionResult(started);
        FOC.router.navigate(FOC.controls.homeRoute(p));
        return;
      }
      draft = demo().draft;
    }

    if (step === 'choose') {
      renderChooseDocument(itemId);
    } else if (step === 'confirm') {
      renderConfirmFields(itemId);
    } else {
      renderVisibility(itemId);
    }
  }

  /** P-04: pick the demo document. Photo and file both land in the same place. */
  function renderChooseDocument(itemId) {
    var doc = md().documentForItem(itemId);
    var p = persona();

    shell(
      'tasks',
      FOC.ui.pageTitle(t('item.' + itemId + '.title')) +
        FOC.ui.card(
          t('doc.chooseDemo'),
          '<div class="upload-choices">' +
            '<button type="button" class="btn btn-secondary btn-block" data-pick="photo">' +
            FOC.icon('camera', 'icon-small') + '<span>' + t('doc.takePhoto') + '</span></button>' +
            '<button type="button" class="btn btn-secondary btn-block" data-pick="file">' +
            FOC.icon('file', 'icon-small') + '<span>' + t('doc.chooseFile') + '</span></button>' +
            '</div>' +
            '<div class="demo-doc-option" id="demo-doc-option" hidden>' +
            '<button type="button" class="doc-pick" id="btn-pick-demo">' +
            '<img src="' + doc.file + '" alt="" class="doc-thumb" />' +
            '<span>' + t(doc.titleKey) + '</span></button>' +
            '<p class="muted">' + t('doc.demoOnly') + '</p>' +
            '</div>' +
            FOC.ui.notice('info', t('doc.neverLeavesDevice')) +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-secondary" id="btn-cancel-upload">' +
            t('common.cancel') + '</button></div>',
          'upload-card'
        ),
      { back: FOC.controls.homeRoute(p) }
    );

    Array.prototype.forEach.call(document.querySelectorAll('[data-pick]'), function (btn) {
      btn.addEventListener('click', function () {
        document.getElementById('demo-doc-option').hidden = false;
        document.getElementById('btn-pick-demo').focus();
      });
    });

    document.getElementById('btn-pick-demo').addEventListener('click', function () {
      simulateReading(itemId);
    });

    document.getElementById('btn-cancel-upload').addEventListener('click', function () {
      FOC.actions.cancelDraft();
      FOC.router.navigate(FOC.controls.homeRoute(persona()));
    });
  }

  /**
   * The simulated document reading. It takes a visible moment on
   * purpose: the pause is what makes the "AI-read, not confirmed"
   * badges on the next screen mean something.
   */
  function simulateReading(itemId) {
    var main = document.getElementById('app-main');
    main.innerHTML =
      '<div class="mobile-frame"><div class="reading-state" role="status">' +
      FOC.icon('sparkles', 'reading-icon') +
      '<p>' + t('doc.reading') + '</p></div></div>';

    window.setTimeout(function () {
      FOC.actions.setDraftStep('confirm');
      FOC.router.navigate('#/' + persona() + '/upload/' + itemId + '/confirm');
    }, FOC.config.aiReadingMs);
  }

  /**
   * P-05: confirm every field against the document.
   *
   * There is deliberately NO hint on the field the demo AI read wrongly.
   * A prototype that flags its own planted error would test nothing: the
   * question the brief wants to answer is whether a real person notices
   * a wrong date when nothing points at it.
   *
   * Consistency problems are not shown here either. They surface later
   * as "unclear" with a reason, because at this moment the other
   * documents may not exist yet.
   */
  function renderConfirmFields(itemId) {
    var draft = demo().draft;
    var doc = md().documentForItem(itemId);
    var fields = doc.fields;

    var confirmedCount = fields.filter(function (f) {
      return draft.fields[f.key] && draft.fields[f.key].confirmed;
    }).length;
    var allConfirmed = confirmedCount === fields.length;

    var rows = fields.map(function (f) {
      var stored = draft.fields[f.key];
      var statusHtml = stored.confirmed
        ? '<span class="field-mark">' +
          (stored.edited ? t('doc.correctedByYou') : t('doc.confirmedByYou')) + '</span>'
        : FOC.ui.badge('ai', t('doc.aiBadge'));

      return (
        '<li class="field-confirm-row' + (stored.confirmed ? ' is-confirmed' : '') + '">' +
        '<div class="field-confirm-head">' +
        '<span class="field-confirm-label">' + t(f.labelKey) + '</span>' + statusHtml +
        '</div>' +
        '<div class="field-confirm-value" id="value-' + f.key + '">' +
        esc(FOC.views.shared.formatFieldValue(f, stored.value)) +
        '</div>' +
        '<div class="field-confirm-actions">' +
        (stored.confirmed
          ? ''
          : '<button type="button" class="btn btn-primary btn-small" data-confirm="' + f.key + '">' +
            t('common.confirm') + '</button>') +
        '<button type="button" class="btn btn-secondary btn-small" data-edit="' + f.key + '">' +
        t('common.edit') + '</button>' +
        '</div></li>'
      );
    }).join('');

    shell(
      'tasks',
      FOC.ui.pageTitle(t('item.' + itemId + '.title')) +
        FOC.ui.notice('info', t('doc.confirmBanner')) +
        '<figure class="doc-figure doc-figure-small">' +
        '<button type="button" class="doc-zoom" id="btn-zoom-doc">' +
        '<img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-thumb-large" />' +
        '</button>' +
        '<figcaption class="muted">' + t('doc.tapToEnlarge') + '</figcaption>' +
        '</figure>' +
        '<ul class="field-confirm-list">' + rows + '</ul>' +
        '<p class="progress-text">' + t('doc.confirmCount', {
          done: confirmedCount,
          total: fields.length
        }) + '</p>' +
        '<div class="form-actions sticky-actions">' +
        '<button type="button" class="btn btn-secondary" id="btn-cancel-upload">' +
        t('common.cancel') + '</button>' +
        '<button type="button" class="btn btn-primary" id="btn-to-visibility"' +
        (allConfirmed ? '' : ' disabled') + '>' + t('common.next') + '</button>' +
        '</div>',
      { back: FOC.controls.homeRoute(persona()) }
    );

    document.getElementById('btn-zoom-doc').addEventListener('click', function () {
      FOC.ui.dialog({
        title: t(doc.titleKey),
        bodyHtml: '<figure class="doc-figure"><img src="' + doc.file + '" alt="' +
          esc(t(doc.titleKey)) + '" class="doc-image" /></figure>',
        hideCancel: true,
        confirmLabel: t('common.close')
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-confirm]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.actions.confirmField(btn.getAttribute('data-confirm'));
        FOC.router.rerender();
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-edit]'), function (btn) {
      btn.addEventListener('click', function () {
        openEditFieldDialog(itemId, btn.getAttribute('data-edit'));
      });
    });

    document.getElementById('btn-cancel-upload').addEventListener('click', function () {
      FOC.actions.cancelDraft();
      FOC.router.navigate(FOC.controls.homeRoute(persona()));
    });

    var nextBtn = document.getElementById('btn-to-visibility');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        FOC.actions.setDraftStep('visibility');
        FOC.router.navigate('#/' + persona() + '/upload/' + itemId + '/visibility');
      });
    }
  }

  /** The right input per field type: a date picker for a date, a select for a country. */
  function openEditFieldDialog(itemId, fieldKey) {
    var doc = md().documentForItem(itemId);
    var fieldDef = doc.fields.filter(function (f) {
      return f.key === fieldKey;
    })[0];
    var stored = demo().draft.fields[fieldKey];

    var inputHtml;
    if (fieldDef.input === 'date') {
      inputHtml = '<input type="date" id="edit-value" value="' + esc(stored.value) + '" />';
    } else if (fieldDef.input === 'number') {
      inputHtml = '<input type="number" id="edit-value" value="' + esc(stored.value) + '" />';
    } else if (fieldDef.input === 'country') {
      inputHtml =
        '<select id="edit-value">' +
        ['ID', 'OTHER'].map(function (c) {
          return '<option value="' + c + '"' + (c === stored.value ? ' selected' : '') + '>' +
            t('country.' + c) + '</option>';
        }).join('') +
        '</select>';
    } else if (fieldDef.input === 'yesno') {
      inputHtml =
        '<select id="edit-value">' +
        ['yes', 'no'].map(function (v) {
          return '<option value="' + v + '"' + (v === stored.value ? ' selected' : '') + '>' +
            t('common.' + v) + '</option>';
        }).join('') +
        '</select>';
    } else {
      inputHtml = '<input type="text" id="edit-value" value="' + esc(stored.value) + '" />';
    }

    FOC.ui.dialog({
      title: t(fieldDef.labelKey),
      bodyHtml: '<div class="field"><label for="edit-value">' + t(fieldDef.labelKey) + '</label>' +
        inputHtml + '</div>',
      confirmLabel: t('common.confirm'),
      onConfirm: function () {
        var value = document.getElementById('edit-value').value;
        FOC.actions.editField(fieldKey, value);
        FOC.router.rerender();
        return true;
      }
    });
  }

  /**
   * P-06: who may see this document.
   *
   * This screen is the heart of the confidentiality model: the company
   * that uploads a document decides who sees it, and the label gets a
   * status rather than the file. The note about customs is there so the
   * choice does not read as hiding something.
   */
  function renderVisibility(itemId) {
    var draft = demo().draft;
    var def = md().itemDefs[itemId];
    var isMill = def.uploader === 'mill';
    var options = def.visibilityOptions;

    var choiceHtml = options.length > 1
      ? '<fieldset class="radio-group"><legend>' + t('visibility.question') + '</legend>' +
        radio('visibility', 'producer', t('visibility.producerOption'),
          draft.visibility === 'producer', false) +
        radio('visibility', 'producerAndLabel', t('visibility.producerAndLabelOption'),
          draft.visibility === 'producerAndLabel', false) +
        '</fieldset>'
      : FOC.ui.notice('info', t('visibility.fixedNote', { value: t('visibility.' + draft.visibility) }));

    var previewHtml = isMill
      ? FOC.ui.notice('info', FOC.icon('lock', 'icon-small') + ' ' + t('visibility.millNote'))
      : '<p class="visibility-preview" id="visibility-preview"></p>';

    var approvalOn = !!FOC.state.get('demo.approvalSetting.' +
      (isMill ? 'contohrajut' : 'contohgarmen')) && def.needsApproval;

    shell(
      'tasks',
      FOC.ui.pageTitle(t('visibility.question')) +
        FOC.ui.card(
          '',
          choiceHtml + previewHtml +
            FOC.ui.notice('info', t('visibility.customsNote')) +
            '<div class="form-actions sticky-actions">' +
            '<button type="button" class="btn btn-secondary" id="btn-cancel-upload">' +
            t('common.cancel') + '</button>' +
            '<button type="button" class="btn btn-primary" id="btn-submit-upload">' +
            t('common.submit') + '</button></div>' +
            (approvalOn
              ? '<p class="muted">' + t('itemState.awaitingApproval') + '</p>'
              : '')
        ),
      { back: '#/' + persona() + '/upload/' + itemId + '/confirm' }
    );

    function updatePreview() {
      var el = document.getElementById('visibility-preview');
      if (!el) {
        return;
      }
      var chosen = document.querySelector('input[name="visibility"]:checked');
      var value = chosen ? chosen.value : draft.visibility;
      var seen = value === 'producerAndLabel'
        ? t('visibility.labelSeesDocument')
        : t('visibility.labelSeesStatusOnly', {
            document: t('item.' + itemId + '.title'),
            state: t('itemState.complete')
          });
      el.innerHTML = FOC.icon('eye', 'icon-small') + ' ' + t('visibility.labelWillSee', { value: seen });
    }

    Array.prototype.forEach.call(document.querySelectorAll('input[name="visibility"]'), function (el) {
      el.addEventListener('change', function () {
        FOC.actions.setVisibility(el.value);
        updatePreview();
      });
    });
    updatePreview();

    document.getElementById('btn-cancel-upload').addEventListener('click', function () {
      FOC.actions.cancelDraft();
      FOC.router.navigate(FOC.controls.homeRoute(persona()));
    });

    document.getElementById('btn-submit-upload').addEventListener('click', function () {
      var p = persona();
      var result = FOC.actions.submitUpload();
      if (!FOC.ui.showActionResult(result, t('toast.documentSubmitted'))) {
        return;
      }
      FOC.router.navigate(p === 'mill' ? '#/mill/done' : '#/producer/submitted/' + itemId);
    });
  }

  /** P-06 result: what happens next, in the producer's own words. */
  function producerSubmitted(params) {
    var itemId = params.itemId;
    var item = FOC.rules.item(itemId);
    if (!item) {
      FOC.router.navigate('#/producer/tasks');
      return;
    }

    var waiting = item.state === 'awaitingApproval';
    var returned = item.state === 'returned';
    var lastDecision = item.decisions[item.decisions.length - 1];

    var body;
    if (returned && lastDecision && lastDecision.comment) {
      body =
        '<h2>' + t('mobile.submitted.returnedTitle') + '</h2>' +
        FOC.ui.translatedText({
          text: lastDecision.comment.text,
          lang: lastDecision.comment.lang,
          fixture: false
        }) +
        '<button type="button" class="btn btn-primary btn-block" id="btn-recheck">' +
        t('mobile.submitted.uploadNewVersion') + '</button>';
    } else {
      body =
        '<p>' + (waiting
          ? t('mobile.submitted.sentForApproval', { name: FOC.ui.greetingName('budi') })
          : t('mobile.submitted.complete')) + '</p>' +
        '<div class="badge-row">' + FOC.ui.itemBadge(itemId, persona()) + '</div>' +
        (FOC.rules.canWithdraw(itemId, 'producer')
          ? '<button type="button" class="btn btn-secondary btn-block" id="btn-withdraw">' +
            FOC.icon('cornerUpLeft', 'icon-small') + '<span>' + t('doc.withdraw') + '</span></button>' +
            '<p class="muted">' + t('doc.withdrawHint') + '</p>'
          : '') +
        '<a class="btn btn-primary btn-block" href="#/producer/tasks">' +
        t('mobile.submitted.backToTasks') + '</a>' +
        FOC.ui.feedbackLink();
    }

    shell('tasks', FOC.ui.pageTitle(t('mobile.submitted.title')) + FOC.ui.card('', body), {
      back: '#/producer/tasks'
    });

    var recheck = document.getElementById('btn-recheck');
    if (recheck) {
      recheck.addEventListener('click', function () {
        FOC.router.navigate('#/producer/upload/' + itemId + '/confirm');
      });
    }
    var withdraw = document.getElementById('btn-withdraw');
    if (withdraw) {
      withdraw.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.withdrawDocument(itemId, 'producer'), t('toast.withdrawn'))) {
          FOC.router.navigate('#/producer/upload/' + itemId + '/confirm');
        }
      });
    }
  }

  // ================================================ P-07 ask your mill

  function producerMillRequest() {
    var item = FOC.rules.item('E2');
    if (item.state !== 'needed') {
      shell(
        'tasks',
        FOC.ui.pageTitle(t('mobile.millRequest.title')) +
          FOC.ui.card('', '<div class="badge-row">' + FOC.ui.itemBadge('E2', persona()) + '</div>'),
        { back: '#/producer/request/' + md().demoStyle.id }
      );
      return;
    }

    var dueAt = FOC.format.deadlineFromJakarta('2028-09-14', '17:00');
    var defaultMessage = md().millRequestMessage.id;

    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.millRequest.title')) +
        FOC.ui.card(t('mobile.millRequest.mill'), FOC.ui.personCard('rina')) +
        FOC.ui.card(
          '',
          '<p>' + t('mobile.millRequest.item', {
            lot: 'RJ-2028-0906',
            quantity: FOC.format.number(1250)
          }) + '</p>' +
            '<p>' + t('mobile.millRequest.deadline') + ': ' + FOC.ui.timePair(dueAt) + '</p>' +
            '<div class="field"><label for="mill-message">' + t('mobile.millRequest.message') + '</label>' +
            '<textarea id="mill-message" rows="5">' + esc(defaultMessage) + '</textarea></div>' +
            FOC.ui.notice('info', FOC.icon('lock', 'icon-small') + ' ' + t('mobile.millRequest.privacy')) +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-primary btn-block" id="btn-send-mill">' +
            FOC.icon('send', 'icon-small') + '<span>' + t('mobile.millRequest.send') + '</span></button>' +
            '</div>'
        ),
      { back: '#/producer/request/' + md().demoStyle.id }
    );

    document.getElementById('btn-send-mill').addEventListener('click', function () {
      var text = document.getElementById('mill-message').value;
      var result = FOC.actions.sendMillRequest(dueAt, text, 'id');
      if (FOC.ui.showActionResult(result, t('toast.millRequestSent', { name: md().people.rina.name }))) {
        FOC.router.navigate('#/producer/request/' + md().demoStyle.id);
      }
    });
  }

  // =============================================== P-08 styles (producer)

  function producerStyles() {
    var rows = [];
    var s = style();
    if (s) {
      rows.push(
        '<li><a class="style-link" href="#/producer/styles/' + md().demoStyle.id + '">' +
        '<span class="style-name">' + esc(md().demoStyle.name) + '</span>' +
        '<span class="badge-row">' +
        FOC.ui.ruleBadge(FOC.rules.ruleResult(persona()).result) +
        FOC.ui.docBadge(FOC.rules.docStatus()) + '</span></a></li>'
      );
    }
    md().readOnlyStyles
      .filter(function (ro) {
        return ro.producer === 'contohgarmen';
      })
      .forEach(function (ro) {
        rows.push(
          '<li><a class="style-link" href="#/producer/styles/' + ro.id + '">' +
          '<span class="style-name">' + esc(ro.name) + '</span>' +
          '<span class="badge-row">' +
          FOC.ui.badge(ro.result, t('result.' + ro.result)) +
          FOC.ui.docBadge({ state: ro.docState, complete: ro.docComplete, total: ro.docTotal }) +
          '</span></a></li>'
        );
      });

    shell(
      'styles',
      FOC.ui.pageTitle(t('mobile.styles.title')) +
        (rows.length
          ? '<ul class="style-list">' + rows.join('') + '</ul>'
          : FOC.ui.emptyState('layers', t('mobile.styles.empty')))
    );
  }

  /**
   * The producer's own view of the style. It shows the mill by name -
   * the producer chose the mill, so there is nothing to withhold here -
   * and offers "Withdraw and check again" on submitted documents, which
   * is how a consistency problem (R6) gets fixed.
   */
  function producerStyleDetail(params) {
    var id = params.styleId;
    var readOnly = md().readOnlyStyles.filter(function (ro) {
      return ro.id === id;
    })[0];

    if (readOnly) {
      shell(
        'styles',
        FOC.ui.pageTitle(readOnly.name) +
          FOC.ui.card(
            '',
            '<div class="badge-row">' +
              FOC.ui.badge(readOnly.result, t('result.' + readOnly.result)) +
              FOC.ui.docBadge({
                state: readOnly.docState,
                complete: readOnly.docComplete,
                total: readOnly.docTotal
              }) + '</div>' +
              '<p class="result-reason">' + t(readOnly.reasonKey) + '</p>' +
              FOC.ui.legalNote() + FOC.ui.notice('info', t('readonly.note'))
          ),
        { back: '#/producer/styles' }
      );
      return;
    }

    if (!style()) {
      FOC.router.navigate('#/producer/styles');
      return;
    }

    var itemRows = ['E1', 'E2', 'E3', 'E5']
      .map(function (itemId) {
        var canWithdraw = FOC.rules.canWithdraw(itemId, 'producer');
        return (
          '<li><div class="step-row">' +
          '<span class="step-title">' + t('item.' + itemId + '.title') + '</span>' +
          FOC.ui.itemBadge(itemId, persona()) +
          (canWithdraw
            ? '<button type="button" class="btn btn-secondary btn-small" data-withdraw="' + itemId + '">' +
              t('doc.withdraw') + '</button>'
            : '') +
          '</div></li>'
        );
      })
      .join('');

    shell(
      'styles',
      FOC.ui.pageTitle(md().demoStyle.name) +
        FOC.ui.resultCards(persona(), { learnCardLink: 'LC1' }) +
        FOC.ui.card(t('mobile.request.steps'), '<ol class="step-list">' + itemRows + '</ol>') +
        FOC.ui.card(t('history.title'), FOC.ui.historyList(persona())),
      { back: '#/producer/styles' }
    );

    Array.prototype.forEach.call(document.querySelectorAll('[data-withdraw]'), function (btn) {
      btn.addEventListener('click', function () {
        var itemId = btn.getAttribute('data-withdraw');
        if (FOC.ui.showActionResult(FOC.actions.withdrawDocument(itemId, 'producer'), t('toast.withdrawn'))) {
          FOC.router.navigate('#/producer/upload/' + itemId + '/confirm');
        }
      });
    });
  }

  // ====================================== P-09 shipment: E4, statement, E5

  /**
   * The shipment screen, and the one gate the whole brief turns on: the
   * data for a statement on origin exist only when the self-check says
   * "meets the rule" AND the documents are complete. If either changes
   * later, this screen closes again on its own, because the gate is
   * computed, never stored.
   */
  function producerShipment() {
    var ship = demo().shipment;
    if (!ship) {
      FOC.router.navigate('#/producer/tasks');
      return;
    }

    var gate = FOC.rules.exporterData();
    if (!gate) {
      shell(
        'tasks',
        FOC.ui.pageTitle(t('mobile.shipment.title', { id: ship.id })) +
          FOC.ui.card(
            '',
            FOC.ui.notice('info', t('mobile.shipment.gateClosed')) +
              '<p class="result-reason">' + esc(FOC.rules.reasonText(persona())) + '</p>' +
              FOC.ui.legalNote()
          ),
        { back: '#/producer/tasks' }
      );
      return;
    }

    var s = style();
    var d = md().demoStyle;

    // Step 1: E4.
    var e4Card = s.actualProduction
      ? FOC.ui.card(
          t('mobile.shipment.e4Title'),
          '<div class="badge-row">' + FOC.ui.badge('complete', t('itemState.complete')) + '</div>' +
            '<p>' + t('history.H13', { user: md().people.dewi.name }) + '</p>'
        )
      : FOC.ui.card(
          t('mobile.shipment.e4Title'),
          '<p>' + t('mobile.shipment.e4Text', {
            quantity: FOC.format.number(d.quantity),
            style: d.id,
            lot: 'RJ-2028-0906',
            from: FOC.format.date('2028-09-18'),
            to: FOC.format.date('2028-10-13')
          }) + '</p>' +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-primary btn-block" id="btn-e4-yes">' +
            t('mobile.shipment.e4Yes') + '</button>' +
            '<button type="button" class="btn btn-secondary btn-block" id="btn-e4-no">' +
            t('mobile.shipment.e4No') + '</button></div>'
        );

    // Steps 2 and 3: the prepared data and the statement draft.
    var preparedCard = s.actualProduction
      ? FOC.ui.card(
          t('mobile.shipment.preparedTitle'),
          '<dl class="data-list">' +
            FOC.views.label.dt(t('shipment.invoice'),
              gate.invoiceNumber + ', ' + FOC.format.date(gate.invoiceDate)) +
            FOC.views.label.dt(t('style.id'), gate.styleName + ', ' + gate.cnCode + ', ' +
              FOC.format.number(gate.quantity) + ' ' + t('unit.pcs')) +
            FOC.views.label.dt(t('mobile.shipment.preparedOrigin'), t('country.ID')) +
            FOC.views.label.dt(t('rule.ruleText'), gate.ruleSet) +
            FOC.views.label.dt(t('mobile.shipment.preparedEvidence'), gate.evidence.join(', ')) +
            '</dl>' +
            '<h3>' + t('legal.statementTitle') + '</h3>' +
            '<div class="statement-box">' +
            '<p class="statement-label">' + t('legal.statementDraftLabel') + '</p>' +
            '<p class="statement-text">' + esc(md().legal.statementOnOrigin) + '</p>' +
            '<p class="statement-text">' + esc(md().legal.statementSignatureLine) + '</p>' +
            '</div>' +
            '<p class="muted">' + t('legal.statementFootnote') + '</p>' +
            '<button type="button" class="btn btn-secondary" id="btn-copy-statement">' +
            FOC.icon('link2', 'icon-small') + '<span>' + t('common.copy') + '</span></button>'
        )
      : '';

    // Step 4: E5.
    var e5Card = s.actualProduction
      ? FOC.ui.card(
          t('mobile.shipment.e5Title'),
          '<div class="badge-row">' + FOC.ui.itemBadge('E5', persona()) + '</div>' +
            (FOC.rules.item('E5').state === 'needed' || FOC.rules.item('E5').state === 'returned'
              ? '<button type="button" class="btn btn-primary btn-block" id="btn-upload-e5">' +
                FOC.icon('upload', 'icon-small') + '<span>' + t('item.E5.short') + '</span></button>'
              : '')
        )
      : '';

    var retention =
      FOC.ui.notice('info', t('legal.retentionExporter', {
        date: FOC.format.date(FOC.views.label.retentionDate(md().shipment.invoiceDate,
          md().legal.retentionExporterYears)),
        years: md().legal.retentionExporterYears
      })) +
      '<p class="muted">' + t('legal.retentionStorageNote') + '</p>';

    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.shipment.title', { id: ship.id })) +
        e4Card + preparedCard + e5Card +
        FOC.ui.card('', FOC.ui.notice('info', t('mobile.shipment.responsibility')) + retention),
      { back: '#/producer/tasks' }
    );

    var yesBtn = document.getElementById('btn-e4-yes');
    if (yesBtn) {
      yesBtn.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.confirmActualProduction(true),
            t('toast.actualProductionConfirmed'))) {
          FOC.router.rerender();
        }
      });
    }
    var noBtn = document.getElementById('btn-e4-no');
    if (noBtn) {
      noBtn.addEventListener('click', function () {
        FOC.ui.dialog({
          title: t('mobile.shipment.e4No'),
          message: t('mobile.shipment.e4NoNote'),
          hideCancel: true,
          confirmLabel: t('common.close')
        });
      });
    }
    var copyBtn = document.getElementById('btn-copy-statement');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        FOC.ui.copyText(md().legal.statementOnOrigin + '\n' + md().legal.statementSignatureLine);
      });
    }
    var e5Btn = document.getElementById('btn-upload-e5');
    if (e5Btn) {
      e5Btn.addEventListener('click', function () {
        FOC.router.navigate('#/producer/upload/E5/choose');
      });
    }
  }

  // ================================================ O-01 / O-02 the owner

  /**
   * The owner's approvals list. "Only you see this list" is not a
   * detail: the approval step exists so the owner can decide what
   * leaves the company, and a shared list would turn it into
   * supervision of a colleague.
   */
  function ownerApprovals() {
    var pending = FOC.rules.pendingApprovals();

    var body = pending.length
      ? '<p class="progress-text">' + t('mobile.approvals.count', { count: pending.length }) + '</p>' +
        '<ul class="task-list">' +
        pending
          .map(function (itemId) {
            var item = FOC.rules.item(itemId);
            return (
              '<li><article class="task-card">' +
              '<h3>' + t('item.' + itemId + '.title') + '</h3>' +
              '<p>' + esc(md().demoStyle.name) + '</p>' +
              '<p class="muted">' + t('mobile.approvals.submittedBy', {
                name: md().people[itemId === 'E2' ? 'rina' : 'dewi'].name,
                when: FOC.format.stamp(item.submittedAt, 'owner')
              }) + '</p>' +
              '<p class="muted">' + t('mobile.approvals.whoWillSee') + ': ' +
              t('visibility.' + item.visibility) + '</p>' +
              '<a class="btn btn-primary btn-block" href="#/owner/approval/' + itemId + '">' +
              t('common.open') + '</a>' +
              '</article></li>'
            );
          })
          .join('') +
        '</ul>'
      : FOC.ui.emptyState('circleCheck', t('mobile.tasks.emptyApprovals'));

    shell(
      'approvals',
      FOC.ui.pageTitle(t('mobile.approvals.title')) +
        '<h2>' + t('mobile.approvals.needed') + '</h2>' +
        body +
        FOC.ui.notice('info', FOC.icon('lock', 'icon-small') + ' ' + t('mobile.approvals.privateList'))
    );
  }

  function ownerApprovalDetail(params) {
    var itemId = params.itemId;
    var item = FOC.rules.item(itemId);
    if (!item || item.state !== 'awaitingApproval') {
      FOC.router.navigate('#/owner/approvals');
      return;
    }
    var doc = md().documentForItem(itemId);

    shell(
      'approvals',
      FOC.ui.pageTitle(t('item.' + itemId + '.title')) +
        FOC.ui.card(
          '',
          '<figure class="doc-figure doc-figure-small">' +
            '<button type="button" class="doc-zoom" id="btn-zoom-doc">' +
            '<img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-thumb-large" />' +
            '</button></figure>' +
            FOC.views.shared.fieldTable(itemId, { correctedBy: md().people.dewi.name }) +
            '<p class="muted">' + t('mobile.approvals.whoWillSee') + ': ' +
            t('visibility.' + item.visibility) + '</p>' +
            '<p class="muted">' + t('mobile.approvals.usedFor', {
              style: md().demoStyle.name,
              company: md().companies.musterlabel.name
            }) + '</p>' +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-primary btn-block" id="btn-approve">' +
            FOC.icon('circleCheck', 'icon-small') + '<span>' + t('mobile.approvals.approve') + '</span></button>' +
            '<button type="button" class="btn btn-secondary btn-block" id="btn-return">' +
            FOC.icon('cornerUpLeft', 'icon-small') + '<span>' + t('mobile.approvals.return') + '</span></button>' +
            '</div>'
        ),
      { back: '#/owner/approvals' }
    );

    document.getElementById('btn-zoom-doc').addEventListener('click', function () {
      FOC.views.shared.openDocumentDialog(itemId, 'owner');
    });

    document.getElementById('btn-approve').addEventListener('click', function () {
      var result = FOC.actions.decideApproval(itemId, 'approve', null, FOC.i18n.current);
      if (FOC.ui.showActionResult(result, t('toast.approved'))) {
        if (!FOC.rules.pendingApprovals().length) {
          FOC.ui.toast(t('mobile.approvals.doneTitle', { name: FOC.ui.greetingName('budi') }));
        }
        FOC.router.navigate('#/owner/approvals');
      }
    });

    // A return carries a comment, with polite suggestions ready to use.
    document.getElementById('btn-return').addEventListener('click', function () {
      FOC.ui.dialog({
        title: t('mobile.approvals.return'),
        bodyHtml:
          '<div class="field"><label for="return-comment">' + t('mobile.approvals.commentLabel') + '</label>' +
          '<textarea id="return-comment" rows="4" placeholder="' +
          esc(t('mobile.approvals.commentPlaceholder')) + '"></textarea></div>' +
          '<div class="chip-row">' +
          '<button type="button" class="chip" data-suggestion="checkDate">' +
          t('mobile.approvals.suggestion.checkDate') + '</button>' +
          '<button type="button" class="chip" data-suggestion="checkLot">' +
          t('mobile.approvals.suggestion.checkLot') + '</button>' +
          '</div>',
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
            return false;
          }
          var result = FOC.actions.decideApproval(itemId, 'return', comment, FOC.i18n.current);
          if (!FOC.ui.showActionResult(result, t('toast.returned'))) {
            return false;
          }
          FOC.router.navigate('#/owner/approvals');
          return true;
        }
      });
    });
  }

  /** O-03: the company's task list, read-only. The owner watches, does not act. */
  function ownerTasks() {
    var tasks = producerTaskList();
    var body = tasks.length
      ? '<ul class="task-list">' +
        tasks
          .map(function (task) {
            return (
              '<li><article class="task-card">' +
              '<h3>' + esc(task.title) + '</h3><p>' + esc(task.body) + '</p>' +
              (task.dueAt ? '<p class="task-due">' + t('time.due', {
                when: FOC.format.timePair(task.dueAt, 'owner')
              }) + '</p>' : '') +
              '</article></li>'
            );
          })
          .join('') +
        '</ul>'
      : FOC.ui.emptyState('circleCheck', t('mobile.tasks.emptyNext'));

    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.companyTasks.title')) +
        '<p class="muted">' + t('mobile.companyTasks.note') + '</p>' +
        body
    );
  }

  // ================================================== M-01..M-03 the mill

  /**
   * The mill never sees the rule result or anything of the label's: it
   * has one job, the knitting record, and the brief keeps its view that
   * narrow on purpose.
   */
  function millTasks() {
    var item = FOC.rules.item('E2');
    var request = demo().millRequest;

    var body;
    if (!request || item.state === 'needed') {
      body = FOC.ui.emptyState('circleCheck', t('mobile.tasks.emptyNext'));
    } else if (item.state === 'complete' || item.state === 'awaitingApproval') {
      body =
        FOC.ui.card(
          '',
          '<div class="badge-row">' + FOC.ui.itemBadge('E2', 'mill') + '</div>' +
            '<p>' + t('mobile.mill.doneBody', { company: md().companies.contohgarmen.name }) + '</p>' +
            (FOC.rules.canWithdraw('E2', 'mill')
              ? '<button type="button" class="btn btn-secondary btn-block" id="btn-withdraw-e2">' +
                FOC.icon('cornerUpLeft', 'icon-small') + '<span>' + t('doc.withdraw') + '</span></button>' +
                '<p class="muted">' + t('doc.withdrawHint') + '</p>'
              : '')
        );
    } else {
      body =
        '<h2 class="next-step-heading">' + t('mobile.tasks.nextStep') + '</h2>' +
        '<article class="task-card task-card-primary">' +
        '<h3>' + t('mobile.tasks.millCard', {
          name: md().people.dewi.name,
          company: md().companies.contohgarmen.name
        }) + '</h3>' +
        '<p>' + t('mobile.tasks.millCardBody', { lot: 'RJ-2028-0906' }) + '</p>' +
        '<p class="task-due">' + t('time.due', {
          when: FOC.format.timePair(request.dueAt, 'mill')
        }) + '</p>' +
        FOC.ui.millRequestMessageBlock(request.message) +
        '<button type="button" class="btn btn-primary btn-block" id="btn-mill-upload">' +
        FOC.icon('upload', 'icon-small') + '<span>' + t('item.E2.short') + '</span></button>' +
        '</article>';
    }

    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.tasks.title')) +
        (request ? FOC.ui.card(t('mobile.request.requester'), FOC.ui.personCard('dewi')) : '') +
        body
    );

    var uploadBtn = document.getElementById('btn-mill-upload');
    if (uploadBtn) {
      uploadBtn.addEventListener('click', function () {
        FOC.router.navigate('#/mill/upload/E2/choose');
      });
    }
    var withdrawBtn = document.getElementById('btn-withdraw-e2');
    if (withdrawBtn) {
      withdrawBtn.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.withdrawDocument('E2', 'mill'), t('toast.withdrawn'))) {
          FOC.router.navigate('#/mill/upload/E2/confirm');
        }
      });
    }
  }

  function millDone() {
    shell(
      'tasks',
      FOC.ui.pageTitle(t('mobile.mill.doneTitle', { name: FOC.ui.greetingName('rina') })) +
        FOC.ui.card(
          '',
          '<p>' + t('mobile.mill.doneBody', { company: md().companies.contohgarmen.name }) + '</p>' +
            '<div class="badge-row">' + FOC.ui.itemBadge('E2', 'mill') + '</div>' +
            '<a class="btn btn-primary btn-block" href="#/mill/tasks">' +
            t('mobile.submitted.backToTasks') + '</a>' +
            FOC.ui.feedbackLink()
        )
    );
  }

  // ------------------------------------------------------------- routes

  function registerRoutes() {
    FOC.router.register('#/producer/tasks', producerTasks);
    FOC.router.register('#/producer/request/:styleId', producerRequest);
    FOC.router.register('#/producer/production/:styleId', producerProduction);
    FOC.router.register('#/producer/upload/:itemId/:step', uploadFlow);
    FOC.router.register('#/producer/submitted/:itemId', producerSubmitted);
    FOC.router.register('#/producer/mill-request/:styleId', producerMillRequest);
    FOC.router.register('#/producer/styles', producerStyles);
    FOC.router.register('#/producer/styles/:styleId', producerStyleDetail);
    FOC.router.register('#/producer/shipment/:shipmentId', producerShipment);

    FOC.router.register('#/owner/approvals', ownerApprovals);
    FOC.router.register('#/owner/approval/:itemId', ownerApprovalDetail);
    FOC.router.register('#/owner/tasks', ownerTasks);

    FOC.router.register('#/mill/tasks', millTasks);
    FOC.router.register('#/mill/upload/:itemId/:step', uploadFlow);
    FOC.router.register('#/mill/done', millDone);
  }

  return { registerRoutes: registerRoutes };
})();
