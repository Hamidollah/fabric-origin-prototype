/*
 * js/app.js
 *
 * Entry point. Loaded last (classic script, no bundler - see index.html)
 * so every other FOC.* module already exists by the time this runs.
 */

window.FOC = window.FOC || {};

FOC.app = (function () {
  function registerRoutes() {
    FOC.router.register('#/start', FOC.views.start.render);
    FOC.views.label.registerRoutes();
    FOC.views.producer.registerRoutes();
    FOC.views.learn.registerRoutes();
    FOC.router.registerNotFound(FOC.views.start.render);
  }

  /** Re-renders the header and the current screen, e.g. after a language change. */
  function rerender() {
    FOC.ui.renderHeader();
    FOC.router.rerender();
  }

  function init() {
    FOC.i18n.setLanguage(FOC.state.get('language'));
    FOC.mockData.seed();
    registerRoutes();
    FOC.ui.renderHeader();
    FOC.router.start();

    FOC.state.subscribe(function () {
      FOC.ui.renderHeader();
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return { rerender: rerender };
})();
