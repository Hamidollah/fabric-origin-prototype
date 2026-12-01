/*
 * js/format.js
 *
 * Every date, time, number and amount of money in the prototype goes
 * through this module (team brief spec/06 section 7, NFR04). Nothing is
 * formatted by hand anywhere else, so a locale fix only has to happen
 * once.
 *
 * Two rules from the brief that the Intl API does not give us for free:
 *
 *  1. The weekday and the date are formatted SEPARATELY and joined with
 *     one space. Browsers disagree about whether to put a comma between
 *     them, and the brief accepts "Fr" / "Fr." but not a stray comma.
 *  2. The zone labels "WIB", "Berlin" and "Jakarta" come from i18n keys,
 *     never from Intl's timeZoneName, which renders inconsistently
 *     ("GMT+7" instead of "WIB") across browsers.
 *
 * Expected output per locale (brief spec/06 section 7):
 *
 *   Date          en 15/09/2028   de 15.09.2028   id 15-09-2028
 *   Weekday+date  Fri 15/09/2028  Fr 15.09.2028   Jum 15-09-2028
 *
 * Indonesian dates use hyphens (DD-MM-YYYY), as on the Indonesian
 * identity card (KTP) and in official documents. Intl's id-ID data
 * gives slashes, so numericDate() puts the hyphens in.
 *   Time          17:00           17:00           17.00
 *   Euro          EUR 38,400.00   38.400,00 EUR   EUR 38.400,00
 *   Rupiah        IDR 122,500,000 122.500.000 IDR Rp122.500.000
 *   Number        1,250           1.250           1.250
 */

window.FOC = window.FOC || {};

