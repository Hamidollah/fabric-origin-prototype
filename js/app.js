/*
 * js/app.js
 *
 * Entry point. Loaded last (a classic script, no bundler - see
 * index.html), so every other FOC.* module already exists when this
 * runs.
 *
 * Also handles direct links (team brief spec/07 section 4):
 *
 *   index.html?persona=producer&lang=en&preset=B
 *
 * The parameters are applied and then REMOVED from the address bar with
 * history.replaceState, so that reloading the page keeps the progress
 * made since instead of silently resetting to the preset again.
 */

window.FOC = window.FOC || {};

FOC.app = (function () {
  function registerRoutes() {
    FOC.views.start.registerRoutes();
    FOC.views.label.registerRoutes();
    FOC.views.mobile.registerRoutes();
    FOC.views.shared.registerRoutes();
    FOC.router.registerNotFound(FOC.views.start.render);
  }

  /** Re-renders chrome and the current screen, e.g. after a language change. */
  function rerender() {
    FOC.ui.renderProtoBar();
    FOC.ui.renderHeader();
    FOC.controls.render();
    FOC.router.rerender();
  }

  /**
   * Reads ?persona=, ?lang= and ?preset= once at start-up. A preset is
   * applied first, because it resets the demo state; the language and
   * persona are set afterwards so they survive it.
   */
  function applyUrlParams() {
    var search = window.location.search;
    if (!search || search.length < 2) {
      return null;
    }

    var params = {};
    search
      .replace(/^\?/, '')
      .split('&')
      .forEach(function (pair) {
        var parts = pair.split('=');
        if (parts[0]) {
          params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || '');
        }
      });

    var route = null;
    // A link that already names a screen keeps it: only a link without
    // one is sent to the preset's or the persona's own start screen.
    var hashGiven = !!window.location.hash && window.location.hash !== '#/start';

    if (params.preset && FOC.presets.LETTERS.indexOf(params.preset) !== -1) {
      FOC.state.applyPreset(params.preset);
      route = FOC.presets.entryPoints[params.preset].route;
    }

    if (params.lang) {
      FOC.i18n.setLanguage(params.lang);
    }

    if (params.persona && ['label', 'producer', 'owner', 'mill'].indexOf(params.persona) !== -1) {
      FOC.state.set('persona', params.persona);
      FOC.i18n.ensureLanguageForPersona(params.persona);
      // An explicit persona wins over the preset's own entry point.
      route = FOC.controls.homeRoute(params.persona);
    }

    if (hashGiven) {
      route = null;
    }

    // Clear the query string so a reload does not re-apply the preset.
    try {
      var clean = window.location.pathname + (route ? '#' + route.replace(/^#/, '') : window.location.hash);
      window.history.replaceState(null, '', clean);
    } catch (err) {
      // file:// in some browsers refuses replaceState; the link still
      // worked, the parameters just stay visible.
    }

    return route;
  }

  function init() {
    FOC.i18n.setLanguage(FOC.state.get('lang') || 'en');

    // A fresh state has no history yet: build start point A so the
    // read-only styles and the demo clock are in place.
    if (!FOC.state.get('demo.history').length && !FOC.state.get('demo.style')) {
      FOC.presets.build(FOC.state.get('demo.preset') || 'A');
      FOC.state.commit();
    }

    registerRoutes();
    var route = applyUrlParams();

    FOC.ui.renderProtoBar();
    FOC.ui.renderHeader();
    FOC.controls.bindShortcut();
    FOC.controls.render();

    if (route) {
      FOC.router.navigate(route);
    }
    FOC.router.start();

    // Keep the chrome in step with the state, without re-rendering the
    // screen itself: a screen re-render mid-interaction would move the
    // user's focus out from under them.
    FOC.state.subscribe(function () {
      FOC.ui.renderProtoBar();
      FOC.ui.renderHeader();
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return { rerender: rerender, applyUrlParams: applyUrlParams };
})();
