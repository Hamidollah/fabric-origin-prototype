/*
 * js/ui.js
 *
 * The shared building blocks every screen uses: the prototype bar, the
 * app shell, badges, toasts, dialogs, the translated-text block, field
 * rows and history lines.
 *
 * Components output semantic HTML with neutral class names (foc-badge,
 * foc-card, …) and no inline styles, so the desktop and the mobile side
 * can style them separately (team brief spec/10 section 2, rule 4).
 *
 * Two rules that are enforced here rather than left to each screen:
 *
 *  - A status is NEVER colour alone. Every badge carries an icon and a
 *    text as well, so it still reads on a greyscale print, for a
 *    colour-blind user, or when CSS fails to load.
 *  - A machine translation NEVER appears without its original. The
 *    block below always renders both, and says which is which.
 */

window.FOC = window.FOC || {};

FOC.ui = (function () {
  var toastTimeoutId = null;
  var lastFocusBeforeDialog = null;

  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function persona() {
    return FOC.state.get('persona');
  }

  /**
   * The actual viewport, not who is signed in - device-dependent
   * presentation must follow the screen, never the persona (same
   * breakpoint as the sidebar/bottom-nav switch in css/style.css).
   */
  function isNarrowViewport() {
    return window.matchMedia('(max-width: 1023px)').matches;
  }

  // ------------------------------------------------------- prototype bar

  /**
   * The thin dark bar at the top of every screen. It is deliberately
   * ugly against the app's own design: a demonstrator must never mistake
   * a prototype control for a product feature. Not printed.
   */
  function renderProtoBar() {
    var el = document.getElementById('proto-bar');
    if (!el) {
      return;
    }
    el.innerHTML =
      '<span class="proto-bar-text">' + t('app.protoBar') + '</span>' +
      '<button type="button" class="proto-bar-btn" id="btn-controls" aria-expanded="false">' +
      FOC.icon('sliders', 'icon-small') + '<span>' + t('app.controls') + '</span></button>';

    document.getElementById('btn-controls').addEventListener('click', function () {
      FOC.controls.toggle();
    });
  }

  // -------------------------------------------------------- the app shell

  /** The header: who you are, which company, and the language switch. */
  function renderHeader() {
    var el = document.getElementById('app-header');
    if (!el) {
      return;
    }
    var p = persona();
    if (!p) {
      el.innerHTML = '';
      return;
    }

    var person = FOC.mockData.personaPerson(p);
    var company = FOC.mockData.companyOf(person.key);

    el.innerHTML =
      '<div class="header-bar">' +
      '<div class="header-brand">' +
      FOC.icon('logo', 'header-logo') +
      '<span class="header-appname">' + t('app.name') + '</span>' +
      '</div>' +
      '<div class="header-controls">' +
      '<span class="header-company">' + esc(company.name) + ' ' +
      badge('verified', t('header.verified')) + '</span>' +
      languageSwitch() +
      '<button type="button" class="header-user" id="btn-header-user" ' +
      'aria-label="' + esc(t('nav.profile')) + '">' +
      avatar(person) + '<span class="header-username">' + esc(person.name) + '</span></button>' +
      '</div>' +
      '</div>';

    wireLanguageSwitch(el);

    var userBtn = document.getElementById('btn-header-user');
    if (userBtn) {
      userBtn.addEventListener('click', function () {
        FOC.router.navigate('#/' + p + '/company');
      });
    }
  }

  /**
   * All three languages, always - switching languages is not tied to
   * which persona is signed in. A German label user can read the app
   * in Bahasa Indonesia and back, same as anyone else.
   */
  function languageSwitch() {
    var allowed = FOC.i18n.supported;
    var current = FOC.i18n.current;
    var options = allowed
      .map(function (code) {
        var isCurrent = code === current;
        return (
          '<button type="button" class="lang-option' + (isCurrent ? ' is-current' : '') + '" ' +
          'data-lang="' + code + '"' + (isCurrent ? ' aria-current="true"' : '') + '>' +
          t('lang.' + code) + '</button>'
        );
      })
      .join('');
    var pseudoNote = current === FOC.config.pseudoLocale
      ? '<span class="lang-pseudo">' + t('lang.xx') + '</span>'
      : '';
    return '<div class="lang-switch" role="group" aria-label="' + esc(t('common.language')) + '">' +
      options + pseudoNote + '</div>';
  }

  function wireLanguageSwitch(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.lang-option'), function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-lang');
        FOC.i18n.setLanguage(code);
        FOC.app.rerender();
        toast(t('toast.languageSwitched', { lang: t('lang.' + code) }));
      });
    });
  }

  /** Avatar: initials in a circle. Never a photo of a real person. */
  function avatar(person, cls) {
    return (
      '<span class="avatar ' + (cls || '') + '" aria-hidden="true">' + esc(person.initials) + '</span>'
    );
  }

  /**
   * Person card: who is behind a request. The brief asks for this on
   * every request in the mobile view - a request from a named person at
   * a named company reads differently from a system notification.
   */
  function personCard(personKey, extraHtml) {
    var person = FOC.mockData.people[personKey];
    if (!person) {
      return '';
    }
    var company = person.company ? FOC.mockData.companies[person.company] : null;
    return (
      '<div class="person-card">' +
      avatar(person, 'avatar-large') +
      '<div class="person-card-text">' +
      '<span class="person-card-name">' + esc(person.name) + '</span>' +
      (company ? '<span class="person-card-company">' + esc(company.name) + '</span>' : '') +
      '<span class="person-card-role">' + t(person.roleKey) + '</span>' +
      '</div>' +
      (extraHtml || '') +
      '</div>'
    );
  }

  /** Greeting form the brief proposes: honorific plus first name. */
  function greetingName(personKey) {
    var person = FOC.mockData.people[personKey];
    if (!person || !person.honorificKey) {
      return person ? person.name : '';
    }
    return t(person.honorificKey) + ' ' + person.firstName;
  }

  // ------------------------------------------------------- navigation

  /**
   * Nav items per persona. Which chrome renders them (sidebar vs.
   * bottom nav) is a pure CSS media-query decision - see #app-sidebar /
   * #app-bottomnav in css/style.css - so every persona needs an item
   * set that works in both. The label's full set (7 items) is fine for
   * a sidebar but over the "at most 5 items" bottom-nav limit, so the
   * bottom nav gets a condensed version; glossary and case library stay
   * reachable from the Learn screen in that case.
   */
  var navSets = {
    label: [
      { key: 'styles', icon: 'layers', route: '#/label/dashboard' },
      { key: 'shipments', icon: 'truck', route: '#/label/shipments' },
      { key: 'learn', icon: 'bookOpen', route: '#/label/learn' },
      { key: 'glossary', icon: 'list', route: '#/label/glossary' },
      { key: 'cases', icon: 'folder', route: '#/label/cases' },
      { key: 'circles', icon: 'users', route: '#/label/circles' },
      { key: 'company', icon: 'building', route: '#/label/company' }
    ],
    producer: [
      { key: 'tasks', icon: 'checkSquare', route: '#/producer/tasks' },
      { key: 'styles', icon: 'layers', route: '#/producer/styles' },
      { key: 'learn', icon: 'bookOpen', route: '#/producer/learn' },
      { key: 'circles', icon: 'users', route: '#/producer/circles' }
    ],
    owner: [
      { key: 'approvals', icon: 'checkSquare', route: '#/owner/approvals' },
      { key: 'tasks', icon: 'list', route: '#/owner/tasks' },
      { key: 'learn', icon: 'bookOpen', route: '#/owner/learn' },
      { key: 'circles', icon: 'users', route: '#/owner/circles' }
    ],
    mill: [
      { key: 'tasks', icon: 'checkSquare', route: '#/mill/tasks' },
      { key: 'learn', icon: 'bookOpen', route: '#/mill/learn' },
      { key: 'circles', icon: 'users', route: '#/mill/circles' }
    ]
  };

  var navSetsCondensed = {
    label: [
      { key: 'styles', icon: 'layers', route: '#/label/dashboard' },
      { key: 'shipments', icon: 'truck', route: '#/label/shipments' },
      { key: 'learn', icon: 'bookOpen', route: '#/label/learn' },
      { key: 'circles', icon: 'users', route: '#/label/circles' },
      { key: 'company', icon: 'building', route: '#/label/company' }
    ]
  };

  function renderNavList(links, activeKey, linkClass, iconClass) {
    return links
      .map(function (l) {
        var active = l.key === activeKey;
        return (
          '<li><a href="' + l.route + '" class="' + linkClass + (active ? ' is-active' : '') + '"' +
          (active ? ' aria-current="page"' : '') + '>' +
          FOC.icon(l.icon, iconClass) + '<span>' + t('nav.' + l.key) + '</span></a></li>'
        );
      })
      .join('');
  }

  function renderSidebar(activeKey) {
    var el = document.getElementById('app-sidebar');
    if (!el) {
      return;
    }
    var p = persona();
    if (!p) {
      el.innerHTML = '';
      return;
    }
    el.innerHTML =
      '<nav aria-label="' + esc(t('nav.styles')) + '"><ul class="sidenav">' +
      renderNavList(navSets[p], activeKey, 'sidenav-link', 'icon-small') +
      '</ul></nav>';
  }

  /**
   * The bottom navigation shown on a narrow screen. At most five items,
   * and the first one differs per persona: the owner starts on
   * Approvals, the mill has no styles of its own to look at.
   */
  function renderBottomNav(activeKey) {
    var el = document.getElementById('app-bottomnav');
    if (!el) {
      return;
    }
    var p = persona();
    if (!p) {
      el.innerHTML = '';
      return;
    }
    var links = (navSetsCondensed[p] || navSets[p]);
    el.innerHTML = '<ul class="bottomnav">' + renderNavList(links, activeKey, 'bottomnav-link', 'icon-nav') + '</ul>';
  }

  // ------------------------------------------------------------- badges

  /**
   * Every status in the app. The icon is part of the meaning, not
   * decoration: colour is never the only signal (brief spec/06 §3).
   */
  var badgeSpec = {
    MEETS: { icon: 'circleCheck', cls: 'badge-meets' },
    DOES_NOT_MEET: { icon: 'circleX', cls: 'badge-notmeet' },
    UNCLEAR: { icon: 'circleQuestion', cls: 'badge-unclear' },
    complete: { icon: 'circleCheck', cls: 'badge-meets' },
    completeHeld: { icon: 'lock', cls: 'badge-meets' },
    partial: { icon: 'circle', cls: 'badge-needed' },
    notRequested: { icon: 'circle', cls: 'badge-needed' },
    needed: { icon: 'circle', cls: 'badge-needed' },
    requested: { icon: 'send', cls: 'badge-needed' },
    awaitingApproval: { icon: 'hourglass', cls: 'badge-approval' },
    labelAwaitingApproval: { icon: 'hourglass', cls: 'badge-approval' },
    labelInProgress: { icon: 'clock', cls: 'badge-needed' },
    returned: { icon: 'cornerUpLeft', cls: 'badge-unclear' },
    notConfirmed: { icon: 'pencil', cls: 'badge-unclear' },
    ai: { icon: 'ai', cls: 'badge-ai' },
    verified: { icon: 'shieldCheck', cls: 'badge-verified' },
    current: { icon: 'circleCheck', cls: 'badge-meets' },
    outdated: { icon: 'archive', cls: 'badge-needed' }
  };

  function badge(kind, text) {
    var spec = badgeSpec[kind] || badgeSpec.UNCLEAR;
    return (
      '<span class="foc-badge ' + spec.cls + '">' +
      FOC.icon(spec.icon, 'icon-small') +
      '<span>' + esc(text) + '</span></span>'
    );
  }

  /** The rule self-check badge, with its result text. */
  function ruleBadge(result) {
    return badge(result, t('result.' + result));
  }

  /** The document status badge - always separate from the rule badge. */
  function docBadge(status) {
    var text =
      status.state === 'notRequested'
        ? t('docStatus.notRequested')
        : t('docStatus.' + status.state, { complete: status.complete, total: status.total });
    return badge(status.state, text);
  }

  function itemBadge(itemId, viewer) {
    var stateKey = FOC.rules.itemStateFor(itemId, viewer);
    return badge(stateKey, t('itemState.' + stateKey));
  }

  // --------------------------------------------- the two results together

  /**
   * The pair of result cards. They are rendered by one function so they
   * can never drift apart or get merged into a single "OK" - the brief's
   * first product rule.
   */
  function resultCards(viewer, opts) {
    opts = opts || {};
    var rule = FOC.rules.ruleResult(viewer);
    var docs = FOC.rules.docStatus();
    var md = FOC.mockData;

    return (
      '<div class="result-cards">' +
      '<section class="foc-card result-card">' +
      '<h2>' + t('rule.selfCheck') + '</h2>' +
      ruleBadge(rule.result) +
      '<p class="result-reason">' + esc(FOC.rules.reasonText(viewer)) + '</p>' +
      '<p class="result-meta">' + t('rule.ruleLine') + '</p>' +
      '<p class="result-meta">' + t('rule.versionLine', { ruleSet: md.legal.ruleSet }) + '</p>' +
      '<p class="legal-note">' + FOC.icon('info', 'icon-small') + ' ' + t('common.selfCheckNote') + '</p>' +
      (opts.learnCardLink
        ? '<p><a href="#/' + viewer + '/learn/' + opts.learnCardLink + '">' + t('learn.read') + '</a></p>'
        : '') +
      '</section>' +
      '<section class="foc-card result-card">' +
      '<h2>' + t('rule.documents') + '</h2>' +
      docBadge(docs) +
      (opts.itemList || '') +
      '</section>' +
      '</div>'
    );
  }

  // ------------------------------------------------ translated-text block

  /**
   * One block for every piece of user-written text (request messages,
   * mill requests, return comments, forum posts).
   *
   * The reader's language decides what is on top. A prepared translation
   * exists only for the UNCHANGED demo texts; anything typed during the
   * session shows the original plus an honest note that translation is
   * simulated. The app never pretends to have translated something it
   * has not.
   *
   * @param {object} message  { text, lang, fixture } or { byLang, originalLang }
   */
  function translatedText(message) {
    var readerLang = FOC.i18n.current === 'xx' ? 'en' : FOC.i18n.current;
    var originalLang = message.originalLang || message.lang;
    var originalText = message.byLang ? message.byLang[originalLang] : message.text;

    // Same language: just the text, no label, nothing to explain.
    if (readerLang === originalLang) {
      return '<blockquote class="mt-block"><p class="mt-original-only">' + esc(originalText) + '</p></blockquote>';
    }

    var translation = message.byLang ? message.byLang[readerLang] : null;
    var hasTranslation = !!translation && (message.fixture !== false || !!message.byLang);

    if (!hasTranslation) {
      return (
        '<blockquote class="mt-block">' +
        '<p class="mt-original-only">' + esc(originalText) + '</p>' +
        '<p class="mt-note">' + FOC.icon('info', 'icon-small') + ' ' + t('mt.simulatedOnly') + '</p>' +
        '</blockquote>'
      );
    }

    return (
      '<blockquote class="mt-block">' +
      '<p class="mt-label">' + FOC.icon('languages', 'icon-small') + ' ' + t('mt.label') +
      ' · ' + t('mt.fromLang', { lang: t('lang.' + originalLang) }) + '</p>' +
      '<p class="mt-translation">' + esc(translation) + '</p>' +
      '<details class="mt-original"' + (isNarrowViewport() ? '' : ' open') + '>' +
      '<summary>' + t('mt.showOriginal') + '</summary>' +
      '<p>' + esc(originalText) + '</p>' +
      '</details>' +
      '</blockquote>'
    );
  }

  /** The prepared request message as a translated-text block. */
  function requestMessageBlock(message) {
    if (!message) {
      return '';
    }
    if (message.fixture) {
      return translatedText({
        byLang: FOC.mockData.requestMessage,
        originalLang: message.lang
      });
    }
    return translatedText({ text: message.text, lang: message.lang, fixture: false });
  }

  function millRequestMessageBlock(message) {
    if (!message) {
      return '';
    }
    if (message.fixture) {
      return translatedText({
        byLang: FOC.mockData.millRequestMessage,
        originalLang: message.lang
      });
    }
    return translatedText({ text: message.text, lang: message.lang, fixture: false });
  }

  // ------------------------------------------------------- the time pair

  /** A deadline or moment in both time zones, viewer's own zone first. */
  function timePair(utcIso, layout) {
    return '<span class="time-pair">' + FOC.format.timePair(utcIso, persona(), layout) + '</span>';
  }

  // ------------------------------------------------------- history lines

  /**
   * Renders the history for a given reader. Two viewer rules from the
   * brief: the label never sees the mill's name, and it never sees that
   * a document was returned - only that the producer approved it. The
   * point is not secrecy for its own sake: a return is an internal
   * matter between the staff member and the owner.
   */
  function historyList(viewer) {
    var entries = (FOC.state.get('demo.history') || []).slice();
    if (!entries.length) {
      return '<p class="empty-text">' + t('history.empty') + '</p>';
    }

    var visible = entries.filter(function (h) {
      if (viewer !== 'label') {
        return true;
      }
      // A return, a resubmission and the approval switch are internal to
      // the producer: the label sees that a document was approved, never
      // that a colleague was asked to look at it again.
      if (h.id === 'H11' || h.id === 'HX_approvalSetting' || h.id === 'HX_withdraw') {
        return false;
      }
      if (h.id === 'H10') {
        return h.params.decisionKind === 'approve';
      }
      return true;
    });

    return (
      '<ol class="history-list">' +
      visible
        .slice()
        .reverse()
        .map(function (h) {
          return (
            '<li class="history-item">' +
            '<span class="history-time">' + FOC.format.stamp(h.at, viewer) + '</span>' +
            '<span class="history-text">' + esc(historyLine(h, viewer)) + '</span>' +
            '</li>'
          );
        })
        .join('') +
      '</ol>'
    );
  }

  function historyLine(entry, viewer) {
    var params = Object.assign({}, entry.params);
    var actor = entry.actor ? FOC.mockData.people[entry.actor] : null;
    params.user = actor ? actor.name : '';

    if (viewer === 'label') {
      // The label never learns who the mill is - not from a name, not
      // from the person who uploaded, and not from a visibility line.
      var millName = FOC.mockData.companies.contohrajut.name;
      var neutral = t('history.theFabricMill');
      if (actor && actor.company === 'contohrajut') {
        params.user = neutral;
      }
      Object.keys(params).forEach(function (k) {
        if (typeof params[k] === 'string' && params[k].indexOf(millName) !== -1) {
          params[k] = params[k].split(millName).join(neutral);
        }
      });
      // An approval reaches the label as the producer's decision; the
      // owner's own role in it is the producer's internal business.
      if (entry.id === 'H10') {
        return t('history.labelApprovedByProducer');
      }
    }
    if (params.deadline) {
      params.deadline = FOC.format.timePair(params.deadline, viewer);
    }
    if (params.fee && typeof params.fee === 'number') {
      params.fee = FOC.format.eur(params.fee);
    }
    return t('history.' + entry.id, params);
  }

  // ------------------------------------------------------------- toasts

  /**
   * A toast after every completed action. Announced through aria-live,
   * so it reaches a screen reader without stealing focus.
   */
  function toast(message, opts) {
    opts = opts || {};
    var region = document.getElementById('toast-region');
    if (!region) {
      return;
    }
    window.clearTimeout(toastTimeoutId);

    var undoHtml = opts.onUndo
      ? '<button type="button" class="toast-undo" id="toast-undo-btn">' + t('common.undo') + '</button>'
      : '';

    region.innerHTML =
      '<div class="toast toast-' + (opts.kind || 'default') + '" role="status">' +
      '<span>' + esc(message) + '</span>' + undoHtml +
      '</div>';

    if (opts.onUndo) {
      document.getElementById('toast-undo-btn').addEventListener('click', function () {
        window.clearTimeout(toastTimeoutId);
        region.innerHTML = '';
        opts.onUndo();
      });
    }

    var duration = opts.onUndo ? FOC.config.undoWindowMs : 4000;
    toastTimeoutId = window.setTimeout(function () {
      region.innerHTML = '';
    }, duration);
  }

  /** Shows an action's error in neutral words, never as a failure. */
  function showActionResult(result, successMessage, undoFn) {
    if (result && result.ok) {
      if (successMessage) {
        toast(successMessage, undoFn ? { onUndo: undoFn } : undefined);
      }
      return true;
    }
    toast(t(result && result.error ? result.error : 'error.notInPrototype'), { kind: 'info' });
    return false;
  }

  // ------------------------------------------------------------ dialogs

  /**
   * The app's own dialog - never window.alert or window.confirm, which
   * cannot be styled, cannot be translated and read badly on a phone.
   * Focus moves to the title on open and back to the opener on close;
   * Escape closes it.
   */
  function dialog(opts) {
    var root = document.getElementById('dialog-root');
    if (!root) {
      return;
    }
    lastFocusBeforeDialog = document.activeElement;

    var confirmClass = opts.destructive ? 'btn btn-danger' : 'btn btn-primary';

    root.innerHTML =
      '<div class="dialog-scrim" id="dialog-scrim">' +
      '<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">' +
      '<h2 id="dialog-title" tabindex="-1">' + esc(opts.title) + '</h2>' +
      '<div class="dialog-body">' + (opts.bodyHtml || '<p>' + esc(opts.message || '') + '</p>') + '</div>' +
      '<div class="dialog-actions">' +
      (opts.hideCancel
        ? ''
        : '<button type="button" class="btn btn-secondary" id="dialog-cancel">' +
          esc(opts.cancelLabel || t('common.cancel')) + '</button>') +
      '<button type="button" class="' + confirmClass + '" id="dialog-confirm">' +
      esc(opts.confirmLabel || t('common.confirm')) + '</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    function close() {
      root.innerHTML = '';
      document.removeEventListener('keydown', onKey);
      if (lastFocusBeforeDialog && lastFocusBeforeDialog.focus) {
        lastFocusBeforeDialog.focus();
      }
    }

    function onKey(evt) {
      if (evt.key === 'Escape') {
        close();
      }
    }

    document.addEventListener('keydown', onKey);

    var cancelBtn = document.getElementById('dialog-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', close);
    }
    document.getElementById('dialog-scrim').addEventListener('click', function (evt) {
      if (evt.target.id === 'dialog-scrim') {
        close();
      }
    });
    document.getElementById('dialog-confirm').addEventListener('click', function () {
      // onConfirm reads the dialog's own fields, so it runs before the
      // dialog is torn down, and may return false to keep it open.
      var result = opts.onConfirm ? opts.onConfirm() : true;
      if (result !== false) {
        close();
      }
    });

    if (opts.onOpen) {
      opts.onOpen();
    }
    document.getElementById('dialog-title').focus();
    return { close: close };
  }

  function closeDialog() {
    var root = document.getElementById('dialog-root');
    if (root) {
      root.innerHTML = '';
    }
  }

  // ----------------------------------------------------- small helpers

  function emptyState(iconName, message, actionHtml) {
    return (
      '<div class="empty-state">' +
      FOC.icon(iconName, 'empty-state-icon') +
      '<p>' + esc(message) + '</p>' +
      (actionHtml || '') +
      '</div>'
    );
  }

  function notice(kind, html) {
    return '<p class="notice notice-' + kind + '">' + FOC.icon('info', 'icon-small') + ' ' + html + '</p>';
  }

  function legalNote() {
    return '<p class="legal-note">' + FOC.icon('info', 'icon-small') + ' ' + t('common.selfCheckNote') + '</p>';
  }

  function card(titleHtml, bodyHtml, cls) {
    return (
      '<section class="foc-card ' + (cls || '') + '">' +
      (titleHtml ? '<h2>' + titleHtml + '</h2>' : '') +
      bodyHtml +
      '</section>'
    );
  }

  function pageTitle(text, actionsHtml) {
    return (
      '<div class="page-head">' +
      '<h1>' + esc(text) + '</h1>' +
      (actionsHtml ? '<div class="page-actions">' + actionsHtml + '</div>' : '') +
      '</div>'
    );
  }

  /** A "Give feedback" link for the end of a flow. */
  function feedbackLink() {
    return (
      '<p class="feedback-link"><a href="' + FOC.config.feedbackUrl + '" target="_blank" rel="noopener">' +
      FOC.icon('externalLink', 'icon-small') + '<span>' + t('header.feedback') + '</span></a></p>'
    );
  }

  /** Copies text, with a visible fallback when the clipboard is blocked. */
  function copyText(text) {
    function fallback() {
      dialog({
        title: t('common.copy'),
        bodyHtml: '<p>' + t('common.copyFallback') + '</p><textarea readonly rows="6" class="copy-area">' +
          esc(text) + '</textarea>',
        hideCancel: true,
        confirmLabel: t('common.close')
      });
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            toast(t('common.copied'));
          },
          fallback
        );
        return;
      }
    } catch (err) {
      // Falls through to the visible fallback below.
    }
    fallback();
  }

  return {
    esc: esc,
    persona: persona,
    isNarrowViewport: isNarrowViewport,

    renderProtoBar: renderProtoBar,
    renderHeader: renderHeader,
    renderSidebar: renderSidebar,
    renderBottomNav: renderBottomNav,

    avatar: avatar,
    personCard: personCard,
    greetingName: greetingName,

    badge: badge,
    ruleBadge: ruleBadge,
    docBadge: docBadge,
    itemBadge: itemBadge,
    resultCards: resultCards,

    translatedText: translatedText,
    requestMessageBlock: requestMessageBlock,
    millRequestMessageBlock: millRequestMessageBlock,

    timePair: timePair,
    historyList: historyList,

    toast: toast,
    showActionResult: showActionResult,
    dialog: dialog,
    closeDialog: closeDialog,

    emptyState: emptyState,
    notice: notice,
    legalNote: legalNote,
    card: card,
    pageTitle: pageTitle,
    feedbackLink: feedbackLink,
    copyText: copyText
  };
})();
