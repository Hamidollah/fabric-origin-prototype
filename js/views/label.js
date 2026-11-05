/*
 * js/views/label.js
 *
 * The German label's desktop screens (team brief spec/03):
 *
 *   L-01  Styles dashboard
 *   L-02  New style file
 *   L-03  Style file (the one clickable style) / L-03R compact read-only
 *   L-04  Request evidence (dialog over L-03)
 *   L-05  Shipments
 *   L-06  Create evidence pack: check, then confirm
 *   L-07  Evidence pack (printable)
 *   L-08  Company (rendered by views/shared.js)
 *
 * This side is dense on purpose: a sourcing manager at a desk wants the
 * whole table and the full checklist at once. The Indonesian mobile
 * side shows one step per screen instead - same core, two interfaces.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.label = (function () {
  var VIEWER = 'label';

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

  function shell(activeKey, html) {
    FOC.ui.renderHeader();
    FOC.ui.renderSidebar(activeKey);
    FOC.ui.renderBottomNav(null);
    document.getElementById('app-main').innerHTML = html;
  }

  // -------------------------------------------------------------- L-01

  /** One row per style: the live one plus the three read-only fixtures. */
  function dashboardRows() {
    var rows = md().readOnlyStyles.map(function (s) {
      return {
        id: s.id,
        name: s.name,
        hs: s.hsSubheading,
        producer: md().companies[s.producer].name,
        result: s.result,
        docStatus: { state: s.docState, complete: s.docComplete, total: s.docTotal },
        deadline: s.nextDeadline,
        lastUpdate: s.lastUpdate,
        readOnly: true,
        openItems: s.docState === 'partial' ? s.docTotal - s.docComplete : 0
      };
    });

    var s = style();
    if (s) {
      var docs = FOC.rules.docStatus();
      var history = demo().history;
      rows.push({
        id: md().demoStyle.id,
        name: md().demoStyle.name,
        hs: md().demoStyle.hsSubheading,
        producer: md().companies[md().demoStyle.producer].name,
        result: FOC.rules.ruleResult(VIEWER).result,
        docStatus: docs,
        deadline: FOC.rules.nextDeadline(),
        lastUpdate: history.length ? history[history.length - 1].at : s.createdAt,
        readOnly: false,
        openItems: docs.state === 'notRequested' ? 0 : docs.total - docs.complete
      });
    }
    return rows;
  }

  function renderDashboard() {
    var rows = dashboardRows();
    var counters = FOC.rules.dashboardCounters(rows);
    var styleExists = !!style();

    var newStyleBtn =
      '<button type="button" class="btn btn-primary" id="btn-new-style"' +
      (styleExists ? ' disabled' : '') + '>' +
      FOC.icon('plus', 'icon-small') + '<span>' + t('label.dashboard.newStyle') +
      (styleExists ? ' ' + t('label.dashboard.alreadyCreated') : '') + '</span></button>';

    var counterHtml =
      '<ul class="counter-row">' +
      counterItem('counterStyles', counters.total) +
      counterItem('counterMeets', counters.meets) +
      counterItem('counterUnclear', counters.unclear) +
      counterItem('counterNotMeet', counters.notMeet) +
      counterItem('counterOpenItems', counters.openItems) +
      '</ul>';

    var body = rows.length
      ? '<table class="styles-table">' +
        '<thead><tr>' +
        '<th scope="col">' + t('label.dashboard.colStyle') + '</th>' +
        '<th scope="col">' + t('label.dashboard.colHs') + '</th>' +
        '<th scope="col">' + t('label.dashboard.colProducer') + '</th>' +
        '<th scope="col">' + t('label.dashboard.colRule') + '</th>' +
        '<th scope="col">' + t('label.dashboard.colDocs') + '</th>' +
        '<th scope="col">' + t('label.dashboard.colDeadline') + '</th>' +
        '<th scope="col">' + t('label.dashboard.colUpdate') + '</th>' +
        '</tr></thead><tbody>' +
        rows.map(renderRow).join('') +
        '</tbody></table>'
      : FOC.ui.emptyState('layers', t('label.dashboard.empty'));

    shell(
      'styles',
      FOC.ui.pageTitle(t('label.dashboard.title'), newStyleBtn) +
        counterHtml +
        '<p class="narrow-hint">' + t('label.dashboard.narrowHint') + '</p>' +
        body +
        FOC.ui.notice('info', t('common.importerResponsible'))
    );

    var btn = document.getElementById('btn-new-style');
    if (btn && !styleExists) {
      btn.addEventListener('click', function () {
        FOC.router.navigate('#/label/new');
      });
    }
    wireRowLinks();
  }

  function counterItem(key, value) {
    return (
      '<li class="counter"><span class="counter-value">' + FOC.format.number(value) + '</span>' +
      '<span class="counter-label">' + t('label.dashboard.' + key) + '</span></li>'
    );
  }

  function renderRow(row) {
    return (
      '<tr class="style-row" data-style-id="' + esc(row.id) + '" tabindex="0" role="link">' +
      '<td><span class="style-name">' + esc(row.name) + '</span>' +
      '<span class="style-id">' + esc(row.id) + '</span></td>' +
      '<td>' + esc(row.hs) + '</td>' +
      '<td>' + esc(row.producer) + '</td>' +
      '<td>' + FOC.ui.badge(row.result, t('result.' + row.result)) + '</td>' +
      '<td>' + FOC.ui.docBadge(row.docStatus) + '</td>' +
      '<td>' + (row.deadline ? FOC.ui.timePair(row.deadline, 'stacked') : t('common.none')) + '</td>' +
      '<td>' + FOC.format.date(row.lastUpdate) + '</td>' +
      '</tr>'
    );
  }

  function wireRowLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-style-id]'), function (el) {
      function go() {
        FOC.router.navigate('#/label/style/' + el.getAttribute('data-style-id'));
      }
      el.addEventListener('click', go);
      el.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          go();
        }
      });
    });
  }

  // -------------------------------------------------------------- L-02

  /**
   * The new style form. Everything except the fabric plan is fixed: the
   * demo follows one chain, and letting a demonstrator invent a style
   * would break the documents that have to match it.
   */
  function renderNewStyle() {
    if (style()) {
      FOC.router.navigate('#/label/style/' + md().demoStyle.id);
      return;
    }
    var d = md().demoStyle;
    var legal = md().legal;

    var summary =
      '<dl class="data-list">' +
      dt(t('style.name'), d.name) +
      dt(t('style.id'), d.id) +
      dt(t('style.garmentTypeLabel'), t(d.garmentTypeKey)) +
      dt(t('style.hs') + ' / ' + t('style.cn'), d.hsSubheading + ' / ' + d.cnCode) +
      dt('', d.cnDescription) +
      dt(t('style.material'), d.material) +
      dt(t('style.producer'), md().companies[d.producer].name) +
      dt(t('style.order'), 'PO ' + d.purchaseOrder + ', ' + FOC.format.number(d.quantity) + ' ' +
        t('unit.pcs') + ', ' + t(d.shipmentMonthKey)) +
      '</dl>' +
      FOC.ui.notice('info', t('legal.dutyLine', {
        without: legal.dutyWithoutPreference,
        with: legal.dutyWithPreference
      })) +
      '<p class="muted">' + t('style.fixedInPrototype') + '</p>';

    shell(
      'styles',
      FOC.ui.pageTitle(t('label.newStyle.title')) +
        FOC.ui.card(t('label.newStyle.summary'), summary) +
        FOC.ui.card(
          t('style.fabricPlan'),
          '<p class="field-help">' + t('fabricPlan.helper') + '</p>' +
            fabricPlanRadios('imported', 'CN') +
            '<p class="fee-box">' + t('label.newStyle.feeBox', {
              fee: FOC.format.eur(md().fees.caseFeeEur)
            }) + '</p>' +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-secondary" id="btn-cancel-new">' +
            t('common.cancel') + '</button>' +
            '<button type="button" class="btn btn-primary" id="btn-create-style">' +
            t('label.newStyle.create') + '</button>' +
            '</div>'
        )
    );

    wireFabricPlanRadios();

    document.getElementById('btn-cancel-new').addEventListener('click', function () {
      FOC.router.navigate('#/label/dashboard');
    });

    document.getElementById('btn-create-style').addEventListener('click', function () {
      var chosen = readFabricPlan();
      var result = FOC.actions.createStyle(chosen.plan, chosen.country);
      if (FOC.ui.showActionResult(result, t('toast.styleCreated'))) {
        FOC.router.navigate('#/label/style/' + md().demoStyle.id);
      }
    });
  }

  function dt(label, value) {
    return '<div class="data-row"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  function fabricPlanRadios(selectedPlan, selectedCountry) {
    var options = md().fabricPlans
      .map(function (p) {
        var checked = p.key === selectedPlan ? ' checked' : '';
        return (
          '<div class="radio-row">' +
          '<input type="radio" name="fabric-plan" id="plan-' + p.key + '" value="' + p.key + '"' + checked + ' />' +
          '<label for="plan-' + p.key + '">' + t('fabricPlan.' + p.key) + '</label>' +
          '</div>'
        );
      })
      .join('');

    var countrySelect =
      '<div class="field field-indent" id="plan-country-field"' +
      (selectedPlan === 'imported' ? '' : ' hidden') + '>' +
      '<label for="plan-country">' + t('fabricPlan.countryLabel') + '</label>' +
      '<select id="plan-country">' +
      md().importedFabricCountries
        .map(function (c) {
          return '<option value="' + c + '"' + (c === selectedCountry ? ' selected' : '') + '>' +
            t('country.' + c) + '</option>';
        })
        .join('') +
      '</select></div>';

    return '<fieldset class="radio-group"><legend class="visually-hidden">' +
      t('style.fabricPlan') + '</legend>' + options + countrySelect + '</fieldset>';
  }

  function wireFabricPlanRadios() {
    Array.prototype.forEach.call(document.querySelectorAll('input[name="fabric-plan"]'), function (radio) {
      radio.addEventListener('change', function () {
        var field = document.getElementById('plan-country-field');
        if (field) {
          field.hidden = radio.value !== 'imported';
        }
      });
    });
  }

  function readFabricPlan() {
    var checked = document.querySelector('input[name="fabric-plan"]:checked');
    var plan = checked ? checked.value : 'undecided';
    var countryEl = document.getElementById('plan-country');
    return { plan: plan, country: plan === 'imported' && countryEl ? countryEl.value : null };
  }

  // ------------------------------------------------------- L-03 / L-03R

  function renderStyleFile(params) {
    var id = params.id;

    var readOnly = md().readOnlyStyles.filter(function (s) {
      return s.id === id;
    })[0];
    if (readOnly) {
      renderCompactStyle(readOnly);
      return;
    }

    if (id !== md().demoStyle.id || !style()) {
      FOC.router.navigate('#/label/dashboard');
      return;
    }

    var s = style();
    var d = md().demoStyle;
    var rule = FOC.rules.ruleResult(VIEWER);
    var tab = FOC.router.queryParam('tab') || 'overview';

    var anna = md().people.anna;

    shell(
      'styles',
      '<nav class="breadcrumb"><a href="#/label/dashboard">' + t('nav.styles') + '</a></nav>' +
        FOC.ui.pageTitle(d.name) +
        '<p class="style-meta">' + esc(d.id) + ' · ' + t('style.hs') + ' ' + esc(d.hsSubheading) +
        ' · ' + esc(md().companies[d.producer].name) + ' · ' +
        t('style.createdBy', { date: FOC.format.date(s.createdAt), name: anna.name }) + '</p>' +
        FOC.ui.resultCards(VIEWER, {
          learnCardLink: rule.result === FOC.rules.DOES_NOT_MEET ? 'LC2' : 'LC1',
          itemList: checklistSummary()
        }) +
        actionBox(s, rule) +
        tabBar(tab) +
        '<div class="tab-panel">' + tabPanel(tab, s) + '</div>'
    );

    wireStyleFile(s, rule);
  }

  /** The three E-items under the document badge, with label wording. */
  function checklistSummary() {
    if (!style() || !style().request) {
      return '';
    }
    return (
      '<ul class="item-summary">' +
      FOC.rules.EARLY_ITEMS.map(function (id) {
        return (
          '<li><span class="item-title">' + t('item.' + id + '.title') + '</span>' +
          FOC.ui.itemBadge(id, VIEWER) + '</li>'
        );
      }).join('') +
      '</ul>' +
      '<p><a href="#/label/style/' + md().demoStyle.id + '?tab=checklist">' +
      t('label.styleFile.openChecklist') + '</a></p>'
    );
  }

  /**
   * What the label can actually do right now. Driven by the result, so
   * the screen can never offer a step the rules would refuse.
   */
  function actionBox(s, rule) {
    var plan = s.fabricPlan;

    if (!s.request) {
      if (plan === 'imported') {
        return FOC.ui.card(
          t('label.styleFile.howToMeet'),
          '<p>' + t('label.styleFile.howToMeetBody') + '</p>' +
            '<p><a href="#/label/learn/LC2">' + t('learn.read') + ': ' +
            esc(md().localized(md().getLearnCard('LC2').title)) + '</a></p>' +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-secondary" id="btn-change-plan">' +
            t('fabricPlan.change') + '</button></div>',
          'action-box'
        );
      }
      if (plan === 'undecided') {
        return FOC.ui.card(
          '',
          '<div class="form-actions"><button type="button" class="btn btn-primary" id="btn-change-plan">' +
            t('fabricPlan.change') + '</button></div>',
          'action-box'
        );
      }
      return FOC.ui.card(
        '',
        '<div class="form-actions">' +
          '<button type="button" class="btn btn-primary" id="btn-request">' +
          FOC.icon('send', 'icon-small') + '<span>' + t('label.styleFile.requestEvidence') + '</span></button>' +
          '<button type="button" class="btn btn-secondary" id="btn-change-plan">' +
          t('fabricPlan.change') + '</button></div>',
        'action-box'
      );
    }

    // The request is out: show where it stands, and the next real step.
    var dewi = md().people.dewi;
    var sentLine =
      '<p>' + t('label.styleFile.requestSent', {
        name: dewi.name,
        company: md().companies.contohgarmen.name,
        date: FOC.format.date(s.request.sentAt),
        deadline: FOC.format.timePair(s.request.dueAt, VIEWER)
      }) + '</p>';

    var extra = '';
    if (rule.result === FOC.rules.DOES_NOT_MEET && rule.code === 'R5') {
      extra =
        '<p>' + t('label.styleFile.doesNotMeetAfterData') + '</p>' +
        '<p><a href="#/label/learn/LC2">' + t('learn.read') + '</a></p>';
    } else if (rule.code === 'R6') {
      extra = '<p>' + t('label.styleFile.unclearR6') + '</p>';
    } else if (rule.result === FOC.rules.MEETS && FOC.rules.docStatus().state === 'complete') {
      extra = '<p>' + t('label.styleFile.readyForShipment') + '</p>';
      if (demo().shipment) {
        extra +=
          '<p><a href="#/label/shipments">' +
          t('label.styleFile.openShipment', { id: demo().shipment.id }) + '</a></p>';
      }
    }

    return FOC.ui.card(
      '',
      sentLine + extra +
        '<div class="form-actions">' +
        '<button type="button" class="btn btn-secondary" id="btn-reminder">' +
        FOC.icon('clock', 'icon-small') + '<span>' + t('label.styleFile.sendReminder') + '</span></button>' +
        '</div>',
      'action-box'
    );
  }

  function tabBar(active) {
    var tabs = ['overview', 'rule', 'checklist', 'history'];
    var labels = {
      overview: 'label.styleFile.tabOverview',
      rule: 'label.styleFile.tabRule',
      checklist: 'label.styleFile.tabChecklist',
      history: 'label.styleFile.tabHistory'
    };
    return (
      '<div class="tabbar" role="tablist">' +
      tabs
        .map(function (key) {
          var isActive = key === active;
          return (
            '<a class="tab' + (isActive ? ' is-active' : '') + '" role="tab" ' +
            'aria-selected="' + isActive + '" ' +
            'href="#/label/style/' + md().demoStyle.id + '?tab=' + key + '">' +
            t(labels[key]) + '</a>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function tabPanel(tab, s) {
    if (tab === 'rule') {
      return rulePanel();
    }
    if (tab === 'checklist') {
      return checklistPanel();
    }
    if (tab === 'history') {
      return FOC.ui.historyList(VIEWER) + exportRecordsBlock();
    }
    return overviewPanel(s);
  }

  function overviewPanel(s) {
    var d = md().demoStyle;
    var legal = md().legal;
    var planText = s.fabricPlan === 'imported'
      ? t('fabricPlan.importedWithCountry', { country: t('country.' + s.fabricCountry) })
      : t('fabricPlan.' + s.fabricPlan);

    return (
      '<dl class="data-list">' +
      dt(t('style.garmentTypeLabel'), t(d.garmentTypeKey)) +
      dt(t('style.cn'), d.cnCode + ' – ' + d.cnDescription) +
      dt(t('style.material'), d.material) +
      dt(t('style.order'), 'PO ' + d.purchaseOrder + ', ' + FOC.format.number(d.quantity) + ' ' + t('unit.pcs')) +
      dt(t('style.fabricPlan'), planText) +
      '</dl>' +
      (s.planLocked ? FOC.ui.notice('info', t('style.planLocked')) : '') +
      FOC.ui.notice('info', t('legal.dutyLine', {
        without: legal.dutyWithoutPreference,
        with: legal.dutyWithPreference
      })) +
      '<p class="muted">' + t('style.caseFeeRecorded', { fee: FOC.format.eur(md().fees.caseFeeEur) }) + '</p>'
    );
  }

  /** The rule tab quotes the rule text itself, so nobody has to trust a paraphrase. */
  function rulePanel() {
    var legal = md().legal;
    return (
      '<dl class="data-list">' +
      dt(t('rule.productType'), legal.productTypeQuote) +
      dt(t('rule.ruleText'), legal.ruleQuote) +
      dt(t('rule.plainLanguage'), t('rule.plainText')) +
      dt(t('rule.othersRule'), legal.othersRuleQuote) +
      dt('', t('rule.othersNotApplicable')) +
      '</dl>' +
      '<p class="muted">' + esc(legal.annex) + ' · ' + t('legal.ruleSource') + '</p>' +
      FOC.ui.legalNote() +
      '<p><a href="#/label/learn/LC1">' + t('learn.read') + ': ' +
      esc(md().localized(md().getLearnCard('LC1').title)) + '</a> · ' +
      '<a href="#/label/learn/LC2">' + esc(md().localized(md().getLearnCard('LC2').title)) + '</a></p>'
    );
  }

  /**
   * The full checklist, E0 to E3. The label sees a document only if the
   * uploading company chose to share it; otherwise it sees the status
   * and a lock, which is the honest representation of what it knows.
   */
  function checklistPanel() {
    var s = style();
    if (!s.request) {
      return FOC.ui.emptyState('listChecks', t('docStatus.notRequested'));
    }

    var e0Row =
      '<tr><td>' + t('item.E0.title') + '</td>' +
      '<td>' + esc(md().companies.contohgarmen.name) + '</td>' +
      '<td>' + (s.productionData
        ? t('label.styleFile.e0Text', {
            knitting: FOC.rules.knittingText(VIEWER),
            makingUp: FOC.rules.makingUpText()
          })
        : t('label.styleFile.e0Needed')) + '</td>' +
      '<td>' + t('common.none') + '</td></tr>';

    var rows = FOC.rules.EARLY_ITEMS.map(function (id) {
      var def = md().itemDefs[id];
      var providedBy = def.providedBy === 'mill'
        ? md().companies.contohgarmen.name + ' (' + t('item.millViaProducer') + ')'
        : md().companies.contohgarmen.name;
      var canSee = FOC.rules.labelMaySee(id);
      var docCell = canSee
        ? '<button type="button" class="btn-link" data-view-doc="' + id + '">' +
          FOC.icon('eye', 'icon-small') + '<span>' + t('common.view') + '</span></button>'
        : FOC.rules.itemStateFor(id, VIEWER) === 'completeHeld'
        ? FOC.icon('lock', 'icon-small') + ' ' + t('common.heldLock')
        : t('common.none');

      return (
        '<tr><td>' + t('item.' + id + '.title') + '</td>' +
        '<td>' + esc(providedBy) + '</td>' +
        '<td>' + FOC.ui.itemBadge(id, VIEWER) + '</td>' +
        '<td>' + docCell + '</td></tr>'
      );
    }).join('');

    return (
      '<table class="checklist-table"><thead><tr>' +
      '<th scope="col">' + t('rule.documents') + '</th>' +
      '<th scope="col">' + t('item.providedBy') + '</th>' +
      '<th scope="col">' + t('rule.selfCheck') + '</th>' +
      '<th scope="col">' + t('common.view') + '</th>' +
      '</tr></thead><tbody>' + e0Row + rows + '</tbody></table>' +
      exportRecordsBlock()
    );
  }

  function exportRecordsBlock() {
    return (
      '<div class="export-records">' +
      '<button type="button" class="btn btn-secondary" id="btn-export-records">' +
      FOC.icon('printer', 'icon-small') + '<span>' + t('label.styleFile.exportRecords') + '</span></button>' +
      '<p class="muted">' + t('label.styleFile.exportRecordsNote') + '</p>' +
      '</div>'
    );
  }

  function wireStyleFile(s, rule) {
    var planBtn = document.getElementById('btn-change-plan');
    if (planBtn) {
      planBtn.addEventListener('click', function () {
        openChangePlanDialog(s);
      });
    }

    var requestBtn = document.getElementById('btn-request');
    if (requestBtn) {
      requestBtn.addEventListener('click', openRequestDialog);
    }

    var reminderBtn = document.getElementById('btn-reminder');
    if (reminderBtn) {
      reminderBtn.addEventListener('click', function () {
        // NFR08: a reminder respects the other person's working hours.
        FOC.ui.dialog({
          title: t('label.styleFile.sendReminder'),
          message: t('label.styleFile.reminderBody', {
            name: md().people.dewi.name,
            from: FOC.config.reminderHours.from,
            to: FOC.config.reminderHours.to,
            zone: FOC.config.reminderHours.zone
          }),
          hideCancel: true,
          confirmLabel: t('common.close')
        });
      });
    }

    var exportBtn = document.getElementById('btn-export-records');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.exportOwnRecords('label'), t('toast.exported'))) {
          window.print();
        }
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-view-doc]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.views.shared.openDocumentDialog(btn.getAttribute('data-view-doc'), VIEWER);
      });
    });
  }

  function openChangePlanDialog(s) {
    FOC.ui.dialog({
      title: t('fabricPlan.change'),
      bodyHtml:
        '<p class="field-help">' + t('fabricPlan.helper') + '</p>' +
        fabricPlanRadios(s.fabricPlan, s.fabricCountry || 'CN'),
      confirmLabel: t('common.save'),
      onOpen: wireFabricPlanRadios,
      onConfirm: function () {
        var chosen = readFabricPlan();
        var result = FOC.actions.changeFabricPlan(chosen.plan, chosen.country);
        if (!FOC.ui.showActionResult(result, t('toast.planChanged'))) {
          return false;
        }
        FOC.router.rerender();
        return true;
      }
    });
  }

  // -------------------------------------------------------------- L-03R

  /** The compact read-only view: enough to understand, nothing to do. */
  function renderCompactStyle(s) {
    shell(
      'styles',
      '<nav class="breadcrumb"><a href="#/label/dashboard">' + t('nav.styles') + '</a></nav>' +
        FOC.ui.pageTitle(s.name) +
        '<p class="style-meta">' + esc(s.id) + ' · ' + t('style.hs') + ' ' + esc(s.hsSubheading) +
        ' · ' + esc(md().companies[s.producer].name) + '</p>' +
        FOC.ui.card(
          '',
          '<div class="badge-row">' +
            FOC.ui.badge(s.result, t('result.' + s.result)) +
            FOC.ui.docBadge({ state: s.docState, complete: s.docComplete, total: s.docTotal }) +
            '</div>' +
            '<p class="result-meta">' + t(s.ruleNameKey) + '</p>' +
            '<p class="result-reason">' + t(s.reasonKey) + '</p>' +
            '<p class="muted">' + t('style.lastUpdate') + ': ' + FOC.format.date(s.lastUpdate) + '</p>' +
            FOC.ui.legalNote() +
            FOC.ui.notice('info', t('readonly.note'))
        )
    );
  }

  // -------------------------------------------------------------- L-04

  /**
   * The request dialog. Two details matter here:
   *
   *  - The required items cannot be unticked. They follow from the rule,
   *    not from a preference, and pretending otherwise would invite a
   *    request that can never produce a positive self-check.
   *  - The deadline time is always read as Jakarta time, whatever the
   *    label's own clock says, because the deadline is Dewi's.
   */
  function openRequestDialog() {
    var dewi = md().people.dewi;
    var lang = FOC.i18n.current === 'de' ? 'de' : 'en';
    var defaultMessage = md().requestMessage[lang];
    var defaultDue = { day: '2028-09-15', time: '17:00' };

    var itemsHtml =
      '<ul class="request-items">' +
      ['E0', 'E1', 'E2', 'E3']
        .map(function (id) {
          var note = id === 'E2' ? ' <span class="muted">(' + t('item.millViaProducer') + ')</span>' : '';
          return (
            '<li>' + FOC.icon('squareCheck', 'icon-small') +
            '<span>' + t('item.' + id + '.title') + note + '</span></li>'
          );
        })
        .join('') +
      '</ul>' +
      '<p class="muted">' + t('item.requiredForRule') + '</p>';

    FOC.ui.dialog({
      title: t('label.request.title'),
      bodyHtml:
        '<h3>' + t('label.request.recipient') + '</h3>' +
        FOC.ui.personCard('dewi') +
        '<h3>' + t('label.request.items') + '</h3>' + itemsHtml +
        '<h3>' + t('label.request.deadline') + '</h3>' +
        '<div class="field-row">' +
        '<div class="field"><label for="req-date">' + t('label.request.deadline') + '</label>' +
        '<input type="date" id="req-date" value="' + defaultDue.day + '" /></div>' +
        '<div class="field"><label for="req-time">' + t('time.wib') + '</label>' +
        '<input type="time" id="req-time" value="' + defaultDue.time + '" /></div>' +
        '</div>' +
        '<p class="field-help">' + t('label.request.deadlineZoneNote') + '</p>' +
        '<p class="deadline-preview" id="req-preview"></p>' +
        '<div class="field"><label for="req-message">' + t('label.request.message') + '</label>' +
        '<textarea id="req-message" rows="6">' + esc(defaultMessage) + '</textarea></div>' +
        FOC.ui.notice('info', t('label.request.translationHint')) +
        FOC.ui.notice('info', t('honorific.tip')),
      confirmLabel: t('label.request.send'),
      onOpen: function () {
        function updatePreview() {
          var day = document.getElementById('req-date').value || defaultDue.day;
          var time = document.getElementById('req-time').value || defaultDue.time;
          document.getElementById('req-preview').innerHTML = t('label.request.deadlineResult', {
            timePair: FOC.format.timePair(FOC.format.deadlineFromJakarta(day, time), VIEWER)
          });
        }
        document.getElementById('req-date').addEventListener('change', updatePreview);
        document.getElementById('req-time').addEventListener('change', updatePreview);
        updatePreview();
      },
      onConfirm: function () {
        var day = document.getElementById('req-date').value || defaultDue.day;
        var time = document.getElementById('req-time').value || defaultDue.time;
        var text = document.getElementById('req-message').value;
        var dueAt = FOC.format.deadlineFromJakarta(day, time);

        var result = FOC.actions.sendRequest(dueAt, text, lang);
        var sent = FOC.ui.showActionResult(
          result,
          t('toast.requestSent', { name: dewi.name }),
          function () {
            FOC.actions.undoSendRequest();
            FOC.router.rerender();
          }
        );
        if (!sent) {
          return false;
        }
        FOC.router.rerender();
        return true;
      }
    });
  }

  // -------------------------------------------------------------- L-05

  function renderShipments() {
    var prev = md().previousShipment;
    var ship = demo().shipment;
    var s = md().shipment;

    var prevRow = FOC.ui.card(
      esc(prev.id) + ' · ' + esc(prev.styleName),
      '<p>' + t('label.shipments.previous', { date: FOC.format.date(prev.confirmedOn) }) + '</p>' +
        '<p>' + t('shipment.value') + ': ' + FOC.format.eur(prev.invoiceValueEur) + ' · ' +
        FOC.format.eur(md().shipmentFee(prev.invoiceValueEur)) + '</p>' +
        '<p class="muted">' + t('label.shipments.noPackView') + '</p>',
      'shipment-card'
    );

    var currentRow = ship ? currentShipmentCard(ship, s) : '';

    shell(
      'shipments',
      FOC.ui.pageTitle(t('label.shipments.title')) +
        (ship ? currentRow : FOC.ui.emptyState('truck', t('label.shipments.empty'))) +
        prevRow
    );

    wireShipments(ship);
  }

  function currentShipmentCard(ship, s) {
    var rule = FOC.rules.ruleResult(VIEWER);
    var check = FOC.rules.exportCheck();
    var packed = !!ship.packCreatedAt;

    var statusHtml;
    var actionHtml;

    if (packed) {
      statusHtml = FOC.ui.badge('complete', t('label.shipments.statusPackCreated'));
      actionHtml =
        '<button type="button" class="btn btn-primary" id="btn-view-pack">' +
        t('label.shipments.viewPack') + '</button>';
    } else if (rule.result !== FOC.rules.MEETS) {
      statusHtml = FOC.ui.badge(rule.result, t('label.shipments.statusRuleNotMet', {
        result: t('result.' + rule.result)
      }));
      actionHtml =
        '<button type="button" class="btn btn-secondary" id="btn-check-export">' +
        t('label.shipments.checkReadiness') + '</button>';
    } else if (!check.ok) {
      statusHtml = FOC.ui.badge('labelAwaitingApproval', t('label.shipments.statusWaitingExporter'));
      actionHtml =
        '<button type="button" class="btn btn-secondary" id="btn-check-export">' +
        t('label.shipments.checkReadiness') + '</button>';
    } else {
      statusHtml = FOC.ui.badge('complete', t('label.shipments.statusReady'));
      actionHtml =
        '<button type="button" class="btn btn-primary" id="btn-check-export">' +
        t('label.shipments.createPack') + '</button>';
    }

    var claimHtml = packed
      ? '<p>' + t('shipment.claimDate') + ': ' +
        (ship.claimDate
          ? esc(FOC.format.date(ship.claimDate)) + '</p>' +
            FOC.ui.notice('info', t('legal.retentionImporter', {
              date: FOC.format.date(retentionDate(ship.claimDate, md().legal.retentionImporterYears)),
              years: md().legal.retentionImporterYears
            }))
          : t('shipment.claimDateNotRecorded') + '</p>' +
            '<button type="button" class="btn btn-secondary" id="btn-claim-date">' +
            FOC.icon('calendar', 'icon-small') + '<span>' + t('shipment.recordClaimDate') + '</span></button>')
      : '';

    return FOC.ui.card(
      esc(ship.id) + ' · ' + esc(md().demoStyle.name),
      '<div class="badge-row">' + statusHtml + '</div>' +
        '<dl class="data-list">' +
        dt(t('shipment.quantity'), FOC.format.number(s.quantity) + ' ' + t('unit.pcs')) +
        dt(t('shipment.invoice'), s.invoiceNumber + ', ' + FOC.format.date(s.invoiceDate)) +
        dt(t('shipment.value'), FOC.format.eur(s.invoiceValueEur) + ' (' + t(s.termsKey) + ')') +
        dt(t('shipment.broker'), md().people[s.customsBroker].name + ', ' +
          md().companies.beispielzoll.name) +
        '</dl>' +
        claimHtml +
        '<div class="form-actions">' + actionHtml + '</div>',
      'shipment-card'
    );
  }

  function retentionDate(isoDate, years) {
    var d = new Date(isoDate);
    d.setUTCFullYear(d.getUTCFullYear() + years);
    return d.toISOString();
  }

  function wireShipments(ship) {
    var checkBtn = document.getElementById('btn-check-export');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        FOC.router.navigate('#/label/export/' + md().shipment.id);
      });
    }
    var packBtn = document.getElementById('btn-view-pack');
    if (packBtn) {
      packBtn.addEventListener('click', function () {
        FOC.router.navigate('#/label/pack/' + md().shipment.id);
      });
    }
    var claimBtn = document.getElementById('btn-claim-date');
    if (claimBtn) {
      claimBtn.addEventListener('click', openClaimDateDialog);
    }
  }

  function openClaimDateDialog() {
    FOC.ui.dialog({
      title: t('shipment.recordClaimDate'),
      bodyHtml:
        '<div class="field"><label for="claim-date">' + t('shipment.claimDate') + '</label>' +
        '<input type="date" id="claim-date" value="' + md().shipment.suggestedClaimDate + '" /></div>' +
        '<p class="field-help">' + t('shipment.claimDateHint') + '</p>',
      confirmLabel: t('common.save'),
      onConfirm: function () {
        var value = document.getElementById('claim-date').value;
        if (!value) {
          return false;
        }
        if (!FOC.ui.showActionResult(FOC.actions.recordClaimDate(value), t('toast.claimDateRecorded'))) {
          return false;
        }
        FOC.router.rerender();
        return true;
      }
    });
  }

  // -------------------------------------------------------------- L-06

  /**
   * The export check. Step 1 lists what has to be true; anything not
   * yet true is shown as a blocker in neutral words, and Continue stays
   * disabled. The label is never told that someone is late - only what
   * is still open.
   */
  function renderExportCheck() {
    var ship = demo().shipment;
    if (!ship) {
      FOC.router.navigate('#/label/shipments');
      return;
    }
    if (ship.packCreatedAt) {
      FOC.router.navigate('#/label/pack/' + md().shipment.id);
      return;
    }

    var check = FOC.rules.exportCheck();
    var s = md().shipment;
    var fee = md().shipmentFee(s.invoiceValueEur);

    var checkList =
      '<ul class="check-list">' +
      checkRow(FOC.rules.ruleResult(VIEWER).result === FOC.rules.MEETS, t('pack.checkRule')) +
      checkRow(FOC.rules.docStatus().state === 'complete',
        t('pack.checkItems', { items: 'E1–E3' })) +
      checkRow(!!style().actualProduction, t('pack.checkActualProduction')) +
      checkRow(FOC.rules.isComplete('E5'), t('pack.checkInvoice')) +
      checkRow(true, t('pack.checkRuleVersion')) +
      '</ul>';

    var blockers = check.blockers.length
      ? FOC.ui.card(
          t('pack.blockersTitle'),
          '<ul class="blocker-list">' +
            check.blockers.map(function (key) {
              return '<li>' + FOC.icon('circle', 'icon-small') + ' ' + t(key) + '</li>';
            }).join('') +
            '</ul>'
        )
      : '';

    var confirmStep = check.ok
      ? FOC.ui.card(
          t('pack.confirmTitle'),
          '<dl class="data-list">' +
            dt(t('shipment.id'), s.id) +
            dt(t('shipment.invoice'), t('shipment.statementOnInvoice', { invoice: s.invoiceNumber })) +
            dt(t('shipment.value'), FOC.format.eur(s.invoiceValueEur)) +
            dt(t('style.id'), md().demoStyle.id + ' ' + md().demoStyle.name) +
            '</dl>' +
            '<p class="fee-box">' + t('pack.feeBox', {
              rate: md().fees.shipmentRatePercent,
              value: FOC.format.eur(s.invoiceValueEur),
              fee: FOC.format.eur(fee),
              cap: FOC.format.eur(md().fees.shipmentCapEur)
            }) + '</p>' +
            '<div class="checkbox-row">' +
            '<input type="checkbox" id="claim-confirm" />' +
            '<label for="claim-confirm">' + t('pack.claimCheckbox') + '</label>' +
            '</div>' +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-primary" id="btn-create-pack" disabled>' +
            t('pack.create') + '</button></div>'
        )
      : '';

    shell(
      'shipments',
      '<nav class="breadcrumb"><a href="#/label/shipments">' + t('nav.shipments') + '</a></nav>' +
        FOC.ui.pageTitle(t('label.shipments.createPack')) +
        FOC.ui.card(t('pack.checkTitle'), checkList) +
        blockers +
        confirmStep
    );

    var checkbox = document.getElementById('claim-confirm');
    var createBtn = document.getElementById('btn-create-pack');
    if (checkbox && createBtn) {
      checkbox.addEventListener('change', function () {
        createBtn.disabled = !checkbox.checked;
      });
      createBtn.addEventListener('click', function () {
        var result = FOC.actions.createEvidencePack(checkbox.checked);
        if (FOC.ui.showActionResult(result, t('toast.packCreated'))) {
          FOC.router.navigate('#/label/pack/' + md().shipment.id);
        }
      });
    }
  }

  function checkRow(done, text) {
    return (
      '<li class="' + (done ? 'is-done' : 'is-open') + '">' +
      FOC.icon(done ? 'circleCheck' : 'circle', 'icon-small') + ' ' + esc(text) + '</li>'
    );
  }

  // -------------------------------------------------------------- L-07

  /**
   * The evidence pack, laid out to be printed. Its index is built from
   * the visibility rules: a document the producer kept to itself is
   * listed as held by the exporter, with a plain sentence about how
   * customs can still get it. The pack never hides that a document
   * exists - only its contents.
   */
  function renderPack() {
    var ship = demo().shipment;
    if (!ship || !ship.packCreatedAt) {
      FOC.router.navigate('#/label/shipments');
      return;
    }

    var s = md().shipment;
    var d = md().demoStyle;
    var legal = md().legal;
    var anna = md().people.anna;

    var indexRows = FOC.rules.EARLY_ITEMS.map(function (id) {
      var visible = FOC.rules.labelMaySee(id);
      return (
        '<tr><td>' + id + '</td><td>' + t('item.' + id + '.title') + '</td>' +
        '<td>' + (visible
          ? FOC.icon('circleCheck', 'icon-small') + ' ' + t('pack.included')
          : FOC.icon('lock', 'icon-small') + ' ' + t('pack.heldByExporter')) + '</td></tr>'
      );
    }).join('');

    var e4Line = style().actualProduction
      ? '<p>' + t('pack.e4Line', { date: FOC.format.date(style().actualProduction.confirmedAt) }) + '</p>'
      : '';

    shell(
      'shipments',
      '<nav class="breadcrumb no-print"><a href="#/label/shipments">' + t('nav.shipments') + '</a></nav>' +
        '<div class="pack-toolbar no-print">' +
        '<button type="button" class="btn btn-primary" id="btn-print-pack">' +
        FOC.icon('printer', 'icon-small') + '<span>' + t('common.print') + '</span></button>' +
        '<button type="button" class="btn btn-secondary" id="btn-share-pack">' +
        FOC.icon('share2', 'icon-small') + '<span>' + t('pack.share') + '</span></button>' +
        '</div>' +
        '<article class="pack-doc">' +
        // 1. Cover
        '<header class="pack-cover">' +
        '<h1>' + t('pack.title') + '</h1>' +
        '<dl class="data-list">' +
        dt(t('shipment.id'), s.id) +
        dt(t('pack.importer'), md().companies.musterlabel.name + ', ' + md().companies.musterlabel.city) +
        dt(t('pack.exporter'), md().companies.contohgarmen.name + ', ' + md().companies.contohgarmen.city) +
        dt(t('shipment.invoice'), s.invoiceNumber + ', ' + FOC.format.date(s.invoiceDate) + ', ' +
          FOC.format.eur(s.invoiceValueEur)) +
        dt(t('shipment.claimDate'), ship.claimDate
          ? FOC.format.date(ship.claimDate)
          : t('shipment.claimDateNotRecorded')) +
        '</dl>' +
        '<p>' + t('pack.statementIncluded') + '</p>' +
        '<p>' + t('pack.createdBy', { date: FOC.format.date(ship.packCreatedAt), name: anna.name }) + '</p>' +
        '<p class="legal-note">' + t('pack.preparedFor') + '</p>' +
        '</header>' +
        // 2. Product and rule
        '<section><h2>' + t('pack.sectionProductRule') + '</h2>' +
        '<dl class="data-list">' +
        dt(t('style.id'), d.id + ' ' + d.name) +
        dt(t('style.cn'), d.cnCode) +
        dt(t('rule.ruleText'), legal.ruleQuote) +
        dt(t('rule.selfCheck'), t('result.' + FOC.rules.ruleResult(VIEWER).result)) +
        dt('', FOC.rules.reasonText(VIEWER)) +
        dt('', legal.annex + ' · ' + legal.ruleSet) +
        '</dl></section>' +
        // 3. The commercial invoice that carries the statement
        '<section><h2>' + t('pack.sectionInvoice') + '</h2>' +
        documentBlock('E5') +
        '</section>' +
        // 4. Evidence index
        '<section><h2>' + t('pack.sectionIndex') + '</h2>' +
        '<p>' + t('pack.e0Line', {
          knitting: FOC.rules.knittingText(VIEWER),
          makingUp: FOC.rules.makingUpText()
        }) + '</p>' + e4Line +
        '<table class="checklist-table"><tbody>' + indexRows + '</tbody></table>' +
        includedDocuments() +
        '</section>' +
        // 5. History
        '<section><h2>' + t('pack.sectionHistory') + '</h2>' + FOC.ui.historyList(VIEWER) + '</section>' +
        // 6. Record keeping
        '<section><h2>' + t('pack.sectionRecords') + '</h2>' +
        '<p>' + t('pack.recordsNote') + '</p>' +
        (ship.claimDate
          ? '<p>' + t('legal.retentionImporter', {
              date: FOC.format.date(retentionDate(ship.claimDate, legal.retentionImporterYears)),
              years: legal.retentionImporterYears
            }) + '</p>'
          : '') +
        '<p class="muted">' + t('legal.retentionStorageNote') + '</p>' +
        '</section>' +
        '</article>'
    );

    document.getElementById('btn-print-pack').addEventListener('click', function () {
      window.print();
    });
    document.getElementById('btn-share-pack').addEventListener('click', function () {
      var broker = md().people[md().shipment.customsBroker];
      FOC.ui.dialog({
        title: t('pack.shareDialogTitle'),
        bodyHtml:
          '<p>' + t('pack.shareDialogBody', {
            name: broker.name,
            company: md().companies.beispielzoll.name
          }) + '</p>' +
          '<p><code>https://share.example/pack/' + esc(md().shipment.id) + '</code></p>' +
          '<p class="muted">' + t('pack.shareDialogNote') + '</p>',
        hideCancel: true,
        confirmLabel: t('common.close')
      });
    });
  }

  /** Every document the label may actually include, with its fields. */
  function includedDocuments() {
    return FOC.rules.EARLY_ITEMS.filter(function (id) {
      return FOC.rules.labelMaySee(id);
    })
      .map(function (id) {
        return '<div class="pack-doc-block"><h3>' + t('item.' + id + '.title') + '</h3>' +
          documentBlock(id) + '</div>';
      })
      .join('');
  }

  function documentBlock(itemId) {
    var item = FOC.rules.item(itemId);
    if (!item || item.state !== 'complete') {
      return '';
    }
    var doc = md().documentForItem(itemId);
    return (
      '<figure class="doc-figure">' +
      '<img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" />' +
      '</figure>' +
      FOC.views.shared.fieldTable(itemId)
    );
  }

  // ------------------------------------------------------------- routes

  function registerRoutes() {
    FOC.router.register('#/label/dashboard', renderDashboard);
    FOC.router.register('#/label/new', renderNewStyle);
    FOC.router.register('#/label/style/:id', renderStyleFile);
    FOC.router.register('#/label/shipments', renderShipments);
    FOC.router.register('#/label/export/:id', renderExportCheck);
    FOC.router.register('#/label/pack/:id', renderPack);
  }

  return {
    registerRoutes: registerRoutes,
    shell: shell,
    dt: dt,
    retentionDate: retentionDate
  };
})();
