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
  },

  /** Current locale tag for Intl (de-DE, id-ID, en-GB), per spec section 8. */
  locale: function () {
    return FOC.i18n.intlLocale[FOC.i18n.current];
  }
};

/**
 * Translates a key in a SPECIFIC language, ignoring the active one.
 * Used to simulate machine translation: the label's request message is
 * stored in whatever language it was written in, and this renders the
 * same template in Bahasa Indonesia as the simulated MT output (spec:
 * translation is simulated with prepared data, never a real service).
 */
FOC.i18n.tIn = function (langCode, key, vars) {
  var text = FOC.i18n._lookup(langCode, key);
  if (text === undefined) {
    text = FOC.i18n._lookup('en', key);
  }
  return text === undefined ? key : FOC.i18n._interpolate(text, vars);
};

/*
 * Locale-aware formatting (spec section 8): de-DE (31.12.2027), id-ID
 * (31/12/2027), en-GB (31/12/2027), plus currency and plain numbers.
 * Everything here uses the Intl API that ships in every browser - no
 * date/number library needed.
 */
FOC.i18n.format = {
  date: function (date) {
    return new Intl.DateTimeFormat(FOC.i18n.locale(), { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
      date
    );
  },

  dateLong: function (date) {
    return new Intl.DateTimeFormat(FOC.i18n.locale(), { day: 'numeric', month: 'long', year: 'numeric' }).format(
      date
    );
  },

  currency: function (amount, currencyCode) {
    return new Intl.NumberFormat(FOC.i18n.locale(), { style: 'currency', currency: currencyCode }).format(amount);
  },

  number: function (n) {
    return new Intl.NumberFormat(FOC.i18n.locale()).format(n);
  },

  /**
   * True if the given UTC-anchored date falls within EU summer time
   * (last Sunday of March 01:00 UTC to last Sunday of October 01:00
   * UTC). Used instead of Intl's time zone name, which spec section 8
   * says not to rely on for the WIB/CET labels - different browsers
   * render it inconsistently (e.g. "GMT+1" instead of "CET").
   */
  _isEuropeSummerTime: function (utcDate) {
    function lastSundayUtc(year, monthIndex) {
      var d = new Date(Date.UTC(year, monthIndex + 1, 0, 1, 0, 0)); // last day of month, 01:00 UTC
      d.setUTCDate(d.getUTCDate() - d.getUTCDay());
      return d;
    }
    var year = utcDate.getUTCFullYear();
    var start = lastSundayUtc(year, 2); // March
    var end = lastSundayUtc(year, 9); // October
    return utcDate >= start && utcDate < end;
  },

  /**
   * Formats a due date as both Jakarta and Berlin local time, each
   * labelled with its zone abbreviation, viewer's own zone first (spec
   * section 8). Every evidence deadline uses one fixed business-hours
   * anchor: 17:00 WIB (Jakarta has no daylight saving).
   * @param {string} isoDate - "YYYY-MM-DD"
   * @param {string} viewerZone - "jakarta" or "berlin"
   */
  dualDeadline: function (isoDate, viewerZone) {
    var deadlineUtc = new Date(isoDate + 'T10:00:00Z'); // 17:00 WIB (UTC+7) == 10:00 UTC
    var berlinOffsetHours = FOC.i18n.format._isEuropeSummerTime(deadlineUtc) ? 2 : 1;
    var berlinHour = (10 + berlinOffsetHours) % 24;
    var berlinZone = berlinOffsetHours === 2 ? 'CEST' : 'CET';

    var jakarta = { time: '17:00', zone: 'WIB', city: t('deadline.jakarta') };
    var berlin = { time: pad2(berlinHour) + ':00', zone: berlinZone, city: t('deadline.berlin') };

    var first = viewerZone === 'berlin' ? berlin : jakarta;
    var second = viewerZone === 'berlin' ? jakarta : berlin;

    function pad2(n) {
      return n < 10 ? '0' + n : String(n);
    }

    return (
      first.time + ' ' + first.city + ' (' + first.zone + ') · ' + second.time + ' ' + second.city + ' (' +
      second.zone + ')'
    );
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
