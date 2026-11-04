/*
 * js/views/label.js
 *
 * Screens for the German label role (L1-L6, spec section 6). Built out
 * stage by stage; registers a placeholder for routes not built yet so
 * navigation never 404s while the prototype is under construction.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.label = (function () {
  function renderPlaceholder(title) {
    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section>' +
      '<h1>' + title + '</h1>' +
      FOC.ui.emptyState('layoutDashboard', t('placeholder.comingSoon')) +
      '</section>';
  }

  function registerRoutes() {
    FOC.router.register('#/label/dashboard', function () {
      renderPlaceholder(t('nav.dashboard'));
    });
    FOC.router.register('#/label/new-style', function () {
      renderPlaceholder(t('nav.dashboard'));
    });
    FOC.router.register('#/label/style/:id', function () {
      renderPlaceholder(t('nav.dashboard'));
    });
    FOC.router.register('#/label/evidence-packs', function () {
      renderPlaceholder(t('nav.evidencePacks'));
    });
    FOC.router.register('#/label/company', function () {
      renderPlaceholder(t('nav.company'));
    });
  }

  return { registerRoutes: registerRoutes };
})();
