/*
 * js/i18n.js
 *
 * Translation engine. Each language file sets FOC.lang.<code> to a
 * nested object of strings; keys are dot paths, e.g. t('label.dashboard.title').
 *
 * Rules from the team brief (spec/06 section 4):
 *  - English is the master and is always complete.
 *  - A key missing in the active language falls back to English.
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

  setLanguage: function (code) {
    if (FOC.i18n.supported.indexOf(code) === -1 && code !== FOC.config.pseudoLocale) {
      return;
    }
    FOC.i18n.current = code;
    // The pseudo-locale is English text, so screen readers get "en".
    document.documentElement.setAttribute('lang', code === 'xx' ? 'en' : code);
    FOC.state.set('lang', code);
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
  }

  return text === undefined ? key : FOC.i18n._interpolate(text, vars);
}

window.t = t;
