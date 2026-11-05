/*
 * js/ui.js
 *
 * Shared UI pieces used by every screen: the header, toasts, the custom
 * confirmation dialog, and status badges. Keeping these in one place
 * means every screen looks and behaves the same way (Nielsen heuristic:
 * consistency and standards; see docs/heuristics-checklist.md).
 */

window.FOC = window.FOC || {};

FOC.ui = (function () {
  var toastTimeoutId = null;

  var roleLabelKeys = {
    label: 'role.label',
    producer: 'role.producer',
    owner: 'role.owner',
    mill: 'role.mill'
  };

  /** Renders the persistent header into #app-header and wires its controls. */
  function renderHeader() {
    var el = document.getElementById('app-header');
    if (!el) {
      return;
    }
    var role = FOC.state.get('currentRole');
    var roleText = role ? t(roleLabelKeys[role]) : t('role.none');
    var langCode = FOC.i18n.current;

    var langOptions = FOC.i18n.supported
      .map(function (code) {
        var selected = code === langCode ? ' aria-current="true"' : '';
        return (
          '<button type="button" class="lang-option" data-lang="' + code + '"' + selected + '>' +
          t('lang.' + code) +
          '</button>'
        );
      })
      .join('');

    el.innerHTML =
      '<div class="header-bar">' +
      '<div class="header-brand">' +
      '<span class="header-appname">' + t('app.name') + '</span>' +
      '</div>' +
      '<div class="header-controls">' +
      (role
        ? '<span class="header-viewing">' + t('header.viewingAs', { role: roleText }) + '</span>' +
          '<button type="button" class="btn btn-secondary btn-small" id="btn-switch-role">' +
          FOC.icon('users', 'icon-small') + '<span>' + t('header.switchRole') + '</span></button>'
        : '') +
      '<div class="lang-switch">' +
      '<button type="button" class="btn btn-secondary btn-small" id="btn-lang-toggle" aria-haspopup="true" aria-expanded="false">' +
      FOC.icon('languages', 'icon-small') + '<span>' + t('lang.' + langCode) + '</span></button>' +
      '<div class="lang-menu" id="lang-menu" hidden>' + langOptions + '</div>' +
      '</div>' +
      '<a class="btn btn-secondary btn-small" href="' + FOC.config.feedbackUrl + '" target="_blank" rel="noopener">' +
      FOC.icon('externalLink', 'icon-small') + '<span>' + t('header.feedback') + '</span></a>' +
      '</div>' +
      '</div>' +
      '<div class="demo-banner">' + t('app.demoBanner') + '</div>';

    var switchBtn = document.getElementById('btn-switch-role');
    if (switchBtn) {
      switchBtn.addEventListener('click', function () {
        FOC.router.navigate('#/start');
      });
    }

    var langToggle = document.getElementById('btn-lang-toggle');
    var langMenu = document.getElementById('lang-menu');
    langToggle.addEventListener('click', function () {
      var isOpen = !langMenu.hidden;
      langMenu.hidden = isOpen;
      langToggle.setAttribute('aria-expanded', String(!isOpen));
    });
    Array.prototype.forEach.call(langMenu.querySelectorAll('.lang-option'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.i18n.setLanguage(btn.getAttribute('data-lang'));
        langMenu.hidden = true;
        FOC.app.rerender();
      });
    });

    document.addEventListener('click', function closeLangMenu(evt) {
      if (!langMenu.hidden && !el.contains(evt.target)) {
        langMenu.hidden = true;
        langToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // The header is sticky, so anything that scrolls #app-main into view
    // (e.g. focusing it after navigation) must leave room for it.
    document.documentElement.style.setProperty('--header-height', el.getBoundingClientRect().height + 'px');
  }

  /**
   * Shows a toast with optional Undo action. aria-live region announces
   * it to screen readers; the Undo window matches FOC.config.undoWindowMs.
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
      '<span>' + message + '</span>' +
      undoHtml +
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

  /**
   * Custom confirmation dialog (never window.confirm, per spec section 5).
   * opts: { title, message, confirmLabel, cancelLabel, onConfirm, destructive }
   */
  function confirmDialog(opts) {
    var root = document.getElementById('dialog-root');
    if (!root) {
      return;
    }
    var confirmClass = opts.destructive ? 'btn btn-danger' : 'btn btn-primary';

    root.innerHTML =
      '<div class="dialog-scrim" id="dialog-scrim">' +
      '<div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-message">' +
      '<h2 id="dialog-title">' + opts.title + '</h2>' +
      '<div id="dialog-message">' + opts.message + '</div>' +
      '<div class="dialog-actions">' +
      (opts.hideCancel
        ? ''
        : '<button type="button" class="btn btn-secondary" id="dialog-cancel">' +
          (opts.cancelLabel || t('common.cancel')) +
          '</button>') +
      '<button type="button" class="' + confirmClass + '" id="dialog-confirm">' +
      (opts.confirmLabel || t('common.confirm')) +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    function close() {
      root.innerHTML = '';
    }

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
      // onConfirm runs first (while the dialog's fields are still in the
      // DOM, so it can read them) and may return false to keep the
      // dialog open, e.g. when inline validation fails.
      var result = opts.onConfirm();
      if (result !== false) {
        close();
      }
    });
    document.getElementById('dialog-confirm').focus();
  }

  /**
   * Status badge: always color + icon + text together, never color alone
   * (spec section 9). kind is one of: complete, unclear, fail, needed,
   * waiting, returned.
   */
  var badgeSpec = {
    complete: { icon: 'circleCheck', cls: 'badge-complete' },
    unclear: { icon: 'circleQuestion', cls: 'badge-unclear' },
    fail: { icon: 'circleX', cls: 'badge-fail' },
    needed: { icon: 'alertTriangle', cls: 'badge-needed' },
    waiting: { icon: 'clock', cls: 'badge-waiting' },
    returned: { icon: 'messageSquare', cls: 'badge-returned' }
  };

  function badge(kind, text) {
    var spec = badgeSpec[kind] || badgeSpec.unclear;
    return (
      '<span class="badge ' + spec.cls + '">' + FOC.icon(spec.icon, 'icon-small') + '<span>' + text + '</span></span>'
    );
  }

  /** Friendly empty state block: icon, short message, optional action button. */
  function emptyState(iconName, message, actionHtml) {
    return (
      '<div class="empty-state">' +
      FOC.icon(iconName, 'empty-state-icon') +
      '<p>' + message + '</p>' +
      (actionHtml || '') +
      '</div>'
    );
  }

  /** A "Give feedback" link for a task's success screen (spec section 5). */
  function feedbackLink() {
    return (
      '<p><a href="' + FOC.config.feedbackUrl + '" target="_blank" rel="noopener">' +
      FOC.icon('externalLink', 'icon-small') + '<span>' + t('header.feedback') + '</span></a></p>'
    );
  }

  return {
    renderHeader: renderHeader,
    toast: toast,
    confirmDialog: confirmDialog,
    badge: badge,
    emptyState: emptyState,
    feedbackLink: feedbackLink
  };
})();
