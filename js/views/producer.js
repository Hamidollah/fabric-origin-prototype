/*
 * js/views/producer.js
 *
 * Screens shared by the producer's merchandiser, the owner and the
 * fabric mill (P1-P7, O1, spec section 6). All three roles use the same
 * phone-first views; what differs is which bottom-nav items show and
 * which actions are available, based on FOC.state.get('currentRole').
 * Built out stage by stage; placeholders stand in for routes not built
 * yet so navigation never 404s while the prototype is under construction.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.producer = (function () {
  function renderPlaceholder(title) {
    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section>' +
      '<h1>' + title + '</h1>' +
      FOC.ui.emptyState('listChecks', t('placeholder.comingSoon')) +
      '</section>';
  }

  function registerRoutes() {
    FOC.router.register('#/app/tasks', function () {
      renderPlaceholder(t('nav.tasks'));
    });
    FOC.router.register('#/app/approvals', function () {
      renderPlaceholder(t('nav.approvals'));
    });
    FOC.router.register('#/app/styles', function () {
      renderPlaceholder(t('nav.styles'));
    });
    FOC.router.register('#/app/profile', function () {
      renderPlaceholder(t('nav.profile'));
    });
    FOC.router.register('#/app/request/:id', function () {
      renderPlaceholder(t('nav.tasks'));
    });
  }

  return { registerRoutes: registerRoutes };
})();
