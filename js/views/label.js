/*
 * js/views/label.js
 *
 * Screens for the German label role (L1-L6, spec section 6), laid out
 * with a sidebar on laptops (spec: "on laptops a sidebar with
 * Dashboard, Evidence packs, Learn, Learning circles, Company").
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.label = (function () {
  // ---------- Sidebar (shared chrome for every label screen) ----------

  var sidebarLinks = [
    { key: 'dashboard', route: '#/label/dashboard', icon: 'layoutDashboard', labelKey: 'nav.dashboard' },
    { key: 'evidencePacks', route: '#/label/evidence-packs', icon: 'package', labelKey: 'nav.evidencePacks' },
    { key: 'learn', route: '#/learn', icon: 'bookOpen', labelKey: 'nav.learn' },
    { key: 'circles', route: '#/circles', icon: 'messageCircle', labelKey: 'nav.circles' },
    { key: 'company', route: '#/label/company', icon: 'building', labelKey: 'nav.company' }
  ];

  function renderSidebar(activeKey) {
    document.getElementById('app-bottomnav').innerHTML = '';
    document.documentElement.style.setProperty('--bottomnav-height', '0px');

    var el = document.getElementById('app-sidebar');
    if (!el) {
      return;
    }
    el.innerHTML =
      '<nav class="sidebar-nav" aria-label="' + t('nav.dashboard') + '">' +
      sidebarLinks
        .map(function (link) {
          var current = link.key === activeKey ? ' aria-current="page"' : '';
          return (
            '<a class="sidebar-link" href="' + link.route + '"' + current + '>' +
            FOC.icon(link.icon) +
            '<span>' + t(link.labelKey) + '</span></a>'
          );
        })
        .join('') +
      '</nav>';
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

  function companyName(companyId) {
    if (companyId === 'company-mill') {
      return FOC.mockData.companies.mill.displayNameToLabel + ' (' + t('company.identityConfidential') + ')';
    }
    var match = Object.keys(FOC.mockData.companies)
      .map(function (k) {
        return FOC.mockData.companies[k];
      })
      .filter(function (c) {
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

  function formatDeadline(isoDate) {
    if (!isoDate) {
      return t('dashboard.noDeadline');
    }
    return FOC.i18n.format.date(new Date(isoDate + 'T00:00:00'));
  }

  // ---------- L1 Dashboard ----------

  function styleRowData(style) {
    return {
      style: style,
      rule: FOC.mockData.computeRuleResult(style),
      docStatus: FOC.mockData.computeDocumentStatus(style),
      deadline: FOC.mockData.nextDeadline(style)
    };
  }

  function renderDashboard() {
    renderSidebar('dashboard');
    var main = document.getElementById('app-main');
    var styles = FOC.state.get('styles') || [];

    if (styles.length === 0) {
      main.innerHTML =
        '<section>' +
        '<div class="screen-header"><h1>' + t('nav.dashboard') + '</h1>' + newStyleButton() + '</div>' +
        FOC.ui.emptyState('layoutDashboard', t('dashboard.empty')) +
        '</section>';
      wireNewStyleButton();
      return;
    }

    var rows = styles.map(styleRowData);

    main.innerHTML =
      '<section>' +
      '<div class="screen-header"><h1>' + t('nav.dashboard') + '</h1>' + newStyleButton() + '</div>' +
      '<table class="data-table desktop-only">' +
      '<thead><tr>' +
      '<th>' + t('dashboard.colStyle') + '</th>' +
      '<th>' + t('dashboard.colProducer') + '</th>' +
      '<th>' + t('dashboard.colRuleResult') + '</th>' +
      '<th>' + t('dashboard.colDocStatus') + '</th>' +
      '<th>' + t('dashboard.colDeadline') + '</th>' +
      '</tr></thead><tbody>' +
      rows
        .map(function (r) {
          return (
            '<tr class="data-row" data-style-id="' + r.style.id + '" tabindex="0" role="link">' +
            '<td><strong>' + r.style.id + '</strong><br />' + r.style.name + '</td>' +
            '<td>' + companyName(r.style.producerId) + '</td>' +
            '<td>' + ruleResultBadge(r.rule.kind) + '</td>' +
            '<td>' + docStatusBadge(r.docStatus) + '</td>' +
            '<td>' + formatDeadline(r.deadline) + '</td>' +
            '</tr>'
          );
        })
        .join('') +
      '</tbody></table>' +
      '<div class="card-list mobile-only">' +
      rows
        .map(function (r) {
          return (
            '<button type="button" class="data-card" data-style-id="' + r.style.id + '">' +
            '<div class="data-card-title"><strong>' + r.style.id + '</strong> ' + r.style.name + '</div>' +
            '<div class="data-card-sub">' + companyName(r.style.producerId) + '</div>' +
            '<div class="data-card-badges">' + ruleResultBadge(r.rule.kind) + docStatusBadge(r.docStatus) + '</div>' +
            '<div class="data-card-sub">' + t('dashboard.colDeadline') + ': ' + formatDeadline(r.deadline) + '</div>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</section>';

    wireNewStyleButton();
    Array.prototype.forEach.call(document.querySelectorAll('[data-style-id]'), function (el) {
      el.addEventListener('click', function () {
        FOC.router.navigate('#/label/style/' + el.getAttribute('data-style-id'));
      });
      el.addEventListener('keydown', function (evt) {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          FOC.router.navigate('#/label/style/' + el.getAttribute('data-style-id'));
        }
      });
    });
  }

  function newStyleButton() {
    return (
      '<button type="button" class="btn btn-primary" id="btn-new-style">' +
      FOC.icon('plus', 'icon-small') + '<span>' + t('dashboard.newStyle') + '</span></button>'
    );
  }

  function wireNewStyleButton() {
    var btn = document.getElementById('btn-new-style');
    if (btn) {
      btn.addEventListener('click', function () {
        FOC.router.navigate('#/label/new-style');
      });
    }
  }

  // ---------- L2 New style ----------

  function renderNewStyle() {
    renderSidebar('dashboard');
    var main = document.getElementById('app-main');

    var garmentOptions = FOC.mockData.garmentTypes
      .map(function (g) {
        return '<option value="' + g.id + '">' + t(g.labelKey) + '</option>';
      })
      .join('');

    var countryOptions = FOC.mockData.countryOptions
      .map(function (c) {
        return '<option value="' + c.id + '">' + t(c.labelKey) + '</option>';
      })
      .join('');

    main.innerHTML =
      '<section class="form-screen">' +
      '<h1>' + t('newStyle.title') + '</h1>' +
      '<form id="new-style-form" novalidate>' +
      formSection(
        t('newStyle.sectionIdentity'),
        field('text', 'styleId', t('newStyle.styleId'), { required: true, placeholder: 'KT-02' }) +
          field('text', 'styleName', t('newStyle.styleName'), { required: true, placeholder: t('newStyle.styleNamePlaceholder') })
      ) +
      formSection(
        t('newStyle.sectionGarment'),
        selectField('garmentType', t('newStyle.garmentType'), garmentOptions, { required: true }) +
          field('text', 'hsHeading', t('newStyle.hsHeading'), { required: true }) +
          '<p class="field-hint" id="hs-hint"></p>'
      ) +
      formSection(
        t('newStyle.sectionMaterials'),
        field('text', 'materialSummary', t('newStyle.materials'), {
          required: true,
          placeholder: t('newStyle.materialsPlaceholder')
        }) + field('number', 'plannedOrderQty', t('newStyle.plannedOrderQty'), { required: true, min: 1 })
      ) +
      formSection(
        t('newStyle.sectionProduction'),
        '<fieldset class="production-step">' +
          '<legend>' + t('newStyle.stepFabric') + '</legend>' +
          selectField('fabricCountry', t('newStyle.country'), countryOptions, { required: true }) +
          field('text', 'fabricRegion', t('newStyle.region'), { placeholder: t('newStyle.regionPlaceholder') }) +
          '</fieldset>' +
          '<fieldset class="production-step">' +
          '<legend>' + t('newStyle.stepCutSew') + '</legend>' +
          selectField('cutSewCountry', t('newStyle.country'), countryOptions, { required: true }) +
          field('text', 'cutSewRegion', t('newStyle.region'), { placeholder: t('newStyle.regionPlaceholder') }) +
          '</fieldset>'
      ) +
      formSection(
        t('newStyle.sectionProducer'),
        '<p>' + FOC.mockData.companies.producer.name + ' (' + FOC.mockData.companies.producer.country + ')</p>' +
          '<p class="field-hint">' + t('newStyle.producerHint') + '</p>'
      ) +
      '<div class="form-actions">' +
      '<button type="button" class="btn btn-secondary" id="btn-cancel-new-style">' + t('common.cancel') + '</button>' +
      '<button type="submit" class="btn btn-primary">' + t('newStyle.submit') + '</button>' +
      '</div>' +
      '</form>' +
      '</section>';

    wireNewStyleForm();
  }

  function formSection(title, bodyHtml) {
    return '<fieldset class="form-section"><legend>' + title + '</legend>' + bodyHtml + '</fieldset>';
  }

  function field(type, id, labelText, opts) {
    opts = opts || {};
    var attrs = 'type="' + type + '" id="' + id + '" name="' + id + '"';
    if (opts.required) {
      attrs += ' required aria-required="true"';
    }
    if (opts.placeholder) {
      attrs += ' placeholder="' + opts.placeholder + '"';
    }
    if (opts.min !== undefined) {
      attrs += ' min="' + opts.min + '"';
    }
    return (
      '<div class="field">' +
      '<label for="' + id + '">' + labelText + (opts.required ? ' <span class="required-mark">*</span>' : '') + '</label>' +
      '<input ' + attrs + ' />' +
      '<p class="field-error" id="' + id + '-error" aria-live="polite"></p>' +
      '</div>'
    );
  }

  function selectField(id, labelText, optionsHtml, opts) {
    opts = opts || {};
    var attrs = 'id="' + id + '" name="' + id + '"' + (opts.required ? ' required aria-required="true"' : '');
    return (
      '<div class="field">' +
      '<label for="' + id + '">' + labelText + (opts.required ? ' <span class="required-mark">*</span>' : '') + '</label>' +
      '<select ' + attrs + '><option value="">' + t('common.selectOption') + '</option>' + optionsHtml + '</select>' +
      '<p class="field-error" id="' + id + '-error" aria-live="polite"></p>' +
      '</div>'
    );
  }

  function wireNewStyleForm() {
    var form = document.getElementById('new-style-form');
    var garmentSelect = document.getElementById('garmentType');
    var hsInput = document.getElementById('hsHeading');
    var hint = document.getElementById('hs-hint');

    garmentSelect.addEventListener('change', function () {
      var g = FOC.mockData.garmentTypes.filter(function (gt) {
        return gt.id === garmentSelect.value;
      })[0];
      if (g) {
        hsInput.value = g.hsSuggested;
        hint.textContent = t('newStyle.hsHint', { code: g.hsSuggested });
      } else {
        hint.textContent = '';
      }
    });

    document.getElementById('btn-cancel-new-style').addEventListener('click', function () {
      FOC.router.navigate('#/label/dashboard');
    });

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();
      var values = {
        styleId: form.styleId.value.trim(),
        styleName: form.styleName.value.trim(),
        garmentType: form.garmentType.value,
        hsHeading: form.hsHeading.value.trim(),
        materialSummary: form.materialSummary.value.trim(),
        plannedOrderQty: form.plannedOrderQty.value,
        fabricCountry: form.fabricCountry.value,
        fabricRegion: form.fabricRegion.value.trim(),
        cutSewCountry: form.cutSewCountry.value,
        cutSewRegion: form.cutSewRegion.value.trim()
      };

      var errors = validateNewStyle(values);
      showFormErrors(errors);
      if (Object.keys(errors).length > 0) {
        var firstField = document.getElementById(Object.keys(errors)[0]);
        if (firstField) {
          firstField.focus();
        }
        return;
      }

      var existingIds = (FOC.state.get('styles') || []).map(function (s) {
        return s.id;
      });
      if (existingIds.indexOf(values.styleId) !== -1) {
        showFormErrors({ styleId: t('newStyle.errorDuplicateId') });
        document.getElementById('styleId').focus();
        return;
      }

      var garmentDef = FOC.mockData.garmentTypes.filter(function (g) {
        return g.id === values.garmentType;
      })[0];

      var countryLookup = {};
      FOC.mockData.countryOptions.forEach(function (c) {
        countryLookup[c.id] = c;
      });

      var newStyle = FOC.mockData.createStyle({
        id: values.styleId,
        name: values.styleName,
        hsHeadingSuggested: garmentDef.hsSuggested,
        hsHeading: values.hsHeading,
        fabricType: garmentDef.fabricType,
        materialSummary: values.materialSummary,
        plannedOrderQty: Number(values.plannedOrderQty),
        productionSteps: [
          {
            type: garmentDef.fabricType === 'knitted' ? 'knitting' : 'weaving',
            companyId: values.fabricCountry === 'ID' ? 'company-mill' : null,
            country: values.fabricCountry,
            region: values.fabricRegion || null,
            inOriginZone: countryLookup[values.fabricCountry].inOriginZone
          },
          {
            type: 'cuttingSewing',
            companyId: 'company-producer',
            country: values.cutSewCountry,
            region: values.cutSewRegion || null,
            inOriginZone: countryLookup[values.cutSewCountry].inOriginZone
          }
        ]
      });

      var styles = FOC.state.get('styles') || [];
      styles.push(newStyle);
      FOC.state.set('styles', styles);
      FOC.ui.toast(t('newStyle.createdToast', { id: newStyle.id }));
      FOC.router.navigate('#/label/style/' + newStyle.id);
    });
  }

  function validateNewStyle(values) {
    var errors = {};
    if (!values.styleId) {
      errors.styleId = t('newStyle.errorRequired');
    }
    if (!values.styleName) {
      errors.styleName = t('newStyle.errorRequired');
    }
    if (!values.garmentType) {
      errors.garmentType = t('newStyle.errorRequired');
    }
    if (!values.hsHeading) {
      errors.hsHeading = t('newStyle.errorRequired');
    }
    if (!values.materialSummary) {
      errors.materialSummary = t('newStyle.errorRequired');
    }
    if (!values.plannedOrderQty || Number(values.plannedOrderQty) < 1) {
      errors.plannedOrderQty = t('newStyle.errorQty');
    }
    if (!values.fabricCountry) {
      errors.fabricCountry = t('newStyle.errorRequired');
    }
    if (!values.cutSewCountry) {
      errors.cutSewCountry = t('newStyle.errorRequired');
    }
    return errors;
  }

  function showFormErrors(errors) {
    Array.prototype.forEach.call(document.querySelectorAll('.field-error'), function (el) {
      el.textContent = '';
    });
    Array.prototype.forEach.call(document.querySelectorAll('.field-invalid'), function (el) {
      el.classList.remove('field-invalid');
    });
    Object.keys(errors).forEach(function (fieldId) {
      var errorEl = document.getElementById(fieldId + '-error');
      var inputEl = document.getElementById(fieldId);
      if (errorEl) {
        errorEl.textContent = errors[fieldId];
      }
      if (inputEl) {
        inputEl.classList.add('field-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
      }
    });
  }

  // ---------- L3 Style file ----------

  function renderStyleFile(params) {
    renderSidebar('dashboard');
    var main = document.getElementById('app-main');
    var style = getStyle(params.id);

    if (!style) {
      main.innerHTML = '<section>' + FOC.ui.emptyState('circleX', t('styleFile.notFound')) + '</section>';
      return;
    }

    var rule = FOC.mockData.computeRuleResult(style);
    var docStatus = FOC.mockData.computeDocumentStatus(style);

    main.innerHTML =
      '<section class="style-file">' +
      '<div class="screen-header">' +
      '<h1>' + style.id + ' · ' + style.name + '</h1>' +
      '</div>' +
      renderOverviewPanel(style) +
      renderRuleSelfCheckPanel(style, rule) +
      renderEvidenceChecklistPanel(style, docStatus) +
      renderHistoryPanel(style) +
      '</section>';

    wireStyleFileEvents(style);
  }

  function renderOverviewPanel(style) {
    var steps = style.productionSteps
      .map(function (step) {
        var who = step.companyId ? companyName(step.companyId) : step.countryName || '';
        var place = (step.region ? step.region + ', ' : '') + (step.countryName || t('country.' + (step.country === 'ID' ? 'indonesia' : step.country === 'EU' ? 'eu' : 'other')));
        return '<li>' + t('productionStep.' + step.type) + ': ' + who + ' — ' + place + '</li>';
      })
      .join('');

    return (
      '<div class="panel">' +
      '<h2>' + t('styleFile.overview') + '</h2>' +
      '<dl class="overview-grid">' +
      '<dt>' + t('newStyle.hsHeading') + '</dt><dd>' + style.hsHeading + '</dd>' +
      '<dt>' + t('newStyle.materials') + '</dt><dd>' + style.materialSummary + '</dd>' +
      '<dt>' + t('newStyle.plannedOrderQty') + '</dt><dd>' + FOC.i18n.format.number(style.plannedOrderQty) + '</dd>' +
      '<dt>' + t('newStyle.sectionProducer') + '</dt><dd>' + companyName(style.producerId) + '</dd>' +
      '</dl>' +
      '<p class="field-hint">' + t('styleFile.productionSteps') + '</p>' +
      '<ul class="plain-list">' + steps + '</ul>' +
      '</div>'
    );
  }

  function renderRuleSelfCheckPanel(style, rule) {
    var map = { meets: 'complete', unclear: 'unclear', fail: 'fail' };
    var textKey = { meets: 'rule.result.meets', unclear: 'rule.result.unclear', fail: 'rule.result.fail' };
    var alternativesLink =
      rule.kind === 'fail'
        ? '<p><a href="#/learn/card/woven-alternatives">' + t('rule.seeAlternatives') + '</a></p>'
        : '';

    return (
      '<div class="panel panel-rule">' +
      '<h2>' + t('styleFile.ruleSelfCheck') + '</h2>' +
      '<p class="rule-version">' + FOC.mockData.legal.ruleVersionLabel + '</p>' +
      '<p class="rule-result-badge">' + FOC.ui.badge(map[rule.kind], t(textKey[rule.kind])) + '</p>' +
      '<p>' + t(rule.reasonKey, rule.reasonVars) + '</p>' +
      alternativesLink +
      '<p class="legal-note">' + FOC.icon('info', 'icon-small') + ' ' + t('rule.selfCheckNote') + '</p>' +
      '<p><a href="#/learn/card/knitted">' + t('styleFile.learnMore') + '</a></p>' +
      '</div>'
    );
  }

  function renderEvidenceChecklistPanel(style, docStatus) {
    var rows = style.evidence
      .map(function (item) {
        var statusBadge =
          item.status === 'confirmed' ? FOC.ui.badge('complete', t('docStatus.itemComplete')) : FOC.ui.badge('needed', t('docStatus.itemNeeded'));
        var dueText = item.dueDate && item.status !== 'confirmed' ? ' · ' + t('evidence.dueOn', { date: formatDeadline(item.dueDate) }) : '';
        var visibilityText = item.visibility === 'labelAndBroker' ? t('visibility.labelAndBroker') : t('visibility.producerExporterOnly');
        return (
          '<li class="evidence-row">' +
          '<div><strong>' + t('evidence.' + item.type) + '</strong>' +
          '<div class="field-hint">' + t('evidence.responsible') + ': ' + companyName(item.responsibleCompanyId) + dueText + '</div>' +
          '<div class="field-hint">' + FOC.icon('eye', 'icon-small') + ' ' + visibilityText + '</div>' +
          '</div>' +
          '<div>' + statusBadge + '</div>' +
          '</li>'
        );
      })
      .join('');

    var allConfirmed = docStatus.complete;
    var anyRequested = style.evidence.some(function (e) {
      return e.requestedDate;
    });
    var actionButton = allConfirmed
      ? '<button type="button" class="btn btn-primary" id="btn-evidence-pack">' + FOC.icon('package', 'icon-small') + '<span>' + t('styleFile.createEvidencePack') + '</span></button>'
      : '<button type="button" class="btn btn-primary" id="btn-request-evidence">' + FOC.icon('send', 'icon-small') + '<span>' + t('styleFile.requestEvidence') + '</span></button>';

    return (
      '<div class="panel">' +
      '<div class="screen-header"><h2>' + t('styleFile.evidenceChecklist') + '</h2>' + docStatusBadge(docStatus) + '</div>' +
      '<ul class="evidence-list">' + rows + '</ul>' +
      '<div class="form-actions">' + actionButton + '</div>' +
      (anyRequested && !allConfirmed ? FOC.ui.feedbackLink() : '') +
      '</div>'
    );
  }

  function renderHistoryPanel(style) {
    var rows = style.history
      .slice()
      .reverse()
      .map(function (h) {
        var actor = Object.keys(FOC.mockData.people)
          .map(function (k) {
            return FOC.mockData.people[k];
          })
          .filter(function (p) {
            return p.id === h.actorPersonId;
          })[0];
        var actorName = actor ? actor.name : h.actorPersonId;
        var description = h.detailText || t('history.' + h.eventKey);
        return (
          '<li>' +
          '<span class="history-date">' + formatDeadline(h.dateIso) + '</span> — ' +
          '<strong>' + actorName + '</strong>: ' + description +
          '</li>'
        );
      })
      .join('');

    return '<div class="panel"><h2>' + t('styleFile.history') + '</h2><ul class="plain-list">' + rows + '</ul></div>';
  }

  function wireStyleFileEvents(style) {
    var requestBtn = document.getElementById('btn-request-evidence');
    if (requestBtn) {
      requestBtn.addEventListener('click', function () {
        openRequestEvidenceDialog(style);
      });
    }
    var packBtn = document.getElementById('btn-evidence-pack');
    if (packBtn) {
      packBtn.addEventListener('click', function () {
        FOC.router.navigate('#/label/style/' + style.id + '/evidence-pack');
      });
    }
  }

  // ---------- L4 Request evidence (dialog) ----------

  function openRequestEvidenceDialog(style) {
    var defaultDue = new Date();
    defaultDue.setDate(defaultDue.getDate() + 7);
    var defaultDueIso = defaultDue.toISOString().slice(0, 10);

    var message = t('requestEvidence.messageTemplate', { producer: FOC.mockData.companies.producer.name });

    var body =
      '<p class="field-hint">' + t('requestEvidence.responsibleCompany') + ': ' + FOC.mockData.companies.producer.name + '</p>' +
      '<div class="field">' +
      '<label for="request-due-date">' + t('requestEvidence.dueDate') + '</label>' +
      '<input type="date" id="request-due-date" value="' + defaultDueIso + '" />' +
      '</div>' +
      '<div class="field">' +
      '<label for="request-message">' + t('requestEvidence.message') + '</label>' +
      '<textarea id="request-message" rows="4">' + message + '</textarea>' +
      '</div>';

    FOC.ui.confirmDialog({
      title: t('requestEvidence.title'),
      message: body,
      confirmLabel: t('requestEvidence.send'),
      onConfirm: function () {
        var dueIso = document.getElementById('request-due-date').value || defaultDueIso;
        var messageText = document.getElementById('request-message').value;
        var requestedIso = new Date().toISOString().slice(0, 10);

        var updated = JSON.parse(JSON.stringify(style));
        var touchedAny = false;
        updated.evidence.forEach(function (item) {
          if (item.status !== 'confirmed') {
            item.requestedDate = requestedIso;
            item.dueDate = dueIso;
            item.requestMessageOriginal = messageText;
            item.requestMessageLang = FOC.i18n.current;
            touchedAny = true;
          }
        });
        if (touchedAny) {
          updated.history.push({ dateIso: requestedIso, actorPersonId: 'person-sourcing', eventKey: 'evidenceRequested' });
        }
        var previous = style;
        saveStyle(updated);

        FOC.ui.toast(t('requestEvidence.sentToast'), {
          onUndo: function () {
            saveStyle(previous);
            renderStyleFile({ id: previous.id });
          }
        });
        renderStyleFile({ id: updated.id });
      }
    });
  }

  // ---------- L5 Evidence pack ----------

  function renderEvidencePacksList() {
    renderSidebar('evidencePacks');
    var main = document.getElementById('app-main');
    var styles = FOC.state.get('styles') || [];
    var eligible = styles
      .map(styleRowData)
      .filter(function (r) {
        return r.rule.kind === 'meets' && r.docStatus.complete;
      });

    if (eligible.length === 0) {
      main.innerHTML = '<section><h1>' + t('nav.evidencePacks') + '</h1>' + FOC.ui.emptyState('package', t('evidencePack.noneEligible')) + '</section>';
      return;
    }

    main.innerHTML =
      '<section>' +
      '<h1>' + t('nav.evidencePacks') + '</h1>' +
      '<div class="card-list">' +
      eligible
        .map(function (r) {
          return (
            '<button type="button" class="data-card" data-style-id="' + r.style.id + '">' +
            '<div class="data-card-title"><strong>' + r.style.id + '</strong> ' + r.style.name + '</div>' +
            '<div class="data-card-sub">' + FOC.i18n.format.currency(r.style.shipment.invoiceValueEur, 'EUR') + '</div>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '</section>';

    Array.prototype.forEach.call(document.querySelectorAll('[data-style-id]'), function (el) {
      el.addEventListener('click', function () {
        FOC.router.navigate('#/label/style/' + el.getAttribute('data-style-id') + '/evidence-pack');
      });
    });
  }

  function renderEvidencePack(params) {
    renderSidebar('evidencePacks');
    var main = document.getElementById('app-main');
    var style = getStyle(params.id);

    if (!style) {
      main.innerHTML = '<section>' + FOC.ui.emptyState('circleX', t('styleFile.notFound')) + '</section>';
      return;
    }

    var rule = FOC.mockData.computeRuleResult(style);
    var docStatus = FOC.mockData.computeDocumentStatus(style);

    if (rule.kind !== 'meets' || !docStatus.complete) {
      main.innerHTML =
        '<section><h1>' + t('evidencePack.title') + '</h1>' + FOC.ui.emptyState('package', t('evidencePack.notEligible')) + '</section>';
      return;
    }

    var fee = Math.min(
      style.shipment.invoiceValueEur * (FOC.config.dutyFeeRatePercent / 100),
      FOC.config.dutyFeeCapEur
    );

    var included = style.evidence.filter(function (e) {
      return e.visibility === 'labelAndBroker';
    });
    var restricted = style.evidence.filter(function (e) {
      return e.visibility !== 'labelAndBroker';
    });

    main.innerHTML =
      '<section class="evidence-pack">' +
      '<div class="no-print">' +
      '<h1>' + t('evidencePack.title') + ': ' + style.id + '</h1>' +
      '<div class="field">' +
      '<label class="checkbox-label">' +
      '<input type="checkbox" id="duty-claim-checkbox" />' +
      '<span>' + t('evidencePack.dutyClaimCheckbox') + '</span>' +
      '</label>' +
      '</div>' +
      '<p class="notice notice-info">' + t('evidencePack.feeInfo', { fee: FOC.i18n.format.currency(fee, 'EUR') }) + '</p>' +
      '<div class="form-actions">' +
      '<button type="button" class="btn btn-primary" id="btn-print-pack" disabled>' +
      FOC.icon('printer', 'icon-small') + '<span>' + t('evidencePack.printButton') + '</span></button>' +
      '<button type="button" class="btn btn-secondary" id="btn-copy-link" disabled>' +
      FOC.icon('link2', 'icon-small') + '<span>' + t('evidencePack.copyLinkButton') + '</span></button>' +
      '</div>' +
      FOC.ui.feedbackLink() +
      '</div>' +
      '<div class="pack-preview">' +
      '<h2>' + t('evidencePack.coverPage') + '</h2>' +
      '<dl class="overview-grid">' +
      '<dt>' + t('dashboard.colStyle') + '</dt><dd>' + style.id + ' · ' + style.name + '</dd>' +
      '<dt>' + t('evidencePack.invoiceValue') + '</dt><dd>' + FOC.i18n.format.currency(style.shipment.invoiceValueEur, 'EUR') + '</dd>' +
      '<dt>' + t('newStyle.sectionProducer') + '</dt><dd>' + companyName(style.producerId) + '</dd>' +
      '</dl>' +
      '<h3>' + t('evidencePack.index') + '</h3>' +
      '<ul class="plain-list">' +
      style.evidence.map(function (e) { return '<li>' + t('evidence.' + e.type) + '</li>'; }).join('') +
      '</ul>' +
      '<h3>' + t('evidencePack.includedDocuments') + '</h3>' +
      '<ul class="plain-list">' +
      (included.length
        ? included.map(function (e) { return '<li>' + t('evidence.' + e.type) + '</li>'; }).join('')
        : '<li>' + t('evidencePack.noneIncluded') + '</li>') +
      '</ul>' +
      '<h3>' + t('evidencePack.restrictedDocuments') + '</h3>' +
      '<ul class="plain-list">' +
      (restricted.length
        ? restricted.map(function (e) { return '<li>' + t('evidence.' + e.type) + ' — ' + t('evidencePack.heldByExporter') + '</li>'; }).join('')
        : '<li>' + t('evidencePack.noneRestricted') + '</li>') +
      '</ul>' +
      '<p class="rule-version">' + FOC.mockData.legal.ruleVersionLabel + '</p>' +
      '<p class="legal-note">' + FOC.icon('info', 'icon-small') + ' ' + t('rule.selfCheckNote') + '</p>' +
      '</div>' +
      '</section>';

    wireEvidencePackEvents();
  }

  function wireEvidencePackEvents() {
    var checkbox = document.getElementById('duty-claim-checkbox');
    var printBtn = document.getElementById('btn-print-pack');
    var copyBtn = document.getElementById('btn-copy-link');

    checkbox.addEventListener('change', function () {
      printBtn.disabled = !checkbox.checked;
      copyBtn.disabled = !checkbox.checked;
    });

    printBtn.addEventListener('click', function () {
      window.print();
    });

    copyBtn.addEventListener('click', function () {
      var demoLink = window.location.href.split('#')[0] + '#' + window.location.hash.slice(1) + '-demo-share';
      copyTextWithFallback(demoLink);
    });
  }

  /** Clipboard API needs a secure context, which file:// is not - fall back to a selectable dialog. */
  function copyTextWithFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          FOC.ui.toast(t('evidencePack.linkCopiedToast'));
        })
        .catch(function () {
          showCopyFallback(text);
        });
    } else {
      showCopyFallback(text);
    }
  }

  function showCopyFallback(text) {
    FOC.ui.confirmDialog({
      title: t('evidencePack.copyLinkButton'),
      message: '<p id="copy-fallback-hint">' + t('evidencePack.copyFallbackHint') + '</p><input type="text" readonly value="' + text + '" class="copy-fallback-input" id="copy-fallback-input" aria-labelledby="copy-fallback-hint" />',
      confirmLabel: t('common.close'),
      hideCancel: true,
      onConfirm: function () {}
    });
    var input = document.getElementById('copy-fallback-input');
    if (input) {
      input.focus();
      input.select();
    }
  }

  // ---------- L6 Company ----------

  function renderCompany() {
    renderSidebar('company');
    var main = document.getElementById('app-main');
    var company = FOC.mockData.companies.label;
    var team = [FOC.mockData.people.sourcingStaff];

    main.innerHTML =
      '<section>' +
      '<h1>' + t('nav.company') + '</h1>' +
      '<div class="panel">' +
      '<h2>' + company.name + '</h2>' +
      '<p>' + company.country + '</p>' +
      '<p class="verification-badge">' + FOC.icon('shieldCheck', 'icon-small') + ' ' + t('company.vatChecked', { vatId: company.vatId }) + '</p>' +
      '</div>' +
      '<div class="panel">' +
      '<h2>' + t('company.team') + '</h2>' +
      '<ul class="plain-list">' +
      team.map(function (p) { return '<li>' + p.name + ' — ' + t('role.label') + '</li>'; }).join('') +
      '</ul>' +
      '</div>' +
      '</section>';
  }

  function registerRoutes() {
    FOC.router.register('#/label/dashboard', renderDashboard);
    FOC.router.register('#/label/new-style', renderNewStyle);
    FOC.router.register('#/label/style/:id', renderStyleFile);
    FOC.router.register('#/label/evidence-packs', renderEvidencePacksList);
    FOC.router.register('#/label/style/:id/evidence-pack', renderEvidencePack);
    FOC.router.register('#/label/company', renderCompany);
  }

  return { registerRoutes: registerRoutes, renderSidebar: renderSidebar };
})();
