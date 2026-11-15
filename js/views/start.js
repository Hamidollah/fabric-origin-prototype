/*
 * js/views/start.js
 *
 * The way into the app: a welcome page with the two demo accounts, and
 * a sign-in page.
 *
 *   German company (importer)      Musterlabel GmbH
 *   Indonesian company (exporter)  PT Contoh Garmen Bandung
 *
 * There is no real authentication. The sign-in form is prefilled and
 * says so; it exists so the prototype is entered the way a real web
 * app is entered, and so that switching sides means signing in as the
 * other company.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.start = (function () {
  function esc(s) {
    return FOC.ui.esc(s);
  }

  var ACCOUNTS = [
    { persona: 'label', roleKey: 'auth.importerRole', doesKey: 'auth.importerDoes' },
    { persona: 'producer', roleKey: 'auth.exporterRole', doesKey: 'auth.exporterDoes' }
  ];

  /** A page without navigation. cls names its wrapper: "welcome" or "signin". */
  function bare(cls, html) {
    FOC.ui.renderHeader();
    FOC.ui.renderNav(null);
    var main = document.getElementById('app-main');
    // Choosing the other person draws the form again: the focus stays on
    // the choice, and only a new page plays the entrance animation.
    var focused = FOC.ui.focusKeyIn(main);
    main.innerHTML =
      '<div class="' + cls + (FOC.ui.isNewScreen() ? ' is-entering' : '') + '">' + html + '</div>';
    FOC.ui.restoreFocus(focused, main);
  }

  // ------------------------------------------------------------ welcome

  function render() {
    if (FOC.state.get('persona')) {
      FOC.state.update({ persona: null, user: null });
    }

    var memoryNotice = FOC.state.isUsingMemoryFallback()
      ? FOC.ui.notice(t('auth.memoryNotice'))
      : '';

    // If a demo is already under way, say where it stands.
    var progress = '';
    if (FOC.state.get('demo.style')) {
      var st = FOC.rules.stage();
      progress = FOC.ui.notice(
        st.finished
          ? t('auth.progressDone')
          : t('auth.progress', {
              n: st.index + 1,
              total: st.stages.length,
              stage: t('flow.stage.' + st.current.key),
              company: esc(FOC.ui.accountCompany(st.current.owner).name)
            })
      );
    }

    bare(
      'welcome',
      '<section class="welcome-hero">' +
        '<h1 class="display">' + t('auth.heroTitle') + '</h1>' +
        '<p class="welcome-lead">' + t('auth.heroText') + '</p>' +
        '<div class="textile-scene" aria-hidden="true"><div class="fabric-piece fabric-back"></div><div class="fabric-piece fabric-front"></div><span class="fabric-label">WeaveBridge<br /><small>ORIGIN / 01</small></span></div>' +
        '</section>' +
        '<section class="welcome-accounts" aria-labelledby="choose-account">' +
        '<h2 id="choose-account">' + t('auth.chooseAccount') + '</h2>' +
        progress +
        '<ul class="account-grid">' + ACCOUNTS.map(accountCard).join('') + '</ul>' +
        memoryNotice +
        '</section>' +
        '<footer class="welcome-foot">' +
        '<p><strong>WeaveBridge</strong><br />' + esc(t('app.name')) + '</p>' +
        '<p>' + t('common.demoData') + '</p>' +
        '<p>' + t('auth.footer') + '</p>' +
        '<button type="button" class="btn-text" id="btn-reset-demo">' +
        FOC.icon('rotateCcw', 'icon-small') + '<span>' + t('auth.resetDemo') + '</span></button>' +
        '</footer>'
    );

    document.getElementById('btn-reset-demo').addEventListener('click', FOC.ui.confirmReset);
  }

  function accountCard(acc) {
    var person = FOC.mockData.personaPerson(acc.persona);
    var company = FOC.ui.accountCompany(acc.persona);
    return (
      '<li><a class="account-card" href="#/signin/' + acc.persona + '" data-account="' + acc.persona + '">' +
      '<span class="account-card-top"><span class="country-flag flag-' + (acc.persona === 'label' ? 'de' : 'id') + '" aria-hidden="true"></span>' +
      '<span class="account-card-role">' + t(acc.roleKey) + '</span></span>' +
      '<span class="account-card-company">' + esc(company.name) + '</span>' +
      '<span class="account-card-does">' + t(acc.doesKey) + '</span>' +
      '<span class="account-card-person">' + FOC.ui.avatar(person) +
      '<span>' + esc(person.name) + ' · ' + t(person.roleKey) + '</span></span>' +
      '<span class="account-card-cta">' + t('auth.submit') + FOC.icon('arrowRight', 'icon-small') + '</span>' +
      '</a></li>'
    );
  }

  // ------------------------------------------------------------ sign in

  function renderSignIn(params) {
    var p = params.persona;
    if (p !== 'label' && p !== 'producer') {
      FOC.router.navigate('#/start');
      return;
    }
    // The exporter's company has two users. ?user=budi preselects the owner.
    var users = p === 'producer' ? ['dewi', 'budi'] : ['anna'];
    var asked = FOC.router.queryParam('user');
    var userKey = users.indexOf(asked) !== -1 ? asked : users[0];
    var person = FOC.mockData.people[userKey];
    var company = FOC.ui.accountCompany(p);

    var userChoice = users.length > 1
      ? '<fieldset class="choice-group"><legend>' + t('owner.whoSignsIn') + '</legend>' +
        users.map(function (key) {
          var u = FOC.mockData.people[key];
          return '<label class="choice"><input type="radio" name="signin-user" value="' + key + '"' +
            (key === userKey ? ' checked' : '') + ' />' +
            '<span><strong>' + esc(u.name) + '</strong>, ' + t(u.roleKey) + '<br />' +
            '<span class="fine">' + t('owner.does.' + key) + '</span></span></label>';
        }).join('') +
        '</fieldset>'
      : '';

    bare(
      'signin',
      FOC.ui.backLink('#/start', t('auth.otherAccount')) +
        '<section class="foc-card signin-card">' +
        '<div class="signin-who">' +
        FOC.ui.avatar(person, 'avatar-large') +
        '<div><h1>' + t('auth.title') + '</h1>' +
        '<p class="muted">' + esc(company.name) + '</p></div>' +
        '</div>' +
        '<form id="signin-form" novalidate>' +
        userChoice +
        '<div class="field">' +
        '<label for="signin-email">' + t('auth.email') + '</label>' +
        '<input type="email" id="signin-email" value="' + esc(person.email) + '" autocomplete="off" ' +
        'autocapitalize="off" spellcheck="false" />' +
        '</div>' +
        '<div class="field">' +
        '<label for="signin-password">' + t('auth.password') + '</label>' +
        '<input type="password" id="signin-password" value="demo-password" autocomplete="off" />' +
        '</div>' +
        '<button type="submit" class="btn btn-primary btn-block">' +
        t('auth.signInAs', { name: esc(person.name) }) + '</button>' +
        '</form>' +
        '<p class="fine">' + t('auth.prefilled') + ' ' + t('auth.twoStepNote') + '</p>' +
        '</section>'
    );

    document.getElementById('signin-form').addEventListener('submit', function (evt) {
      evt.preventDefault();
      FOC.state.update({ persona: p, user: userKey });
      FOC.router.navigate(FOC.ui.homeRoute(p));
    });

    // Choosing the other person re-renders the form with their data.
    Array.prototype.forEach.call(document.querySelectorAll('input[name="signin-user"]'), function (radio) {
      radio.addEventListener('change', function () {
        FOC.router.navigate('#/signin/' + p + '?user=' + radio.value);
      });
    });
  }

  function registerRoutes() {
    FOC.router.register('#/start', render);
    FOC.router.register('#/signin/:persona', renderSignIn);
  }

  return { render: render, registerRoutes: registerRoutes };
})();
