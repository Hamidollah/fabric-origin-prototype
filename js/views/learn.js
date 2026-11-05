/*
 * js/views/learn.js
 *
 * Shared screens used by every role: learn cards, glossary, case
 * library and learning circles (K1-K4, spec section 6). Shown with the
 * label's sidebar or the producer/owner/mill bottom nav, depending on
 * who is currently viewing.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.learn = (function () {
  /** Shows the right chrome (sidebar or bottom nav) for whoever is viewing. */
  function renderChrome(activeKey) {
    var role = FOC.state.get('currentRole');
    if (role === 'label') {
      FOC.views.label.renderSidebar(activeKey);
    } else {
      FOC.views.producer.renderBottomNav(activeKey);
    }
  }

  function personName(personId) {
    var person = FOC.mockData.people[
      Object.keys(FOC.mockData.people).filter(function (k) {
        return FOC.mockData.people[k].id === personId;
      })[0]
    ];
    return person ? person.name : '';
  }

  function currentPersonName() {
    var role = FOC.state.get('currentRole');
    var map = { label: 'sourcingStaff', producer: 'merchandiser', owner: 'owner', mill: 'millStaff' };
    var person = FOC.mockData.people[map[role]];
    return person ? person.name : t('role.none');
  }

  function formatDate(isoDateStr) {
    return FOC.i18n.format.date(new Date(isoDateStr + 'T00:00:00'));
  }

  // ---------- K1 Learn: landing list ----------

  function renderLearnList() {
    renderChrome('learn');
    var main = document.getElementById('app-main');

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + t('nav.learn') + '</h1>' +
      '<div class="card-list">' +
      FOC.mockData.learnCards
        .map(function (card) {
          return (
            '<button type="button" class="data-card" data-card-id="' + card.id + '">' +
            '<div class="data-card-title">' + FOC.mockData.localized(card.title) + '</div>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<div class="learn-quicklinks">' +
      '<a class="btn btn-secondary btn-block" href="#/glossary">' + FOC.icon('search', 'icon-small') + '<span>' + t('learn.glossaryLink') + '</span></a>' +
      '<a class="btn btn-secondary btn-block" href="#/cases">' + FOC.icon('fileText', 'icon-small') + '<span>' + t('learn.casesLink') + '</span></a>' +
      '</div>' +
      '</section>';

    Array.prototype.forEach.call(document.querySelectorAll('[data-card-id]'), function (el) {
      el.addEventListener('click', function () {
        FOC.router.navigate('#/learn/card/' + el.getAttribute('data-card-id'));
      });
    });
  }

  function renderLearnCard(params) {
    renderChrome('learn');
    var main = document.getElementById('app-main');
    var card = FOC.mockData.getLearnCard(params.id);

    if (!card) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('bookOpen', t('learn.notFound')) + '</section>';
      return;
    }

    main.innerHTML =
      '<section class="phone-screen">' +
      '<p><a href="#/learn">' + FOC.icon('chevronLeft', 'icon-small') + '<span>' + t('common.back') + '</span></a></p>' +
      '<h1>' + FOC.mockData.localized(card.title) + '</h1>' +
      '<div class="panel">' +
      '<p>' + FOC.mockData.localized(card.body) + '</p>' +
      '<p class="field-hint">' + card.exactRulePlaceholder + '</p>' +
      '<p class="rule-version">' + card.ruleVersionLabel + '</p>' +
      '</div>' +
      '</section>';
  }

  // ---------- K2 Glossary ----------

  function renderGlossary() {
    renderChrome('learn');
    var main = document.getElementById('app-main');

    main.innerHTML =
      '<section class="phone-screen">' +
      '<p><a href="#/learn">' + FOC.icon('chevronLeft', 'icon-small') + '<span>' + t('common.back') + '</span></a></p>' +
      '<h1>' + t('learn.glossaryLink') + '</h1>' +
      '<div class="field">' +
      '<label for="glossary-search">' + t('learn.searchLabel') + '</label>' +
      '<input type="text" id="glossary-search" />' +
      '</div>' +
      '<dl class="glossary-list" id="glossary-list"></dl>' +
      '</section>';

    var list = document.getElementById('glossary-list');

    function renderList(query) {
      var q = (query || '').toLowerCase();
      var items = FOC.mockData.glossary.filter(function (entry) {
        if (!q) {
          return true;
        }
        var term = FOC.mockData.localized(entry.term).toLowerCase();
        var def = FOC.mockData.localized(entry.definition).toLowerCase();
        return term.indexOf(q) !== -1 || def.indexOf(q) !== -1;
      });

      list.innerHTML = items.length
        ? items
            .map(function (entry) {
              return '<dt>' + FOC.mockData.localized(entry.term) + '</dt><dd>' + FOC.mockData.localized(entry.definition) + '</dd>';
            })
            .join('')
        : '<p class="field-hint">' + t('learn.glossaryEmpty') + '</p>';
    }

    renderList('');
    document.getElementById('glossary-search').addEventListener('input', function (evt) {
      renderList(evt.target.value);
    });
  }

  // ---------- K3 Case library ----------

  function renderCasesList() {
    renderChrome('learn');
    var main = document.getElementById('app-main');

    main.innerHTML =
      '<section class="phone-screen">' +
      '<p><a href="#/learn">' + FOC.icon('chevronLeft', 'icon-small') + '<span>' + t('common.back') + '</span></a></p>' +
      '<h1>' + t('learn.casesLink') + '</h1>' +
      '<div class="field">' +
      '<label for="case-search">' + t('learn.searchLabel') + '</label>' +
      '<input type="text" id="case-search" />' +
      '</div>' +
      '<div class="field">' +
      '<label for="case-filter">' + t('cases.filterLabel') + '</label>' +
      '<select id="case-filter">' +
      '<option value="">' + t('cases.filterAll') + '</option>' +
      '<option value="meets">' + t('rule.result.meets') + '</option>' +
      '<option value="fail">' + t('rule.result.fail') + '</option>' +
      '</select>' +
      '</div>' +
      '<div class="card-list" id="case-list"></div>' +
      '</section>';

    var list = document.getElementById('case-list');

    function renderList() {
      var q = document.getElementById('case-search').value.toLowerCase();
      var filter = document.getElementById('case-filter').value;
      var items = FOC.mockData.cases.filter(function (c) {
        var matchesQuery = !q || c.product.toLowerCase().indexOf(q) !== -1 || c.rule.toLowerCase().indexOf(q) !== -1;
        var matchesFilter = !filter || c.result === filter;
        return matchesQuery && matchesFilter;
      });

      var map = { meets: 'complete', fail: 'fail' };
      var textKey = { meets: 'rule.result.meets', fail: 'rule.result.fail' };

      list.innerHTML = items.length
        ? items
            .map(function (c) {
              return (
                '<button type="button" class="data-card" data-case-id="' + c.id + '">' +
                '<div class="data-card-title">' + c.product + '</div>' +
                '<div class="data-card-sub">' + c.rule + '</div>' +
                '<div class="data-card-badges">' + FOC.ui.badge(map[c.result], t(textKey[c.result])) + '</div>' +
                '</button>'
              );
            })
            .join('')
        : FOC.ui.emptyState('search', t('cases.empty'));

      Array.prototype.forEach.call(document.querySelectorAll('[data-case-id]'), function (el) {
        el.addEventListener('click', function () {
          FOC.router.navigate('#/cases/' + el.getAttribute('data-case-id'));
        });
      });
    }

    renderList();
    document.getElementById('case-search').addEventListener('input', renderList);
    document.getElementById('case-filter').addEventListener('change', renderList);
  }

  function renderCaseDetail(params) {
    renderChrome('learn');
    var main = document.getElementById('app-main');
    var c = FOC.mockData.cases.filter(function (x) {
      return x.id === params.id;
    })[0];

    if (!c) {
      main.innerHTML = '<section class="phone-screen">' + FOC.ui.emptyState('fileText', t('learn.notFound')) + '</section>';
      return;
    }

    var map = { meets: 'complete', fail: 'fail' };
    var textKey = { meets: 'rule.result.meets', fail: 'rule.result.fail' };

    main.innerHTML =
      '<section class="phone-screen">' +
      '<p><a href="#/cases">' + FOC.icon('chevronLeft', 'icon-small') + '<span>' + t('common.back') + '</span></a></p>' +
      '<h1>' + c.product + '</h1>' +
      '<div class="panel">' +
      '<p class="field-hint">' + c.rule + '</p>' +
      FOC.ui.badge(map[c.result], t(textKey[c.result])) +
      '<p>' + c.summary + '</p>' +
      '<p class="rule-version">' + c.ruleVersionLabel + '</p>' +
      '</div>' +
      '</section>';
  }

  // ---------- K4 Learning circles ----------

  function renderCircle() {
    renderChrome('circles');
    var main = document.getElementById('app-main');
    var circle = FOC.mockData.circles[0];
    var currentLang = FOC.i18n.current;

    var dynamicPosts = (FOC.state.get('posts') || []).filter(function (p) {
      return p.circleId === circle.id;
    });
    var allPosts = circle.posts.concat(dynamicPosts).slice().sort(function (a, b) {
      return a.dateIso < b.dateIso ? -1 : a.dateIso > b.dateIso ? 1 : 0;
    });

    main.innerHTML =
      '<section class="phone-screen">' +
      '<h1>' + circle.name + '</h1>' +
      '<ul class="plain-list circle-posts">' +
      allPosts.map(renderPost).join('') +
      '</ul>' +
      '<div class="panel">' +
      '<h2>' + t('circles.writeTitle') + '</h2>' +
      '<p class="field-hint">' + t('circles.postingAs', { name: currentPersonName() }) + '</p>' +
      '<div class="field">' +
      '<label for="new-post-text" class="visually-hidden">' + t('circles.writeTitle') + '</label>' +
      '<textarea id="new-post-text" rows="3" placeholder="' + t('circles.placeholder') + '"></textarea>' +
      '</div>' +
      '<p class="field-hint">' + t('circles.localOnly') + '</p>' +
      '<button type="button" class="btn btn-primary" id="btn-post">' + t('circles.postButton') + '</button>' +
      '</div>' +
      '</section>';

    function renderPost(post) {
      var authorLine = post.anonymous ? t('circles.anonymous') : post.authorName || personName(post.authorPersonId);
      var hasTranslation = post.text && typeof post.text === 'object' && post.text.id && currentLang !== 'id';
      var mainText = hasTranslation ? FOC.mockData.localized({ en: post.text.en, de: post.text.de }) : FOC.mockData.localized(post.text);
      var translationBlock = hasTranslation
        ? '<div class="translation-block">' +
          '<p class="field-hint">' + t('request.machineTranslation') + '</p>' +
          '<p>' + mainText + '</p>' +
          '<details><summary>' + t('request.original', { lang: t('lang.id') }) + '</summary><p>' + post.text.id + '</p></details>' +
          '</div>'
        : '<p>' + mainText + '</p>';
      var caseLink = post.turnedIntoCase
        ? '<p><a href="#/cases/' + post.turnedIntoCase + '">' + FOC.ui.badge('complete', t('circles.turnedIntoCase')) + '</a></p>'
        : '';

      return (
        '<li class="panel circle-post">' +
        '<div class="field-hint">' + authorLine + ' · ' + formatDate(post.dateIso) + '</div>' +
        (hasTranslation ? translationBlock : mainText) +
        caseLink +
        '</li>'
      );
    }

    document.getElementById('btn-post').addEventListener('click', function () {
      var textarea = document.getElementById('new-post-text');
      var text = textarea.value.trim();
      if (!text) {
        return;
      }
      FOC.mockData.addPost(circle.id, currentPersonName(), text);
      FOC.ui.toast(t('circles.postedToast'));
      renderCircle();
    });
  }

  function registerRoutes() {
    FOC.router.register('#/learn', renderLearnList);
    FOC.router.register('#/learn/card/:id', renderLearnCard);
    FOC.router.register('#/glossary', renderGlossary);
    FOC.router.register('#/cases', renderCasesList);
    FOC.router.register('#/cases/:id', renderCaseDetail);
    FOC.router.register('#/circles', renderCircle);
  }

  return { registerRoutes: registerRoutes };
})();
