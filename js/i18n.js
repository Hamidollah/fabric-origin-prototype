/*
 * js/i18n.js
 *
 * Minimal translation engine. Each language file (lang/en.js, lang/de.js,
 * lang/id.js) sets window.FOC.lang.<code> to a nested object of strings.
 * Keys are dot paths, for example t("dashboard.title").
 *
 * English is the fallback: a key missing in the active language is read
 * from lang.en instead, and recorded in FOC.i18n.missingKeys so the
 * start screen's "Translation check" can list it (spec section 13).
 */

window.FOC = window.FOC || {};

FOC.i18n = {
  current: 'en',
  supported: ['en', 'de', 'id'],

  /** Locale tags used for Intl formatting (spec section 8). */
  intlLocale: {
    en: 'en-GB',
    de: 'de-DE',
    id: 'id-ID'
  },

  /** Keys that fell back to English, as "lang:key" strings. */
  missingKeys: [],

  /** Flattens a nested string dictionary into dot-path keys, e.g. {a:{b:"x"}} -> ["a.b"]. */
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

  /**
   * Full static audit: every key present in lang.en but missing from the
   * given language. This is what the "Translation check" moderator tool
   * runs, so it finds gaps even on screens nobody has visited yet.
   */
  findMissingKeys: function (langCode) {
    var enKeys = FOC.i18n._flattenKeys(FOC.lang.en, '');
    var target = FOC.lang[langCode] || {};
    return enKeys.filter(function (key) {
      return FOC.i18n._lookupIn(target, key) === undefined;
    });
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

  setLanguage: function (code) {
    if (FOC.i18n.supported.indexOf(code) === -1) {
      return;
    }
    FOC.i18n.current = code;
    document.documentElement.setAttribute('lang', code);
    FOC.state.set('language', code);
  },

  /** Looks up a dot-path key in the given language object. Returns undefined if absent. */
  _lookup: function (langCode, key) {
    var dict = FOC.lang[langCode];
    if (!dict) {
      return undefined;
    }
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

  /** Replaces {{name}} placeholders in a string with values from vars. */
  _interpolate: function (text, vars) {
    if (!vars) {
      return text;
    }
    return text.replace(/\{\{(\w+)\}\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? vars[name] : match;
    });
  }
};

/**
 * Translates a key for the current language, falling back to English,
 * then to the key itself so missing content is still visible during
 * development rather than silently blank.
 */
function t(key, vars) {
  var current = FOC.i18n.current;
  var text = FOC.i18n._lookup(current, key);

  if (text === undefined) {
    text = FOC.i18n._lookup('en', key);
    var tag = current + ':' + key;
    if (current !== 'en' && FOC.i18n.missingKeys.indexOf(tag) === -1) {
      FOC.i18n.missingKeys.push(tag);
    }
  }

  if (text === undefined) {
    return key;
  }

  return FOC.i18n._interpolate(text, vars);
}

window.t = t;
