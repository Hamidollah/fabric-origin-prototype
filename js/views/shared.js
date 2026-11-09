/*
 * js/views/shared.js
 *
 * The screens both sides have (team brief spec/05):
 *
 *   S-02  Company profile (L-08 for the label)
 *   S-03  Learn cards (list) / S-04 learn card
 *   S-05  Glossary
 *   S-06  Case library (list) / S-07 case
 *   S-08  Learning circles (list) / S-09 thread
 *
 * Plus two helpers that the label and mobile screens both need: the
 * confirmed-field table of a document, and the document viewer.
 *
 * On mobile these screens follow the Indonesian design; until spec/09
 * is filled in they use the same neutral components as the desktop.
 */

window.FOC = window.FOC || {};
FOC.views = FOC.views || {};

FOC.views.shared = (function () {
  function esc(s) {
    return FOC.ui.esc(s);
  }

  function md() {
    return FOC.mockData;
  }

  function persona() {
    return FOC.state.get('persona') || 'label';
  }

  function base() {
    return '#/' + persona();
  }

  function shell(activeKey, html) {
    FOC.ui.renderHeader();
    FOC.ui.renderSidebar(activeKey);
    FOC.ui.renderBottomNav(activeKey);
    document.getElementById('app-main').innerHTML = html;
  }

  /** One label/value pair in a definition list. */
  function dataRow(label, value) {
    return '<div class="data-row"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  // ------------------------------------------------- document field table

  /**
   * A document's confirmed fields, read-only. Fields the user corrected
   * are marked as corrected: that is part of the evidence trail, not a
   * reproach - the brief's whole point about AI is that a human checked
   * it.
   */
  function fieldTable(itemId, opts) {
    opts = opts || {};
    var item = FOC.rules.item(itemId);
    var doc = md().documentForItem(itemId);
    if (!item || !doc) {
      return '';
    }

    var rows = doc.fields
      .map(function (f) {
        var stored = item.fields[f.key];
        if (!stored) {
          return '';
        }
        var mark = stored.edited
          ? '<span class="field-mark">' + (opts.correctedBy
              ? t('doc.correctedBy', { name: opts.correctedBy })
              : t('doc.correctedByYou')) + '</span>'
          : '';
        return (
          '<tr><th scope="row">' + t(f.labelKey) + '</th>' +
          '<td>' + esc(formatFieldValue(f, stored.value)) + ' ' + mark + '</td></tr>'
        );
      })
      .join('');

    return '<div class="table-scroll"><table class="field-table"><tbody>' + rows + '</tbody></table></div>';
  }

  /** Field values go through format.js like every other number or date. */
  function formatFieldValue(fieldDef, value) {
    if (value === undefined || value === null || value === '') {
      return '';
    }
    if (fieldDef.input === 'date') {
      return FOC.format.date(value);
    }
    if (fieldDef.currency) {
      return FOC.format.money(Number(value), fieldDef.currency);
    }
    if (fieldDef.input === 'number') {
      return FOC.format.number(Number(value)) + (fieldDef.unitKey ? ' ' + t(fieldDef.unitKey) : '');
    }
    if (fieldDef.input === 'country') {
      return t('country.' + value);
    }
    if (fieldDef.input === 'yesno') {
      return value === 'yes' ? t('common.yes') : t('common.no');
    }
    return value;
  }

  /** The document viewer: the image plus the confirmed fields. */
  function openDocumentDialog(itemId, viewer) {
    var doc = md().documentForItem(itemId);
    if (!doc) {
      return;
    }
    var item = FOC.rules.item(itemId);
    var correctedBy = viewer === 'owner' ? md().people.dewi.name : null;

    FOC.ui.dialog({
      title: t(doc.titleKey),
      bodyHtml:
        '<figure class="doc-figure">' +
        '<img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" />' +
        '</figure>' +
        fieldTable(itemId, { correctedBy: correctedBy }) +
        (item && item.visibility
          ? '<p class="muted">' + t('visibility.question') + ' ' + t('visibility.' + item.visibility) + '</p>'
          : ''),
      hideCancel: true,
      confirmLabel: t('common.close')
    });
  }

  // ------------------------------------------------------------- S-02

  /**
   * The company profile. The verification card is the one place that
   * explains HOW a company was checked: "verified" on its own would be
   * a claim, and the brief's trust model rests on the method being
   * visible.
   */
  function renderCompany() {
    var p = persona();
    var person = md().personaPerson(p);
    var company = md().companies[person.company];
    var team = md().teamOf(company.key);
    var isOwner = p === 'owner';

    var identifiers = company.identifiers.length
      ? '<dd>' + company.identifiers.map(esc).join('<br />') + '</dd>'
      : '<dd>' + t('common.none') + '</dd>';

    var verification = company.verifiedOn
      ? FOC.ui.card(
          t('company.verification'),
          '<div class="badge-row">' + FOC.ui.badge('verified', t('header.verified')) + '</div>' +
            '<p>' + t('company.verifiedOn', { date: FOC.format.date(company.verifiedOn) }) + '</p>' +
            '<p>' + t(company.verifyMethodKey) + '</p>'
        )
      : '';

    var teamList =
      '<ul class="team-list">' +
      team
        .map(function (m) {
          return (
            '<li>' + FOC.ui.avatar(m) +
            '<span class="team-name">' + esc(m.name) + '</span>' +
            '<span class="team-role">' + t(m.roleKey) + '</span>' +
            '<span class="team-2fa">' + FOC.icon('shieldCheck', 'icon-small') + ' ' +
            t('person.twoStepActive') + '</span></li>'
          );
        })
        .join('') +
      '</ul>';

    shell(
      p === 'label' ? 'company' : 'profile',
      FOC.ui.pageTitle(p === 'label' ? t('label.company.title') : t('mobile.profile.title')) +
        FOC.ui.card(
          esc(company.name),
          '<dl class="data-list">' +
            dataRow(t('company.typeLabel'), t(company.typeKey)) +
            dataRow(t('company.location'), company.city + ', ' + t('country.' + company.country)) +
            '<div class="data-row"><dt>' + t('company.identifiers') + '</dt>' + identifiers + '</div>' +
            '</dl>'
        ) +
        verification +
        FOC.ui.card(t('company.team'), teamList) +
        approvalSwitchCard(company, isOwner) +
        (p === 'label'
          ? FOC.ui.card('', '<button type="button" class="btn btn-secondary" disabled>' +
              t('company.inviteColleague') + '</button>')
          : '')
    );

    wireApprovalSwitch(company, isOwner);
  }

  /**
   * The owner approval switch (UC6). This is a culture-aware piece of
   * business logic, not a setting for its own sake: in many Indonesian
   * companies the owner decides what leaves the company, and the app
   * supports that instead of assuming the German default that staff act
   * alone.
   */
  function approvalSwitchCard(company, isOwner) {
    if (company.key === 'contohrajut') {
      return FOC.ui.card(
        t('company.ownerApprovalTitle'),
        '<p>' + t('company.ownerApprovalFixedOff') + '</p>'
      );
    }
    if (company.key !== 'contohgarmen') {
      return '';
    }

    var on = !!FOC.state.get('demo.approvalSetting.contohgarmen');
    var control = isOwner
      ? '<div class="switch-row">' +
        '<input type="checkbox" id="approval-switch"' + (on ? ' checked' : '') + ' />' +
        '<label for="approval-switch">' + t('company.ownerApprovalTitle') + '</label></div>'
      : '<p>' + t('company.ownerApprovalTitle') + ': ' + (on ? t('common.on') : t('common.off')) + '</p>' +
        '<p class="muted">' + t('company.ownerApprovalOwnerOnly') + '</p>';

    return FOC.ui.card(
      t('company.ownerApprovalTitle'),
      control +
        '<p>' + t('company.ownerApprovalExplain') + '</p>' +
        '<p class="muted">' + t('company.ownerApprovalEffect') + '</p>'
    );
  }

  function wireApprovalSwitch(company, isOwner) {
    if (!isOwner) {
      return;
    }
    var el = document.getElementById('approval-switch');
    if (!el) {
      return;
    }
    el.addEventListener('change', function () {
      var result = FOC.actions.setApprovalSetting('contohgarmen', el.checked, 'owner');
      FOC.ui.showActionResult(
        result,
        t('toast.approvalSetting', { state: el.checked ? t('common.on') : t('common.off') })
      );
      FOC.router.rerender();
    });
  }

  // ------------------------------------------------------- S-03 / S-04

  function renderLearnList() {
    var cards = md().learnCards
      .map(function (c) {
        return (
          '<li><a class="learn-card" href="' + base() + '/learn/' + c.id + '">' +
          '<span class="learn-card-tag">' + t(c.tagKey) + '</span>' +
          '<span class="learn-card-title">' + esc(md().localized(c.title)) + '</span>' +
          '<span class="learn-card-summary">' + esc(md().localized(c.summary)) + '</span>' +
          '<span class="learn-card-read">' + t('learn.read') + ' ' +
          FOC.icon('chevronRight', 'icon-small') + '</span>' +
          '</a></li>'
        );
      })
      .join('');

    shell(
      'learn',
      FOC.ui.pageTitle(t('learn.title')) +
        '<p class="intro">' + t('learn.intro') + '</p>' +
        '<ul class="learn-list">' + cards + '</ul>' +
        '<p><a href="' + base() + '/glossary">' + t('glossary.title') + '</a></p>'
    );
  }

  function renderLearnCard(params) {
    var card = md().getLearnCard(params.id);
    if (!card) {
      FOC.router.navigate(base() + '/learn');
      return;
    }

    var related = card.related
      .map(function (id) {
        var other = md().getLearnCard(id);
        return other
          ? '<li><a href="' + base() + '/learn/' + id + '">' + esc(md().localized(other.title)) + '</a></li>'
          : '';
      })
      .join('');

    shell(
      'learn',
      '<nav class="breadcrumb"><a href="' + base() + '/learn">' + t('learn.title') + '</a></nav>' +
        FOC.ui.pageTitle(md().localized(card.title)) +
        '<p class="learn-card-tag">' + t(card.tagKey) + '</p>' +
        FOC.ui.card(
          '',
          '<p>' + esc(md().localized(card.body)) + '</p>' +
            '<h3>' + t('learn.example') + '</h3>' +
            '<p>' + esc(md().localized(card.example)) + '</p>' +
            '<h3>' + t('learn.source') + '</h3>' +
            '<p class="muted">' + esc(md().localized(card.source)) + '</p>' +
            '<p class="muted">' + t('rule.versionLine', { ruleSet: md().legal.ruleSet }) + '</p>' +
            FOC.ui.notice('info', t('learn.contentNote'))
        ) +
        (related ? FOC.ui.card(t('learn.related'), '<ul class="plain-list">' + related + '</ul>') : '')
    );
  }

  // ------------------------------------------------------------- S-05

  /**
   * The glossary: three language columns and nothing else. The brief is
   * deliberate about this - these are the words the whole app must use,
   * so the screen answers "what do we call this?", not "what does it
   * mean?".
   */
  function renderGlossary() {
    function rows(list, idFirst) {
      return list
        .map(function (g) {
          var reviewMark = g.needsIdReview
            ? ' <span class="review-mark" title="' + esc(t('glossary.needsReview')) + '">*</span>'
            : '';
          return (
            '<tr class="glossary-row" data-terms="' +
            esc((g.en + ' ' + g.de + ' ' + g.id).toLowerCase()) + '">' +
            '<td>' + esc(g.en) + '</td>' +
            '<td>' + esc(g.de) + '</td>' +
            '<td>' + esc(g.id) + reviewMark + '</td></tr>'
          );
        })
        .join('');
    }

    var head =
      '<thead><tr>' +
      '<th scope="col">' + t('glossary.colEn') + '</th>' +
      '<th scope="col">' + t('glossary.colDe') + '</th>' +
      '<th scope="col">' + t('glossary.colId') + '</th>' +
      '</tr></thead>';

    shell(
      'glossary',
      FOC.ui.pageTitle(t('glossary.title')) +
        '<p class="intro">' + t('glossary.intro') + '</p>' +
        '<div class="field"><label for="glossary-search">' + t('common.search') + '</label>' +
        '<input type="search" id="glossary-search" placeholder="' + esc(t('common.searchPlaceholder')) + '" /></div>' +
        '<div class="table-scroll"><table class="glossary-table">' + head + '<tbody>' + rows(md().glossary) + '</tbody></table></div>' +
        '<h2>' + t('glossary.localTerms') + '</h2>' +
        '<div class="table-scroll"><table class="glossary-table">' + head + '<tbody>' + rows(md().localFabricTerms) + '</tbody></table></div>' +
        '<p class="muted">* ' + t('glossary.needsReview') + '</p>'
    );

    var search = document.getElementById('glossary-search');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      Array.prototype.forEach.call(document.querySelectorAll('.glossary-row'), function (row) {
        row.hidden = q && row.getAttribute('data-terms').indexOf(q) === -1;
      });
    });
  }

  // ------------------------------------------------------- S-06 / S-07

  function renderCases() {
    var filter = FOC.router.queryParam('filter') || 'all';

    var filters = ['all', 'ch61', 'ch62', 'current', 'outdated'];
    var filterChips =
      '<div class="chip-row">' +
      filters
        .map(function (f) {
          var active = f === filter;
          var key = 'cases.filter' + f.charAt(0).toUpperCase() + f.slice(1);
          return (
            '<a class="chip' + (active ? ' is-active' : '') + '" href="' + base() + '/cases?filter=' + f + '"' +
            (active ? ' aria-current="true"' : '') + '>' + t(key) + '</a>'
          );
        })
        .join('') +
      '</div>';

    var list = md().cases.filter(function (c) {
      if (filter === 'all') {
        return true;
      }
      if (filter === 'current' || filter === 'outdated') {
        return c.status === filter;
      }
      return c.tagKeys.indexOf('cases.tag.' + filter) !== -1;
    });

    var cards = list.length
      ? '<ul class="case-list">' +
        list
          .map(function (c) {
            return (
              '<li><a class="case-card" href="' + base() + '/cases/' + c.id + '">' +
              '<span class="case-card-title">' + esc(md().localized(c.title)) + '</span>' +
              '<span class="badge-row">' +
              FOC.ui.badge(c.status, t('cases.status' + (c.status === 'current' ? 'Current' : 'Outdated'))) +
              '</span>' +
              '<span class="case-card-tags">' +
              c.tagKeys.map(function (k) {
                return '<span class="tag">' + t(k) + '</span>';
              }).join('') +
              '</span>' +
              '<span class="muted">' + t('cases.ruleSet', { ruleSet: c.ruleSet }) + '</span>' +
              '</a></li>'
            );
          })
          .join('') +
        '</ul>'
      : FOC.ui.emptyState('folder', t('common.noResults'));

    shell(
      'cases',
      FOC.ui.pageTitle(t('cases.title')) +
        '<p class="intro">' + t('cases.intro') + '</p>' +
        filterChips +
        cards
    );
  }

  function renderCase(params) {
    var c = md().getCase(params.id);
    if (!c) {
      FOC.router.navigate(base() + '/cases');
      return;
    }
    var reviewer = md().people[c.reviewer];

    var banner = c.status === 'outdated'
      ? FOC.ui.notice('info', t('cases.outdatedBanner', { ruleSet: c.ruleSet }))
      : '';

    shell(
      'cases',
      '<nav class="breadcrumb"><a href="' + base() + '/cases">' + t('cases.title') + '</a></nav>' +
        FOC.ui.pageTitle(md().localized(c.title)) +
        banner +
        FOC.ui.card(
          '',
          '<h3>' + t('cases.situation') + '</h3><p>' + esc(md().localized(c.situation)) + '</p>' +
            '<h3>' + t('cases.whatHappened') + '</h3><p>' + esc(md().localized(c.whatHappened)) + '</p>' +
            '<h3>' + t('cases.lesson') + '</h3><p>' + esc(md().localized(c.lesson)) + '</p>' +
            '<p class="case-card-tags">' +
            c.tagKeys.map(function (k) {
              return '<span class="tag">' + t(k) + '</span>';
            }).join('') + '</p>' +
            '<p class="muted">' + t('cases.review', {
              name: reviewer.name,
              role: t(reviewer.roleKey),
              ruleSet: c.ruleSet
            }) + '</p>' +
            '<p class="muted">' + esc(md().localized(c.source)) + '</p>' +
            FOC.ui.legalNote()
        )
    );
  }

  // ------------------------------------------------------- S-08 / S-09

  function renderCircles() {
    var cards = md().circles
      .map(function (c) {
        return (
          '<li><a class="circle-card" href="' + base() + '/circles/' + c.threads[0] + '">' +
          '<span class="circle-card-name">' + esc(c.name) + '</span>' +
          '<span class="muted">' + t('circles.languages', {
            list: c.languages.map(function (l) {
              return t('lang.' + l);
            }).join(', ')
          }) + '</span>' +
          '<span class="muted">' + t('circles.members', { count: FOC.format.number(c.members) }) +
          ' · ' + t('circles.lastActivity', { date: FOC.format.date(c.lastActivity) }) + '</span>' +
          '</a></li>'
        );
      })
      .join('');

    shell(
      'circles',
      FOC.ui.pageTitle(t('circles.title')) +
        '<p class="intro">' + t('circles.intro') + '</p>' +
        '<ul class="circle-list">' + cards + '</ul>'
    );
  }

  /**
   * A thread. Every post is rendered through the translated-text block,
   * so a reader always sees which language a post was written in and
   * what the original said. Posts written during the session get no
   * fake translation.
   */
  function renderThread(params) {
    var thread = md().getThread(params.id);
    if (!thread) {
      FOC.router.navigate(base() + '/circles');
      return;
    }
    var circle = md().getCircle(thread.circleId);

    var demoPosts = thread.posts.map(renderPost).join('');
    var localPosts = (FOC.state.get('demo.posts') || [])
      .filter(function (p) {
        return p.threadId === thread.id;
      })
      .map(renderLocalPost)
      .join('');

    shell(
      'circles',
      '<nav class="breadcrumb"><a href="' + base() + '/circles">' + t('circles.title') + '</a></nav>' +
        FOC.ui.pageTitle(t(thread.titleKey)) +
        '<p class="muted">' + esc(circle.name) + '</p>' +
        '<ol class="post-list">' + demoPosts + localPosts + '</ol>' +
        FOC.ui.card(
          t('circles.newQuestion'),
          '<div class="field"><label for="post-text">' + t('circles.newQuestion') + '</label>' +
            '<textarea id="post-text" rows="4" placeholder="' +
            esc(t('circles.postPlaceholder')) + '"></textarea></div>' +
            '<div class="switch-row">' +
            '<input type="checkbox" id="post-anonymous" />' +
            '<label for="post-anonymous">' + t('circles.anonymousToggle') + '</label></div>' +
            '<p class="muted">' + t('circles.anonymousNote') + '</p>' +
            '<div class="form-actions">' +
            '<button type="button" class="btn btn-primary" id="btn-post">' + t('circles.post') + '</button>' +
            '</div>' +
            '<p class="muted">' + t('circles.savedLocally') + '</p>'
        )
    );

    document.getElementById('btn-post').addEventListener('click', function () {
      var text = document.getElementById('post-text').value;
      var anonymous = document.getElementById('post-anonymous').checked;
      var result = FOC.actions.addPost(thread.id, text, anonymous, persona());
      if (FOC.ui.showActionResult(result, t('toast.posted'))) {
        FOC.router.rerender();
      }
    });
  }

  function renderPost(post) {
    var author = post.author ? md().people[post.author] : null;
    var authorLine = post.anonymous
      ? '<span class="post-author">' + t('person.anonymousMember') + '</span>'
      : '<span class="post-author">' + esc(author.name) + '</span>' +
        (author.moderator
          ? '<span class="post-role">' + t(author.roleKey) + '</span>'
          : '<span class="post-company">' + esc(md().companies[author.company].name) + '</span>');

    var goodAnswer = post.goodAnswer
      ? '<p class="good-answer">' + FOC.icon('sparkles', 'icon-small') + ' ' + t('circles.goodAnswer') + '</p>'
      : '';

    return (
      '<li class="post">' +
      '<div class="post-head">' + authorLine +
      '<span class="post-date">' + FOC.format.date(post.date) + '</span></div>' +
      FOC.ui.translatedText({ byLang: post.text, originalLang: post.originalLang }) +
      goodAnswer +
      '</li>'
    );
  }

  function renderLocalPost(post) {
    var author = post.author ? md().people[post.author] : null;
    var authorLine = post.anonymous || !author
      ? t('person.anonymousMember')
      : esc(author.name);
    return (
      '<li class="post post-local">' +
      '<div class="post-head"><span class="post-author">' + authorLine + '</span>' +
      '<span class="post-date">' + FOC.format.date(post.at) + '</span></div>' +
      FOC.ui.translatedText({ text: post.text, lang: post.lang, fixture: false }) +
      '<p class="muted">' + t('circles.savedLocally') + '</p>' +
      '</li>'
    );
  }

  // ------------------------------------------------------------- routes

  /**
   * These screens exist for every persona, so each route is registered
   * four times. That keeps the hash readable (#/producer/learn) and lets
   * a direct link carry the persona, which the presets and test links
   * rely on.
   */
  function registerRoutes() {
    ['label', 'producer', 'owner', 'mill'].forEach(function (p) {
      FOC.router.register('#/' + p + '/company', renderCompany);
      FOC.router.register('#/' + p + '/learn', renderLearnList);
      FOC.router.register('#/' + p + '/learn/:id', renderLearnCard);
      FOC.router.register('#/' + p + '/glossary', renderGlossary);
      FOC.router.register('#/' + p + '/cases', renderCases);
      FOC.router.register('#/' + p + '/cases/:id', renderCase);
      FOC.router.register('#/' + p + '/circles', renderCircles);
      FOC.router.register('#/' + p + '/circles/:id', renderThread);
    });
  }

  return {
    registerRoutes: registerRoutes,
    fieldTable: fieldTable,
    formatFieldValue: formatFieldValue,
    openDocumentDialog: openDocumentDialog,
    shell: shell,
    base: base
  };
})();
