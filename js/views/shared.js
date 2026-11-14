/*
 * js/views/shared.js
 *
 * The screens both accounts have:
 *
 *   Learn      learn cards, glossary and case library under one roof
 *   Circles    learning circles and their threads
 *   Company    profile, verification, team, owner-approval setting
 *
 * Plus two helpers both sides need: the confirmed-field table of a
 * document, and the document viewer.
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

  // ------------------------------------------------- document field table

  /**
   * A document's confirmed fields, read-only. Corrected fields are
   * marked: that is part of the evidence trail, not a reproach - the
   * whole point of the AI step is that a human checked it.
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
              ? t('doc.correctedBy', { name: esc(opts.correctedBy) })
              : t('doc.correctedByYou')) + '</span>'
          : '';
        return FOC.ui.dataRow(t(f.labelKey), esc(formatFieldValue(f, stored.value)) + mark, true);
      })
      .join('');
    return '<dl class="data-list field-table">' + rows + '</dl>';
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
    FOC.ui.dialog({
      title: t(doc.titleKey),
      wide: true,
      bodyHtml:
        '<div class="doc-pair">' +
        '<figure class="doc-figure"><img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" /></figure>' +
        fieldTable(itemId, { correctedBy: viewer === 'label' ? md().people.dewi.name : null }) +
        '</div>',
      hideCancel: true,
      confirmLabel: t('common.close')
    });
  }

  // ------------------------------------------------------------- company

  /**
   * The company profile. The verification card says HOW a company was
   * checked: "verified" on its own would be a claim, and trust between
   * the companies rests on the method being visible.
   */
  function renderCompany() {
    var p = persona();
    var company = FOC.ui.accountCompany(p);
    var team = md().teamOf(company.key);

    var teamList =
      '<ul class="list-card">' +
      team
        .map(function (m) {
          return (
            '<li class="list-row">' + FOC.ui.avatar(m) +
            '<div class="list-row-main"><span class="list-row-title">' + esc(m.name) + '</span>' +
            '<span class="list-row-sub">' + t(m.roleKey) + '</span></div>' +
            '<div class="list-row-end"><span class="fine">' + FOC.icon('shieldCheck', 'icon-small') + ' ' +
            t('person.twoStepActive') + '</span></div></li>'
          );
        })
        .join('') +
      '</ul>';

    FOC.ui.shell(
      'company',
      FOC.ui.pageTitle(company.name, {
        sub: t(company.typeKey) + ' · ' + esc(company.city) + ', ' + t('country.' + company.country)
      }) +
        FOC.ui.card(
          t('company.verification'),
          '<div class="badge-row">' + FOC.ui.badge('verified', t('header.verified')) +
            '<span class="fine">' + t('company.verifiedOn', { date: FOC.format.date(company.verifiedOn) }) + '</span></div>' +
            '<p>' + t(company.verifyMethodKey) + '</p>' +
            '<dl class="data-list">' +
            FOC.ui.dataRow(t('company.identifiers'), company.identifiers.map(esc).join('<br />'), true) +
            '</dl>'
        ) +
        (p === 'producer' ? approvalCard() : '') +
        '<h2 class="section-title">' + t('company.team') + '</h2>' +
        teamList +
        '<div class="quiet-action">' +
        '<button type="button" class="btn btn-secondary btn-small" id="btn-switch-account">' +
        FOC.icon('logOut', 'icon-small') + '<span>' + t('shell.menu.switch') + '</span></button>' +
        '</div>',
      { narrow: true }
    );

    document.getElementById('btn-switch-account').addEventListener('click', FOC.ui.signOut);

    var toggle = document.getElementById('approval-switch');
    if (toggle) {
      toggle.addEventListener('change', function () {
        FOC.ui.showActionResult(
          FOC.actions.setApprovalSetting(toggle.checked),
          t('toast.approvalSetting', { state: toggle.checked ? t('common.on') : t('common.off') })
        );
        FOC.ui.renderNav('company');
      });
    }
  }

  /**
   * The owner-approval switch. This is business logic adapted to how
   * many Indonesian companies work - the owner decides what leaves the
   * company - not a setting for its own sake.
   */
  function approvalCard() {
    var on = !!FOC.state.get('demo.approvalSetting.contohgarmen');
    return FOC.ui.card(
      t('company.ownerApprovalTitle'),
      '<label class="switch-row">' +
        '<span>' + t('company.ownerApprovalExplain') + '</span>' +
        '<input type="checkbox" role="switch" class="switch" id="approval-switch"' + (on ? ' checked' : '') +
        (FOC.ui.isOwner() ? '' : ' disabled') + ' />' +
        '</label>' +
        '<p class="fine">' + t('company.ownerApprovalEffect') +
        (FOC.ui.isOwner() ? '' : ' ' + t('owner.switchOwnerOnly')) + '</p>'
    );
  }

  // --------------------------------------------------------------- learn

  /** Learn cards, glossary and cases share one navigation item. */
  function learnTabs(active) {
    var tabs = [
      ['learn', t('learn.title')],
      ['glossary', t('glossary.title')],
      ['cases', t('cases.title')]
    ];
    return (
      '<nav class="tabs" aria-label="' + esc(t('nav.learn')) + '">' +
      tabs
        .map(function (tab) {
          var isActive = tab[0] === active;
          return '<a class="tab' + (isActive ? ' is-active' : '') + '"' + (isActive ? ' aria-current="page"' : '') +
            ' href="' + base() + '/' + tab[0] + '">' + tab[1] + '</a>';
        })
        .join('') +
      '</nav>'
    );
  }

  function renderLearnList() {
    var cards = md().learnCards
      .map(function (c) {
        return (
          '<li><a class="tile" href="' + base() + '/learn/' + c.id + '">' +
          '<span class="eyebrow">' + t(c.tagKey) + '</span>' +
          '<span class="tile-title">' + esc(md().localized(c.title)) + '</span>' +
          '<span class="tile-text">' + esc(md().localized(c.summary)) + '</span>' +
          '</a></li>'
        );
      })
      .join('');

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(t('nav.learn'), { sub: t('learn.intro') }) +
        learnTabs('learn') +
        '<ul class="tile-grid">' + cards + '</ul>'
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
          ? '<li><a class="list-row list-row-link" href="' + base() + '/learn/' + id + '">' +
            '<span class="list-row-main"><span class="list-row-title">' + esc(md().localized(other.title)) + '</span></span>' +
            FOC.icon('chevronRight', 'icon-small row-chevron') + '</a></li>'
          : '';
      })
      .join('');

    FOC.ui.shell(
      'learn',
      '<p class="eyebrow">' + t(card.tagKey) + '</p>' +
        FOC.ui.pageTitle(md().localized(card.title)) +
        '<article class="foc-card prose">' +
        '<p>' + esc(md().localized(card.body)) + '</p>' +
        '<h2>' + t('learn.example') + '</h2>' +
        '<p>' + esc(md().localized(card.example)) + '</p>' +
        '<p class="fine">' + t('learn.source') + ': ' + esc(md().localized(card.source)) + '<br />' +
        t('rule.versionLine', { ruleSet: md().legal.ruleSet }) + '</p>' +
        FOC.ui.notice(t('learn.contentNote')) +
        '</article>' +
        (related ? '<h2 class="section-title">' + t('learn.related') + '</h2><ul class="list-card">' + related + '</ul>' : ''),
      { narrow: true, back: base() + '/learn', backLabel: t('learn.title') }
    );
  }

  /**
   * The glossary: three language columns and nothing else. These are
   * the words the whole app uses, so the screen answers "what do we
   * call this?", not "what does it mean?".
   */
  function renderGlossary() {
    function rows(list) {
      return list
        .map(function (g) {
          return (
            '<tr class="glossary-row" data-terms="' + esc((g.en + ' ' + g.de + ' ' + g.id).toLowerCase()) + '">' +
            '<td data-label="' + esc(t('glossary.colEn')) + '" lang="en">' + esc(g.en) + '</td>' +
            '<td data-label="' + esc(t('glossary.colDe')) + '" lang="de">' + esc(g.de) + '</td>' +
            '<td data-label="' + esc(t('glossary.colId')) + '" lang="id">' + esc(g.id) +
            (g.needsIdReview ? ' <span class="review-mark" title="' + esc(t('glossary.needsReview')) + '">*</span>' : '') +
            '</td></tr>'
          );
        })
        .join('');
    }
    var head =
      '<thead><tr><th scope="col">' + t('glossary.colEn') + '</th><th scope="col">' + t('glossary.colDe') +
      '</th><th scope="col">' + t('glossary.colId') + '</th></tr></thead>';

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(t('nav.learn'), { sub: t('glossary.intro') }) +
        learnTabs('glossary') +
        '<div class="field search-field"><label for="glossary-search" class="visually-hidden">' + t('common.search') + '</label>' +
        '<input type="search" id="glossary-search" placeholder="' + esc(t('common.searchPlaceholder')) + '" /></div>' +
        '<div class="table-card"><table class="data-table glossary-table">' + head +
        '<tbody>' + rows(md().glossary) + '</tbody></table></div>' +
        '<h2 class="section-title">' + t('glossary.localTerms') + '</h2>' +
        '<div class="table-card"><table class="data-table glossary-table">' + head +
        '<tbody>' + rows(md().localFabricTerms) + '</tbody></table></div>' +
        '<p class="fine">* ' + t('glossary.needsReview') + '</p>' +
        '<p class="muted" id="glossary-empty" hidden>' + t('common.noResults') + '</p>'
    );

    var search = document.getElementById('glossary-search');
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.glossary-row'), function (row) {
        var match = !q || row.getAttribute('data-terms').indexOf(q) !== -1;
        row.hidden = !match;
        shown += match ? 1 : 0;
      });
      document.getElementById('glossary-empty').hidden = shown > 0;
    });
  }

  function renderCases() {
    var filter = FOC.router.queryParam('filter') || 'all';
    var chips =
      '<div class="chip-row">' +
      ['all', 'ch61', 'ch62', 'current', 'outdated']
        .map(function (f) {
          var active = f === filter;
          return '<a class="chip' + (active ? ' is-active' : '') + '"' + (active ? ' aria-current="true"' : '') +
            ' href="' + base() + '/cases?filter=' + f + '">' +
            t('cases.filter' + f.charAt(0).toUpperCase() + f.slice(1)) + '</a>';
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
      ? '<ul class="tile-grid">' +
        list
          .map(function (c) {
            return (
              '<li><a class="tile" href="' + base() + '/cases/' + c.id + '">' +
              '<span class="badge-row">' +
              FOC.ui.badge(c.status, t('cases.status' + (c.status === 'current' ? 'Current' : 'Outdated'))) + '</span>' +
              '<span class="tile-title">' + esc(md().localized(c.title)) + '</span>' +
              '<span class="tag-row">' + c.tagKeys.map(function (k) {
                return '<span class="tag">' + t(k) + '</span>';
              }).join('') + '</span>' +
              '</a></li>'
            );
          })
          .join('') +
        '</ul>'
      : FOC.ui.emptyState('folder', t('common.noResults'));

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(t('nav.learn'), { sub: t('cases.intro') }) + learnTabs('cases') + chips + cards
    );
  }

  function renderCase(params) {
    var c = md().getCase(params.id);
    if (!c) {
      FOC.router.navigate(base() + '/cases');
      return;
    }
    var reviewer = md().people[c.reviewer];

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(md().localized(c.title)) +
        (c.status === 'outdated' ? FOC.ui.notice(t('cases.outdatedBanner', { ruleSet: esc(c.ruleSet) })) : '') +
        '<article class="foc-card prose">' +
        '<h2>' + t('cases.situation') + '</h2><p>' + esc(md().localized(c.situation)) + '</p>' +
        '<h2>' + t('cases.whatHappened') + '</h2><p>' + esc(md().localized(c.whatHappened)) + '</p>' +
        '<h2>' + t('cases.lesson') + '</h2><p>' + esc(md().localized(c.lesson)) + '</p>' +
        '<p class="tag-row">' + c.tagKeys.map(function (k) {
          return '<span class="tag">' + t(k) + '</span>';
        }).join('') + '</p>' +
        '<p class="fine">' + t('cases.review', {
          name: esc(reviewer.name),
          role: t(reviewer.roleKey),
          ruleSet: esc(c.ruleSet)
        }) + '<br />' + esc(md().localized(c.source)) + '</p>' +
        FOC.ui.legalNote() +
        '</article>',
      { narrow: true, back: base() + '/cases', backLabel: t('cases.title') }
    );
  }

  // ------------------------------------------------------------- circles

  function renderCircles() {
    var cards = md().circles
      .map(function (c) {
        return (
          '<li><a class="list-row list-row-link" href="' + base() + '/circles/' + c.threads[0] + '">' +
          '<span class="list-row-main"><span class="list-row-title">' + esc(c.name) + '</span>' +
          '<span class="list-row-sub">' + t('circles.members', { count: FOC.format.number(c.members) }) + ' · ' +
          c.languages.map(function (l) {
            return t('lang.' + l);
          }).join(', ') + ' · ' +
          t('circles.lastActivity', { date: FOC.format.date(c.lastActivity) }) + '</span></span>' +
          FOC.icon('chevronRight', 'icon-small row-chevron') + '</a></li>'
        );
      })
      .join('');

    FOC.ui.shell(
      'circles',
      FOC.ui.pageTitle(t('circles.title'), { sub: t('circles.intro') }) + '<ul class="list-card">' + cards + '</ul>',
      { narrow: true }
    );
  }

  /**
   * A thread. Every post goes through the translated-text block, so a
   * reader always sees which language it was written in and what the
   * original said.
   */
  function renderThread(params) {
    var thread = md().getThread(params.id);
    if (!thread) {
      FOC.router.navigate(base() + '/circles');
      return;
    }
    var circle = md().getCircle(thread.circleId);
    var local = (FOC.state.get('demo.posts') || []).filter(function (p) {
      return p.threadId === thread.id;
    });

    FOC.ui.shell(
      'circles',
      FOC.ui.pageTitle(t(thread.titleKey), { sub: esc(circle.name) }) +
        '<ol class="post-list">' + thread.posts.map(renderPost).join('') + local.map(renderLocalPost).join('') + '</ol>' +
        FOC.ui.card(
          t('circles.newQuestion'),
          '<div class="field"><label for="post-text" class="visually-hidden">' + t('circles.newQuestion') + '</label>' +
            '<textarea id="post-text" rows="3" placeholder="' + esc(t('circles.postPlaceholder')) + '"></textarea></div>' +
            '<label class="choice"><input type="checkbox" id="post-anonymous" />' +
            '<span>' + t('circles.anonymousToggle') + '</span></label>' +
            '<p class="fine">' + t('circles.anonymousNote') + ' ' + t('circles.savedLocally') + '</p>' +
            '<div class="card-actions"><button type="button" class="btn btn-primary" id="btn-post">' +
            t('circles.post') + '</button></div>'
        ),
      { narrow: true, back: base() + '/circles', backLabel: t('circles.title') }
    );

    document.getElementById('btn-post').addEventListener('click', function () {
      var res = FOC.actions.addPost(
        thread.id,
        document.getElementById('post-text').value,
        document.getElementById('post-anonymous').checked,
        persona()
      );
      if (FOC.ui.showActionResult(res, t('toast.posted'))) {
        FOC.router.rerender();
      }
    });
  }

  function renderPost(post) {
    var author = post.author ? md().people[post.author] : null;
    var who = post.anonymous || !author
      ? '<span class="post-author">' + t('person.anonymousMember') + '</span>'
      : '<span class="post-author">' + esc(author.name) + '</span>' +
        '<span class="post-sub">' + (author.moderator ? t(author.roleKey) : esc(md().companies[author.company].name)) + '</span>';
    return (
      '<li class="foc-card post">' +
      '<div class="post-head">' + who + '<span class="post-date">' + FOC.format.date(post.date) + '</span></div>' +
      FOC.ui.translatedText({ byLang: post.text, originalLang: post.originalLang }) +
      (post.goodAnswer
        ? '<p class="good-answer">' + FOC.icon('sparkles', 'icon-small') + '<span>' + t('circles.goodAnswer') + '</span></p>'
        : '') +
      '</li>'
    );
  }

  function renderLocalPost(post) {
    var author = post.author ? md().people[post.author] : null;
    return (
      '<li class="foc-card post">' +
      '<div class="post-head"><span class="post-author">' +
      (post.anonymous || !author ? t('person.anonymousMember') : esc(author.name)) + '</span>' +
      '<span class="post-date">' + FOC.format.date(post.at) + '</span></div>' +
      FOC.ui.translatedText({ text: post.text, lang: post.lang }) +
      '</li>'
    );
  }

  /** Each shared screen exists for both accounts, so the hash carries the account. */
  function registerRoutes() {
    ['label', 'producer'].forEach(function (p) {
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
    openDocumentDialog: openDocumentDialog
  };
})();
