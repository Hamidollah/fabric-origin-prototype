/*
 * js/views/label.js
 *
 * The German company's account: Musterlabel GmbH, the importer.
 *
 *   Styles        overview with the next step, counters and all styles
 *   New style     create the style file and run the first self-check
 *   Style file    process, both results, next action, details in tabs
 *   Shipments     the shipment, the export check, the evidence pack
 *
 * Every screen starts with the same question answered: what is the
 * next step, and is it mine? The overview says it in one card, the
 * style file shows it in the process stepper.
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

  function styleRoute() {
    return '#/label/style/' + md().demoStyle.id;
  }

  // ------------------------------------------------------------ overview

  /** One row per style: the live one plus the three read-only examples. */
  function styleRows() {
    var rows = [];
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
        openItems: docs.state === 'notRequested' ? 0 : docs.total - docs.complete
      });
    }
    md().readOnlyStyles.forEach(function (r) {
      rows.push({
        id: r.id,
        name: r.name,
        hs: r.hsSubheading,
        producer: md().companies[r.producer].name,
        result: r.result,
        docStatus: { state: r.docState, complete: r.docComplete, total: r.docTotal },
        deadline: r.nextDeadline,
        lastUpdate: r.lastUpdate,
        // Open evidence items are counted for the clickable style only
        // (brief spec/02 section 8); the examples are read-only.
        openItems: 0
      });
    });
    return rows;
  }

  /**
   * The state of the process in one sentence, with at most one link.
   * The importer starts with the full overview (uncertainty avoidance,
   * Task 1), so the next step is a line in it, not the whole screen.
   */
  function statusLine() {
    var kind = FOC.rules.nextLabelStep();
    var docs = FOC.rules.docStatus();
    var shipId = md().shipment.id;
    var producer = md().companies.contohgarmen.name;

    var routes = {
      create: '#/label/new',
      notMet: styleRoute(),
      undecided: styleRoute(),
      request: styleRoute(),
      notMetData: styleRoute(),
      waitEvidence: styleRoute(),
      waitShipment: styleRoute(),
      waitExporter: '#/label/export/' + shipId,
      pack: '#/label/export/' + shipId,
      claim: '#/label/shipments'
    };
    var waiting = kind === 'waitEvidence' || kind === 'waitShipment' || kind === 'waitExporter';
    var ship = demo().shipment;

    var text = t('next.' + kind + '.text', {
      producer: esc(producer),
      style: esc(md().demoStyle.name),
      complete: docs.complete,
      total: docs.total,
      date: ship && ship.claimDate
        ? FOC.format.date(retentionDate(ship.claimDate, md().legal.retentionImporterYears))
        : ''
    });
    var ctaKey = waiting && kind !== 'waitExporter' ? 'next.openStyle' : 'next.' + kind + '.cta';
    var cta = routes[kind]
      ? '<a class="btn ' + (waiting ? 'btn-secondary' : 'btn-primary') + ' btn-small" href="' + routes[kind] + '">' +
        t(ctaKey) + '</a>'
      : '';

    // While the other company has the turn, the demo offers the way over.
    var switchHint = waiting
      ? '<p class="next-switch">' + FOC.icon('info', 'icon-small') +
        '<span>' + t('next.demoSwitch', { company: esc(producer) }) + ' ' +
        '<a href="#/signin/producer">' + t('next.switchCta') + '</a></span></p>'
      : '';

    return (
      '<section class="status-line' + (waiting ? ' is-waiting' : '') + '">' +
      '<span class="status-symbol" aria-hidden="true">' + FOC.icon(waiting ? 'clock' : kind === 'done' ? 'circleCheck' : 'listChecks') + '</span>' +
      '<div class="status-copy">' +
      '<p class="eyebrow">' + (waiting ? t('next.waiting') : kind === 'done' ? t('flow.finished') : t('next.heading')) + '</p>' +
      '<h2 class="status-title">' + t('next.' + kind + '.title', { producer: esc(producer) }) + '</h2>' +
      '<p class="status-text">' + text + '</p>' +
      '</div>' +
      (cta ? '<div class="next-actions">' + cta + '</div>' : '') +
      switchHint +
      '</section>'
    );
  }

  /**
   * The order being checked: where it stands (the five stages), what
   * customs will need and who has the turn, and what is at stake.
   */
  function orderBlock() {
    var d = md().demoStyle;
    return (
      '<div class="overview-grid"><section class="foc-card order-block">' +
      '<p class="eyebrow">' + t('overview.orderEyebrow') + '</p>' +
      '<h2><a href="' + styleRoute() + '">PO ' + esc(d.purchaseOrder) + ' · ' + esc(d.name) + '</a></h2>' +
      '<p class="muted">' + FOC.format.number(d.quantity) + ' ' + t('unit.pcs') + ' · ' +
      esc(md().companies[d.producer].name) + ' · ' + t(d.shipmentMonthKey) + '</p>' +
      FOC.ui.stepper(VIEWER) +
      readinessList() +
      '</section>' + dutyBlock() + '</div>'
    );
  }

  /** What the customs broker needs, row by row, with whose turn it is. */
  function readinessList() {
    var readiness = FOC.rules.customsReadiness();
    var complete = readiness.filter(function (r) { return r.done; }).length;
    var rows = readiness
      .map(function (r) {
        var turn = r.done
          ? ''
          : '<span class="list-row-sub">' +
            (r.owner === VIEWER
              ? t('flow.yourTurn')
              : t('flow.withCompany', { company: esc(md().companies.contohgarmen.name) })) +
            (r.due ? ' · ' + t('time.due', { when: FOC.format.timePair(r.due, VIEWER) }) : '') +
            '</span>';
        return (
          '<li class="list-row">' +
          '<span class="step-mark is-' + (r.done ? 'done' : 'open') + '">' +
          (r.done ? FOC.icon('check', 'icon-small') : '') + '</span>' +
          '<span class="list-row-main"><span class="list-row-title">' +
          t('overview.ready.' + r.key, { complete: r.complete, total: r.total }) + '</span>' + turn + '</span>' +
          '<span class="list-row-end fine">' + (r.done ? t('overview.done') : t('overview.open')) + '</span>' +
          '</li>'
        );
      })
      .join('');
    return (
      '<details class="readiness-details">' +
      '<summary><span>' + t('overview.readyTitle') + '</span>' +
      '<span class="disclosure-meta">' + t('design.checksComplete', { complete: complete, total: readiness.length }) + '</span>' +
      FOC.icon('chevronDown', 'icon-small disclosure-chevron') + '</summary>' +
      '<div class="readiness-body">' +
      '<p class="fine">' + t('overview.readyIntro', {
        name: esc(md().people[md().shipment.customsBroker].name),
        company: esc(md().companies.beispielzoll.name)
      }) + '</p>' +
      '<ul class="list-card">' + rows + '</ul>' +
      '<p class="quiet-action"><a href="#/label/learn/LC3">' + t('design.customsHelp') + '</a></p>' +
      '</div></details>'
    );
  }

  /**
   * What is at stake: the duty without the preference against the fees
   * of the app. An estimate on the invoice value, and it says so.
   */
  function dutyBlock() {
    var legal = md().legal;
    var value = md().shipment.invoiceValueEur;
    var duty = (value * legal.dutyWithoutPreference) / 100;
    var caseFee = md().fees.caseFeeEur;
    var shipFee = md().shipmentFee(value);
    return (
      '<aside class="foc-card duty-summary">' +
      '<h3>' + t('overview.dutyTitle') + '</h3>' +
      '<p class="stake-figure"><span class="stake-value">' + FOC.format.eur(duty - caseFee - shipFee) + '</span>' +
      '<span class="stake-label">' + t('overview.saving') + '</span></p>' +
      '<details class="cost-details"><summary>' + t('design.costDetails') + '</summary>' +
      '<dl class="data-list">' +
      FOC.ui.dataRow(t('overview.orderValue'), FOC.format.eur(value)) +
      FOC.ui.dataRow(t('overview.dutyWithout', { rate: legal.dutyWithoutPreference }), FOC.format.eur(duty)) +
      FOC.ui.dataRow(t('overview.dutyWith', { rate: legal.dutyWithPreference }), FOC.format.eur(0)) +
      FOC.ui.dataRow(t('overview.fees'), FOC.format.eur(caseFee + shipFee)) +
      '</dl></details>' +
      '<p class="fine">' + t('overview.feesDetail', {
        caseFee: FOC.format.eur(caseFee),
        shipFee: FOC.format.eur(shipFee)
      }) + ' ' + t('overview.dutyNote') + '</p>' +
      '</aside>'
    );
  }

  /** The newest entries of the history, so a returning user sees what changed. */
  function activityBlock() {
    return (
      '<details class="activity-details"><summary>' + FOC.icon('clock', 'icon-small') +
      '<span>' + t('overview.activity') + '</span>' + FOC.icon('chevronDown', 'icon-small disclosure-chevron') + '</summary>' +
      '<div class="activity-body">' + FOC.ui.historyList(VIEWER, 4) +
        '<p class="quiet-action"><a href="' + styleRoute() + '?tab=history">' + t('overview.allActivity') + '</a></p></div></details>'
    );
  }

  function renderDashboard() {
    var rows = styleRows();
    var counters = FOC.rules.dashboardCounters(rows);

    var table =
      '<div class="table-card">' +
      '<table class="data-table styles-table">' +
      '<thead><tr>' +
      '<th scope="col">' + t('label.dashboard.colStyle') + '</th>' +
      '<th scope="col">' + t('label.dashboard.colProducer') + '</th>' +
      '<th scope="col">' + t('label.dashboard.colRule') + '</th>' +
      '<th scope="col">' + t('label.dashboard.colDocs') + '</th>' +
      '<th scope="col">' + t('label.dashboard.colDeadline') + '</th>' +
      '<th scope="col">' + t('label.dashboard.colUpdate') + '</th>' +
      '</tr></thead><tbody>' +
      rows.map(renderRow).join('') +
      '</tbody></table></div>';

    FOC.ui.shell(
      'styles',
      FOC.ui.pageTitle(t('overview.hello', { name: esc(md().people.anna.name.split(' ')[0]) }), {
        sub: esc(md().companies.musterlabel.name) + ' · ' + t('overview.today', { date: FOC.format.dateLong(FOC.state.now()) })
      }) +
        statusLine() +
        (style() ? orderBlock() : '') +
        '<details class="portfolio-details"' + (style() ? ' open' : '') + '><summary>' + FOC.icon('layers') + '<span>' + t(style() ? 'imp.allStyles' : 'design.examples') + '</span>' + FOC.icon('chevronDown', 'icon-small') + '</summary>' +
        '<ul class="stat-row">' +
        stat('counterStyles', counters.total) +
        stat('counterMeets', counters.meets) +
        stat('counterUnclear', counters.unclear) +
        stat('counterNotMeet', counters.notMeet) +
        stat('counterOpenItems', counters.openItems) +
        '</ul>' +
        table +
        '<p class="fine">' + t('common.importerResponsible') + '</p></details>' +
        (style() ? activityBlock() : '')
    );

    Array.prototype.forEach.call(document.querySelectorAll('[data-style-id]'), function (el) {
      el.addEventListener('click', function (evt) {
        if (evt.target.closest && evt.target.closest('a')) {
          return;
        }
        FOC.router.navigate('#/label/style/' + el.getAttribute('data-style-id'));
      });
    });
  }

  function stat(key, value) {
    return (
      '<li class="stat"><span class="stat-value">' + FOC.format.number(value) + '</span>' +
      '<span class="stat-label">' + t('label.dashboard.' + key) + '</span></li>'
    );
  }

  /**
   * A table row on a wide screen, a card on a phone: every cell carries
   * its column name in data-label, and the stylesheet does the rest.
   */
  function renderRow(row) {
    return (
      '<tr class="row-link" data-style-id="' + esc(row.id) + '">' +
      '<td data-label="' + esc(t('label.dashboard.colStyle')) + '" class="cell-main">' +
      '<a href="#/label/style/' + esc(row.id) + '" class="cell-title">' + esc(row.name) + '</a>' +
      '<span class="cell-sub">' + esc(row.id) + ' · HS ' + esc(row.hs) + '</span></td>' +
      '<td data-label="' + esc(t('label.dashboard.colProducer')) + '">' + esc(row.producer) + '</td>' +
      '<td data-label="' + esc(t('label.dashboard.colRule')) + '">' + FOC.ui.ruleBadge(row.result) + '</td>' +
      '<td data-label="' + esc(t('label.dashboard.colDocs')) + '">' + FOC.ui.docBadge(row.docStatus) + '</td>' +
      '<td data-label="' + esc(t('label.dashboard.colDeadline')) + '">' +
      (row.deadline ? FOC.ui.timePair(row.deadline, 'stacked') : t('common.none')) + '</td>' +
      '<td data-label="' + esc(t('label.dashboard.colUpdate')) + '">' + FOC.format.date(row.lastUpdate) + '</td>' +
      '</tr>'
    );
  }

  // ----------------------------------------------------------- new style

  /**
   * The new style form. Everything except the fabric plan is fixed: the
   * demo follows one chain, and a made-up style would not match the
   * documents that belong to it.
   */
  function renderNewStyle() {
    if (style()) {
      FOC.router.navigate(styleRoute());
      return;
    }
    var d = md().demoStyle;

    FOC.ui.shell(
      'styles',
      FOC.ui.pageTitle(t('label.newStyle.title')) +
        FOC.ui.card(
          t('label.newStyle.summary'),
          '<dl class="data-list">' +
            FOC.ui.dataRow(t('style.name'), d.name) +
            FOC.ui.dataRow(t('style.garmentTypeLabel'), t(d.garmentTypeKey)) +
            FOC.ui.dataRow(t('style.cn'), d.cnCode + ' – ' + d.cnDescription) +
            FOC.ui.dataRow(t('style.material'), d.material) +
            FOC.ui.dataRow(t('style.producer'), md().companies[d.producer].name) +
            FOC.ui.dataRow(t('style.order'), 'PO ' + d.purchaseOrder + ' · ' + FOC.format.number(d.quantity) + ' ' +
              t('unit.pcs') + ' · ' + t(d.shipmentMonthKey)) +
            '</dl>' +
            '<p class="fine">' + t('style.fixedInPrototype') + '</p>'
        ) +
        FOC.ui.card(
          t('style.fabricPlan'),
          '<p class="muted">' + t('fabricPlan.helper') + '</p>' +
            fabricPlanRadios('imported', 'CN') +
            FOC.ui.notice(t('label.newStyle.feeBox', { fee: FOC.format.eur(md().fees.caseFeeEur) }))
        ) +
        '<div class="action-bar">' +
        '<a class="btn btn-secondary" href="#/label/dashboard">' + t('common.cancel') + '</a>' +
        '<button type="button" class="btn btn-primary" id="btn-create-style">' +
        t('label.newStyle.create') + '</button>' +
        '</div>',
      { narrow: true, back: '#/label/dashboard', backLabel: t('nav.styles') }
    );

    wireFabricPlanRadios();
    document.getElementById('btn-create-style').addEventListener('click', function () {
      var chosen = readFabricPlan();
      if (FOC.ui.showActionResult(FOC.actions.createStyle(chosen.plan, chosen.country), t('toast.styleCreated'))) {
        FOC.router.navigate(styleRoute());
      }
    });
  }

  function fabricPlanRadios(selectedPlan, selectedCountry) {
    var options = md().fabricPlans
      .map(function (p) {
        return (
          '<label class="choice">' +
          '<input type="radio" name="fabric-plan" value="' + p.key + '"' + (p.key === selectedPlan ? ' checked' : '') + ' />' +
          '<span>' + t('fabricPlan.' + p.key) + '</span></label>'
        );
      })
      .join('');

    return (
      '<fieldset class="choice-group"><legend class="visually-hidden">' + t('style.fabricPlan') + '</legend>' +
      options +
      '<div class="field field-nested" id="plan-country-field"' + (selectedPlan === 'imported' ? '' : ' hidden') + '>' +
      '<label for="plan-country">' + t('fabricPlan.countryLabel') + '</label>' +
      '<select id="plan-country">' +
      md().importedFabricCountries
        .map(function (c) {
          return '<option value="' + c + '"' + (c === selectedCountry ? ' selected' : '') + '>' + t('country.' + c) + '</option>';
        })
        .join('') +
      '</select></div></fieldset>'
    );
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

  // ---------------------------------------------------------- style file

  function renderStyleFile(params) {
    var readOnly = md().readOnlyStyles.filter(function (r) {
      return r.id === params.id;
    })[0];
    if (readOnly) {
      renderReadOnlyStyle(readOnly);
      return;
    }
    if (params.id !== md().demoStyle.id || !style()) {
      FOC.router.navigate('#/label/dashboard');
      return;
    }

    var s = style();
    var d = md().demoStyle;
    var rule = FOC.rules.ruleResult(VIEWER);
    var tab = FOC.router.queryParam('tab') || 'overview';

    FOC.ui.shell(
      'styles',
      FOC.ui.pageTitle(d.name, {
        sub: esc(d.id) + ' · HS ' + esc(d.hsSubheading) + ' · ' + esc(md().companies[d.producer].name)
      }) +
        FOC.ui.stepper(VIEWER) +
        actionCard(s, rule) +
        FOC.ui.resultCards(VIEWER, { itemList: evidenceSummary() }) +
        tabBar(tab) +
        '<div class="tab-panel">' + tabPanel(tab, s) + '</div>',
      { back: '#/label/dashboard', backLabel: t('nav.styles') }
    );

    wireStyleFile(s);
  }

  /** The three documents under the document badge, in the importer's wording. */
  function evidenceSummary() {
    if (!style().request) {
      return '<p class="muted">' + t('imp.docsAfterRequest') + '</p>';
    }
    return (
      '<ul class="mini-list">' +
      FOC.rules.EARLY_ITEMS.map(function (id) {
        return '<li><span>' + t('item.' + id + '.title') + '</span>' + FOC.ui.itemBadge(id, VIEWER) + '</li>';
      }).join('') +
      '</ul>'
    );
  }

  /**
   * What the importer can do right now. Driven by the same keyword as
   * the overview's next-step card, so the two can never disagree.
   */
  function actionCard(s, rule) {
    var kind = FOC.rules.nextLabelStep();
    var producer = md().companies.contohgarmen.name;
    var body = '';
    var actions = '';

    if (kind === 'notMet') {
      body =
        '<h2>' + t('label.styleFile.howToMeet') + '</h2>' +
        '<p>' + t('label.styleFile.howToMeetBody') + '</p>' +
        '<p><a href="#/label/learn/LC2">' + FOC.ui.contentHtml(md().getLearnCard('LC2').title) + '</a></p>';
      actions = '<button type="button" class="btn btn-primary" id="btn-change-plan">' + t('fabricPlan.change') + '</button>';
    } else if (kind === 'undecided') {
      body = '<h2>' + t('next.undecided.title') + '</h2><p>' + t('next.undecided.text') + '</p>';
      actions = '<button type="button" class="btn btn-primary" id="btn-change-plan">' + t('fabricPlan.change') + '</button>';
    } else if (kind === 'request') {
      body = '<h2>' + t('next.request.title') + '</h2><p>' + t('next.request.text', { producer: esc(producer) }) + '</p>';
      actions =
        '<button type="button" class="btn btn-primary" id="btn-request">' + FOC.icon('send', 'icon-small') +
        '<span>' + t('label.styleFile.requestEvidence') + '</span></button>' +
        '<button type="button" class="btn btn-secondary" id="btn-change-plan">' + t('fabricPlan.change') + '</button>';
    } else {
      // The request is out: say where it stands.
      var dewi = md().people.dewi;
      body =
        '<p class="muted">' + t('label.styleFile.requestSent', {
          name: esc(dewi.name),
          company: esc(producer),
          date: FOC.format.date(s.request.sentAt),
          deadline: FOC.format.timePair(s.request.dueAt, VIEWER)
        }) + '</p>';

      if (kind === 'notMetData') {
        body += '<p>' + t('label.styleFile.doesNotMeetAfterData') + '</p>' +
          '<p><a href="#/label/learn/LC2">' + FOC.ui.contentHtml(md().getLearnCard('LC2').title) + '</a></p>';
      } else if (rule.code === 'R6') {
        body += '<p>' + t('label.styleFile.unclearR6') + '</p>';
      } else if (demo().shipment) {
        body += '<p><a href="#/label/shipments">' +
          t('label.styleFile.openShipment', { id: demo().shipment.id }) + '</a></p>';
      } else if (kind === 'waitShipment') {
        body += '<p>' + t('next.waitShipment.text', { producer: esc(producer) }) + '</p>';
      }

      // A reminder only makes sense while the exporter still has open steps.
      if (!demo().shipment && !FOC.rules.readyForShipment()) {
        actions = '<button type="button" class="btn btn-secondary" id="btn-reminder">' +
          FOC.icon('clock', 'icon-small') + '<span>' + t('label.styleFile.sendReminder') + '</span></button>';
      }
    }

    return (
      '<section class="foc-card action-card">' + body +
      (actions ? '<div class="card-actions">' + actions + '</div>' : '') +
      '</section>'
    );
  }

  function tabBar(active) {
    var tabs = [
      ['overview', 'label.styleFile.tabOverview'],
      ['rule', 'label.styleFile.tabRule'],
      ['checklist', 'label.styleFile.tabChecklist'],
      ['history', 'label.styleFile.tabHistory']
    ];
    return (
      '<nav class="tabs" aria-label="' + esc(md().demoStyle.name) + '">' +
      tabs
        .map(function (tab) {
          var isActive = tab[0] === active;
          return (
            '<a class="tab' + (isActive ? ' is-active' : '') + '"' + (isActive ? ' aria-current="page"' : '') +
            ' href="' + styleRoute() + '?tab=' + tab[0] + '">' + t(tab[1]) + '</a>'
          );
        })
        .join('') +
      '</nav>'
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
      return FOC.ui.card('', FOC.ui.historyList(VIEWER)) + exportRecordsBlock();
    }
    return overviewPanel(s);
  }

  function overviewPanel(s) {
    var d = md().demoStyle;
    var legal = md().legal;
    var planText = s.fabricPlan === 'imported'
      ? t('fabricPlan.importedWithCountry', { country: t('country.' + s.fabricCountry) })
      : t('fabricPlan.' + s.fabricPlan);

    return FOC.ui.card(
      '',
      '<dl class="data-list">' +
        FOC.ui.dataRow(t('style.garmentTypeLabel'), t(d.garmentTypeKey)) +
        FOC.ui.dataRow(t('style.cn'), d.cnCode + ' – ' + d.cnDescription) +
        FOC.ui.dataRow(t('style.material'), d.material) +
        FOC.ui.dataRow(t('style.order'), 'PO ' + d.purchaseOrder + ' · ' + FOC.format.number(d.quantity) + ' ' + t('unit.pcs')) +
        FOC.ui.dataRow(t('style.fabricPlan'), planText) +
        '</dl>' +
        (s.planLocked ? FOC.ui.notice(t('style.planLocked'), 'lock') : '') +
        '<p class="fine">' + t('legal.dutyLine', {
          without: legal.dutyWithoutPreference,
          with: legal.dutyWithPreference
        }) + '<br />' +
        t('style.createdBy', { date: FOC.format.date(s.createdAt), name: esc(md().people.anna.name) }) + ' ' +
        t('style.caseFeeRecorded', { fee: FOC.format.eur(md().fees.caseFeeEur) }) + '</p>'
    );
  }

  /** The rule tab quotes the rule text itself, so nobody has to trust a paraphrase. */
  function rulePanel() {
    var legal = md().legal;
    return FOC.ui.card(
      '',
      '<dl class="data-list">' +
        FOC.ui.dataRow(t('rule.ruleText'), '<q lang="en">' + esc(legal.ruleQuote) + '</q>', true) +
        FOC.ui.dataRow(t('rule.plainLanguage'), t('rule.plainText')) +
        FOC.ui.dataRow(t('rule.productType'), '<q lang="en">' + esc(legal.productTypeQuote) + '</q>', true) +
        FOC.ui.dataRow(t('rule.othersRule'), '<q lang="en">' + esc(legal.othersRuleQuote) + '</q><br />' +
          esc(t('rule.othersNotApplicable')), true) +
        '</dl>' +
        '<p class="fine"><span lang="en">' + esc(legal.annex) + '</span> · ' + t('legal.ruleSource') + '</p>' +
        FOC.ui.legalNote() +
        '<p><a href="#/label/learn/LC1">' + FOC.ui.contentHtml(md().getLearnCard('LC1').title) + '</a> · ' +
        '<a href="#/label/learn/LC2">' + FOC.ui.contentHtml(md().getLearnCard('LC2').title) + '</a></p>'
    );
  }

  /**
   * The evidence list, E0 to E3. The importer sees a document only if
   * the producer chose to share it; otherwise it sees the status and a
   * lock - the honest picture of what it knows.
   */
  function checklistPanel() {
    var s = style();
    if (!s.request) {
      return FOC.ui.emptyState('listChecks', t('docStatus.notRequested'), t('imp.docsAfterRequest'));
    }
    var producer = md().companies.contohgarmen.name;

    var e0 =
      '<li class="list-row">' +
      '<div class="list-row-main"><span class="list-row-title">' + t('item.E0.title') + '</span>' +
      '<span class="list-row-sub">' + (s.productionData
        ? t('label.styleFile.e0Text', { knitting: FOC.rules.knittingText(VIEWER), makingUp: FOC.rules.makingUpText() })
        : t('label.styleFile.e0Needed')) + '</span></div>' +
      '<div class="list-row-end">' + (s.productionData
        ? FOC.ui.badge('complete', t('itemState.complete'))
        : FOC.ui.badge('needed', t('itemState.needed'))) + '</div></li>';

    var rows = FOC.rules.EARLY_ITEMS.map(function (id) {
      var provider = id === 'E2' ? producer + ' (' + t('item.millViaProducer') + ')' : producer;
      var view = FOC.rules.labelMaySee(id)
        ? '<button type="button" class="btn btn-secondary btn-small" data-view-doc="' + id + '">' +
          FOC.icon('eye', 'icon-small') + '<span>' + t('common.view') + '</span></button>'
        : '';
      return (
        '<li class="list-row">' +
        '<div class="list-row-main"><span class="list-row-title">' + t('item.' + id + '.title') + '</span>' +
        '<span class="list-row-sub">' + t('item.providedBy') + ': ' + esc(provider) + '</span></div>' +
        '<div class="list-row-end">' + FOC.ui.itemBadge(id, VIEWER) + view + '</div></li>'
      );
    }).join('');

    return '<ul class="list-card">' + e0 + rows + '</ul>' + exportRecordsBlock();
  }

  function exportRecordsBlock() {
    return (
      '<div class="quiet-action">' +
      '<button type="button" class="btn btn-secondary btn-small" id="btn-export-records">' +
      FOC.icon('printer', 'icon-small') + '<span>' + t('label.styleFile.exportRecords') + '</span></button>' +
      '<span class="fine">' + t('label.styleFile.exportRecordsNote') + '</span></div>'
    );
  }

  function wireStyleFile(s) {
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
        // A reminder respects the other person's working hours (NFR08).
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
      bodyHtml: '<p class="muted">' + t('fabricPlan.helper') + '</p>' + fabricPlanRadios(s.fabricPlan, s.fabricCountry || 'CN'),
      confirmLabel: t('common.saveAndCheck'),
      onOpen: wireFabricPlanRadios,
      onConfirm: function () {
        var chosen = readFabricPlan();
        if (!FOC.ui.showActionResult(FOC.actions.changeFabricPlan(chosen.plan, chosen.country), t('toast.planChanged'))) {
          return false;
        }
        FOC.router.rerender();
        return true;
      }
    });
  }

  /** The compact view of a read-only example: enough to understand, nothing to do. */
  function renderReadOnlyStyle(r) {
    FOC.ui.shell(
      'styles',
      FOC.ui.pageTitle(r.name, {
        sub: esc(r.id) + ' · HS ' + esc(r.hsSubheading) + ' · ' + esc(md().companies[r.producer].name)
      }) +
        FOC.ui.card(
          '',
          '<div class="badge-row">' + FOC.ui.ruleBadge(r.result) +
            FOC.ui.docBadge({ state: r.docState, complete: r.docComplete, total: r.docTotal }) + '</div>' +
            '<p class="result-reason">' + t(r.reasonKey) + '</p>' +
            '<p class="fine">' + t(r.ruleNameKey) + ' · ' + t('style.lastUpdate') + ': ' + FOC.format.date(r.lastUpdate) + '</p>' +
            FOC.ui.legalNote() +
            FOC.ui.notice(t('readonly.note'))
        ),
      { narrow: true, back: '#/label/dashboard', backLabel: t('nav.styles') }
    );
  }

  // ------------------------------------------------------ request dialog

  /**
   * Two details matter here. The required items cannot be unticked:
   * they follow from the rule, not from a preference. And the deadline
   * time is always read as Jakarta time, whatever the importer's own
   * clock says, because the deadline is the producer's.
   */
  function openRequestDialog() {
    var dewi = md().people.dewi;
    var lang = FOC.i18n.current === 'de' ? 'de' : 'en';
    var defaultDue = { day: '2028-09-15', time: '17:00' };

    FOC.ui.dialog({
      title: t('label.request.title'),
      wide: true,
      bodyHtml:
        '<p class="eyebrow">' + t('label.request.recipient') + '</p>' +
        FOC.ui.personCard('dewi') +
        '<p class="eyebrow">' + t('label.request.items') + '</p>' +
        '<ul class="check-list">' +
        ['E0', 'E1', 'E2', 'E3'].map(function (id) {
          return '<li class="is-done">' + FOC.icon('circleCheck', 'icon-small') +
            '<span>' + t('item.' + id + '.title') + '</span></li>';
        }).join('') +
        '</ul>' +
        '<p class="fine">' + t('item.requiredForRule') + '</p>' +
        '<div class="field-row">' +
        '<div class="field"><label for="req-date">' + t('label.request.deadline') + '</label>' +
        '<input type="date" id="req-date" value="' + defaultDue.day + '" /></div>' +
        '<div class="field"><label for="req-time">' + t('time.jakarta') + ' (' + t('time.wib') + ')</label>' +
        '<input type="time" id="req-time" value="' + defaultDue.time + '" /></div>' +
        '</div>' +
        '<p class="fine" id="req-preview"></p>' +
        '<div class="field"><label for="req-message">' + t('label.request.message') + '</label>' +
        '<textarea id="req-message" rows="5">' + esc(md().requestMessage[lang]) + '</textarea>' +
        '<p class="field-help">' + t('label.request.translationHint') + ' ' + t('honorific.tip') + '</p></div>',
      confirmLabel: t('label.request.send'),
      onOpen: function () {
        function updatePreview() {
          var day = document.getElementById('req-date').value || defaultDue.day;
          var time = document.getElementById('req-time').value || defaultDue.time;
          document.getElementById('req-preview').innerHTML =
            t('label.request.deadlineZoneNote') + ' ' +
            t('label.request.deadlineResult', {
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
        var result = FOC.actions.sendRequest(FOC.format.deadlineFromJakarta(day, time), text, lang);
        var sent = FOC.ui.showActionResult(result, t('toast.requestSent', { name: dewi.name }), function () {
          FOC.actions.undoSendRequest();
          FOC.router.rerender();
        });
        if (!sent) {
          return false;
        }
        FOC.router.rerender();
        return true;
      }
    });
  }

  // ----------------------------------------------------------- shipments

  function retentionDate(isoDate, years) {
    var d = new Date(isoDate);
    d.setUTCFullYear(d.getUTCFullYear() + years);
    return d.toISOString();
  }

  function renderShipments() {
    var prev = md().previousShipment;
    var ship = demo().shipment;

    var previous = FOC.ui.card(
      esc(prev.id) + ' · ' + esc(prev.styleName),
      '<div class="badge-row">' + FOC.ui.badge('complete', t('label.shipments.statusPackCreated')) + '</div>' +
        '<p>' + t('label.shipments.previous', { date: FOC.format.date(prev.confirmedOn) }) + ' · ' +
        t('shipment.value') + ' ' + FOC.format.eur(prev.invoiceValueEur) + '</p>' +
        '<p class="fine">' + t('label.shipments.noPackView') + '</p>'
    );

    FOC.ui.shell(
      'shipments',
      FOC.ui.pageTitle(t('label.shipments.title')) +
        (ship
          ? currentShipmentCard(ship)
          : FOC.ui.emptyState('truck', t('label.shipments.emptyTitle'), t('label.shipments.empty'))) +
        previous
    );

    var claimBtn = document.getElementById('btn-claim-date');
    if (claimBtn) {
      claimBtn.addEventListener('click', openClaimDateDialog);
    }
  }

  function currentShipmentCard(ship) {
    var s = md().shipment;
    var rule = FOC.rules.ruleResult(VIEWER);
    var check = FOC.rules.exportCheck();
    var packed = !!ship.packCreatedAt;
    var status;
    var actions;

    if (packed) {
      status = FOC.ui.badge('complete', t('label.shipments.statusPackCreated'));
      actions = '<a class="btn btn-primary" href="#/label/pack/' + s.id + '">' + t('label.shipments.viewPack') + '</a>' +
        '<a class="btn btn-secondary" href="#/label/customs/' + s.id + '">' + t('customs.open') + '</a>';
    } else if (rule.result !== FOC.rules.MEETS) {
      status = FOC.ui.badge(rule.result, t('label.shipments.statusRuleNotMet', { result: t('result.' + rule.result) }));
      actions = '<a class="btn btn-secondary" href="#/label/export/' + s.id + '">' + t('label.shipments.checkReadiness') + '</a>';
    } else if (!check.ok) {
      status = FOC.ui.badge('labelInProgress', t('label.shipments.statusWaitingExporter'));
      actions = '<a class="btn btn-secondary" href="#/label/export/' + s.id + '">' + t('label.shipments.checkReadiness') + '</a>';
    } else {
      status = FOC.ui.badge('complete', t('label.shipments.statusReady'));
      actions = '<a class="btn btn-primary" href="#/label/export/' + s.id + '">' + t('label.shipments.createPack') + '</a>';
    }

    var claim = '';
    if (packed) {
      claim = ship.claimDate
        ? FOC.ui.dataRow(t('shipment.claimDate'), FOC.format.date(ship.claimDate))
        : FOC.ui.dataRow(t('shipment.claimDate'), t('shipment.claimDateNotRecorded'));
      if (!ship.claimDate) {
        actions += '<button type="button" class="btn btn-secondary" id="btn-claim-date">' +
          FOC.icon('calendar', 'icon-small') + '<span>' + t('shipment.recordClaimDate') + '</span></button>';
      }
    }

    return FOC.ui.card(
      esc(ship.id) + ' · ' + esc(md().demoStyle.name),
      '<div class="badge-row">' + status + '</div>' +
        '<dl class="data-list">' +
        FOC.ui.dataRow(t('shipment.quantity'), FOC.format.number(s.quantity) + ' ' + t('unit.pcs')) +
        FOC.ui.dataRow(t('shipment.invoice'), s.invoiceNumber + ' · ' + FOC.format.date(s.invoiceDate)) +
        FOC.ui.dataRow(t('shipment.value'), FOC.format.eur(s.invoiceValueEur) + ' (' + t(s.termsKey) + ')') +
        FOC.ui.dataRow(t('shipment.broker'), md().people[s.customsBroker].name + ', ' + md().companies.beispielzoll.name) +
        claim +
        '</dl>' +
        (ship.claimDate
          ? FOC.ui.notice(t('legal.retentionImporter', {
              date: FOC.format.date(retentionDate(ship.claimDate, md().legal.retentionImporterYears)),
              years: md().legal.retentionImporterYears
            }))
          : '') +
        '<div class="card-actions">' + actions + '</div>',
      'shipment-card'
    );
  }

  function openClaimDateDialog() {
    FOC.ui.dialog({
      title: t('shipment.recordClaimDate'),
      bodyHtml:
        '<div class="field"><label for="claim-date">' + t('shipment.claimDate') + '</label>' +
        '<input type="date" id="claim-date" value="' + md().shipment.suggestedClaimDate + '" />' +
        '<p class="field-help">' + t('shipment.claimDateHint') + '</p></div>',
      confirmLabel: t('common.save'),
      onConfirm: function () {
        var value = document.getElementById('claim-date').value;
        if (!value || !FOC.ui.showActionResult(FOC.actions.recordClaimDate(value), t('toast.claimDateRecorded'))) {
          return false;
        }
        FOC.router.rerender();
        return true;
      }
    });
  }

  // -------------------------------------------------------- export check

  /**
   * The export check lists what has to be true. Anything not yet true
   * is shown as an open point in neutral words - what is open, never
   * who is late - and the pack cannot be created until all are met.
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

    var checks =
      '<ul class="check-list">' +
      checkRow(FOC.rules.ruleResult(VIEWER).result === FOC.rules.MEETS, t('pack.checkRule')) +
      checkRow(FOC.rules.docStatus().state === 'complete', t('pack.checkItems', { items: 'E1–E3' })) +
      checkRow(!!style().actualProduction, t('pack.checkActualProduction')) +
      checkRow(FOC.rules.isComplete('E5'), t('pack.checkInvoice')) +
      checkRow(true, t('pack.checkRuleVersion')) +
      '</ul>';

    var blockers = check.ok
      ? ''
      : FOC.ui.card(
          t('pack.blockersTitle'),
          '<ul class="check-list">' +
            check.blockers.map(function (key) {
              return '<li class="is-open">' + FOC.icon('circle', 'icon-small') + '<span>' + t(key) + '</span></li>';
            }).join('') +
            '</ul>' +
            '<p class="next-switch">' + FOC.icon('info', 'icon-small') + '<span>' +
            t('next.demoSwitch', { company: esc(md().companies.contohgarmen.name) }) + ' ' +
            '<a href="#/signin/producer">' + t('next.switchCta') + '</a></span></p>'
        );

    var confirm = check.ok
      ? FOC.ui.card(
          t('pack.confirmTitle') + FOC.ui.helpLink('LC4'),
          '<dl class="data-list">' +
            FOC.ui.dataRow(t('shipment.id'), s.id + ' · ' + md().demoStyle.name) +
            FOC.ui.dataRow(t('shipment.invoice'), t('shipment.statementOnInvoice', { invoice: s.invoiceNumber })) +
            FOC.ui.dataRow(t('shipment.value'), FOC.format.eur(s.invoiceValueEur)) +
            '</dl>' +
            FOC.ui.notice(t('pack.feeBox', {
              rate: md().fees.shipmentRatePercent,
              value: FOC.format.eur(s.invoiceValueEur),
              fee: FOC.format.eur(fee),
              cap: FOC.format.eur(md().fees.shipmentCapEur)
            })) +
            '<label class="choice choice-confirm">' +
            '<input type="checkbox" id="claim-confirm" />' +
            '<span>' + t('pack.claimCheckbox') + '</span></label>' +
            '<div class="card-actions">' +
            '<button type="button" class="btn btn-primary" id="btn-create-pack" disabled>' + t('pack.create') + '</button>' +
            '</div>'
        )
      : '';

    FOC.ui.shell(
      'shipments',
      FOC.ui.pageTitle(t('label.shipments.createPack'), { sub: esc(s.id) + ' · ' + esc(md().demoStyle.name) }) +
        FOC.ui.card(t('pack.checkTitle'), checks) +
        blockers +
        confirm,
      { narrow: true, back: '#/label/shipments', backLabel: t('nav.shipments') }
    );

    var checkbox = document.getElementById('claim-confirm');
    var createBtn = document.getElementById('btn-create-pack');
    if (checkbox && createBtn) {
      checkbox.addEventListener('change', function () {
        createBtn.disabled = !checkbox.checked;
      });
      createBtn.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.createEvidencePack(checkbox.checked), t('toast.packCreated'))) {
          FOC.router.navigate('#/label/pack/' + md().shipment.id);
        }
      });
    }
  }

  function checkRow(done, text) {
    return (
      '<li class="' + (done ? 'is-done' : 'is-open') + '">' +
      FOC.icon(done ? 'circleCheck' : 'circle', 'icon-small') + '<span>' + esc(text) + '</span></li>'
    );
  }

  // ------------------------------------------------------- evidence pack

  /**
   * The evidence pack, laid out to be printed. Its index follows the
   * visibility rules: a document the producer kept to itself is listed
   * as held by the exporter. The pack never hides that a document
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

    var index = FOC.rules.EARLY_ITEMS.map(function (id) {
      var visible = FOC.rules.labelMaySee(id);
      return (
        '<li class="list-row">' +
        '<div class="list-row-main"><span class="list-row-title">' + id + ' · ' + t('item.' + id + '.title') + '</span>' +
        '<span class="list-row-sub">' + (visible ? t('pack.included') : t('pack.heldByExporter')) + '</span></div>' +
        '<div class="list-row-end">' + FOC.icon(visible ? 'circleCheck' : 'lock', 'icon-small') + '</div></li>'
      );
    }).join('');

    var included = FOC.rules.EARLY_ITEMS.filter(FOC.rules.labelMaySee)
      .map(function (id) {
        return '<h3>' + t('item.' + id + '.title') + '</h3>' + documentBlock(id);
      })
      .join('');

    FOC.ui.shell(
      'shipments',
      '<div class="pack-toolbar no-print">' +
        '<button type="button" class="btn btn-primary" id="btn-print-pack">' +
        FOC.icon('printer', 'icon-small') + '<span>' + t('common.print') + '</span></button>' +
        '<button type="button" class="btn btn-secondary" id="btn-share-pack">' +
        FOC.icon('share2', 'icon-small') + '<span>' + t('pack.share') + '</span></button>' +
        '<a class="btn btn-secondary" href="#/label/customs/' + esc(s.id) + '">' +
        FOC.icon('send', 'icon-small') + '<span>' + t('customs.open') + '</span></a>' +
        '</div>' +
        '<article class="foc-card pack-doc">' +
        '<header class="pack-cover">' +
        '<h1>' + t('pack.title') + '</h1>' +
        '<dl class="data-list">' +
        FOC.ui.dataRow(t('shipment.id'), s.id) +
        FOC.ui.dataRow(t('pack.importer'), md().companies.musterlabel.name + ', ' + md().companies.musterlabel.city) +
        FOC.ui.dataRow(t('pack.exporter'), md().companies.contohgarmen.name + ', ' + md().companies.contohgarmen.city) +
        FOC.ui.dataRow(t('shipment.invoice'), s.invoiceNumber + ' · ' + FOC.format.date(s.invoiceDate) + ' · ' +
          FOC.format.eur(s.invoiceValueEur)) +
        FOC.ui.dataRow(t('shipment.claimDate'), ship.claimDate
          ? FOC.format.date(ship.claimDate)
          : t('shipment.claimDateNotRecorded')) +
        '</dl>' +
        '<p>' + t('pack.statementIncluded') + '</p>' +
        '<p class="fine">' + t('pack.createdBy', {
          date: FOC.format.date(ship.packCreatedAt),
          name: esc(md().people.anna.name)
        }) + ' · ' + t('pack.preparedFor') + '</p>' +
        '</header>' +
        '<section><h2>' + t('pack.sectionProductRule') + '</h2>' +
        '<dl class="data-list">' +
        FOC.ui.dataRow(t('style.id'), d.id + ' ' + d.name + ' · CN ' + d.cnCode) +
        FOC.ui.dataRow(t('rule.ruleText'), '<span lang="en">' +
          esc(legal.ruleQuote + ' (' + legal.annex + ', ' + legal.ruleSet + ')') + '</span>', true) +
        FOC.ui.dataRow(t('rule.selfCheck'), t('result.' + FOC.rules.ruleResult(VIEWER).result) + '. ' +
          FOC.rules.reasonText(VIEWER)) +
        '</dl></section>' +
        '<section><h2>' + t('pack.sectionInvoice') + '</h2>' + documentBlock('E5') + '</section>' +
        '<section><h2>' + t('pack.sectionIndex') + '</h2>' +
        '<p>' + t('pack.e0Line', { knitting: FOC.rules.knittingText(VIEWER), makingUp: FOC.rules.makingUpText() }) + ' ' +
        (style().actualProduction
          ? t('pack.e4Line', { date: FOC.format.date(style().actualProduction.confirmedAt) })
          : '') + '</p>' +
        '<ul class="list-card">' + index + '</ul>' + included + '</section>' +
        '<section><h2>' + t('pack.sectionHistory') + '</h2>' + FOC.ui.historyList(VIEWER) + '</section>' +
        '<section><h2>' + t('pack.sectionRecords') + '</h2>' +
        '<p>' + t('pack.recordsNote') + '</p>' +
        (ship.claimDate
          ? '<p>' + t('legal.retentionImporter', {
              date: FOC.format.date(retentionDate(ship.claimDate, legal.retentionImporterYears)),
              years: legal.retentionImporterYears
            }) + '</p>'
          : '') +
        '<p class="fine">' + t('legal.retentionStorageNote') + '</p>' +
        '</section>' +
        '</article>',
      { back: '#/label/shipments', backLabel: t('nav.shipments') }
    );

    document.getElementById('btn-print-pack').addEventListener('click', function () {
      window.print();
    });
    document.getElementById('btn-share-pack').addEventListener('click', function () {
      var broker = md().people[md().shipment.customsBroker];
      FOC.ui.dialog({
        title: t('pack.shareDialogTitle'),
        bodyHtml:
          '<p>' + t('pack.shareDialogBody', { name: esc(broker.name), company: esc(md().companies.beispielzoll.name) }) + '</p>' +
          '<p><code>https://share.example/pack/' + esc(md().shipment.id) + '</code></p>' +
          '<p class="fine">' + t('pack.shareDialogNote') + '</p>',
        hideCancel: true,
        confirmLabel: t('common.close')
      });
    });
  }

  // ------------------------------------- data for the import declaration

  /**
   * The data the customs broker needs for the import declaration with
   * the CEPA preference claim, taken from the checked style file so that
   * nobody types them in twice (lecturer feedback, November 2026: "one button,
   * and the data go into the EU systems").
   *
   * What WeaveBridge knows is listed apart from what only the broker can
   * add (customs value, mass, the current document code). The app files
   * nothing with customs: the broker does, in ATLAS. Sending is simulated
   * like the share link; the data file is real and made in the browser.
   */
  function customsDataSet() {
    var s = md().shipment;
    var d = md().demoStyle;
    var imp = md().companies.musterlabel;
    var exp = md().companies.contohgarmen;
    var ship = demo().shipment;
    var eori = imp.identifiers.filter(function (x) { return x.indexOf('EORI') === 0; })[0] || '';
    return {
      format: 'WeaveBridge customs hand-over, draft 0.1 (prototype, demo data)',
      note: 'Self-check, not a legal decision. The customs broker checks every value and files the declaration.',
      shipment: s.id,
      importer: { name: imp.name, city: imp.city, country: imp.country, eori: eori.replace(/^EORI\s*/, '') },
      exporter: { name: exp.name, city: exp.city, country: exp.country, exporterReference: null },
      goods: [{
        style: d.id,
        description: d.name + ', ' + d.material,
        cnCode: d.cnCode.replace(/\s/g, ''),
        quantity: s.quantity,
        unit: 'pcs',
        countryOfOrigin: 'ID'
      }],
      preference: {
        agreement: 'EU-Indonesia CEPA',
        preferenceCode: '300',
        countryOfPreferentialOrigin: 'ID',
        toBeConfirmedByBroker: true
      },
      proofOfOrigin: {
        type: 'statement on origin',
        onDocument: 'commercial invoice',
        invoiceNumber: s.invoiceNumber,
        invoiceDate: s.invoiceDate,
        documentCode: null
      },
      value: {
        invoiceValue: s.invoiceValueEur,
        currency: 'EUR',
        incoterms: 'FOB Tanjung Priok',
        customsValue: null
      },
      selfCheck: {
        result: FOC.rules.ruleResult(VIEWER).result,
        ruleSet: md().legal.ruleSet,
        evidencePack: s.id,
        evidencePackCreated: ship.packCreatedAt
      },
      addedByBroker: ['value.customsValue', 'netMass', 'packages', 'proofOfOrigin.documentCode',
        'exporter.exporterReference', 'transport']
    };
  }

  function downloadCustomsFile() {
    var data = customsDataSet();
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = data.shipment + '_customs-data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    FOC.ui.toast(t('customs.toastDownloaded'));
  }

  function renderCustoms() {
    var ship = demo().shipment;
    if (!ship || !ship.packCreatedAt) {
      FOC.router.navigate('#/label/shipments');
      return;
    }
    var s = md().shipment;
    var d = md().demoStyle;
    var legal = md().legal;
    var imp = md().companies.musterlabel;
    var exp = md().companies.contohgarmen;
    var broker = md().people[s.customsBroker];
    var brokerCompany = md().companies[broker.company];
    var eori = imp.identifiers.filter(function (x) { return x.indexOf('EORI') === 0; })[0] || '';
    var sent = !!ship.customsSentAt;

    var status = sent
      ? '<div class="badge-row">' + FOC.ui.badge('complete', t('customs.sent')) + '</div>' +
        '<p>' + t('customs.statusSent', {
          name: esc(broker.name),
          company: esc(brokerCompany.name),
          date: FOC.format.date(ship.customsSentAt)
        }) + '</p>' +
        '<p class="fine">' + t('customs.simulatedNote') + '</p>'
      : '<p>' + t('customs.statusNotSent') + '</p>';

    var actions =
      '<div class="card-actions">' +
      (sent ? '' : '<button type="button" class="btn btn-primary" id="btn-send-customs">' +
        FOC.icon('send', 'icon-small') + '<span>' + t('customs.send') + '</span></button>') +
      '<button type="button" class="btn btn-secondary" id="btn-download-customs">' +
      FOC.icon('download', 'icon-small') + '<span>' + t('customs.download') + '</span></button>' +
      '</div>' +
      '<p class="fine">' + (sent ? '' : t('customs.sendHint') + ' ') + t('customs.downloadHint') + '</p>';

    var fromApp =
      '<dl class="data-list">' +
      FOC.ui.dataRow(t('customs.row.importer'), imp.name + ', ' + imp.city + ' · ' + eori) +
      FOC.ui.dataRow(t('customs.row.exporter'), exp.name + ', ' + exp.city) +
      FOC.ui.dataRow(t('customs.row.goods'), d.name + ' · ' + d.material) +
      FOC.ui.dataRow(t('customs.row.commodity'), d.cnCode) +
      FOC.ui.dataRow(t('customs.row.quantity'), FOC.format.number(s.quantity) + ' ' + t('unit.pcs')) +
      FOC.ui.dataRow(t('customs.row.origin'), t('country.ID')) +
      FOC.ui.dataRow(t('customs.row.preference'), t('customs.value.preference')) +
      FOC.ui.dataRow(t('customs.row.proof'), t('customs.value.proof', {
        invoice: esc(s.invoiceNumber),
        date: FOC.format.date(s.invoiceDate)
      }), true) +
      FOC.ui.dataRow(t('customs.row.invoiceValue'), FOC.format.eur(s.invoiceValueEur) + ' (' + t(s.termsKey) + ')') +
      FOC.ui.dataRow(t('customs.row.selfCheck'), t('result.' + FOC.rules.ruleResult(VIEWER).result) + ' · ' +
        legal.ruleSet + '. ' + t('common.selfCheckNote')) +
      FOC.ui.dataRow(t('customs.row.evidence'), '<a href="#/label/pack/' + esc(s.id) + '">' +
        t('customs.value.evidence', { id: esc(s.id), date: FOC.format.date(ship.packCreatedAt) }) + '</a>', true) +
      '</dl>' +
      FOC.ui.notice(t('customs.duty', {
        without: FOC.format.eur(s.invoiceValueEur * legal.dutyWithoutPreference / 100),
        'with': FOC.format.eur(s.invoiceValueEur * legal.dutyWithPreference / 100)
      }));

    var byBroker =
      '<dl class="data-list">' +
      ['customsValue', 'netMass', 'documentCode', 'exporterRef', 'transport'].map(function (k) {
        return FOC.ui.dataRow(t('customs.row.' + k), t('customs.value.' + k));
      }).join('') +
      '</dl>';

    var path =
      '<ol class="thread is-vertical">' +
      ['app', 'broker', 'atlas', 'back'].map(function (k) {
        return (
          '<li class="thread-step' + (k === 'app' ? ' is-mine' : '') + '">' +
          '<span class="thread-knot" aria-hidden="true"></span>' +
          '<span class="thread-title">' + t('customs.path.' + k + '.title') + '</span>' +
          '<span class="thread-text">' + t('customs.path.' + k + '.text') + '</span>' +
          '</li>'
        );
      }).join('') +
      '</ol>' +
      '<p class="fine">' + t('customs.hub') + '</p>' +
      '<p class="fine">' + t('customs.asOf') + ' <a href="#/label/parties">' + t('parties.nav') + '</a></p>';

    FOC.ui.shell(
      'shipments',
      FOC.ui.pageTitle(t('customs.title'), { sub: esc(s.id) + ' · ' + esc(d.name) }) +
        '<p class="page-intro">' + t('customs.intro') + '</p>' +
        FOC.ui.card(t('customs.handOver'), status + actions, 'customs-send') +
        FOC.ui.card(t('customs.fromAppTitle'), fromApp) +
        FOC.ui.card(t('customs.brokerTitle'), byBroker, 'is-muted') +
        FOC.ui.card(t('customs.pathTitle'), path),
      { narrow: true, back: '#/label/pack/' + s.id, backLabel: t('label.shipments.viewPack') }
    );

    var sendBtn = document.getElementById('btn-send-customs');
    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        if (FOC.ui.showActionResult(FOC.actions.sendCustomsData(), t('customs.toastSent', { name: broker.name }))) {
          FOC.router.rerender();
        }
      });
    }
    document.getElementById('btn-download-customs').addEventListener('click', downloadCustomsFile);
  }

  function documentBlock(itemId) {
    var item = FOC.rules.item(itemId);
    if (!item || item.state !== 'complete') {
      return '';
    }
    var doc = md().documentForItem(itemId);
    return (
      '<div class="doc-pair">' +
      '<figure class="doc-figure"><img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" width="600" height="850" decoding="async" /></figure>' +
      FOC.views.shared.fieldTable(itemId) +
      '</div>'
    );
  }

  function registerRoutes() {
    FOC.router.register('#/label/dashboard', renderDashboard);
    FOC.router.register('#/label/new', renderNewStyle);
    FOC.router.register('#/label/style/:id', renderStyleFile);
    FOC.router.register('#/label/shipments', renderShipments);
    FOC.router.register('#/label/export/:id', renderExportCheck);
    FOC.router.register('#/label/pack/:id', renderPack);
    FOC.router.register('#/label/customs/:id', renderCustoms);
  }

  return {
    registerRoutes: registerRoutes,
    retentionDate: retentionDate
  };
})();
