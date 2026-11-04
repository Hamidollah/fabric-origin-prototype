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

  function replaceKT01(newStyle) {
    var styles = (FOC.state.get('styles') || []).filter(function (s) {
      return s.id !== 'KT-01';
    });
    if (newStyle) {
      styles.push(newStyle);
    }
    FOC.state.set('styles', styles);
  }

  /**
   * Moderator shortcuts (spec section 5): each one sets the state the
   * matching task starts from and jumps to the right role and screen,
   * so a moderator does not have to replay earlier tasks by hand.
   */
  function registerTaskPresets() {
    FOC.taskPresets = {
      1: function () {
        replaceKT01(null);
        FOC.state.set('currentRole', 'label');
        FOC.router.navigate('#/label/dashboard');
      },
      2: function () {
        replaceKT01(FOC.mockData.buildTaskPresetKT01Requested());
        FOC.state.set('currentRole', 'producer');
        FOC.router.navigate('#/app/tasks');
      },
      3: function () {
        replaceKT01(FOC.mockData.buildTaskPresetKT01PendingApproval());
        FOC.state.set('currentRole', 'owner');
        FOC.router.navigate('#/app/approvals');
      },
      4: function () {
        replaceKT01(FOC.mockData.buildTaskPresetKT01Complete());
        FOC.state.set('currentRole', 'label');
        FOC.router.navigate('#/label/style/KT-01');
      }
    };
  }

  function init() {
    FOC.i18n.setLanguage(FOC.state.get('language'));
    FOC.mockData.seed();
    registerRoutes();
    registerTaskPresets();
    FOC.ui.renderHeader();
    FOC.router.start();

    FOC.state.subscribe(function () {
      FOC.ui.renderHeader();
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return { rerender: rerender };
})();
