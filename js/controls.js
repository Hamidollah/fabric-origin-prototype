/*
 * js/controls.js
 *
 * The prototype control panel (team brief spec/07). These are not
 * product features: they exist so the team can demonstrate the
 * prototype and jump to a single situation without replaying the whole
 * story. They look deliberately different from the app.
 *
 * Panel contents: persona · language · start point A-F · reset ·
 * translation check · about.
 *
 * Opened from the dark prototype bar, or with Alt+P on a keyboard.
 */

window.FOC = window.FOC || {};

FOC.controls = (function () {
  var PERSONAS = ['label', 'producer', 'owner', 'mill'];

  function esc(s) {
    return FOC.ui.esc(s);
  }

  function isOpen() {
    return !!FOC.state.get('controlsOpen');
  }

  function toggle() {
    FOC.state.set('controlsOpen', !isOpen());
    render();
  }

  function close() {
    FOC.state.set('controlsOpen', false);
    render();
  }

  // ------------------------------------------------------------ sections

  function personaSection() {
    var current = FOC.state.get('persona');
    return (
      '<fieldset class="ctrl-group">' +
      '<legend>' + t('controls.persona') + '</legend>' +
      '<div class="ctrl-chips">' +
      PERSONAS.map(function (p) {
        var person = FOC.mockData.personaPerson(p);
        var active = p === current;
        return (
          '<button type="button" class="ctrl-chip' + (active ? ' is-active' : '') + '" ' +
          'data-ctrl-persona="' + p + '"' + (active ? ' aria-current="true"' : '') + '>' +
          esc(person.name) + '</button>'
        );
      }).join('') +
      '</div></fieldset>'
    );
  }

  function languageSection() {
    var persona = FOC.state.get('persona');
    var allowed = FOC.i18n.languagesForPersona(persona).slice();
    // The pseudo-locale is only ever reachable from here.
    allowed.push(FOC.config.pseudoLocale);
    var current = FOC.i18n.current;
    return (
      '<fieldset class="ctrl-group">' +
      '<legend>' + t('controls.language') + '</legend>' +
      '<div class="ctrl-chips">' +
      allowed.map(function (code) {
        var active = code === current;
        return (
          '<button type="button" class="ctrl-chip' + (active ? ' is-active' : '') + '" ' +
          'data-ctrl-lang="' + code + '"' + (active ? ' aria-current="true"' : '') + '>' +
          t('lang.' + code) + '</button>'
        );
      }).join('') +
      '</div></fieldset>'
    );
  }

  function presetSection() {
    var current = FOC.state.get('demo.preset');
    return (
      '<fieldset class="ctrl-group">' +
      '<legend>' + t('controls.preset') + '</legend>' +
      '<ul class="ctrl-presets">' +
      FOC.presets.LETTERS.map(function (letter) {
        var active = letter === current;
        return (
          '<li><button type="button" class="ctrl-preset' + (active ? ' is-active' : '') + '" ' +
          'data-preset="' + letter + '"' + (active ? ' aria-current="true"' : '') + '>' +
          '<span class="ctrl-preset-letter">' + letter + '</span>' +
          '<span class="ctrl-preset-desc">' + t('controls.presetDesc.' + letter) + '</span>' +
          '</button></li>'
        );
      }).join('') +
      '</ul></fieldset>'
    );
  }

  function actionsSection() {
    return (
      '<div class="ctrl-group ctrl-actions">' +
      '<button type="button" class="btn btn-secondary" id="ctrl-reset">' +
      FOC.icon('rotateCcw', 'icon-small') + '<span>' + t('controls.reset') + '</span></button>' +
      '<button type="button" class="btn btn-secondary" id="ctrl-translation">' +
      FOC.icon('languages', 'icon-small') + '<span>' + t('controls.translationCheck') + '</span></button>' +
      '</div>'
    );
  }

  function aboutSection() {
    return (
      '<div class="ctrl-group ctrl-about">' +
      '<h3>' + t('controls.about') + '</h3>' +
      '<p>' + t('controls.aboutSpec', { version: FOC.config.specVersion }) + '</p>' +
      '<p>' + esc(t('app.name')) + '</p>' +
      '</div>'
    );
  }

  // ------------------------------------------------------- the main panel

  function render() {
    var root = document.getElementById('controls-root');
    if (!root) {
      return;
    }

    var btn = document.getElementById('btn-controls');
    if (btn) {
      btn.setAttribute('aria-expanded', String(isOpen()));
    }

    if (!isOpen()) {
      root.innerHTML = '';
      return;
    }

    root.innerHTML =
      '<div class="ctrl-scrim" id="ctrl-scrim">' +
      '<aside class="ctrl-panel" role="dialog" aria-modal="true" aria-labelledby="ctrl-title">' +
      '<header class="ctrl-head">' +
      '<h2 id="ctrl-title" tabindex="-1">' + t('controls.title') + '</h2>' +
      '<button type="button" class="ctrl-close" id="ctrl-close" aria-label="' + esc(t('common.close')) + '">' +
      FOC.icon('x', 'icon-small') + '</button>' +
      '</header>' +
      '<p class="ctrl-note">' + t('controls.notProduct') + '</p>' +
      personaSection() +
      languageSection() +
      presetSection() +
      actionsSection() +
      aboutSection() +
      '</aside></div>';

    wire(root);
    document.getElementById('ctrl-title').focus();
  }

  function wire(root) {
    document.getElementById('ctrl-close').addEventListener('click', close);
    document.getElementById('ctrl-scrim').addEventListener('click', function (evt) {
      if (evt.target.id === 'ctrl-scrim') {
        close();
      }
    });

    Array.prototype.forEach.call(root.querySelectorAll('[data-ctrl-persona]'), function (el) {
      el.addEventListener('click', function () {
        switchPersona(el.getAttribute('data-ctrl-persona'));
      });
    });

    Array.prototype.forEach.call(root.querySelectorAll('[data-ctrl-lang]'), function (el) {
      el.addEventListener('click', function () {
        FOC.i18n.setLanguage(el.getAttribute('data-ctrl-lang'));
        render();
        FOC.app.rerender();
      });
    });

    Array.prototype.forEach.call(root.querySelectorAll('[data-preset]'), function (el) {
      el.addEventListener('click', function () {
        var letter = el.getAttribute('data-preset');
        FOC.ui.dialog({
          title: t('controls.presetConfirmTitle'),
          bodyHtml:
            '<p>' + t('controls.presetConfirm') + '</p>' +
            '<p class="muted">' + t('controls.presetDesc.' + letter) + '</p>',
          confirmLabel: t('common.confirm'),
          onConfirm: function () {
            close();
            FOC.presets.apply(letter);
          }
        });
      });
    });

    document.getElementById('ctrl-reset').addEventListener('click', function () {
      FOC.ui.dialog({
        title: t('controls.resetConfirmTitle'),
        message: t('controls.resetConfirm'),
        confirmLabel: t('controls.reset'),
        destructive: true,
        onConfirm: function () {
          close();
          FOC.state.reset();
          FOC.state.set('persona', null);
          FOC.router.navigate('#/start');
        }
      });
    });

    document.getElementById('ctrl-translation').addEventListener('click', showTranslationCheck);
  }

  /**
   * Switching persona keeps the demo state but throws away an upload in
   * progress: a half-finished upload belongs to the person who started
   * it, and the brief is explicit that drafts do not survive a switch.
   */
  function switchPersona(persona) {
    FOC.actions.cancelDraft();
    FOC.i18n.ensureLanguageForPersona(persona);
    FOC.state.set('persona', persona);
    close();
    FOC.router.navigate(homeRoute(persona));
  }

  function homeRoute(persona) {
    return {
      label: '#/label/dashboard',
      producer: '#/producer/tasks',
      owner: '#/owner/approvals',
      mill: '#/mill/tasks'
    }[persona];
  }

  /**
   * The translation check. It reports two different things, because they
   * are two different problems: keys that fall back to English, and
   * content that is translated but still waiting for a native speaker's
   * review.
   */
  function showTranslationCheck() {
    var rows = ['de', 'id']
      .map(function (lang) {
        var missing = FOC.i18n.findMissingKeys(lang);
        var reviews = FOC.i18n.countReviewMarks(lang);
        var langName = t('lang.' + lang);

        var head = '<h3>' + esc(langName) + '</h3>';
        var gaps = missing.length
          ? '<p>' + t('controls.translationGaps', { count: missing.length, lang: esc(langName) }) + '</p>' +
            '<ul class="check-keys">' +
            missing.slice(0, 40).map(function (k) {
              return '<li><code>' + esc(k) + '</code></li>';
            }).join('') +
            (missing.length > 40 ? '<li>…</li>' : '') +
            '</ul>'
          : '<p>' + FOC.icon('circleCheck', 'icon-small') + ' ' +
            t('controls.translationNoGaps', { lang: esc(langName) }) + '</p>';
        var review = reviews
          ? '<p>' + FOC.icon('pencil', 'icon-small') + ' ' +
            t('controls.reviewMarks', { count: reviews, lang: esc(langName) }) + '</p>'
          : '';
        return head + gaps + review;
      })
      .join('');

    FOC.ui.dialog({
      title: t('controls.translationCheckTitle'),
      bodyHtml: '<div class="check-report">' + rows + '</div>',
      hideCancel: true,
      confirmLabel: t('common.close')
    });
  }

  /** Alt+P opens the panel from anywhere on a keyboard. */
  function bindShortcut() {
    document.addEventListener('keydown', function (evt) {
      if (evt.altKey && (evt.key === 'p' || evt.key === 'P')) {
        evt.preventDefault();
        toggle();
      }
    });
  }

  return {
    toggle: toggle,
    close: close,
    render: render,
    switchPersona: switchPersona,
    homeRoute: homeRoute,
    bindShortcut: bindShortcut
  };
})();
