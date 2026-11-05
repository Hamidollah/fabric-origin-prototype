/*
 * js/views/start.js
 *
 * S-00 Start page and S-01 Sign in.
 *
 * The start page is the only way into the app without a direct link. It
 * offers the four personas of the demo story and says plainly that
 * every company, person and document is fictional - that notice is part
 * of the screen, not fine print.
 *
 * S-01 shows sign-in and two-step verification as a CONCEPT (function 1,
 * NFR13). There is no real authentication: any six digits are accepted,
 * and the screen says so. Presets and direct links skip it.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.start = (function () {
  function esc(s) {
    return FOC.ui.esc(s);
  }

  var personaCards = [
    { persona: 'label', person: 'anna', icon: 'laptop', descKey: 'start.personaAnna', device: 'desktop' },
    { persona: 'producer', person: 'dewi', icon: 'shirt', descKey: 'start.personaDewi', device: 'mobile' },
    { persona: 'owner', person: 'budi', icon: 'store', descKey: 'start.personaBudi', device: 'mobile' },
    { persona: 'mill', person: 'rina', icon: 'factory', descKey: 'start.personaRina', device: 'mobile' }
  ];

  // ----------------------------------------------------------- S-00

  function render() {
    var main = document.getElementById('app-main');
    FOC.state.set('persona', null);
    FOC.ui.renderHeader();
    FOC.ui.renderSidebar(null);
    FOC.ui.renderBottomNav(null);

    var memoryNotice = FOC.state.isUsingMemoryFallback()
      ? FOC.ui.notice('info', t('start.memoryFallbackNotice'))
      : '';

    main.innerHTML =
      '<section class="start-screen">' +
      '<h1>' + t('app.name') + '</h1>' +
      '<p class="start-subtitle">' + t('start.subtitle') + '</p>' +
      '<p class="start-tagline">' + t('app.tagline') + '</p>' +
      startLanguageSwitch() +
      memoryNotice +
      '<h2 class="start-choose">' + t('start.choosePersona') + '</h2>' +
      '<ul class="persona-grid">' +
      personaCards.map(renderPersonaCard).join('') +
      '</ul>' +
      FOC.ui.notice('info', t('common.demoData')) +
      '<footer class="start-footer">' + t('start.footer') + '</footer>' +
      '</section>';

    wire();
  }

  /** The start page is the one screen that offers all three languages. */
  function startLanguageSwitch() {
    var current = FOC.i18n.current;
    return (
      '<div class="lang-switch lang-switch-start" role="group" aria-label="' + esc(t('common.language')) + '">' +
      FOC.config.languagesByPersona.none
        .map(function (code) {
          var isCurrent = code === current;
          return (
            '<button type="button" class="lang-option' + (isCurrent ? ' is-current' : '') + '" ' +
            'data-start-lang="' + code + '"' + (isCurrent ? ' aria-current="true"' : '') + '>' +
            t('lang.' + code) + '</button>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderPersonaCard(card) {
    var person = FOC.mockData.people[card.person];
    var company = FOC.mockData.companies[person.company];
    return (
      '<li><button type="button" class="persona-card" data-persona="' + card.persona + '">' +
      FOC.ui.avatar(person, 'avatar-large') +
      '<span class="persona-card-name">' + esc(person.name) + '</span>' +
      '<span class="persona-card-company">' + esc(company.name) + '</span>' +
      '<span class="persona-card-role">' + t(person.roleKey) + '</span>' +
      '<span class="persona-card-device">' + FOC.icon(card.icon, 'icon-small') +
      '<span>' + t('start.device.' + card.device) + '</span></span>' +
      '</button></li>'
    );
  }

  function wire() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-persona]'), function (btn) {
      btn.addEventListener('click', function () {
        var persona = btn.getAttribute('data-persona');
        FOC.i18n.ensureLanguageForPersona(persona);
        FOC.router.navigate('#/signin/' + persona);
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-start-lang]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.i18n.setLanguage(btn.getAttribute('data-start-lang'));
        render();
      });
    });
  }

  // ----------------------------------------------------------- S-01

  /**
   * Sign in, step 1. The e-mail is prefilled with the persona's
   * fictional .example address and the password with dots: this screen
   * demonstrates that the real product has accounts and two-step
   * verification, and nothing more.
   */
  function renderSignIn(params) {
    var persona = params.persona;
    var person = FOC.mockData.personaPerson(persona);
    if (!person) {
      FOC.router.navigate('#/start');
      return;
    }
    var company = FOC.mockData.companies[person.company];
    var main = document.getElementById('app-main');

    FOC.ui.renderHeader();
    FOC.ui.renderSidebar(null);
    FOC.ui.renderBottomNav(null);

    main.innerHTML =
      '<section class="signin-screen">' +
      '<h1>' + t('signin.title') + '</h1>' +
      '<p class="signin-who">' + esc(person.name) + ' · ' + esc(company.name) + '</p>' +
      '<form id="signin-form" novalidate>' +
      '<div class="field">' +
      '<label for="signin-email">' + t('signin.email') + '</label>' +
      '<input type="email" id="signin-email" value="' + esc(person.email) + '" autocomplete="off" />' +
      '</div>' +
      '<div class="field">' +
      '<label for="signin-password">' + t('signin.password') + '</label>' +
      '<input type="password" id="signin-password" value="demopassword" autocomplete="off" />' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-block">' + t('signin.submit') + '</button>' +
      '</form>' +
      '<p class="muted">' + t('common.demoData') + '</p>' +
      '</section>';

    document.getElementById('signin-form').addEventListener('submit', function (evt) {
      evt.preventDefault();
      renderTwoStep(persona);
    });
  }

  /** Sign in, step 2: two-step verification. Any six digits are accepted. */
  function renderTwoStep(persona) {
    var main = document.getElementById('app-main');

    main.innerHTML =
      '<section class="signin-screen">' +
      '<h1>' + t('signin.twoStepTitle') + '</h1>' +
      '<p>' + t('signin.twoStepIntro') + '</p>' +
      '<form id="twostep-form" novalidate>' +
      '<div class="field">' +
      '<label for="twostep-code">' + t('signin.code') + '</label>' +
      '<input type="text" id="twostep-code" inputmode="numeric" maxlength="6" ' +
      'autocomplete="one-time-code" aria-describedby="twostep-hint" />' +
      '<p class="field-error" id="twostep-error" hidden></p>' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-block">' + t('signin.submit') + '</button>' +
      '<button type="button" class="btn btn-secondary btn-block" id="btn-passkey">' +
      FOC.icon('shieldCheck', 'icon-small') + '<span>' + t('signin.usePasskey') + '</span></button>' +
      '</form>' +
      '<p class="muted" id="twostep-hint">' + t('signin.anyCodeWorks') + '</p>' +
      '</section>';

    var input = document.getElementById('twostep-code');
    var error = document.getElementById('twostep-error');

    document.getElementById('twostep-form').addEventListener('submit', function (evt) {
      evt.preventDefault();
      if (!/^\d{6}$/.test(input.value)) {
        error.textContent = t('signin.codeTooShort');
        error.hidden = false;
        input.focus();
        return;
      }
      finishSignIn(persona);
    });

    // A passkey needs no code: that is the point of offering it.
    document.getElementById('btn-passkey').addEventListener('click', function () {
      finishSignIn(persona);
    });

    input.focus();
  }

  function finishSignIn(persona) {
    FOC.state.set('persona', persona);
    FOC.i18n.ensureLanguageForPersona(persona);
    FOC.router.navigate(FOC.controls.homeRoute(persona));
  }

  function registerRoutes() {
    FOC.router.register('#/start', render);
    FOC.router.register('#/signin/:persona', renderSignIn);
  }

  return { render: render, registerRoutes: registerRoutes };
})();