FOC.format = (function () {
  var ZONE_BERLIN = 'Europe/Berlin';
  var ZONE_JAKARTA = 'Asia/Jakarta';

  function locale() {
    return FOC.i18n.locale();
  }

  function toDate(value) {
    return value instanceof Date ? value : new Date(value);
  }

  /**
   * Day, month and year as digits in the given zone. Indonesian is
   * always DD-MM-YYYY; the other languages keep their Intl format.
   */
  function numericDate(value, zone) {
    var opts = { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: zone };
    if (FOC.i18n.current === 'id') {
      var parts = {};
      new Intl.DateTimeFormat('id-ID', opts).formatToParts(toDate(value)).forEach(function (p) {
        parts[p.type] = p.value;
      });
      return parts.day + '-' + parts.month + '-' + parts.year;
    }
    return new Intl.DateTimeFormat(locale(), opts).format(toDate(value));
  }

  /** Date only, e.g. "15.09.2028" in German, "15-09-2028" in Indonesian. */
  function date(value) {
    return numericDate(value, 'UTC');
  }

  /**
   * Date in a given time zone. Used for anything anchored to a real
   * moment (deadlines, history entries), where "which calendar day is
   * it" depends on the reader's zone.
   */
  function dateInZone(value, zone) {
    return numericDate(value, zone);
  }

  /**
   * Weekday and date, joined by hand with one space so that no browser
   * can slip a comma in between (see the module comment).
   */
  function weekdayDate(value, zone) {
    var d = toDate(value);
    var opts = { timeZone: zone || 'UTC' };
    var weekday = new Intl.DateTimeFormat(locale(), Object.assign({ weekday: 'short' }, opts)).format(d);
    return weekday + ' ' + (zone ? dateInZone(d, zone) : date(d));
  }

  /** Time in a zone, 24-hour. Indonesian renders this as "17.00". */
  function timeInZone(value, zone) {
    return new Intl.DateTimeFormat(locale(), {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: zone
    }).format(toDate(value));
  }

  /** Long date for prose, e.g. "4 September 2028". */
  function dateLong(value) {
    return new Intl.DateTimeFormat(locale(), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(toDate(value));
  }

  function number(n) {
    return new Intl.NumberFormat(locale()).format(n);
  }

  /**
   * Money. Two brief-specific corrections on top of Intl:
   *  - Rupiah carries no decimals (NFR04).
   *  - id-ID must print "Rp122.500.000" with no space after "Rp"; some
   *    browsers insert a non-breaking space there.
   */
  function money(amount, currencyCode) {
    var isIdr = currencyCode === 'IDR';
    var text = new Intl.NumberFormat(locale(), {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: isIdr ? 0 : 2,
      maximumFractionDigits: isIdr ? 0 : 2
    }).format(amount);
    //   and   are the non-breaking spaces browsers like to add.
    return text.replace(/^(Rp)[\s  ]+/, '$1');
  }

  function eur(amount) {
    return money(amount, 'EUR');
  }

  function idr(amount) {
    return money(amount, 'IDR');
  }

  /**
   * A moment shown in BOTH time zones (brief spec/06 section 7).
   *
   * The language decides the number formats; the PERSONA decides the
   * order: the label sees Berlin first, the Indonesian personas see
   * Jakarta first. If the two zones fall on different calendar days,
   * each part prints its own date, so nobody misreads a deadline by a
   * day.
   *
   * @param {string|Date} value   the moment, as UTC
   * @param {string} persona      "label" puts Berlin first, anything else Jakarta
   * @param {string} layout       "inline" (default) or "stacked" (two lines, L-01 table)
   */
  function timePair(value, persona, layout) {
    var d = toDate(value);
    var berlinDate = dateInZone(d, ZONE_BERLIN);
    var jakartaDate = dateInZone(d, ZONE_JAKARTA);
    var differentDays = berlinDate !== jakartaDate;

    var berlin = {
      weekdayDate: weekdayDate(d, ZONE_BERLIN),
      time: timeInZone(d, ZONE_BERLIN),
      city: t('time.berlin'),
      zone: null
    };
    var jakarta = {
      weekdayDate: weekdayDate(d, ZONE_JAKARTA),
      time: timeInZone(d, ZONE_JAKARTA),
      city: t('time.jakarta'),
      zone: t('time.wib')
    };

    var first = persona === 'label' ? berlin : jakarta;
    var second = persona === 'label' ? jakarta : berlin;

    function part(p, withDate) {
      var zone = p.zone ? ' ' + p.zone : '';
      var head = withDate ? p.weekdayDate + ', ' : '';
      return head + p.time + zone + ' (' + p.city + ')';
    }

    // The leading part always carries the date; the trailing part only
    // repeats it when the two zones disagree about the day.
    var firstText = part(first, true);
    var secondText = part(second, differentDays);

    if (layout === 'stacked') {
      return firstText + '<br />' + secondText;
    }
    return firstText + ' · ' + secondText;
  }

  /**
   * Builds the UTC moment for a deadline that the user typed as a date
   * and a time. Deadline inputs are ALWAYS read as Jakarta time (WIB,
   * UTC+7), whatever time zone the device is in (brief spec/06 §7), so
   * a German user setting "17:00" sets 17:00 for Dewi, not for herself.
   *
   * @param {string} isoDay  "YYYY-MM-DD"
   * @param {string} hhmm    "HH:MM"
   * @returns {string} ISO string in UTC
   */
  function deadlineFromJakarta(isoDay, hhmm) {
    var parts = (hhmm || '17:00').split(':');
    var hour = parseInt(parts[0], 10) || 0;
    var minute = parseInt(parts[1], 10) || 0;
    var day = isoDay.split('-');
    // Jakarta is UTC+7 all year round - Indonesia has no daylight saving.
    var utcMillis = Date.UTC(
      parseInt(day[0], 10),
      parseInt(day[1], 10) - 1,
      parseInt(day[2], 10),
      hour - 7,
      minute
    );
    return new Date(utcMillis).toISOString();
  }

  /** The "YYYY-MM-DD" of a moment as seen in Jakarta, for date inputs. */
  function isoDayInZone(value, zone) {
    var d = toDate(value);
    var parts = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: zone
    }).format(d);
    return parts; // en-CA gives YYYY-MM-DD
  }

  /** "HH:MM" of a moment as seen in a zone, for time inputs. */
  function isoTimeInZone(value, zone) {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: zone
    }).format(toDate(value));
  }

  /** The zone a persona reads times in. */
  function zoneForPersona(persona) {
    return persona === 'label' ? ZONE_BERLIN : ZONE_JAKARTA;
  }

  /** Date and time in the persona's own zone, for history lines. */
  function stamp(value, persona) {
    var zone = zoneForPersona(persona);
    return weekdayDate(value, zone) + ', ' + timeInZone(value, zone);
  }

  return {
    ZONE_BERLIN: ZONE_BERLIN,
    ZONE_JAKARTA: ZONE_JAKARTA,
    date: date,
    dateInZone: dateInZone,
    dateLong: dateLong,
    weekdayDate: weekdayDate,
    timeInZone: timeInZone,
    number: number,
    money: money,
    eur: eur,
    idr: idr,
    timePair: timePair,
    deadlineFromJakarta: deadlineFromJakarta,
    isoDayInZone: isoDayInZone,
    isoTimeInZone: isoTimeInZone,
    zoneForPersona: zoneForPersona,
    stamp: stamp
  };
})();
