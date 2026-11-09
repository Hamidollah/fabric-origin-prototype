/*
 * js/i18n.js
 *
 * Translation engine. Each language file sets FOC.lang.<code> to a
 * nested object of strings; keys are dot paths, e.g. t('label.dashboard.title').
 *
 * Rules from the team brief (spec/06 section 4):
 *  - English is the master and is always complete.
 *  - A key missing in the active language falls back to English AND is
 *    recorded, so the control panel's translation check can list it.
 *  - One sentence per key, with {placeholders} - never built by joining
 *    fragments, because word order differs between languages.
 *  - The pseudo-locale "xx" stretches English by 40 % and wraps it in
 *    brackets, to check that no layout breaks on longer text (NFR05).
 */

window.FOC = window.FOC || {};

FOC.i18n = {
  current: 'en',

  /** The three real languages. "xx" is a test locale, not a language. */
  supported: ['en', 'de', 'id'],

  /** Locale tags for Intl. The pseudo-locale formats like en-GB. */
  intlLocale: {
    en: 'en-GB',
    de: 'de-DE',
    id: 'id-ID',
    xx: 'en-GB'
  },

  /** Keys that fell back to English during this session, as "lang:key". */
  missingKeys: [],

  /**
   * No per-language scope restriction anymore: the language switch is
   * no longer tied to persona (direct request), so every persona can
   * reach every screen in any language, and the translation check
   * should honestly audit all of it rather than hide gaps outside a
   * language's old "assigned side". German is fully covered after this
   * change; Indonesian still has real, substantial gaps outside the
   * mobile side it originally covered - those need a native speaker,
   * not a guess from Claude Code (see README/lang/id.js).
   */
  coverage: {},

  _flattenKeys: function (obj, prefix) {
    var keys = [];
    for (var k in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, k)) {
        continue;
      }
      var path = prefix ? prefix + '.' + k : k;
      if (obj[k] && typeof obj[k] === 'object') {
        keys = keys.concat(FOC.i18n._flattenKeys(obj[k], path));
      } else {
        keys.push(path);
      }
    }
    return keys;
  },

  _lookupIn: function (dict, key) {
    var parts = key.split('.');
    var node = dict;
    for (var i = 0; i < parts.length; i++) {
      if (node == null || typeof node !== 'object') {
        return undefined;
      }
      node = node[parts[i]];
    }
    return typeof node === 'string' ? node : undefined;
  },

  _lookup: function (langCode, key) {
    var dict = FOC.lang[langCode];
    return dict ? FOC.i18n._lookupIn(dict, key) : undefined;
  },

  /**
   * Full audit for the translation check: every key that English has,
   * that falls inside the language's agreed coverage, and that the
   * language itself does not define.
   */
  findMissingKeys: function (langCode) {
    var prefixes = FOC.i18n.coverage[langCode];
    var enKeys = FOC.i18n._flattenKeys(FOC.lang.en, '');
    var target = FOC.lang[langCode] || {};
    return enKeys.filter(function (key) {
      if (prefixes) {
        var inCoverage = prefixes.some(function (p) {
          return key.indexOf(p) === 0;
        });
        if (!inCoverage) {
          return false;
        }
      }
      return FOC.i18n._lookupIn(target, key) === undefined;
    });
  },

  /**
   * Counts the content entries still marked for review. The brief says
   * no // REVIEW mark may remain in a language before the prototype is
   * shown to anyone outside the team, so the check has to be able to
   * find them from inside the app.
   */
  countReviewMarks: function (langCode) {
    var count = 0;
    var md = FOC.mockData;
    if (!md) {
      return 0;
    }
    if (langCode === 'id') {
      // Indonesian content in the prototype is entirely supplied by the
      // brief and awaits the Indonesian team's decision (spec/09).
      count += md.glossary.filter(function (g) {
        return g.needsIdReview;
      }).length;
      count += 1; // the request message proposal
      count += 1; // the mill request original
      count += 3; // the three demo threads
    }
    if (langCode === 'de') {
      // German drafts: learn cards, cases and the mill request line.
      count += md.learnCards.length;
      count += md.cases.length;
      count += 1;
    }
    return count;
  },

  setLanguage: function (code) {
    if (FOC.i18n.supported.indexOf(code) === -1 && code !== FOC.config.pseudoLocale) {
      return;
    }
    FOC.i18n.current = code;
    // The pseudo-locale is English text, so screen readers get "en".
    document.documentElement.setAttribute('lang', code === 'xx' ? 'en' : code);
    FOC.state.set('lang', code);
  },

  /**
   * All three languages, for any persona. Earlier this was restricted
   * per persona (team brief spec/06 §4); that restriction was removed
   * on direct request - the language switch must never depend on which
   * profile is signed in.
   */
  languagesForPersona: function () {
    return FOC.i18n.supported;
  },

  /** No-op kept so existing call sites (a persona switch) stay valid; nothing to enforce anymore. */
  ensureLanguageForPersona: function (persona) {
    var allowed = FOC.i18n.languagesForPersona(persona);
    if (FOC.i18n.current === FOC.config.pseudoLocale) {
      return;
    }
    if (allowed.indexOf(FOC.i18n.current) === -1) {
      FOC.i18n.setLanguage('en');
    }
  },

  _interpolate: function (text, vars) {
    if (!vars) {
      return text;
    }
    return text.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? vars[name] : match;
    });
  },

  locale: function () {
    return FOC.i18n.intlLocale[FOC.i18n.current] || 'en-GB';
  },

  /**
   * Builds the pseudo-locale string: English, about 40 % longer, inside
   * brackets so a truncation is obvious at a glance. Vowels are doubled
   * rather than random characters added, so the text stays readable
   * while taking the space a German or Indonesian sentence would.
   */
  pseudo: function (text) {
    var target = Math.ceil(text.length * FOC.config.pseudoLocaleStretch);
    var out = '';
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      out += c;
      // Double vowels until the text has reached the target length.
      if (out.length < target && 'aeiouAEIOU'.indexOf(c) !== -1) {
        out += c;
      }
    }
    return '⟦' + out + '⟧';
  }
};

/**
 * Renders a key in a SPECIFIC language, ignoring the active one. This is
 * how machine translation is simulated: a stored message keeps the
 * language it was written in, and the reader's language renders the
 * prepared translation of the same template. No translation service is
 * ever called.
 */
FOC.i18n.tIn = function (langCode, key, vars) {
  var text = FOC.i18n._lookup(langCode, key);
  if (text === undefined) {
    text = FOC.i18n._lookup('en', key);
  }
  return text === undefined ? key : FOC.i18n._interpolate(text, vars);
};

/**
 * Translates a key for the current language, falling back to English and
 * finally to the key itself, so a gap is visible while building rather
 * than silently blank.
 */
function t(key, vars) {
  var current = FOC.i18n.current;

  if (current === FOC.config.pseudoLocale) {
    var base = FOC.i18n._lookup('en', key);
    return base === undefined ? key : FOC.i18n.pseudo(FOC.i18n._interpolate(base, vars));
  }

  var text = FOC.i18n._lookup(current, key);

  if (text === undefined) {
    text = FOC.i18n._lookup('en', key);
    var tag = current + ':' + key;
    if (current !== 'en' && FOC.i18n.missingKeys.indexOf(tag) === -1) {
      FOC.i18n.missingKeys.push(tag);
    }
  }

  return text === undefined ? key : FOC.i18n._interpolate(text, vars);
}

window.t = t;
