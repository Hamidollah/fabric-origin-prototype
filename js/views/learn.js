/*
 * js/views/learn.js
 *
 * Shared screens used by every role: learn cards, glossary, case
 * library and learning circles (K1-K4, spec section 6). Built out stage
 * by stage; placeholders stand in for routes not built yet so
 * navigation never 404s while the prototype is under construction.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.learn = (function () {
  function renderPlaceholder(title) {
    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section>' +
      '<h1>' + title + '</h1>' +
      FOC.ui.emptyState('bookOpen', t('placeholder.comingSoon')) +
      '</section>';
  }

  function registerRoutes() {
    FOC.router.register('#/learn', function () {
      renderPlaceholder(t('nav.learn'));
    });
    FOC.router.register('#/learn/card/:id', function () {
      renderPlaceholder(t('nav.learn'));
    });
    FOC.router.register('#/glossary', function () {
      renderPlaceholder(t('nav.learn'));
    });
    FOC.router.register('#/cases', function () {
      renderPlaceholder(t('nav.learn'));
    });
    FOC.router.register('#/circles', function () {
      renderPlaceholder(t('nav.circles'));
    });
  }

  return { registerRoutes: registerRoutes };
})();
