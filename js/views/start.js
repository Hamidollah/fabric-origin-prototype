/*
 * js/views/start.js
 *
 * S1 Start screen: role picker and the "For test moderators" panel
 * (spec section 6). This is the only entry point into the app — there
 * is no login, so choosing a role here is the whole sign-in flow.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.start = (function () {
  var roleHomeRoute = {
    label: '#/label/dashboard',
    producer: '#/app/tasks',
    owner: '#/app/approvals',
    mill: '#/app/tasks'
  };

  var roleCards = [
    { role: 'label', icon: 'building' },
    { role: 'producer', icon: 'shirt' },
    { role: 'owner', icon: 'store' },
    { role: 'mill', icon: 'factory' }
  ];

  function renderRoleCard(card) {
    return (
      '<button type="button" class="role-card" data-role="' + card.role + '">' +
      FOC.icon(card.icon, 'role-card-icon') +
      '<span class="role-card-title">' + t('start.roleCard' + capitalize(card.role) + 'Title') + '</span>' +
      '<span class="role-card-desc">' + t('start.roleCard' + capitalize(card.role) + 'Desc') + '</span>' +
      '</button>'
    );
  }

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function renderModeratorTask(n) {
    return (
      '<button type="button" class="btn btn-secondary moderator-task-btn" data-task="' + n + '">' +
      '<span class="moderator-task-label">' + t('start.task' + n) + '</span>' +
      '<span class="moderator-task-desc">' + t('start.task' + n + 'Desc') + '</span>' +
      '</button>'
    );
  }

  function render() {
    var main = document.getElementById('app-main');
    var memoryNotice = FOC.state.isUsingMemoryFallback()
      ? '<p class="notice notice-warning">' + FOC.icon('wifiOff', 'icon-small') + ' ' + t('start.memoryFallbackNotice') + '</p>'
      : '';

    main.innerHTML =
      '<section class="start-screen">' +
      '<h1>' + t('app.name') + '</h1>' +
      '<p class="start-tagline">' + t('app.tagline') + '</p>' +
      '<p class="notice notice-info">' + t('app.demoDataNote') + '</p>' +
      memoryNotice +
      '<div class="role-card-grid">' +
      roleCards.map(renderRoleCard).join('') +
      '</div>' +
      '<details class="moderator-panel" id="moderator-panel">' +
      '<summary>' + t('start.moderatorToggle') + '</summary>' +
      '<div class="moderator-panel-body">' +
      '<p>' + t('start.moderatorIntro') + '</p>' +
      '<div class="moderator-task-grid">' +
      [1, 2, 3, 4].map(renderModeratorTask).join('') +
      '</div>' +
      '<div class="moderator-tools">' +
      '<button type="button" class="btn btn-secondary" id="btn-reset-demo">' +
      FOC.icon('rotateCcw', 'icon-small') + '<span>' + t('start.resetDemo') + '</span></button>' +
      '<button type="button" class="btn btn-secondary" id="btn-translation-check">' +
      FOC.icon('search', 'icon-small') + '<span>' + t('start.translationCheck') + '</span></button>' +
      '</div>' +
      '</div>' +
      '</details>' +
      '</section>';

    wireEvents();
  }

  function wireEvents() {
    Array.prototype.forEach.call(document.querySelectorAll('.role-card'), function (btn) {
      btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-role');
        FOC.state.set('currentRole', role);
        FOC.router.navigate(roleHomeRoute[role]);
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.moderator-task-btn'), function (btn) {
      btn.addEventListener('click', function () {
        var n = btn.getAttribute('data-task');
        if (FOC.taskPresets && typeof FOC.taskPresets[n] === 'function') {
          FOC.taskPresets[n]();
        } else {
          FOC.ui.toast(t('placeholder.comingSoon'));
        }
      });
    });

    document.getElementById('btn-reset-demo').addEventListener('click', function () {
      FOC.ui.confirmDialog({
        title: t('start.resetConfirmTitle'),
        message: t('start.resetConfirmMessage'),
        confirmLabel: t('start.resetDemo'),
        destructive: true,
        onConfirm: function () {
          FOC.state.resetToDefault();
          FOC.app.rerender();
        }
      });
    });

    document.getElementById('btn-translation-check').addEventListener('click', showTranslationCheck);
  }

  function showTranslationCheck() {
    var missingDe = FOC.i18n.findMissingKeys('de');
    var missingId = FOC.i18n.findMissingKeys('id');

    var body = '';
    if (missingDe.length === 0 && missingId.length === 0) {
      body = '<p>' + t('start.translationCheckAllGood') + '</p>';
    } else {
      body =
        renderMissingList('Deutsch', missingDe) +
        renderMissingList('Bahasa Indonesia', missingId);
    }

    FOC.ui.confirmDialog({
      title: t('start.translationCheckHeading'),
      message: body,
      confirmLabel: t('common.close'),
      hideCancel: true,
      onConfirm: function () {}
    });
  }

  function renderMissingList(langName, keys) {
    if (keys.length === 0) {
      return '<p><strong>' + langName + ':</strong> ' + t('start.translationCheckAllGood') + '</p>';
    }
    return (
      '<p><strong>' + langName + ':</strong> ' +
      t('start.translationCheckMissing', { count: keys.length, lang: langName }) +
      '</p><ul class="translation-check-list">' +
      keys.map(function (k) {
        return '<li><code>' + k + '</code></li>';
      }).join('') +
      '</ul>'
    );
  }

  return { render: render };
})();
