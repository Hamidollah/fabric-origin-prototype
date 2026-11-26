/*
 * js/ui.js
 *
 * The shared building blocks every screen uses: the header with its
 * menus, the navigation, the process stepper, badges, toasts, dialogs,
 * the translated-text block and history lines.
 *
 * One layout serves both accounts. Which navigation is visible (side
 * bar or bottom tab bar) depends on the width of the screen only, never
 * on who is signed in - a CSS media query decides.
 *
 * Rules enforced here rather than left to each screen:
 *
 *  - A status is NEVER colour alone. Every badge carries an icon and a
 *    text as well.
 *  - A machine translation NEVER appears without its original.
 *  - Every screen answers "where am I, where can I go, how do I get
 *    back": title, active navigation item, back link.
 */

window.FOC = window.FOC || {};

FOC.ui = (function () {
  var toastTimeoutId = null;
  var menusBound = false;
  var lastShellPath = null;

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

  function isNarrow() {
    return window.matchMedia && window.matchMedia('(max-width: 1023px)').matches;
  }

  /** The company behind an account. */
  function accountCompany(p) {
    return FOC.mockData.companies[p === 'label' ? 'musterlabel' : 'contohgarmen'];
  }

  /**
   * The person who is signed in. The exporter's company has two users:
   * Dewi (export staff) and Budi (the owner, who approves documents).
   */
  function currentUser() {
    var p = persona();
    if (!p) {
      return null;
    }
    if (p === 'producer') {
      return FOC.state.get('user') === 'budi' ? 'budi' : 'dewi';
    }
    return 'anna';
  }

  function currentPerson() {
    var key = currentUser();
    return key ? FOC.mockData.people[key] : null;
  }

  function isOwner() {
    return currentUser() === 'budi';
  }

  function homeRoute(p) {
    if (p === 'label') {
      return '#/label/dashboard';
    }
    return isOwner() ? '#/producer/approvals' : '#/producer/tasks';
  }

  // --------------------------------------------------------------- focus

  /**
   * A screen is drawn again after every action, tab or language change,
   * and that replaces the control the user was on. Without help, the
   * keyboard focus would fall back to the top of the page each time.
   * focusKey() describes a control so that "the same" control can be
   * found in the new markup; restoreFocus() puts the focus back on it.
   */
  function focusKey(el) {
    if (!el || !el.getAttribute || el === document.body) {
      return null;
    }
    var tag = el.tagName.toLowerCase();
    if (el.id) {
      return '[id="' + el.id + '"]';
    }
    if (tag === 'a' && el.getAttribute('href')) {
      return 'a[href="' + el.getAttribute('href') + '"]';
    }
    if (el.name) {
      return tag + '[name="' + el.name + '"][value="' + el.value + '"]';
    }
    var data = Array.prototype.filter.call(el.attributes, function (a) {
      return a.name.indexOf('data-') === 0;
    });
    if (!data.length) {
      return null;
    }
    return tag + data.map(function (a) {
      return '[' + a.name + '="' + a.value + '"]';
    }).join('');
  }

  /** The key of the focused control, if it sits inside the given region. */
  function focusKeyIn(region) {
    var active = document.activeElement;
    return region && active && region.contains(active) && active !== region ? focusKey(active) : null;
  }

  /** The control a key describes, or null if the new markup has none. */
  function findByFocusKey(key, region) {
    if (!key || !region) {
      return null;
    }
    var el;
    try {
      el = region.querySelector(key);
    } catch (err) {
      return null;
    }
    // A control inside a closed menu cannot take focus; its button can.
    var menu = el && el.closest('.menu[hidden]');
    if (menu) {
      el = region.querySelector('[data-menu="' + menu.id + '"]');
    }
    return el && !el.disabled ? el : null;
  }

  /** After a region was drawn again: focus the control the user was on. */
  function restoreFocus(key, region) {
    if (!key || !region || region.contains(document.activeElement)) {
      return;
    }
    var el = findByFocusKey(key, region);
    if (el) {
      el.focus({ preventScroll: true });
    }
  }

  // -------------------------------------------------------------- header

  /**
   * The header: brand on the left, language and account on the right.
   * It stays at the top of the screen while the content scrolls.
   */
  function renderHeader() {
    var el = document.getElementById('app-header');
    if (!el) {
      return;
    }
    var p = persona();
    var focused = focusKeyIn(el);
    document.body.setAttribute('data-signed-in', p ? 'yes' : 'no');
    // The text that lives in index.html itself follows the language too.
    document.title = t('common.pageTitle');
    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', t('app.tagline') + ' ' + t('common.demoData'));
    }
    var skip = document.getElementById('skip-link');
    if (skip) {
      skip.textContent = t('common.skipToMain');
    }
    ['app-sidebar', 'app-bottomnav'].forEach(function (navId) {
      var nav = document.getElementById(navId);
      if (nav) {
        nav.setAttribute('aria-label', t('common.primaryNav'));
      }
    });
    // The country layer of the stylesheet: the importer's interface is
    // the German one, the exporter's the Indonesian one.
    if (p) {
      document.body.setAttribute('data-country', p === 'label' ? 'de' : 'id');
    } else {
      document.body.removeAttribute('data-country');
    }
    renderDemoBar();

    var accountHtml = '';
    if (p) {
      var person = currentPerson();
      var company = accountCompany(p);
      accountHtml =
        '<div class="menu-wrap">' +
        '<button type="button" class="header-account" data-menu="account-menu" aria-haspopup="menu" aria-expanded="false">' +
        avatar(person) +
        '<span class="header-account-text">' +
        '<span class="header-account-company">' + esc(company.name) + '</span> ' +
        '<span class="header-account-person">' + esc(person.name) + '</span>' +
        '</span>' +
        FOC.icon('chevronDown', 'icon-small') +
        '</button>' +
        '<div class="menu" id="account-menu" role="menu" hidden>' +
        '<div class="menu-head">' +
        '<span class="menu-head-title">' + esc(company.name) + '</span>' +
        '<span class="menu-head-sub">' + esc(person.name) + ' · ' + t(person.roleKey) + '</span>' +
        '</div>' +
        '<a class="menu-item" role="menuitem" href="#/' + p + '/company">' +
        FOC.icon('building', 'icon-small') + '<span>' + t('shell.menu.company') + '</span></a>' +
        '<a class="menu-item" role="menuitem" href="#/' + p + '/parties">' +
        FOC.icon('users', 'icon-small') + '<span>' + t('parties.nav') + '</span></a>' +
        '<button type="button" class="menu-item" role="menuitem" id="menu-switch">' +
        FOC.icon('logOut', 'icon-small') + '<span>' + t('shell.menu.switch') + '</span></button>' +
        '<button type="button" class="menu-item menu-item-quiet" role="menuitem" id="menu-reset">' +
        FOC.icon('rotateCcw', 'icon-small') + '<span>' + t('auth.resetDemo') + '</span></button>' +
        '</div></div>';
    }

    el.innerHTML =
      '<div class="header-bar">' +
      '<a class="header-brand" href="' + (p ? homeRoute(p) : '#/start') + '" aria-label="WeaveBridge – ' + esc(t('brand.short')) + '">' +
      '<img class="header-logo" src="assets/brand/logo-horizontal.webp" width="156" height="52" alt="WeaveBridge" />' +
      '</a>' +
      '<div class="header-controls">' + languageMenu() + accountHtml + '</div>' +
      '</div>';

    wireHeader(el);
    restoreFocus(focused, el);
  }

  /** All three languages, for either account, in one small menu. */
  function languageMenu() {
    var current = FOC.i18n.current;
    var options = FOC.i18n.supported
      .map(function (code) {
        var isCurrent = code === current;
        return (
          '<button type="button" class="menu-item' + (isCurrent ? ' is-current' : '') + '" role="menuitemradio" ' +
          'aria-checked="' + isCurrent + '" data-lang="' + code + '">' +
          '<span>' + t('lang.' + code) + '</span>' +
          (isCurrent ? FOC.icon('check', 'icon-small') : '') +
          '</button>'
        );
      })
      .join('');
    var code = current === 'xx' ? 'XX' : current.toUpperCase();
    var name = FOC.i18n.supported.indexOf(current) === -1 ? '' : t('lang.' + current);
    // The button shows the short code; a screen reader also hears what
    // the button is for and the language's name.
    return (
      '<div class="menu-wrap">' +
      '<button type="button" class="header-lang" data-menu="lang-menu" aria-haspopup="menu" aria-expanded="false">' +
      FOC.icon('globe', 'icon-small') +
      '<span class="visually-hidden">' + esc(t('common.language')) + ': ' + esc(name) + ' </span>' +
      '<span>' + code + '</span>' +
      '</button>' +
      '<div class="menu" id="lang-menu" role="menu" aria-label="' + esc(t('common.language')) + '" hidden>' + options + '</div>' +
      '</div>'
    );
  }

  /**
   * Closes every menu. With returnFocus, the focus goes back to the
   * button of the menu that was open (Escape); without it, the focus
   * stays where the user put it (a click elsewhere, Tab).
   */
  function closeMenus(returnFocus) {
    var opener = document.querySelector('[data-menu][aria-expanded="true"]');
    Array.prototype.forEach.call(document.querySelectorAll('.menu'), function (m) {
      m.hidden = true;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-menu]'), function (b) {
      b.setAttribute('aria-expanded', 'false');
    });
    if (returnFocus && opener) {
      opener.focus();
    }
  }

  function menuItems(menu) {
    return Array.prototype.slice.call(menu.querySelectorAll('[role^="menuitem"]'));
  }

  /** Opens a menu and puts the focus on its current (or first) entry. */
  function openMenu(btn) {
    var menu = document.getElementById(btn.getAttribute('data-menu'));
    closeMenus();
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    var first = menu.querySelector('[aria-checked="true"]') || menuItems(menu)[0];
    if (first) {
      first.focus();
    }
  }

  /** Arrow keys, Home and End move through an open menu; Tab leaves and closes it. */
  function onMenuKey(evt) {
    var target = evt.target;
    var opener = target.closest ? target.closest('[data-menu]') : null;
    if (opener && evt.key === 'ArrowDown') {
      evt.preventDefault();
      openMenu(opener);
      return;
    }
    var menu = target.closest ? target.closest('.menu') : null;
    if (!menu) {
      return;
    }
    if (evt.key === 'Tab') {
      closeMenus();
      return;
    }
    var items = menuItems(menu);
    var index = items.indexOf(document.activeElement);
    var next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 }[evt.key];
    if (next === undefined || !items.length) {
      return;
    }
    evt.preventDefault();
    items[(next + items.length) % items.length].focus();
  }

  function wireHeader(el) {
    Array.prototype.forEach.call(el.querySelectorAll('[data-menu]'), function (btn) {
      btn.addEventListener('click', function (evt) {
        evt.stopPropagation();
        if (btn.getAttribute('aria-expanded') === 'true') {
          closeMenus();
        } else {
          openMenu(btn);
        }
      });
    });

    Array.prototype.forEach.call(el.querySelectorAll('[data-lang]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.i18n.setLanguage(btn.getAttribute('data-lang'));
        FOC.app.rerender();
      });
    });

    var switchBtn = document.getElementById('menu-switch');
    if (switchBtn) {
      switchBtn.addEventListener('click', signOut);
    }
    var resetBtn = document.getElementById('menu-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', confirmReset);
    }

    // One document-level listener for "click outside" and Escape.
    if (!menusBound) {
      menusBound = true;
      document.addEventListener('click', function (evt) {
        if (!evt.target.closest || !evt.target.closest('.menu')) {
          closeMenus();
        }
      });
      document.addEventListener('keydown', function (evt) {
        if (evt.key === 'Escape') {
          closeMenus(true);
        } else {
          onMenuKey(evt);
        }
      });
    }
  }

  /** Signing out discards an unfinished upload and returns to the start. */
  function signOut() {
    FOC.actions.cancelDraft();
    FOC.state.update({ persona: null, user: null });
    FOC.router.navigate('#/start');
  }

  /** Reset is the one destructive action in the app, so it asks first. */
  function confirmReset() {
    closeMenus();
    dialog({
      title: t('auth.resetTitle'),
      message: t('auth.resetBody'),
      confirmLabel: t('auth.resetDemo'),
      destructive: true,
      onConfirm: function () {
        FOC.state.reset();
        FOC.state.update({ persona: null, user: null });
        FOC.router.navigate('#/start');
        FOC.app.rerender();
        toast(t('auth.resetDone'));
      }
    });
  }

  // ---------------------------------------------------------- navigation

  var NAV = {
    label: [
      { key: 'styles', icon: 'layers', route: '#/label/dashboard', labelKey: 'overview.nav' },
      { key: 'shipments', icon: 'truck', route: '#/label/shipments' },
      { key: 'learn', icon: 'bookOpen', route: '#/label/courses' },
      { key: 'circles', icon: 'users', route: '#/label/circles', shortKey: 'shell.circlesShort' },
      { key: 'company', icon: 'building', route: '#/label/company', labelKey: 'nav.profile' }
    ],
    producer: [
      { key: 'tasks', icon: 'listChecks', route: '#/producer/tasks', staffOnly: true },
      { key: 'approvals', icon: 'shieldCheck', route: '#/producer/approvals', ownerOnly: true },
      { key: 'details', icon: 'folder', route: '#/producer/details', ownerOnly: true, labelKey: 'owner.navDetails' },
      { key: 'learn', icon: 'bookOpen', route: '#/producer/courses' },
      { key: 'circles', icon: 'users', route: '#/producer/circles', shortKey: 'shell.circlesShort' },
      { key: 'company', icon: 'building', route: '#/producer/company', labelKey: 'nav.profile' }
    ]
  };

  /**
   * Renders the same five items twice: as a side bar (wide screens) and
   * as a bottom tab bar (phones). CSS shows exactly one of them.
   */
  function renderNav(activeKey) {
    var side = document.getElementById('app-sidebar');
    var bottom = document.getElementById('app-bottomnav');
    var p = persona();
    if (!p || !NAV[p]) {
      side.innerHTML = '';
      bottom.innerHTML = '';
      return;
    }
    var pending = p === 'producer' ? FOC.rules.pendingApprovals().length : 0;
    var owner = isOwner();

    // The tab bar has room for one short word per item.
    function items(cls, short) {
      return NAV[p]
        .filter(function (l) {
          // The owner approves; the staff member works through the tasks.
          return owner ? !l.staffOnly : !l.ownerOnly;
        })
        .map(function (l) {
          var active = l.key === activeKey;
          var hasCount = l.key === 'approvals' && pending;
          // The number is for the eye; a screen reader gets the sentence.
          var count = hasCount ? '<span class="nav-count" aria-hidden="true">' + pending + '</span>' : '';
          var countText = hasCount
            ? '<span class="visually-hidden">, ' + esc(t('exp.approvalCount', { count: pending })) + '</span>'
            : '';
          return (
            '<li><a href="' + l.route + '" class="' + cls + (active ? ' is-active' : '') + '"' +
            (active ? ' aria-current="page"' : '') + '>' +
            '<span class="nav-icon">' + FOC.icon(l.icon) + count + '</span>' +
            '<span class="nav-label">' + t((short && l.shortKey) || l.labelKey || 'nav.' + l.key) + '</span>' +
            countText + '</a></li>'
          );
        })
        .join('');
    }

    side.innerHTML = '<p class="sidenav-heading">' + t('design.workspace') + '</p>' +
      '<ul class="sidenav">' + items('sidenav-link') + '</ul>' +
      '<div class="sidenav-foot">' + FOC.icon('shieldCheck', 'icon-small') +
      '<span>' + t('common.selfCheckNote') + '</span></div>';
    bottom.innerHTML = '<ul class="tabbar">' + items('tabbar-link', true) + '</ul>';
  }

  /** Header + navigation + content, in one call per screen. */
  function shell(activeKey, html, opts) {
    opts = opts || {};
    closeMenus();
    renderHeader();
    renderNav(activeKey);
    var main = document.getElementById('app-main');
    var focused = focusKeyIn(main);
    main.innerHTML =
      '<div class="page' + (opts.narrow ? ' page-narrow' : '') + (opts.pageClass ? ' ' + opts.pageClass : '') +
      (isNewScreen() ? ' is-entering' : '') + '">' +
      (opts.back ? backLink(opts.back, opts.backLabel) : '') +
      html +
      footer() +
      '</div>';
    restoreFocus(focused, main);
  }

  /**
   * True when the screen itself changed, false when the same screen is
   * drawn again (an action, a tab, a filter, the language). Only a new
   * screen plays the entrance animation; a redraw must not flicker.
   */
  function isNewScreen() {
    var path = (window.location.hash || '#/start').split('?')[0];
    var isNew = path !== lastShellPath;
    lastShellPath = path;
    return isNew;
  }

  /**
   * The footer of every page: what the product is, that the data are
   * fictional, and that a result is a self-check.
   */
  function footer() {
    return (
      '<footer class="app-footer no-print">' +
      '<p><strong>WeaveBridge</strong><br />' + esc(t('app.name')) + '</p>' +
      '<p>' + t('common.selfCheckNote') + '<br />' + t('common.demoData') + '</p>' +
      '<p>' + t('auth.footer') + '</p>' +
      '</footer>'
    );
  }

  function backLink(href, label) {
    return (
      '<a class="back-link no-print" href="' + href + '">' +
      FOC.icon('chevronLeft', 'icon-small') + '<span>' + esc(label || t('common.back')) + '</span></a>'
    );
  }

  // ------------------------------------------------- people and companies

  /** Avatar: initials in a circle. Never a photo of a real person. */
  function avatar(person, cls) {
    return '<span class="avatar ' + (cls || '') + '" aria-hidden="true">' + esc(person.initials) + '</span>';
  }

  /** Who is behind a request: a named person at a named company. */
  function personCard(personKey) {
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
      '<span class="person-card-sub">' + (company ? esc(company.name) + ' · ' : '') + t(person.roleKey) + '</span>' +
      '</div></div>'
    );
  }

  /** Greeting form: honorific plus first name ("Bapak Budi"). */
  function greetingName(personKey) {
    var person = FOC.mockData.people[personKey];
    if (!person || !person.honorificKey) {
      return person ? person.name : '';
    }
    return t(person.honorificKey) + ' ' + person.firstName;
  }

  // -------------------------------------------------------------- badges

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
    locked: { icon: 'lock', cls: 'badge-needed' },
    ai: { icon: 'ai', cls: 'badge-ai' },
    verified: { icon: 'shieldCheck', cls: 'badge-meets' },
    current: { icon: 'circleCheck', cls: 'badge-meets' },
    outdated: { icon: 'archive', cls: 'badge-needed' }
  };

  function badge(kind, text) {
    var spec = badgeSpec[kind] || badgeSpec.UNCLEAR;
    return (
      '<span class="foc-badge ' + spec.cls + '">' + FOC.icon(spec.icon, 'icon-small') +
      '<span>' + esc(text) + '</span></span>'
    );
  }

  function ruleBadge(result) {
    return badge(result, t('result.' + result));
  }

  function docBadge(status) {
    var text = status.state === 'notRequested'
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
   * The pair of result cards. One function renders both, so they can
   * never drift apart or be merged into a single "OK".
   */
  function resultCards(viewer, opts) {
    opts = opts || {};
    var rule = FOC.rules.ruleResult(viewer);
    var legal = FOC.mockData.legal;
    return (
      '<div class="result-cards">' +
      '<section class="foc-card result-card result-' + rule.result + '">' +
      '<p class="eyebrow">' + t('rule.selfCheck') + helpLink('LC1') + '</p>' +
      ruleBadge(rule.result) +
      '<p class="result-reason">' + esc(FOC.rules.reasonText(viewer)) + '</p>' +
      '<p class="fine">' + t('rule.ruleLine') + '<br />' + t('rule.versionLine', { ruleSet: legal.ruleSet }) + '</p>' +
      legalNote() +
      '</section>' +
      '<section class="foc-card result-card">' +
      '<p class="eyebrow">' + t('rule.documents') + '</p>' +
      docBadge(FOC.rules.docStatus()) +
      (opts.itemList || '') +
      '</section>' +
      '</div>'
    );
  }

  // ---------------------------------------------------- process stepper

  /**
   * The five stages of the process, the same for both accounts. It
   * answers the two questions a user has on every visit: where does
   * the process stand, and is it my turn?
   */
  function stepper(viewer) {
    var st = FOC.rules.stage();
    var total = st.stages.length;

    var items = st.stages
      .map(function (stg, i) {
        var state = i < st.index ? 'done' : i === st.index ? 'current' : 'todo';
        return (
          '<li class="stepper-item is-' + state + '"' + (state === 'current' ? ' aria-current="step"' : '') + '>' +
          '<span class="stepper-dot">' + (state === 'done' ? FOC.icon('check', 'icon-small') : i + 1) + '</span>' +
          '<span class="stepper-label">' + t('flow.stage.' + stg.key) + '</span>' +
          '</li>'
        );
      })
      .join('');

    var status;
    if (st.finished) {
      status = '<span class="stepper-turn is-done">' + FOC.icon('circleCheck', 'icon-small') + ' ' + t('flow.finished') + '</span>';
    } else {
      var mine = st.current.owner === viewer;
      var other = accountCompany(st.current.owner).name;
      status =
        '<span class="stepper-now">' + t('flow.stepOf', { n: st.index + 1, total: total }) + ' · ' +
        t('flow.stage.' + st.current.key) + '</span>' +
        '<span class="stepper-turn' + (mine ? ' is-mine' : '') + '">' +
        (mine ? t('flow.yourTurn') : t('flow.withCompany', { company: other })) + '</span>';
    }

    return (
      '<section class="stepper" aria-label="' + esc(t('flow.title')) + '">' +
      '<ol class="stepper-list">' + items + '</ol>' +
      '<p class="stepper-status">' + status + '</p>' +
      '</section>'
    );
  }

  // ------------------------------------------------ translated-text block

  /**
   * One block for every piece of user-written text. A prepared
   * translation exists only for the UNCHANGED demo texts; anything
   * typed during the session shows the original plus an honest note
   * that translation is simulated.
   */
  function translatedText(message) {
    var readerLang = FOC.i18n.current === 'xx' ? 'en' : FOC.i18n.current;
    var originalLang = message.originalLang || message.lang;
    var originalText = message.byLang ? message.byLang[originalLang] : message.text;

    if (readerLang === originalLang) {
      return '<blockquote class="mt-block"><p class="mt-text">' + esc(originalText) + '</p></blockquote>';
    }

    // The original is in another language than the page: it says so, and
    // a screen reader reads it with the right pronunciation.
    var originalAttr = originalLang ? ' lang="' + esc(originalLang) + '"' : '';
    var translation = message.byLang ? message.byLang[readerLang] : null;
    if (!translation) {
      return (
        '<blockquote class="mt-block">' +
        '<p class="mt-text"' + originalAttr + '>' + esc(originalText) + '</p>' +
        '<p class="mt-note">' + t('mt.simulatedOnly') + '</p>' +
        '</blockquote>'
      );
    }

    return (
      '<blockquote class="mt-block">' +
      '<p class="mt-label">' + FOC.icon('languages', 'icon-small') + ' ' + t('mt.label') +
      ' · ' + t('mt.fromLang', { lang: t('lang.' + originalLang) }) + '</p>' +
      '<p class="mt-text">' + esc(translation) + '</p>' +
      '<details class="mt-original"' + (isNarrow() ? '' : ' open') + '>' +
      '<summary>' + t('mt.showOriginal') + '</summary>' +
      '<p' + originalAttr + '>' + esc(originalText) + '</p>' +
      '</details>' +
      '</blockquote>'
    );
  }

  function fixtureMessage(message, fixtures) {
    if (!message) {
      return '';
    }
    return message.fixture
      ? translatedText({ byLang: fixtures, originalLang: message.lang })
      : translatedText({ text: message.text, lang: message.lang });
  }

  function requestMessageBlock(message) {
    return fixtureMessage(message, FOC.mockData.requestMessage);
  }

  function millRequestMessageBlock(message) {
    return fixtureMessage(message, FOC.mockData.millRequestMessage);
  }

  // ------------------------------------------------------- the time pair

  /** A moment in both time zones, the reader's own zone first. */
  function timePair(utcIso, layout) {
    return '<span class="time-pair">' + FOC.format.timePair(utcIso, persona(), layout) + '</span>';
  }

  // ------------------------------------------------------- history lines

  /**
   * The history for a given reader. The importer never sees the mill's
   * name and never sees that a document was returned - only that the
   * producer approved it. A return is an internal matter of the
   * producer's company.
   */
  function historyList(viewer, limit) {
    var entries = (FOC.state.get('demo.history') || []).filter(function (h) {
      if (viewer !== 'label') {
        return true;
      }
      if (h.id === 'H11' || h.id === 'HX_approvalSetting' || h.id === 'HX_withdraw') {
        return false;
      }
      if (h.id === 'H10') {
        return h.params.decisionKind === 'approve';
      }
      return true;
    });

    if (!entries.length) {
      return '<p class="muted">' + t('history.empty') + '</p>';
    }

    return (
      '<ol class="history-list">' +
      entries
        .slice()
        .reverse()
        .slice(0, limit || entries.length)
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

  /**
   * Builds one history sentence in the CURRENT language. Entries store
   * keys and raw values, so switching the language later re-reads the
   * whole history correctly.
   */
  function historyLine(entry, viewer) {
    var raw = entry.params || {};
    var params = {};
    Object.keys(raw).forEach(function (k) {
      params[k] = raw[k];
    });

    var actor = entry.actor ? FOC.mockData.people[entry.actor] : null;
    params.user = actor ? actor.name : '';

    if (raw.resultKey) { params.result = t(raw.resultKey); }
    if (raw.documentKey) { params.document = t(raw.documentKey); }
    if (raw.visibilityKey) { params.visibility = t(raw.visibilityKey); }
    if (raw.followUpKey) { params.followUp = t(raw.followUpKey); }
    if (raw.actionKey) { params.action = t(raw.actionKey); }
    if (raw.planKey) {
      params.plan = t(raw.planKey, { country: raw.countryCode ? t('country.' + raw.countryCode) : '' });
    }
    if (raw.decisionKind) {
      params.decision = t(raw.decisionKind === 'approve' ? 'history.approved' : 'history.returned');
    }
    if (typeof raw.on === 'boolean') { params.state = t(raw.on ? 'common.on' : 'common.off'); }
    if (raw.dateIso) { params.date = FOC.format.date(raw.dateIso); }
    if (typeof raw.fee === 'number') { params.fee = FOC.format.eur(raw.fee); }
    if (raw.deadline) { params.deadline = FOC.format.timePair(raw.deadline, viewer); }
    if (typeof raw.quantity === 'number') { params.quantity = FOC.format.number(raw.quantity); }

    if (viewer === 'label') {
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
      if (entry.id === 'H10') {
        return t('history.labelApprovedByProducer');
      }
      // Sentences that involve the mill have their own wording for the
      // importer, so the grammar is right in every language.
      if (entry.id === 'H7' || entry.id === 'H9') {
        return t('history.' + entry.id + 'Label', params);
      }
    }
    return t('history.' + entry.id, params);
  }

  // ------------------------------------------------------------- toasts

  /** Feedback after every completed action, announced via aria-live. */
  function toast(message, opts) {
    opts = opts || {};
    var region = document.getElementById('toast-region');
    if (!region) {
      return;
    }
    window.clearTimeout(toastTimeoutId);

    region.innerHTML =
      '<div class="toast" role="status">' +
      '<span>' + esc(message) + '</span>' +
      (opts.onUndo
        ? '<button type="button" class="toast-undo" id="toast-undo-btn">' + t('common.undo') + '</button>'
        : '') +
      '</div>';

    if (opts.onUndo) {
      document.getElementById('toast-undo-btn').addEventListener('click', function () {
        window.clearTimeout(toastTimeoutId);
        region.innerHTML = '';
        opts.onUndo();
      });
    }

    // The message leaves by itself, but not while someone is reading it
    // or reaching for Undo: the clock stops under the pointer and under
    // the keyboard focus, and starts again afterwards.
    var lifetime = opts.onUndo ? FOC.config.undoWindowMs : 4000;
    var toastEl = region.firstChild;
    function startClock() {
      window.clearTimeout(toastTimeoutId);
      toastTimeoutId = window.setTimeout(function () {
        if (region.firstChild === toastEl) {
          region.innerHTML = '';
        }
      }, lifetime);
    }
    function stopClock() {
      window.clearTimeout(toastTimeoutId);
    }
    toastEl.addEventListener('mouseenter', stopClock);
    toastEl.addEventListener('mouseleave', startClock);
    toastEl.addEventListener('focusin', stopClock);
    toastEl.addEventListener('focusout', startClock);
    startClock();
  }

  /** Shows an action's outcome; a refusal is explained in neutral words. */
  function showActionResult(result, successMessage, undoFn) {
    if (result && result.ok) {
      if (successMessage) {
        toast(successMessage, undoFn ? { onUndo: undoFn } : undefined);
      }
      return true;
    }
    toast(t(result && result.error ? result.error : 'error.notInPrototype'));
    return false;
  }

  // ------------------------------------------------------------ dialogs

  /**
   * The app's own dialog - never window.alert or window.confirm. On a
   * phone it is a sheet that rises from the bottom edge and leaves the
   * same way; on a wide screen it is a centred panel. Focus moves to
   * the title on open, stays inside while the dialog is open (Tab goes
   * round), and returns to the opener on close; Escape closes.
   */
  function dialog(opts) {
    var root = document.getElementById('dialog-root');
    if (!root) {
      return;
    }
    var opener = document.activeElement;
    var openerKey = focusKey(opener);

    root.innerHTML =
      '<div class="dialog-scrim" id="dialog-scrim">' +
      '<div class="dialog' + (opts.wide ? ' dialog-wide' : '') + '" role="dialog" aria-modal="true" aria-labelledby="dialog-title">' +
      '<div class="dialog-grabber" aria-hidden="true"></div>' +
      '<h2 id="dialog-title" tabindex="-1">' + esc(opts.title) + '</h2>' +
      '<div class="dialog-body">' + (opts.bodyHtml || '<p>' + esc(opts.message || '') + '</p>') + '</div>' +
      '<div class="dialog-actions">' +
      (opts.hideCancel
        ? ''
        : '<button type="button" class="btn btn-secondary" id="dialog-cancel">' +
          esc(opts.cancelLabel || t('common.cancel')) + '</button>') +
      '<button type="button" class="btn ' + (opts.destructive ? 'btn-danger' : 'btn-primary') + '" id="dialog-confirm">' +
      esc(opts.confirmLabel || t('common.confirm')) + '</button>' +
      '</div></div></div>';

    document.body.classList.add('has-dialog');
    var scrim = document.getElementById('dialog-scrim');
    var closed = false;

    function close() {
      if (closed) {
        return;
      }
      closed = true;
      document.removeEventListener('keydown', onKey);
      // Leave along the path it arrived on, then remove it.
      scrim.classList.add('is-closing');
      window.setTimeout(function () {
        if (scrim.parentNode === root) {
          root.innerHTML = '';
        }
        if (!document.getElementById('dialog-scrim')) {
          document.body.classList.remove('has-dialog');
        }
      }, 180);
      returnFocus();
    }

    /**
     * Back to the button that opened the dialog. If the screen was drawn
     * again meanwhile, that button is gone: then the same button in the
     * new markup takes the focus, or the content area, so a keyboard user
     * never starts again from the top of the page.
     */
    function returnFocus() {
      var active = document.activeElement;
      var newer = document.getElementById('dialog-scrim');
      // The confirmed action opened the next dialog or moved on to
      // another screen: the focus is already where it belongs.
      if ((newer && newer !== scrim) || (active && active !== document.body && !scrim.contains(active))) {
        return;
      }
      // The opener can be gone (the screen was drawn again) or hidden (an
      // entry of a menu that has closed): then its counterpart takes over.
      var usable = opener && opener !== document.body && document.contains(opener) && opener.getClientRects().length > 0;
      var target = usable
        ? opener
        : findByFocusKey(openerKey, document.getElementById('app-header')) ||
          findByFocusKey(openerKey, document.getElementById('app-main'));
      if (!target) {
        target = document.getElementById('app-main');
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    }

    /** Tab and Shift+Tab stay inside the dialog. */
    function trapTab(evt) {
      var panel = scrim.firstChild;
      var stops = Array.prototype.filter.call(
        panel.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])'),
        function (el) {
          return !el.disabled && el.getClientRects().length > 0;
        }
      );
      if (!stops.length) {
        evt.preventDefault();
        return;
      }
      var first = stops[0];
      var last = stops[stops.length - 1];
      var active = document.activeElement;
      var inside = panel.contains(active);
      if (evt.shiftKey && (active === first || !inside || stops.indexOf(active) === -1)) {
        evt.preventDefault();
        last.focus();
      } else if (!evt.shiftKey && (active === last || !inside)) {
        evt.preventDefault();
        first.focus();
      }
    }

    function onKey(evt) {
      if (evt.key === 'Escape') {
        close();
      } else if (evt.key === 'Tab') {
        trapTab(evt);
      }
    }

    document.addEventListener('keydown', onKey);
    var cancelBtn = document.getElementById('dialog-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', close);
    }
    scrim.addEventListener('click', function (evt) {
      if (evt.target === scrim) {
        close();
      }
    });
    document.getElementById('dialog-confirm').addEventListener('click', function () {
      // onConfirm reads the dialog's own fields, so it runs before the
      // dialog is removed, and may return false to keep it open.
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

  // ----------------------------------------------------- small helpers

  function emptyState(iconName, title, text, actionHtml) {
    return (
      '<div class="empty-state">' +
      '<span class="empty-state-icon">' + FOC.icon(iconName) + '</span>' +
      '<p class="empty-state-title">' + esc(title) + '</p>' +
      (text ? '<p class="empty-state-text">' + esc(text) + '</p>' : '') +
      (actionHtml || '') +
      '</div>'
    );
  }

  function notice(html, kind) {
    return (
      '<p class="notice' + (kind ? ' notice-' + kind : '') + '">' +
      FOC.icon(kind === 'lock' ? 'lock' : 'info', 'icon-small') + '<span>' + html + '</span></p>'
    );
  }

  /**
   * Help where it is needed: a small link from a step to the learn card
   * that explains it (Task 2a: "explain the rule at the step").
   */
  function helpLink(cardId) {
    var card = FOC.mockData.getLearnCard(cardId);
    var p = persona();
    if (!card || !p) {
      return '';
    }
    var label = t('help.open', { title: FOC.mockData.localized(card.title) });
    return (
      ' <a class="help-link no-print" href="#/' + p + '/learn/' + cardId + '" title="' + esc(label) + '" aria-label="' + esc(label) + '">' +
      FOC.icon('circleQuestion', 'icon-small') + '</a>'
    );
  }

  // ----------------------------------------------------------- demo bar

  /** Which account and person plays each chapter of the demo story. */
  var DEMO_CHAPTERS = [
    { preset: 'A', persona: 'label', user: null },
    { preset: 'B', persona: 'producer', user: 'dewi' },
    { preset: 'C', persona: 'producer', user: 'budi' },
    { preset: 'D', persona: 'producer', user: 'dewi' },
    { preset: 'E', persona: 'label', user: null },
    { preset: 'F', persona: 'label', user: null }
  ];
  var DEMO_PEOPLE = [
    { persona: 'label', user: null, key: 'anna' },
    { persona: 'producer', user: 'dewi', key: 'dewi' },
    { persona: 'producer', user: 'budi', key: 'budi' }
  ];

  /**
   * The presenter's bar. Not part of the product: it only appears after
   * the page was opened with ?demo=1, and it says "Demo" on it. It jumps
   * to the six prepared states of the story and switches the person.
   */
  function renderDemoBar() {
    var bar = document.getElementById('demo-bar');
    if (!FOC.state.get('demoBar')) {
      if (bar) {
        bar.parentNode.removeChild(bar);
      }
      document.body.removeAttribute('data-demo-bar');
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'demo-bar';
      bar.className = 'demo-bar no-print';
      document.body.appendChild(bar);
    }
    document.body.setAttribute('data-demo-bar', 'yes');
    var current = FOC.state.get('demo.preset');
    var user = currentUser();
    var onPartiesPage = /\/parties$/.test((window.location.hash || '').split('?')[0]);

    bar.innerHTML =
      '<span class="demo-bar-title">' + t('demo.title') + '</span>' +
      '<span class="demo-bar-group" role="group" aria-label="' + esc(t('demo.chapters')) + '">' +
      DEMO_CHAPTERS.map(function (c, i) {
        return '<button type="button" class="demo-bar-btn' + (c.preset === current ? ' is-active' : '') +
          '" data-demo-chapter="' + i + '" title="' + esc(t('demo.chapter.' + c.preset)) + '">' +
          (i + 1) + ' <span class="demo-bar-long">' + t('demo.chapter.' + c.preset) + '</span></button>';
      }).join('') +
      '</span>' +
      '<span class="demo-bar-group" role="group" aria-label="' + esc(t('demo.people')) + '">' +
      DEMO_PEOPLE.map(function (d, i) {
        return '<button type="button" class="demo-bar-btn' + (d.key === user ? ' is-active' : '') +
          '" data-demo-person="' + i + '">' + esc(FOC.mockData.people[d.key].name.split(' ')[0]) + '</button>';
      }).join('') +
      '</span>' +
      // All parties of the order, for the moment in a talk when someone
      // asks who else is involved (the two accounts are not all of them).
      '<button type="button" class="demo-bar-btn' + (onPartiesPage ? ' is-active' : '') + '" id="demo-bar-parties" ' +
      'aria-label="' + esc(t('demo.parties')) + '">' + FOC.icon('users', 'icon-small') +
      ' <span class="demo-bar-long" aria-hidden="true">' + t('demo.parties') + '</span></button>' +
      '<button type="button" class="demo-bar-btn" id="demo-bar-close" aria-label="' + esc(t('demo.close')) + '">' +
      FOC.icon('x', 'icon-small') + '</button>';

    function go(target) {
      FOC.actions.cancelDraft();
      FOC.state.update({ persona: target.persona, user: target.user });
      var home = homeRoute(target.persona);
      if (window.location.hash === home) {
        FOC.app.rerender();
      } else {
        FOC.router.navigate(home);
      }
    }
    Array.prototype.forEach.call(bar.querySelectorAll('[data-demo-chapter]'), function (btn) {
      btn.addEventListener('click', function () {
        var chapter = DEMO_CHAPTERS[Number(btn.getAttribute('data-demo-chapter'))];
        FOC.state.applyPreset(chapter.preset);
        go(chapter);
      });
    });
    Array.prototype.forEach.call(bar.querySelectorAll('[data-demo-person]'), function (btn) {
      btn.addEventListener('click', function () {
        go(DEMO_PEOPLE[Number(btn.getAttribute('data-demo-person'))]);
      });
    });
    document.getElementById('demo-bar-parties').addEventListener('click', function () {
      var p = persona();
      if (!p) {
        // Not signed in yet: open the page in the importer's account.
        FOC.state.update({ persona: 'label', user: null });
        p = 'label';
      }
      FOC.router.navigate('#/' + p + '/parties');
    });
    document.getElementById('demo-bar-close').addEventListener('click', function () {
      FOC.state.set('demoBar', false);
      renderDemoBar();
    });
  }

  function legalNote() {
    return '<p class="legal-note">' + FOC.icon('info', 'icon-small') + '<span>' + t('common.selfCheckNote') + '</span></p>';
  }

  function card(title, bodyHtml, cls) {
    return (
      '<section class="foc-card ' + (cls || '') + '">' +
      (title ? '<h2>' + title + '</h2>' : '') +
      bodyHtml +
      '</section>'
    );
  }

  function pageTitle(text, opts) {
    opts = opts || {};
    return (
      '<header class="page-head">' +
      '<div class="page-head-text">' +
      '<h1' + (opts.lang ? ' lang="' + esc(opts.lang) + '"' : '') + '>' + esc(text) + '</h1>' +
      (opts.sub ? '<p class="page-sub">' + opts.sub + '</p>' : '') +
      '</div>' +
      (opts.actions ? '<div class="page-actions">' + opts.actions + '</div>' : '') +
      '</header>'
    );
  }

  /**
   * Shows the message under a form field. A screen reader hears it at
   * once (the message has role="alert"), the empty fields are marked as
   * needing attention, and the focus goes to the first of them.
   */
  function showFieldError(errorId, fields) {
    var error = document.getElementById(errorId);
    if (!error) {
      return;
    }
    error.hidden = false;
    var first = null;
    fields.forEach(function (field) {
      if (field.value && field.value.trim()) {
        field.removeAttribute('aria-invalid');
        return;
      }
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', errorId);
      first = first || field;
    });
    if (first) {
      first.focus();
    }
  }

  /**
   * A content text (learn card, case) as HTML. A text that has no
   * version in the reader's language is shown in English - and marked
   * as English, so a screen reader pronounces it correctly.
   */
  function contentHtml(value) {
    var text = esc(FOC.mockData.localized(value));
    return FOC.mockData.isLocalized(value) ? text : '<span lang="en">' + text + '</span>';
  }

  /** The language a content text is shown in, if it is not the reader's own. */
  function contentLang(value) {
    return FOC.mockData.isLocalized(value) ? '' : 'en';
  }

  /** One label/value pair in a definition list. */
  function dataRow(label, value, rawHtml) {
    return '<div class="data-row"><dt>' + esc(label) + '</dt><dd>' + (rawHtml ? value : esc(value)) + '</dd></div>';
  }

  /**
   * "Give feedback" appears only once the team has entered a real form
   * link in js/config.js - a placeholder link would send a tester to a
   * dead page.
   */
  function feedbackLink() {
    var url = FOC.config.feedbackUrl || '';
    if (!url || url.indexOf('REPLACE') !== -1) {
      return '';
    }
    return (
      '<p class="feedback-link"><a href="' + esc(url) + '" target="_blank" rel="noopener">' +
      FOC.icon('externalLink', 'icon-small') + '<span>' + t('shell.feedback') + '</span></a></p>'
    );
  }

  /** Copies text, with a visible fallback when the clipboard is blocked. */
  function copyText(text) {
    function fallback() {
      dialog({
        title: t('common.copy'),
        bodyHtml: '<p>' + t('common.copyFallback') + '</p>' +
          '<textarea readonly rows="6" class="copy-area" aria-labelledby="dialog-title">' + esc(text) + '</textarea>',
        hideCancel: true,
        confirmLabel: t('common.close')
      });
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          toast(t('common.copied'));
        }, fallback);
        return;
      }
    } catch (err) {
      // Falls through to the visible fallback.
    }
    fallback();
  }

  return {
    esc: esc,
    persona: persona,
    isNarrow: isNarrow,
    accountCompany: accountCompany,
    currentUser: currentUser,
    currentPerson: currentPerson,
    isOwner: isOwner,
    homeRoute: homeRoute,

    renderHeader: renderHeader,
    renderNav: renderNav,
    shell: shell,
    focusKeyIn: focusKeyIn,
    restoreFocus: restoreFocus,
    isNewScreen: isNewScreen,
    backLink: backLink,
    signOut: signOut,
    confirmReset: confirmReset,

    avatar: avatar,
    personCard: personCard,
    greetingName: greetingName,

    badge: badge,
    ruleBadge: ruleBadge,
    docBadge: docBadge,
    itemBadge: itemBadge,
    resultCards: resultCards,
    stepper: stepper,

    translatedText: translatedText,
    requestMessageBlock: requestMessageBlock,
    millRequestMessageBlock: millRequestMessageBlock,

    timePair: timePair,
    historyList: historyList,

    toast: toast,
    showActionResult: showActionResult,
    dialog: dialog,

    emptyState: emptyState,
    notice: notice,
    legalNote: legalNote,
    footer: footer,
    helpLink: helpLink,
    card: card,
    pageTitle: pageTitle,
    contentHtml: contentHtml,
    contentLang: contentLang,
    dataRow: dataRow,
    feedbackLink: feedbackLink,
    showFieldError: showFieldError,
    copyText: copyText
  };
})();
