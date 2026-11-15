/*
 * js/app.js
 *
 * Entry point. Loaded last (a classic script, no bundler - see
 * index.html), so every other FOC.* module already exists when this
 * runs.
 *
 * Three small jobs live here:
 *
 *  1. The route guard: a screen of an account can only be opened while
 *     that account is signed in. Anyone else lands on the sign-in page.
 *  2. The simulated fabric mill: once the exporter has asked the mill
 *     for the knitting record, the answer arrives after a moment.
 *  3. Address-bar shortcuts for development (see js/presets.js):
 *     index.html?preset=C&persona=producer&lang=de
 */

window.FOC = window.FOC || {};

FOC.app = (function () {
  var ACCOUNTS = ['label', 'producer'];
  /** Screens of the exporter's staff member; the owner does not work in them. */
  var STAFF_ROUTES = [
    '#/producer/tasks',
    '#/producer/production',
    '#/producer/upload',
    '#/producer/mill-request',
    '#/producer/shipment'
  ];

  function registerRoutes() {
    FOC.views.start.registerRoutes();
    FOC.views.label.registerRoutes();
    FOC.views.producer.registerRoutes();
    FOC.views.shared.registerRoutes();
    FOC.router.registerNotFound(function () {
      var p = FOC.state.get('persona');
      FOC.router.navigate(p ? FOC.ui.homeRoute(p) : '#/start');
    });
  }

  /** Sends a visitor to the sign-in page when a screen needs an account. */
  function guard(hash) {
    // Leaving the upload flow throws an unfinished upload away: a
    // half-checked document is not evidence.
    // Only the window of the person who is uploading may do this: the
    // demo data are shared with the other windows of the browser.
    var uploading = FOC.state.get('persona') === 'producer' && !FOC.ui.isOwner();
    if (uploading && hash.indexOf('#/producer/upload/') !== 0 && FOC.state.get('demo.draft')) {
      FOC.actions.cancelDraft();
    }
    var first = hash.replace(/^#\/?/, '').split('/')[0];
    if (ACCOUNTS.indexOf(first) === -1) {
      return null;
    }
    if (FOC.state.get('persona') !== first) {
      return '#/signin/' + first;
    }
    // Inside the exporter's company, each person has their own screens:
    // the owner approves, the staff member collects the evidence.
    if (first === 'producer') {
      var path = hash.split('?')[0];
      var owner = FOC.ui.isOwner();
      var isApproval = path.indexOf('#/producer/approval') === 0;
      var isStaffScreen = STAFF_ROUTES.some(function (r) {
        return path.indexOf(r) === 0;
      });
      if (owner && isStaffScreen) {
        return '#/producer/approvals';
      }
      if (!owner && isApproval) {
        return '#/producer/tasks';
      }
    }
    return null;
  }

  /** Re-renders header, navigation and the current screen, e.g. after a language change. */
  function rerender() {
    FOC.ui.renderHeader();
    FOC.router.rerender();
  }

  /**
   * Delivers the fabric mill's answer once its time has come. The mill
   * is a third company without an account, so the app plays its part.
   */
  function millTick() {
    var demo = FOC.state.get('demo');
    var req = demo && demo.millRequest;
    if (!req || demo.items.E2.state !== 'requested' || Date.now() < (req.replyDueAt || 0)) {
      return;
    }
    if (FOC.actions.receiveMillDocument().ok && FOC.state.get('persona') === 'producer') {
      FOC.ui.toast(t('toast.millReplied', { mill: FOC.mockData.companies.contohrajut.name }));
      // Refresh the screen unless the user is in the middle of a form.
      if (!FOC.state.get('demo.draft') && !document.getElementById('dialog-scrim')) {
        var y = window.scrollY;
        FOC.router.rerender();
        window.scrollTo(0, y);
      }
    }
  }

  /**
   * Two windows side by side (importer on the left, exporter on the
   * right) share the demo data. When the other window saves, this one
   * shows the new state - unless its user is in the middle of typing.
   */
  function onOtherWindowChange(evt) {
    if (evt.key !== FOC.config.stateStorageKey || !FOC.state.syncFromOtherWindow()) {
      return;
    }
    var active = document.activeElement;
    var typing = active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName);
    if (typing || document.getElementById('dialog-scrim') || window.location.hash.indexOf('#/producer/upload/') === 0) {
      return;
    }
    var y = window.scrollY;
    rerender();
    window.scrollTo(0, y);
  }

  /** Reads ?preset=, ?lang=, ?persona= and ?demo= once, then cleans the address bar. */
  function applyUrlParams() {
    var search = window.location.search;
    if (!search || search.length < 2) {
      return;
    }
    var params = {};
    search.replace(/^\?/, '').split('&').forEach(function (pair) {
      var parts = pair.split('=');
      if (parts[0]) {
        params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || '');
      }
    });

    if (params.preset && FOC.presets.LETTERS.indexOf(params.preset) !== -1) {
      FOC.state.applyPreset(params.preset);
    }
    if (params.lang) {
      FOC.i18n.setLanguage(params.lang);
    }
    // ?demo=1 shows the presenter's bar, ?demo=0 hides it again.
    if (params.demo) {
      FOC.state.set('demoBar', params.demo === '1');
    }
    // ?persona=owner is a shortcut for the exporter's owner.
    if (params.persona === 'owner') {
      params.persona = 'producer';
      params.user = 'budi';
    }
    if (ACCOUNTS.indexOf(params.persona) !== -1) {
      FOC.state.update({ persona: params.persona, user: params.user === 'budi' ? 'budi' : null });
      if (!window.location.hash || window.location.hash === '#/start') {
        window.location.hash = FOC.ui.homeRoute(params.persona);
      }
    }
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    } catch (err) {
      // file:// may refuse replaceState; the parameters just stay visible.
    }
  }

  /**
   * The web app manifest lets a phone add the prototype to its home
   * screen. A browser reads it only from a web host; from a
   * double-clicked file it refuses and logs an error, so the link is
   * added here and only when the page comes from a host.
   */
  function linkManifest() {
    if (!/^https?:$/.test(window.location.protocol)) {
      return;
    }
    var link = document.createElement('link');
    link.rel = 'manifest';
    link.href = 'manifest.json';
    document.head.appendChild(link);
  }

  function init() {
    linkManifest();
    FOC.i18n.setLanguage(FOC.state.get('lang') || 'en');
    registerRoutes();
    FOC.router.setGuard(guard);
    applyUrlParams();
    FOC.ui.renderHeader();
    FOC.router.start();
    window.setInterval(millTick, 1000);
    window.addEventListener('storage', onOtherWindowChange);
  }

  document.addEventListener('DOMContentLoaded', init);

  return { rerender: rerender };
})();
