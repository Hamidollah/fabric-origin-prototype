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
        '<figure class="doc-figure"><img src="' + doc.file + '" alt="' + esc(t(doc.titleKey)) + '" class="doc-image" width="600" height="850" decoding="async" /></figure>' +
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
        '<p class="parties-link"><a href="#/' + p + '/parties">' + FOC.icon('users', 'icon-small') +
        '<span>' + t('parties.nav') + '</span></a></p>' +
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

  // ----------------------------------------------------- who is involved

  /**
   * Every party of the order, not only the two accounts: who does what,
   * who delivers what, who sees what and who does not. The page follows
   * the same visibility rule as the rest of the app - the importer never
   * learns the mill's name here either.
   */
  var CHAIN = ['mill', 'exporter', 'app', 'importer', 'broker', 'customs'];

  function partyRows() {
    var p = persona();
    var owner = FOC.ui.isOwner();
    return [
      { key: 'label', person: 'anna', company: 'musterlabel', status: 'account', mine: p === 'label' },
      { key: 'exporter', person: 'dewi', company: 'contohgarmen', status: 'account', mine: p === 'producer' && !owner },
      { key: 'owner', person: 'budi', company: 'contohgarmen', status: 'secondUser', mine: p === 'producer' && owner },
      { key: 'mill', person: 'rina', company: 'contohrajut', status: 'simulated', anonymous: p === 'label' },
      { key: 'broker', person: 'thomas', company: 'beispielzoll', status: 'receives' },
      { key: 'customs', icon: 'building', status: 'noAccess' },
      { key: 'team', icon: 'users', status: 'moderates' }
    ];
  }

  var PARTY_STATUS_ICON = {
    account: 'user',
    secondUser: 'shieldCheck',
    simulated: 'clock',
    receives: 'send',
    noAccess: 'lock',
    moderates: 'messageCircle'
  };

  function partyRow(row) {
    var person = row.person ? md().people[row.person] : null;
    var name;
    var sub;
    var mark;
    if (row.anonymous) {
      name = t('parties.millName');
      sub = t('parties.millPerson', { exporter: esc(md().companies.contohgarmen.name) });
      mark = '<span class="party-mark" aria-hidden="true">' + FOC.icon('factory') + '</span>';
    } else if (person) {
      name = esc(md().companies[row.company].name);
      sub = esc(person.name) + ' · ' + t(person.roleKey);
      mark = FOC.ui.avatar(person, 'party-avatar');
    } else {
      name = t('parties.' + row.key + '.name');
      sub = t('parties.' + row.key + '.person');
      mark = '<span class="party-mark" aria-hidden="true">' + FOC.icon(row.icon) + '</span>';
    }
    var facts = ['does', 'delivers', 'sees', 'hidden']
      .map(function (f) {
        return '<div class="party-fact"><dt>' + t('parties.' + f) + '</dt><dd>' + t('parties.' + row.key + '.' + f) + '</dd></div>';
      })
      .join('');
    return (
      '<li class="party' + (row.mine ? ' is-mine' : '') + '">' +
      '<div class="party-head">' + mark +
      '<div class="party-id"><h3 class="party-name">' + name +
      (row.mine ? ' <span class="party-you">' + t('parties.you') + '</span>' : '') + '</h3>' +
      '<p class="party-sub">' + sub + '</p></div>' +
      '<span class="party-status">' + FOC.icon(PARTY_STATUS_ICON[row.status], 'icon-small') +
      '<span>' + t('parties.status.' + row.status) + '</span></span>' +
      '</div>' +
      '<dl class="party-facts">' + facts + '</dl>' +
      (row.key === 'mill'
        ? FOC.ui.notice('<strong>' + t('parties.confidentialTitle') + '.</strong> ' + t('parties.confidentialText'), 'lock')
        : '') +
      '</li>'
    );
  }

  function renderParties() {
    var p = persona();
    var mineStep = p === 'label' ? 'importer' : 'exporter';
    var chain =
      '<ol class="thread">' +
      CHAIN.map(function (k) {
        var mine = k === mineStep;
        return (
          '<li class="thread-step' + (mine ? ' is-mine' : '') + '">' +
          '<span class="thread-knot" aria-hidden="true"></span>' +
          '<span class="thread-title">' + t('parties.chain.' + k + '.title') +
          (mine ? ' <span class="party-you">' + t('parties.you') + '</span>' : '') + '</span>' +
          '<span class="thread-text">' + t('parties.chain.' + k + '.text') + '</span>' +
          '</li>'
        );
      }).join('') +
      '</ol>';

    FOC.ui.shell(
      'parties',
      FOC.ui.pageTitle(t('parties.title'), { sub: t('parties.sub') }) +
        '<section class="foc-card thread-card" aria-labelledby="thread-title">' +
        '<h2 id="thread-title">' + t('parties.chainTitle') + '</h2>' +
        '<p class="fine thread-intro">' + t('parties.chainIntro') + '</p>' +
        chain +
        '</section>' +
        '<h2 class="section-title">' + t('parties.listTitle') + '</h2>' +
        '<ul class="list-card party-list">' + partyRows().map(partyRow).join('') + '</ul>',
      {}
    );
  }

  // --------------------------------------------------------------- learn

  /** Learn cards, glossary and cases share one navigation item. */
  function learnTabs(active) {
    var tabs = [
      ['courses', t('course.title')],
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
          '<span class="tile-title">' + FOC.ui.contentHtml(c.title) + '</span>' +
          '<span class="tile-text">' + FOC.ui.contentHtml(c.summary) + '</span>' +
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
            '<span class="list-row-main"><span class="list-row-title">' + FOC.ui.contentHtml(other.title) + '</span></span>' +
            FOC.icon('chevronRight', 'icon-small row-chevron') + '</a></li>'
          : '';
      })
      .join('');

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(md().localized(card.title), { lang: FOC.ui.contentLang(card.title), sub: t(card.tagKey) }) +
        notTranslatedNote(card.body) +
        '<article class="foc-card prose">' +
        '<p>' + FOC.ui.contentHtml(card.body) + '</p>' +
        '<h2>' + t('learn.example') + '</h2>' +
        '<p>' + FOC.ui.contentHtml(card.example) + '</p>' +
        '<p class="fine">' + t('learn.source') + ': ' + FOC.ui.contentHtml(card.source) + '<br />' +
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
              '<span class="tile-title">' + FOC.ui.contentHtml(c.title) + '</span>' +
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
      FOC.ui.pageTitle(md().localized(c.title), { lang: FOC.ui.contentLang(c.title) }) +
        (c.status === 'outdated' ? FOC.ui.notice(t('cases.outdatedBanner', { ruleSet: esc(c.ruleSet) })) : '') +
        notTranslatedNote(c.situation) +
        '<article class="foc-card prose">' +
        '<h2>' + t('cases.situation') + '</h2><p>' + FOC.ui.contentHtml(c.situation) + '</p>' +
        '<h2>' + t('cases.whatHappened') + '</h2><p>' + FOC.ui.contentHtml(c.whatHappened) + '</p>' +
        '<h2>' + t('cases.lesson') + '</h2><p>' + FOC.ui.contentHtml(c.lesson) + '</p>' +
        '<p class="tag-row">' + c.tagKeys.map(function (k) {
          return '<span class="tag">' + t(k) + '</span>';
        }).join('') + '</p>' +
        '<p class="fine">' + t('cases.review', {
          name: esc(reviewer.name),
          role: t(reviewer.roleKey),
          ruleSet: esc(c.ruleSet)
        }) + '<br />' + FOC.ui.contentHtml(c.source) + '</p>' +
        FOC.ui.legalNote() +
        '</article>',
      { narrow: true, back: base() + '/cases', backLabel: t('cases.title') }
    );
  }

  /** An honest note instead of a silent switch to English. */
  function notTranslatedNote(value) {
    return md().isLocalized(value) ? '' : FOC.ui.notice(t('learn.notTranslated'));
  }

  // ------------------------------------------------------------- courses

  /** How many questions of a course are answered, and how many correctly. */
  function courseScore(course) {
    var answers = FOC.state.get('demo.quiz.' + course.id) || {};
    var answered = 0;
    var correct = 0;
    course.questions.forEach(function (q, i) {
      if (answers[i] !== undefined) {
        answered++;
        if (answers[i] === q.correct) {
          correct++;
        }
      }
    });
    return { answers: answers, answered: answered, correct: correct, total: course.questions.length };
  }

  function renderCourses() {
    var rows = md().courses
      .map(function (c) {
        var score = courseScore(c);
        var state = score.answered === score.total
          ? t('course.score', { correct: score.correct, total: score.total })
          : score.answered
          ? t('course.started')
          : t('course.notStarted');
        return (
          '<li><a class="list-row list-row-link" href="' + base() + '/courses/' + c.id + '">' +
          '<span class="list-row-main"><span class="list-row-title">' + t('course.' + c.id + '.title') + '</span>' +
          '<span class="list-row-sub">' + t('course.' + c.id + '.intro') + '</span>' +
          '<span class="list-row-sub">' + t('course.meta', { cards: c.cards.length, questions: c.questions.length }) + '</span></span>' +
          '<span class="list-row-end fine">' + state + FOC.icon('chevronRight', 'icon-small row-chevron') + '</span></a></li>'
        );
      })
      .join('');

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(t('nav.learn'), { sub: t('course.listIntro') }) +
        learnTabs('courses') +
        '<ul class="list-card">' + rows + '</ul>'
    );
  }

  /**
   * One course: the learn cards to read, in order, then three questions.
   * A wrong answer is not marked as a failure; it gets the explanation
   * and the card where the answer is.
   */
  function renderCourse(params) {
    var course = md().courses.filter(function (c) {
      return c.id === params.id;
    })[0];
    if (!course) {
      FOC.router.navigate(base() + '/courses');
      return;
    }
    var score = courseScore(course);
    var key = 'course.' + course.id;

    var cards = course.cards
      .map(function (id, i) {
        var card = md().getLearnCard(id);
        return (
          '<li><a class="list-row list-row-link" href="' + base() + '/learn/' + id + '">' +
          '<span class="step-mark">' + (i + 1) + '</span>' +
          '<span class="list-row-main"><span class="list-row-title">' + FOC.ui.contentHtml(card.title) + '</span>' +
          '<span class="list-row-sub">' + FOC.ui.contentHtml(card.summary) + '</span></span>' +
          FOC.icon('chevronRight', 'icon-small row-chevron') + '</a></li>'
        );
      })
      .join('');

    var questions = course.questions
      .map(function (q, i) {
        var chosen = score.answers[i];
        var options = '';
        for (var o = 0; o < q.options; o++) {
          options +=
            '<label class="choice"><input type="radio" name="quiz-' + i + '" value="' + o + '"' +
            (chosen === o ? ' checked' : '') + ' data-quiz-question="' + i + '" />' +
            '<span>' + t(key + '.q' + (i + 1) + '.o' + (o + 1)) + '</span></label>';
        }
        var feedback = '';
        if (chosen !== undefined) {
          var right = chosen === q.correct;
          feedback =
            '<div class="quiz-feedback' + (right ? ' is-right' : '') + '">' +
            FOC.ui.badge(right ? 'complete' : 'returned', right ? t('course.right') : t('course.notQuite')) +
            '<p>' + t(key + '.q' + (i + 1) + '.explain') + ' ' +
            '<a href="' + base() + '/learn/' + q.card + '">' + FOC.ui.contentHtml(md().getLearnCard(q.card).title) + '</a></p></div>';
        }
        return (
          '<fieldset class="choice-group quiz-question">' +
          '<legend>' + (i + 1) + '. ' + t(key + '.q' + (i + 1) + '.text') + '</legend>' + options + feedback +
          '</fieldset>'
        );
      })
      .join('');

    var result = score.answered === score.total
      ? '<p class="quiz-result"><strong>' + t('course.score', { correct: score.correct, total: score.total }) + '</strong> ' +
        '<button type="button" class="btn btn-secondary btn-small" id="btn-quiz-reset">' + t('course.again') + '</button></p>'
      : '';

    FOC.ui.shell(
      'learn',
      FOC.ui.pageTitle(t(key + '.title'), { sub: t(key + '.intro') }) +
        '<h2 class="section-title">' + t('course.read') + '</h2>' +
        '<ul class="list-card">' + cards + '</ul>' +
        '<h2 class="section-title">' + t('course.check') + '</h2>' +
        FOC.ui.card('', questions + result + FOC.ui.notice(t('learn.contentNote'))),
      { narrow: true, back: base() + '/courses', backLabel: t('course.title') }
    );

    function rerenderInPlace() {
      var y = window.scrollY;
      FOC.router.rerender();
      window.scrollTo(0, y);
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-quiz-question]'), function (radio) {
      radio.addEventListener('change', function () {
        FOC.actions.answerQuiz(course.id, Number(radio.getAttribute('data-quiz-question')), Number(radio.value));
        rerenderInPlace();
      });
    });
    var reset = document.getElementById('btn-quiz-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        FOC.actions.resetQuiz(course.id);
        rerenderInPlace();
      });
    }
  }

  // ------------------------------------------------------------- circles

  /** Demo threads and the threads written in this session, in one shape. */
  function allThreads() {
    var fixed = Object.keys(md().threads).map(function (id) {
      var th = md().threads[id];
      var last = th.posts[th.posts.length - 1];
      return {
        id: th.id,
        circleId: th.circleId,
        title: t(th.titleKey),
        kind: th.kind,
        replies: th.posts.length - 1,
        lastActivity: last.date,
        // Answered: an advisor or the community manager has replied.
        solved: th.posts.some(function (post, i) {
          var author = post.author ? md().people[post.author] : null;
          return post.goodAnswer || (i > 0 && author && author.moderator);
        })
      };
    });
    var replies = FOC.state.get('demo.posts') || [];
    var local = (FOC.state.get('demo.threads') || []).map(function (th) {
      return {
        id: th.id,
        circleId: th.circleId,
        title: th.title,
        kind: th.kind,
        replies: 0,
        lastActivity: th.at,
        solved: false,
        isLocal: true
      };
    });
    return local.concat(fixed).map(function (th) {
      th.replies += replies.filter(function (r) {
        return r.threadId === th.id;
      }).length;
      return th;
    }).sort(function (x, y) {
      return x.lastActivity < y.lastActivity ? 1 : -1;
    });
  }

  /**
   * The forum: every thread of every circle in one list, newest first,
   * with a filter per circle. A thread is a question or an experience
   * ("this helped us"); a question shows whether it is answered.
   */
  function renderCircles() {
    var filter = FOC.router.queryParam('circle') || 'all';
    var chips =
      '<div class="chip-row">' +
      [{ id: 'all', name: t('forum.allCircles') }].concat(md().circles)
        .map(function (c) {
          var active = c.id === filter;
          return '<a class="chip' + (active ? ' is-active' : '') + '"' + (active ? ' aria-current="true"' : '') +
            ' href="' + base() + '/circles?circle=' + c.id + '">' + esc(c.name) + '</a>';
        })
        .join('') +
      '</div>';

    var threads = allThreads().filter(function (th) {
      return filter === 'all' || th.circleId === filter;
    });

    var rows = threads
      .map(function (th) {
        var circle = md().getCircle(th.circleId);
        return (
          '<li><a class="list-row list-row-link forum-row" href="' + base() + '/circles/' + th.id + '">' +
          '<span class="list-row-main"><span class="list-row-title">' + esc(th.title) + '</span>' +
          '<span class="list-row-sub">' + t('forum.kind.' + th.kind) + ' · ' + esc(circle.name) + '</span></span>' +
          '<span class="forum-meta">' +
          (th.solved ? FOC.ui.badge('complete', t('forum.solved')) : '') +
          '<span class="fine">' + t('forum.replies', { count: th.replies }) + '</span>' +
          '<span class="fine">' + FOC.format.date(th.lastActivity) + '</span>' +
          '</span></a></li>'
        );
      })
      .join('');

    var selected = filter === 'all' ? null : md().getCircle(filter);

    FOC.ui.shell(
      'circles',
      FOC.ui.pageTitle(t('circles.title'), {
        sub: t('circles.intro'),
        actions: '<a class="btn btn-primary" href="' + base() + '/circles/new' +
          (selected ? '?circle=' + selected.id : '') + '">' +
          FOC.icon('plus', 'icon-small') + '<span>' + t('forum.ask') + '</span></a>'
      }) +
        chips +
        (selected
          ? '<p class="fine">' + t('circles.members', { count: FOC.format.number(selected.members) }) + ' · ' +
            selected.languages.map(function (l) {
              return t('lang.' + l);
            }).join(', ') + '</p>'
          : '') +
        (rows ? '<ul class="list-card">' + rows + '</ul>' : FOC.ui.emptyState('users', t('common.noResults')))
    );
  }

  /** A new thread: a question, or an experience that may help others. */
  function renderNewThread() {
    var preselected = FOC.router.queryParam('circle');
    FOC.ui.shell(
      'circles',
      FOC.ui.pageTitle(t('forum.ask')) +
        FOC.ui.card(
          '',
          '<fieldset class="choice-group"><legend>' + t('forum.kindQuestion') + '</legend>' +
            ['question', 'experience'].map(function (k, i) {
              return '<label class="choice"><input type="radio" name="thread-kind" value="' + k + '"' +
                (i === 0 ? ' checked' : '') + ' /><span>' + t('forum.kindLong.' + k) + '</span></label>';
            }).join('') + '</fieldset>' +
            '<div class="field"><label for="thread-circle">' + t('forum.circle') + '</label>' +
            '<select id="thread-circle">' + md().circles.map(function (c) {
              return '<option value="' + c.id + '"' + (c.id === preselected ? ' selected' : '') + '>' + esc(c.name) + '</option>';
            }).join('') + '</select></div>' +
            '<div class="field"><label for="thread-title">' + t('forum.titleLabel') + '</label>' +
            '<input type="text" id="thread-title" maxlength="120" autocomplete="off" aria-required="true" /></div>' +
            '<div class="field"><label for="thread-text">' + t('forum.textLabel') + '</label>' +
            '<textarea id="thread-text" rows="5" aria-required="true"></textarea>' +
            '<p class="field-error" id="thread-error" role="alert" hidden>' + t('forum.needBoth') + '</p></div>' +
            '<label class="choice"><input type="checkbox" id="thread-anonymous" />' +
            '<span>' + t('circles.anonymousToggle') + '</span></label>' +
            '<p class="fine">' + t('circles.anonymousNote') + ' ' + t('circles.savedLocally') + '</p>'
        ) +
        '<div class="action-bar">' +
        '<a class="btn btn-secondary" href="' + base() + '/circles">' + t('common.cancel') + '</a>' +
        '<button type="button" class="btn btn-primary" id="btn-thread-post">' + t('circles.post') + '</button></div>',
      { narrow: true, back: base() + '/circles', backLabel: t('circles.title') }
    );

    document.getElementById('btn-thread-post').addEventListener('click', function () {
      var kind = document.querySelector('input[name="thread-kind"]:checked').value;
      var res = FOC.actions.addThread(
        document.getElementById('thread-circle').value,
        document.getElementById('thread-title').value,
        document.getElementById('thread-text').value,
        kind,
        document.getElementById('thread-anonymous').checked
      );
      if (!res.ok) {
        FOC.ui.showFieldError('thread-error', [
          document.getElementById('thread-title'),
          document.getElementById('thread-text')
        ]);
        return;
      }
      FOC.ui.toast(t('toast.posted'));
      FOC.router.navigate(base() + '/circles/' + res.id);
    });
  }

  /**
   * A thread. Every post goes through the translated-text block, so a
   * reader always sees which language it was written in and what the
   * original said.
   */
  function renderThread(params) {
    if (params.id === 'new') {
      renderNewThread();
      return;
    }
    var fixed = md().getThread(params.id);
    var own = (FOC.state.get('demo.threads') || []).filter(function (th) {
      return th.id === params.id;
    })[0];
    if (!fixed && !own) {
      FOC.router.navigate(base() + '/circles');
      return;
    }
    var thread = fixed || own;
    var circle = md().getCircle(thread.circleId);
    var replies = (FOC.state.get('demo.posts') || []).filter(function (post) {
      return post.threadId === thread.id;
    });

    FOC.ui.shell(
      'circles',
      FOC.ui.pageTitle(fixed ? t(fixed.titleKey) : own.title, {
        sub: t('forum.kind.' + thread.kind) + ' · ' + esc(circle.name)
      }) +
        '<ol class="post-list">' +
        (fixed ? fixed.posts.map(renderPost).join('') : renderLocalPost(own)) +
        replies.map(renderLocalPost).join('') + '</ol>' +
        FOC.ui.card(
          t('forum.reply'),
          '<div class="field"><label for="post-text" class="visually-hidden">' + t('forum.reply') + '</label>' +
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
    Array.prototype.forEach.call(document.querySelectorAll('[data-helpful]'), function (btn) {
      btn.addEventListener('click', function () {
        FOC.actions.toggleHelpful(btn.getAttribute('data-helpful'));
        var y = window.scrollY;
        FOC.router.rerender();
        window.scrollTo(0, y);
      });
    });
  }

  /** "This helped me": a small count, never a ranking of people or companies. */
  function helpfulButton(postId, baseCount) {
    var mine = !!FOC.state.get('demo.helpful.' + postId);
    return (
      '<button type="button" class="btn btn-secondary btn-small helpful-btn' + (mine ? ' is-active' : '') + '" ' +
      'data-helpful="' + esc(postId) + '" aria-pressed="' + mine + '">' +
      FOC.icon('check', 'icon-small') + '<span>' + t('forum.helpful', { count: (baseCount || 0) + (mine ? 1 : 0) }) + '</span></button>'
    );
  }

  function renderPost(post, index) {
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
      '<div class="post-actions">' + helpfulButton(post.id, post.goodAnswer ? 6 : index === 0 ? 3 : 0) + '</div>' +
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
      FOC.router.register('#/' + p + '/parties', renderParties);
      FOC.router.register('#/' + p + '/courses', renderCourses);
      FOC.router.register('#/' + p + '/courses/:id', renderCourse);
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
