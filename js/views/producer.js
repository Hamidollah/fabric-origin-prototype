/*
 * js/views/producer.js
 *
 * Screens shared by the producer's merchandiser, the owner and the
 * fabric mill (P1-P7, O1, spec section 6). All three roles use the same
 * phone-first views with a bottom navigation; what differs is which
 * nav items show and which evidence items belong to that role's
 * company (FOC.mockData.companyIdForRole).
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.producer = (function () {
  // ---------- Bottom navigation (shared chrome for every phone screen) ----------

  function navItemsForRole(role) {
    var first =
      role === 'owner'
        ? { key: 'approvals', route: '#/app/approvals', icon: 'circleCheck', labelKey: 'nav.approvals' }
        : { key: 'tasks', route: '#/app/tasks', icon: 'listChecks', labelKey: 'nav.tasks' };
    return [
      first,
      { key: 'styles', route: '#/app/styles', icon: 'shirt', labelKey: 'nav.styles' },
      { key: 'learn', route: '#/learn', icon: 'bookOpen', labelKey: 'nav.learn' },
      { key: 'circles', route: '#/circles', icon: 'messageCircle', labelKey: 'nav.circles' },
      { key: 'profile', route: '#/app/profile', icon: 'user', labelKey: 'nav.profile' }
    ];
  }

  function renderBottomNav(activeKey) {
    document.getElementById('app-sidebar').innerHTML = '';
    var el = document.getElementById('app-bottomnav');
    var role = FOC.state.get('currentRole');
    var items = navItemsForRole(role);

    el.innerHTML = items
      .map(function (item) {
        var current = item.key === activeKey ? ' aria-current="page"' : '';
        return (
          '<a class="bottomnav-link" href="' + item.route + '"' + current + '>' +
          FOC.icon(item.icon) +
          '<span>' + t(item.labelKey) + '</span></a>'
        );
      })
      .join('');

    // #app-main's bottom padding and .sticky-action's offset both key off
    // this, so content and the sticky primary button never hide behind
    // the fixed nav bar.
    document.documentElement.style.setProperty('--bottomnav-height', el.getBoundingClientRect().height + 'px');
  }

  // ---------- Shared helpers ----------

  function getStyle(id) {
    var styles = FOC.state.get('styles') || [];
    return styles.filter(function (s) {
      return s.id === id;
    })[0];
  }

  function saveStyle(updated) {
    var styles = (FOC.state.get('styles') || []).map(function (s) {
      return s.id === updated.id ? updated : s;
    });
    FOC.state.set('styles', styles);
  }

  function parseRequestId(id) {
    var parts = id.split(':');
    return { styleId: parts[0], itemId: parts[1] };
  }

  function findItem(style, itemId) {
    return style.evidence.filter(function (e) {
      return e.id === itemId;
    })[0];
  }

  function companyName(companyId) {
    if (companyId === 'company-mill') {
      return FOC.mockData.companies.mill.displayNameToLabel + ' (' + t('company.identityConfidential') + ')';
    }
    var all = Object.keys(FOC.mockData.companies).map(function (k) {
      return FOC.mockData.companies[k];
    });
    var match = all.filter(function (c) {
      return c.id === companyId;
    })[0];
    return match ? match.name : companyId;
  }

  function ruleResultBadge(kind) {
    var map = { meets: 'complete', unclear: 'unclear', fail: 'fail' };
    var textKey = { meets: 'rule.result.meets', unclear: 'rule.result.unclear', fail: 'rule.result.fail' };
    return FOC.ui.badge(map[kind], t(textKey[kind]));
  }

  function docStatusBadge(docStatus) {
    if (docStatus.complete) {
      return FOC.ui.badge('complete', t('docStatus.complete'));
    }
    return FOC.ui.badge('needed', t('docStatus.partial', { confirmed: docStatus.confirmed, total: docStatus.total }));
  }

  function formatDate(isoDateStr) {
    if (!isoDateStr) {
      return '';
    }
    return FOC.i18n.format.date(new Date(isoDateStr + 'T00:00:00'));
  }

  /** Every item this role's company is responsible for, across all styles. */
  function myItems(role) {
    var companyId = FOC.mockData.companyIdForRole(role);
    var styles = FOC.state.get('styles') || [];
    var result = [];
    styles.forEach(function (style) {
      style.evidence.forEach(function (item) {
        if (item.responsibleCompanyId === companyId) {
          result.push({ style: style, item: item });
        }
      });
    });
    return result;
  }

  function itemStatusBadge(item) {
    if (item.status === 'confirmed') {
      return FOC.ui.badge('complete', t('docStatus.itemComplete'));
    }
    if (item.status === 'uploaded') {
      return FOC.ui.badge('waiting', t('request.waitingApproval'));
    }
    if (item.status === 'returned') {
      return FOC.ui.badge('returned', t('request.returnedBadge'));
    }
    return FOC.ui.badge('needed', t('docStatus.itemNeeded'));
  }

  // ---------- P1 My tasks ----------

  function renderTasks() {
    renderBottomNav('tasks');
    var role = FOC.state.get('currentRole');
    var main = document.getElementById('app-main');
    var items = myItems(role);

    var actionable = items
      .filter(function (x) {
        return x.item.status === 'needed' || x.item.status === 'returned';
      })
      .sort(function (a, b) {
        var da = a.item.dueDate || '9999';
        var db = b.item.dueDate || '9999';
        return da < db ? -1 : da > db ? 1 : 0;
      });

    var next = actionable[0];

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('tasks.title') + '</h1>' +
      (next ? renderNextStepCard(next) : FOC.ui.emptyState('listChecks', t('tasks.empty'))) +
      '<details class="full-checklist">' +
      '<summary>' + t('tasks.showFullChecklist') + '</summary>' +
      '<ul class="plain-list task-list">' +
      items
        .map(function (x) {
          return (
            '<li>' +
            '<button type="button" class="task-row" data-request-id="' + x.style.id + ':' + x.item.id + '">' +
            '<span>' +
            '<strong>' + x.style.id + '</strong> · ' + t('evidence.' + x.item.type) +
            '</span>' +
            itemStatusBadge(x.item) +
            '</button>' +
            '</li>'
          );
        })
        .join('') +
      '</ul>' +
      '</details>' +
      '</section>';

    var card = document.getElementById('btn-next-step');
    if (card) {
      card.addEventListener('click', function () {
        FOC.router.navigate('#/app/request/' + next.style.id + ':' + next.item.id);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-request-id]'), function (el) {
      el.addEventListener('click', function () {
        FOC.router.navigate('#/app/request/' + el.getAttribute('data-request-id'));
      });
    });
  }

  function renderNextStepCard(next) {
    var item = next.item;
    var statusNote = item.status === 'returned' ? '<p class="field-hint">' + t('request.returnedBadge') + '</p>' : '';
    return (
      '<button type="button" class="next-step-card" id="btn-next-step">' +
      '<div class="field-hint">' + t('tasks.nextStep') + '</div>' +
      '<h2>' + next.style.id + ' · ' + t('evidence.' + item.type) + '</h2>' +
      '<p>' + t('request.why.' + item.type) + '</p>' +
      statusNote +
      '<span class="btn btn-primary">' + t('tasks.viewDetails') + '</span>' +
      '</button>'
    );
  }

  // ---------- P2 / P6 / returned: request detail (status-aware) ----------

  function renderRequestDetail(params) {
    renderBottomNav('tasks');
    var main = document.getElementById('app-main');
    var ids = parseRequestId(params.id);
    var style = getStyle(ids.styleId);
    var item = style && findItem(style, ids.itemId);

    if (!style || !item) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('circleX', t('request.notFound')) + '</section>';
      return;
    }

    var body;
    if (item.status === 'returned') {
      body = renderReturnedBody(style, item);
    } else if (item.status === 'needed') {
      body = renderNeededBody(style, item);
    } else {
      body = renderDoneBody(style, item);
    }

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('evidence.' + item.type) + '</h1>' +
      '<p class="field-hint">' + style.id + ' · ' + style.name + '</p>' +
      body +
      '</section>';

    wireRequestDetailEvents(style, item);
  }

  function renderNeededBody(style, item) {
    if (!item.dueDate) {
      return '<div class="panel">' + FOC.ui.emptyState('clock', t('request.notRequestedYet')) + '</div>';
    }

    var translated = FOC.i18n.tIn('id', 'requestEvidence.messageTemplate', { producer: FOC.mockData.companies.producer.name });
    var original = item.requestMessageOriginal || translated;
    var originalLangName = t('lang.' + (item.requestMessageLang || 'en'));

    return (
      '<div class="panel">' +
      '<p>' + t('request.why.' + item.type) + '</p>' +
      '<p><a href="#/learn/card/knitted">' + t('request.learnLink') + '</a></p>' +
      '<p class="field-hint">' + t('request.dueDate') + '</p>' +
      '<p>' + FOC.i18n.format.dualDeadline(item.dueDate, 'jakarta') + '</p>' +
      '<div class="translation-block">' +
      '<p class="field-hint">' + t('request.machineTranslation') + '</p>' +
      '<p>' + translated + '</p>' +
      '<details>' +
      '<summary>' + t('request.original', { lang: originalLangName }) + '</summary>' +
      '<p>' + original + '</p>' +
      '</details>' +
      '</div>' +
      '</div>' +
      '<div class="sticky-action">' +
      '<button type="button" class="btn btn-primary btn-block" id="btn-start-upload">' + t('request.start') + '</button>' +
      '</div>'
    );
  }

  function renderReturnedBody(style, item) {
    return (
      '<div class="panel">' +
      '<p class="legal-note">' + FOC.icon('messageSquare', 'icon-small') + ' ' + t('request.returnedComment') + '</p>' +
      '<p>' + (item.returnComment || '') + '</p>' +
      '</div>' +
      '<div class="sticky-action">' +
      '<button type="button" class="btn btn-primary btn-block" id="btn-start-upload">' + t('request.uploadNewVersion') + '</button>' +
      '</div>'
    );
  }

  function renderDoneBody(style, item) {
    var statusText = item.status === 'uploaded' ? t('request.waitingApproval') : t('request.shared');
    var kind = item.status === 'uploaded' ? 'waiting' : 'complete';
    return (
      '<div class="panel">' +
      FOC.ui.badge(kind, statusText) +
      '<p class="field-hint">' + t('request.fileLabel') + ': ' + (item.fileName || '') + '</p>' +
      '<p class="field-hint">' + t('request.submittedSummary', { date: formatDate(item.uploadedDate) }) + '</p>' +
      '</div>' +
      FOC.ui.feedbackLink()
    );
  }

  function wireRequestDetailEvents(style, item) {
    var btn = document.getElementById('btn-start-upload');
    if (btn) {
      btn.addEventListener('click', function () {
        FOC.router.navigate('#/app/request/' + style.id + ':' + item.id + '/upload');
      });
    }
  }

  // ---------- P3 Upload ----------

  var uploadTimerId = null;

  function renderUpload(params) {
    renderBottomNav('tasks');
    var main = document.getElementById('app-main');
    var ids = parseRequestId(params.id);
    var style = getStyle(ids.styleId);
    var item = style && findItem(style, ids.itemId);

    if (!style || !item) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('circleX', t('request.notFound')) + '</section>';
      return;
    }

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('upload.title') + '</h1>' +
      '<p class="field-hint">' + style.id + ' · ' + t('evidence.' + item.type) + '</p>' +
      '<p class="notice notice-info">' + FOC.icon('lock', 'icon-small') + ' ' + t('upload.deviceNote') + '</p>' +
      '<div id="upload-choices" class="upload-choices">' +
      '<button type="button" class="btn btn-secondary btn-block" id="btn-take-photo">' +
      FOC.icon('camera', 'icon-small') + '<span>' + t('upload.takePhoto') + '</span></button>' +
      '<button type="button" class="btn btn-secondary btn-block" id="btn-choose-file">' +
      FOC.icon('file', 'icon-small') + '<span>' + t('upload.chooseFile') + '</span></button>' +
      '<button type="button" class="btn btn-secondary btn-block" id="btn-use-sample">' +
      FOC.icon('fileText', 'icon-small') + '<span>' + t('upload.useSample') + '</span></button>' +
      '</div>' +
      '<input type="file" id="file-input-photo" accept="image/*" capture="environment" hidden />' +
      '<input type="file" id="file-input-choose" accept="image/*,application/pdf" hidden />' +
      '<div id="upload-progress-area" class="upload-progress-area" hidden>' +
      '<p id="upload-status-text">' + t('upload.progress') + '</p>' +
      '<div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>' +
      '</div>' +
      '</section>';

    wireUploadEvents(style, item);
  }

  function wireUploadEvents(style, item) {
    var photoInput = document.getElementById('file-input-photo');
    var chooseInput = document.getElementById('file-input-choose');

    document.getElementById('btn-take-photo').addEventListener('click', function () {
      photoInput.click();
    });
    document.getElementById('btn-choose-file').addEventListener('click', function () {
      chooseInput.click();
    });
    photoInput.addEventListener('change', function () {
      if (photoInput.files[0]) {
        startUploadSimulation(style, item, photoInput.files[0].name, false);
      }
    });
    chooseInput.addEventListener('change', function () {
      if (chooseInput.files[0]) {
        startUploadSimulation(style, item, chooseInput.files[0].name, false);
      }
    });
    document.getElementById('btn-use-sample').addEventListener('click', function () {
      startUploadSimulation(style, item, sampleFileNameFor(item.type), true);
    });
  }

  function sampleFileNameFor(type) {
    var names = {
      productionRecord: 'production-record-sample.svg',
      fabricInvoice: 'fabric-invoice-sample.svg',
      millStatement: 'mill-statement-sample.svg'
    };
    return names[type] || 'sample.svg';
  }

  function startUploadSimulation(style, item, fileName, sampleUsed) {
    document.getElementById('upload-choices').hidden = true;
    var progressArea = document.getElementById('upload-progress-area');
    var fill = document.getElementById('progress-fill');
    var statusText = document.getElementById('upload-status-text');
    progressArea.hidden = false;

    var percent = 0;
    var paused = false;

    function handleOffline() {
      paused = true;
      statusText.textContent = t('upload.offline');
    }
    function handleOnline() {
      paused = false;
      statusText.textContent = t('upload.progress');
    }
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    uploadTimerId = window.setInterval(function () {
      if (paused || !navigator.onLine) {
        if (!paused) {
          handleOffline();
        }
        return;
      }
      percent += 10;
      fill.style.width = Math.min(percent, 100) + '%';
      if (percent >= 100) {
        window.clearInterval(uploadTimerId);
        window.removeEventListener('offline', handleOffline);
        window.removeEventListener('online', handleOnline);

        var updated = JSON.parse(JSON.stringify(style));
        var updatedItem = findItem(updated, item.id);
        updatedItem.fileName = fileName;
        updatedItem.sampleUsed = sampleUsed;
        updatedItem.aiFields = FOC.mockData.aiFieldsTemplate(item.type);
        saveStyle(updated);

        FOC.router.navigate('#/app/request/' + style.id + ':' + item.id + '/check');
      }
    }, 150);
  }

  // ---------- P4 Check fields ----------

  function renderCheckFields(params) {
    renderBottomNav('tasks');
    var main = document.getElementById('app-main');
    var ids = parseRequestId(params.id);
    var style = getStyle(ids.styleId);
    var item = style && findItem(style, ids.itemId);

    if (!style || !item || !item.aiFields) {
      FOC.router.navigate('#/app/request/' + ids.styleId + ':' + ids.itemId + '/upload');
      return;
    }

    var previewSrc = 'assets/' + sampleFileNameFor(item.type);

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('checkFields.title') + '</h1>' +
      '<p class="field-hint">' + style.id + ' · ' + t('evidence.' + item.type) + '</p>' +
      '<button type="button" class="doc-preview-thumb" id="btn-enlarge-preview">' +
      '<img src="' + previewSrc + '" alt="' + t('evidence.' + item.type) + '" />' +
      '<span>' + t('checkFields.tapToEnlarge') + '</span>' +
      '</button>' +
      '<form id="check-fields-form">' +
      item.aiFields
        .map(function (f, index) {
          var lowClass = f.confidence === 'low' ? ' field-low-confidence' : '';
          var pleaseCheck = f.confidence === 'low' ? '<span class="badge badge-needed">' + FOC.icon('alertTriangle', 'icon-small') + '<span>' + t('checkFields.pleaseCheck') + '</span></span>' : '';
          return (
            '<div class="field' + lowClass + '">' +
            '<label for="ai-field-' + index + '">' + t(f.labelKey) + ' <span class="badge badge-unclear">' + FOC.icon('sparkles', 'icon-small') + '<span>' + t('checkFields.aiUnconfirmed') + '</span></span> ' + pleaseCheck + '</label>' +
            '<input type="text" id="ai-field-' + index + '" data-key="' + f.key + '" value="' + f.value + '" />' +
            '</div>'
          );
        })
        .join('') +
      '<div class="field">' +
      '<label class="checkbox-label">' +
      '<input type="checkbox" id="confirm-compared-checkbox" />' +
      '<span>' + t('checkFields.confirmCheckbox') + '</span>' +
      '</label>' +
      '</div>' +
      '<div class="sticky-action">' +
      '<button type="submit" class="btn btn-primary btn-block" id="btn-confirm-fields" disabled>' + t('checkFields.confirmButton') + '</button>' +
      '</div>' +
      '</form>' +
      '</section>';

    wireCheckFieldsEvents(style, item, previewSrc);
  }

  function wireCheckFieldsEvents(style, item, previewSrc) {
    var checkbox = document.getElementById('confirm-compared-checkbox');
    var submitBtn = document.getElementById('btn-confirm-fields');
    checkbox.addEventListener('change', function () {
      submitBtn.disabled = !checkbox.checked;
    });

    document.getElementById('btn-enlarge-preview').addEventListener('click', function () {
      FOC.ui.confirmDialog({
        title: t('evidence.' + item.type),
        message: '<img src="' + previewSrc + '" alt="" style="width:100%;height:auto;" />',
        confirmLabel: t('common.close'),
        hideCancel: true,
        onConfirm: function () {}
      });
    });

    document.getElementById('check-fields-form').addEventListener('submit', function (evt) {
      evt.preventDefault();
      if (!checkbox.checked) {
        return;
      }

      var updated = JSON.parse(JSON.stringify(style));
      var updatedItem = findItem(updated, item.id);
      var corrections = [];

      Array.prototype.forEach.call(document.querySelectorAll('[data-key]'), function (input) {
        var key = input.getAttribute('data-key');
        var field = updatedItem.aiFields.filter(function (f) {
          return f.key === key;
        })[0];
        if (field && field.value !== input.value) {
          corrections.push({ labelKey: field.labelKey, from: field.value, to: input.value });
          field.value = input.value;
        }
      });

      var actorId = FOC.state.get('currentRole') === 'mill' ? 'person-mill-staff' : 'person-merchandiser';
      corrections.forEach(function (c) {
        updated.history.push({
          dateIso: new Date().toISOString().slice(0, 10),
          actorPersonId: actorId,
          eventKey: 'fieldCorrected',
          detailText: t('history.fieldCorrectedDetail', { field: t(c.labelKey), from: c.from, to: c.to })
        });
      });

      saveStyle(updated);
      FOC.router.navigate('#/app/request/' + style.id + ':' + item.id + '/visibility');
    });
  }

  // ---------- P5 Who may see this document ----------

  function renderVisibility(params) {
    renderBottomNav('tasks');
    var main = document.getElementById('app-main');
    var ids = parseRequestId(params.id);
    var style = getStyle(ids.styleId);
    var item = style && findItem(style, ids.itemId);

    if (!style || !item) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('circleX', t('request.notFound')) + '</section>';
      return;
    }

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('visibility.title') + '</h1>' +
      '<form id="visibility-form">' +
      '<div class="field">' +
      '<label class="radio-label">' +
      '<input type="radio" name="visibility" value="producerExporterOnly"' +
      (item.visibility === 'producerExporterOnly' ? ' checked' : '') + ' />' +
      '<span>' + t('visibility.producerExporterOnly') + '</span>' +
      '</label>' +
      '<label class="radio-label">' +
      '<input type="radio" name="visibility" value="labelAndBroker"' +
      (item.visibility === 'labelAndBroker' ? ' checked' : '') + ' />' +
      '<span>' + t('visibility.labelAndBroker') + '</span>' +
      '</label>' +
      '</div>' +
      '<p class="field-hint">' + t('visibility.customsNote') + '</p>' +
      '<div class="sticky-action">' +
      '<button type="submit" class="btn btn-primary btn-block">' + t('visibility.submit') + '</button>' +
      '</div>' +
      '</form>' +
      '</section>';

    document.getElementById('visibility-form').addEventListener('submit', function (evt) {
      evt.preventDefault();
      var choice = document.querySelector('input[name="visibility"]:checked').value;

      var updated = JSON.parse(JSON.stringify(style));
      var updatedItem = findItem(updated, item.id);
      updatedItem.visibility = choice;
      updatedItem.uploadedDate = new Date().toISOString().slice(0, 10);

      var companyKey = updatedItem.responsibleCompanyId === 'company-mill' ? 'mill' : 'producer';
      var ownerApprovalRequired = FOC.state.get('companyProfiles.' + companyKey + '.ownerApprovalRequired');
      var actorId = FOC.state.get('currentRole') === 'mill' ? 'person-mill-staff' : 'person-merchandiser';

      if (ownerApprovalRequired) {
        updatedItem.status = 'uploaded';
      } else {
        updatedItem.status = 'confirmed';
        updatedItem.confirmedDate = updatedItem.uploadedDate;
      }
      updatedItem.returnComment = null;

      updated.history.push({ dateIso: updatedItem.uploadedDate, actorPersonId: actorId, eventKey: 'evidenceUploaded' });
      saveStyle(updated);

      FOC.ui.toast(ownerApprovalRequired ? t('request.waitingApproval') : t('request.shared'));
      FOC.router.navigate('#/app/request/' + style.id + ':' + item.id);
    });
  }

  // ---------- O1 Approvals (owner) ----------

  function renderApprovals() {
    renderBottomNav('approvals');
    var main = document.getElementById('app-main');
    var styles = FOC.state.get('styles') || [];
    var pending = [];
    styles.forEach(function (style) {
      style.evidence.forEach(function (item) {
        if (item.status === 'uploaded' && item.responsibleCompanyId === 'company-producer') {
          pending.push({ style: style, item: item });
        }
      });
    });

    if (pending.length === 0) {
      main.innerHTML =
        '<section class="phone-screen"><h1>' + t('approvals.title') + '</h1>' +
        FOC.ui.emptyState('circleCheck', t('approvals.empty')) +
        FOC.ui.feedbackLink() +
        '</section>';
      return;
    }

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('approvals.title') + '</h1>' +
      '<ul class="plain-list">' +
      pending
        .map(function (x) {
          return (
            '<li>' +
            '<button type="button" class="task-row" data-request-id="' + x.style.id + ':' + x.item.id + '">' +
            '<span><strong>' + x.style.id + '</strong> · ' + t('evidence.' + x.item.type) + '</span>' +
            FOC.ui.badge('waiting', t('request.waitingApproval')) +
            '</button>' +
            '</li>'
          );
        })
        .join('') +
      '</ul>' +
      FOC.ui.feedbackLink() +
      '</section>';

    Array.prototype.forEach.call(document.querySelectorAll('[data-request-id]'), function (el) {
      el.addEventListener('click', function () {
        FOC.router.navigate('#/app/approvals/' + el.getAttribute('data-request-id'));
      });
    });
  }

  function renderApprovalDetail(params) {
    renderBottomNav('approvals');
    var main = document.getElementById('app-main');
    var ids = parseRequestId(params.id);
    var style = getStyle(ids.styleId);
    var item = style && findItem(style, ids.itemId);

    if (!style || !item) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('circleX', t('request.notFound')) + '</section>';
      return;
    }

    var fieldsHtml = (item.aiFields || [])
      .map(function (f) {
        return '<li>' + t(f.labelKey) + ': ' + f.value + '</li>';
      })
      .join('');
    var visibilityText = item.visibility === 'labelAndBroker' ? t('visibility.labelAndBroker') : t('visibility.producerExporterOnly');

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('evidence.' + item.type) + '</h1>' +
      '<p class="field-hint">' + style.id + ' · ' + style.name + '</p>' +
      '<div class="panel">' +
      '<p class="field-hint">' + t('approvals.summary') + '</p>' +
      '<ul class="plain-list">' + fieldsHtml + '</ul>' +
      '<p class="field-hint">' + FOC.icon('eye', 'icon-small') + ' ' + visibilityText + '</p>' +
      '<p class="field-hint">' + t('approvals.uploadedBy') + ': ' + FOC.mockData.people.merchandiser.name + '</p>' +
      '</div>' +
      '<div class="form-actions sticky-action">' +
      '<button type="button" class="btn btn-secondary" id="btn-return-comment">' + t('approvals.returnComment') + '</button>' +
      '<button type="button" class="btn btn-primary" id="btn-approve-share">' + t('approvals.approveShare') + '</button>' +
      '</div>' +
      '</section>';

    wireApprovalDetailEvents(style, item);
  }

  function wireApprovalDetailEvents(style, item) {
    document.getElementById('btn-approve-share').addEventListener('click', function () {
      var updated = JSON.parse(JSON.stringify(style));
      var updatedItem = findItem(updated, item.id);
      var previous = JSON.parse(JSON.stringify(style));
      var todayIso = new Date().toISOString().slice(0, 10);
      updatedItem.status = 'confirmed';
      updatedItem.confirmedDate = todayIso;
      updated.history.push({ dateIso: todayIso, actorPersonId: 'person-owner', eventKey: 'approved' });
      saveStyle(updated);

      FOC.ui.toast(t('approvals.approvedToast'), {
        onUndo: function () {
          saveStyle(previous);
          FOC.router.navigate('#/app/approvals');
        }
      });
      FOC.router.navigate('#/app/approvals');
    });

    document.getElementById('btn-return-comment').addEventListener('click', function () {
      openReturnCommentDialog(style, item);
    });
  }

  var returnChipKeys = ['approvals.chip1', 'approvals.chip2', 'approvals.chip3'];

  function openReturnCommentDialog(style, item) {
    var chips = returnChipKeys
      .map(function (key, i) {
        return '<button type="button" class="chip" data-chip="' + i + '">' + t(key) + '</button>';
      })
      .join('');

    FOC.ui.confirmDialog({
      title: t('approvals.returnDialogTitle'),
      message:
        '<div class="chip-row">' + chips + '</div>' +
        '<div class="field"><label for="return-comment-text" class="visually-hidden">' + t('approvals.returnDialogTitle') + '</label>' +
          '<textarea id="return-comment-text" rows="4" placeholder="' + t('approvals.returnPlaceholder') + '"></textarea></div>',
      confirmLabel: t('approvals.returnSend'),
      onConfirm: function () {
        var text = document.getElementById('return-comment-text').value.trim();
        if (!text) {
          return false;
        }
        var updated = JSON.parse(JSON.stringify(style));
        var updatedItem = findItem(updated, item.id);
        var todayIso = new Date().toISOString().slice(0, 10);
        updatedItem.status = 'returned';
        updatedItem.returnComment = text;
        updated.history.push({ dateIso: todayIso, actorPersonId: 'person-owner', eventKey: 'returned' });
        saveStyle(updated);
        FOC.ui.toast(t('approvals.returnedToast'));
        FOC.router.navigate('#/app/approvals');
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (btn) {
      btn.addEventListener('click', function () {
        var key = returnChipKeys[Number(btn.getAttribute('data-chip'))];
        document.getElementById('return-comment-text').value = t(key);
      });
    });
  }

  // ---------- Styles list (read-only, all phone roles) ----------

  function renderStylesList() {
    renderBottomNav('styles');
    var main = document.getElementById('app-main');
    var styles = FOC.state.get('styles') || [];

    if (styles.length === 0) {
      main.innerHTML = '<section class="phone-screen"><h1>' + t('nav.styles') + '</h1>' + FOC.ui.emptyState('shirt', t('dashboard.empty')) + '</section>';
      return;
    }

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('nav.styles') + '</h1>' +
      '<div class="card-list">' +
      styles
        .map(function (style) {
          var rule = FOC.mockData.computeRuleResult(style);
          var docStatus = FOC.mockData.computeDocumentStatus(style);
          return (
            '<button type="button" class="data-card" data-style-id="' + style.id + '">' +
            '<div class="data-card-title"><strong>' + style.id + '</strong> ' + style.name + '</div>' +
            '<div class="data-card-badges">' + ruleResultBadge(rule.kind) + docStatusBadge(docStatus) + '</div>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</section>';

    Array.prototype.forEach.call(document.querySelectorAll('[data-style-id]'), function (el) {
      el.addEventListener('click', function () {
        FOC.router.navigate('#/app/styles/' + el.getAttribute('data-style-id'));
      });
    });
  }

  function renderStyleDetail(params) {
    renderBottomNav('styles');
    var main = document.getElementById('app-main');
    var style = getStyle(params.id);

    if (!style) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('circleX', t('styleFile.notFound')) + '</section>';
      return;
    }

    var rule = FOC.mockData.computeRuleResult(style);
    var docStatus = FOC.mockData.computeDocumentStatus(style);

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + style.id + ' · ' + style.name + '</h1>' +
      '<div class="panel">' +
      '<h2>' + t('styleFile.ruleSelfCheck') + '</h2>' +
      ruleResultBadge(rule.kind) +
      '<p>' + t(rule.reasonKey, rule.reasonVars) + '</p>' +
      '<p class="legal-note">' + FOC.icon('info', 'icon-small') + ' ' + t('rule.selfCheckNote') + '</p>' +
      '</div>' +
      '<div class="panel">' +
      '<div class="screen-header"><h2>' + t('styleFile.evidenceChecklist') + '</h2>' + docStatusBadge(docStatus) + '</div>' +
      '<ul class="evidence-list">' +
      style.evidence
        .map(function (item) {
          return (
            '<li class="evidence-row">' +
            '<span>' + t('evidence.' + item.type) + '<br /><span class="field-hint">' + companyName(item.responsibleCompanyId) + '</span></span>' +
            itemStatusBadge(item) +
            '</li>'
          );
        })
        .join('') +
      '</ul>' +
      '</div>' +
      '</section>';
  }

  // ---------- P7 Profile ----------

  function renderProfile() {
    renderBottomNav('profile');
    var main = document.getElementById('app-main');
    var role = FOC.state.get('currentRole');
    var isMill = role === 'mill';
    var companyKey = isMill ? 'mill' : 'producer';
    var company = isMill ? FOC.mockData.companies.mill : FOC.mockData.companies.producer;
    var companyDisplayName = isMill ? company.displayNameToLabel : company.name;
    var team = Object.keys(FOC.mockData.people)
      .map(function (k) {
        return FOC.mockData.people[k];
      })
      .filter(function (p) {
        return p.companyId === (isMill ? 'company-mill' : 'company-producer');
      });
    var ownerApprovalRequired = FOC.state.get('companyProfiles.' + companyKey + '.ownerApprovalRequired');

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('nav.profile') + '</h1>' +
      '<div class="panel">' +
      '<h2>' + companyDisplayName + '</h2>' +
      '<p class="verification-badge">' + FOC.icon('shieldCheck', 'icon-small') + ' ' + t('profile.nibChecked', { nib: isMill ? '—' : company.nib }) + '</p>' +
      '</div>' +
      '<div class="panel">' +
      '<h2>' + t('company.team') + '</h2>' +
      '<ul class="plain-list">' +
      team.map(function (p) { return '<li>' + p.name + ' — ' + t('role.' + (role === 'owner' ? 'owner' : role === 'mill' ? 'mill' : 'producer')) + '</li>'; }).join('') +
      '</ul>' +
      '</div>' +
      '<div class="panel">' +
      '<label class="checkbox-label">' +
      '<input type="checkbox" id="owner-approval-switch"' + (ownerApprovalRequired ? ' checked' : '') + ' />' +
      '<span>' + t('profile.ownerApprovalSwitch') + '</span>' +
      '</label>' +
      '</div>' +
      '<div class="panel">' +
      '<label for="profile-language">' + t('profile.language') + '</label>' +
      '<select id="profile-language">' +
      FOC.i18n.supported.map(function (code) { return '<option value="' + code + '"' + (code === FOC.i18n.current ? ' selected' : '') + '>' + t('lang.' + code) + '</option>'; }).join('') +
      '</select>' +
      '</div>' +
      '</section>';

    document.getElementById('owner-approval-switch').addEventListener('change', function (evt) {
      FOC.state.set('companyProfiles.' + companyKey + '.ownerApprovalRequired', evt.target.checked);
    });
    document.getElementById('profile-language').addEventListener('change', function (evt) {
      FOC.i18n.setLanguage(evt.target.value);
      FOC.app.rerender();
    });
  }

  function registerRoutes() {
    FOC.router.register('#/app/tasks', renderTasks);
    FOC.router.register('#/app/approvals', renderApprovals);
    FOC.router.register('#/app/approvals/:id', renderApprovalDetail);
    FOC.router.register('#/app/styles', renderStylesList);
    FOC.router.register('#/app/styles/:id', renderStyleDetail);
    FOC.router.register('#/app/profile', renderProfile);
    FOC.router.register('#/app/request/:id', renderRequestDetail);
    FOC.router.register('#/app/request/:id/upload', renderUpload);
    FOC.router.register('#/app/request/:id/check', renderCheckFields);
    FOC.router.register('#/app/request/:id/visibility', renderVisibility);
  }

  return { registerRoutes: registerRoutes, renderBottomNav: renderBottomNav };
})();
