/*
 * js/state.js
 *
 * All demo state in one object, persisted to localStorage. There is no
 * backend, so this is how one person in one browser can play the whole
 * chain of roles: the label requests evidence, the producer uploads it,
 * the owner approves it, and every role sees the same data.
 *
 * Storage is wrapped in try/catch. Some browsers throw in private mode
 * or when storage is full or switched off; if that happens the state
 * just lives in memory for the session rather than raising an error.
 *
 * The demo clock (brief spec/02 section 2)
 * ----------------------------------------
 * The app NEVER uses the real date for content. Each start point has a
 * fixed "demo today", and every action has a scripted time. The time
 * actually stored is the LATER of the scripted time and "previous event
 * + 2 minutes", so the history always reads in the order things really
 * happened during the session, even when a demonstrator clicks through
 * four scripted days in two minutes.
 */

window.FOC = window.FOC || {};

FOC.state = (function () {
  var listeners = [];
  var usingMemoryFallback = false;

  /**
   * Scripted event times in UTC (brief spec/02 section 13). H1-H16 are
   * the steps of the demo story; HX covers the repeatable actions
   * (approval switch, withdraw, export of own records), which simply
   * take the current event time.
   */
  var SCRIPTED_TIMES = {
    H1: '2028-09-04T08:12:00Z',
    H2: '2028-09-04T08:14:00Z',
    H3: '2028-09-04T08:20:00Z',
    H4: '2028-09-04T08:25:00Z',
    H5: '2028-09-12T07:05:00Z',
    H6: '2028-09-12T07:20:00Z',
    H7: '2028-09-12T07:31:00Z',
    H8: '2028-09-12T07:40:00Z',
    H9: '2028-09-13T01:10:00Z',
    H10: '2028-09-13T02:02:00Z',
    H11: '2028-09-13T03:15:00Z',
    H12: '2028-11-03T01:00:00Z',
    H13: '2028-11-03T02:00:00Z',
    H14: '2028-11-03T02:20:00Z',
    H15: '2028-11-06T10:30:00Z',
    H16: '2028-12-04T09:00:00Z'
  };

  /** "Demo today" per start point (brief spec/07 section 3). */
  var PRESET_DATES = {
    A: '2028-09-04T07:00:00Z',
    B: '2028-09-04T07:00:00Z',
    C: '2028-09-13T01:00:00Z',
    D: '2028-11-03T01:00:00Z',
    E: '2028-11-03T03:00:00Z',
    F: '2028-11-06T10:00:00Z'
  };

  function freshDemo(preset) {
    return {
      preset: preset || 'A',
      demoNow: PRESET_DATES[preset || 'A'],
      approvalSetting: { contohgarmen: true, contohrajut: false },
      style: null,
      items: FOC.mockData.freshItems(),
      millRequest: null,
      shipment: null,
      history: [],
      posts: [],
      // Forum threads written in this session, "helpful" marks, quiz answers.
      threads: [],
      helpful: {},
      quiz: {},
      draft: null
    };
  }

  function defaultState(preset) {
    return {
      version: FOC.config.stateVersion,
      specVersion: FOC.config.specVersion,
      lang: 'en',
      // Which of the two company accounts is signed in:
      // 'label' (German importer), 'producer' (Indonesian exporter) or null.
      persona: null,
      // Which person of that company: 'anna', 'dewi' or 'budi' (the owner).
      user: null,
      demo: freshDemo(preset)
    };
  }

  function readStorage() {
    try {
      var raw = window.localStorage.getItem(FOC.config.stateStorageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  /**
   * Two stores, on purpose:
   *  - localStorage holds the demo data. Every window of the browser
   *    shares it, so an importer window and an exporter window side by
   *    side show the same process.
   *  - sessionStorage holds who is signed in and the language. It
   *    belongs to ONE window, so each window can be a different person.
   */
  var SESSION_KEY = FOC.config.stateStorageKey + '-session';
  var SESSION_FIELDS = ['persona', 'user', 'lang', 'demoBar'];

  function writeStorage(data) {
    try {
      window.localStorage.setItem(
        FOC.config.stateStorageKey,
        JSON.stringify({ version: data.version, specVersion: data.specVersion, demo: data.demo })
      );
    } catch (err) {
      return false;
    }
    try {
      var session = {};
      SESSION_FIELDS.forEach(function (k) {
        session[k] = data[k];
      });
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (err2) {
      // No session storage: the sign-in simply does not survive a reload.
    }
    return true;
  }

  function readSession() {
    try {
      var raw = window.sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  var current = readStorage();

  if (!current || current.version !== FOC.config.stateVersion) {
    current = defaultState('A');
  } else {
    var session = readSession();
    current.lang = session.lang || 'en';
    current.persona = session.persona || null;
    current.user = session.user || null;
    current.demoBar = !!session.demoBar;
  }
  if (!writeStorage(current)) {
    usingMemoryFallback = true;
  }

  /**
   * Another window changed the demo data: take its version over. The
   * sign-in and language of THIS window stay as they are.
   */
  function syncFromOtherWindow() {
    var stored = readStorage();
    if (!stored || stored.version !== FOC.config.stateVersion || !stored.demo) {
      return false;
    }
    current.demo = stored.demo;
    return true;
  }

  function persist() {
    if (usingMemoryFallback || !writeStorage(current)) {
      usingMemoryFallback = true;
    }
  }

  function notify() {
    listeners.forEach(function (fn) {
      fn(current);
    });
  }

  function lookup(path) {
    if (!path) {
      return current;
    }
    var node = current;
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i++) {
      if (node == null) {
        return undefined;
      }
      node = node[parts[i]];
    }
    return node;
  }

  function assign(path, value) {
    var parts = path.split('.');
    var node = current;
    for (var i = 0; i < parts.length - 1; i++) {
      if (typeof node[parts[i]] !== 'object' || node[parts[i]] === null) {
        node[parts[i]] = {};
      }
      node = node[parts[i]];
    }
    node[parts[parts.length - 1]] = value;
  }

  // ------------------------------------------------------- the demo clock

  /**
   * The time to store for an event: the scripted time, unless an
   * earlier event in this session already happened later, in which case
   * two minutes after that one.
   */
  function eventTime(historyId) {
    var scripted = SCRIPTED_TIMES[historyId];
    var hist = current.demo.history;
    var last = hist.length ? hist[hist.length - 1].at : null;

    var scriptedMs = scripted ? Date.parse(scripted) : 0;
    var lastMs = last ? Date.parse(last) + 2 * 60 * 1000 : 0;
    var nowMs = Date.parse(current.demo.demoNow);

    var chosen = Math.max(scriptedMs, lastMs, historyId ? 0 : nowMs);
    return new Date(chosen).toISOString();
  }

  /** "Demo today" = the later of the preset date and the newest event. */
  function refreshDemoNow() {
    var hist = current.demo.history;
    if (!hist.length) {
      return;
    }
    var newest = hist[hist.length - 1].at;
    if (Date.parse(newest) > Date.parse(current.demo.demoNow)) {
      current.demo.demoNow = newest;
    }
  }

  /**
   * Adds a history entry. The entry stores the template id and its
   * values, never a finished sentence, so the same entry reads in
   * whatever language the viewer has chosen.
   */
  function addHistory(templateId, actorKey, params) {
    var at = eventTime(templateId);
    current.demo.history.push({
      id: templateId,
      at: at,
      actor: actorKey || null,
      params: params || {}
    });
    refreshDemoNow();
    return at;
  }

  return {
    SCRIPTED_TIMES: SCRIPTED_TIMES,
    PRESET_DATES: PRESET_DATES,

    get: lookup,

    set: function (path, value) {
      assign(path, value);
      persist();
      notify();
    },

    /** Several writes, one persist, one notify - avoids half-rendered screens. */
    update: function (changes) {
      Object.keys(changes).forEach(function (path) {
        assign(path, changes[path]);
      });
      persist();
      notify();
    },

    /** Direct access for actions that restructure the demo slice. */
    demo: function () {
      return current.demo;
    },

    addHistory: addHistory,
    eventTime: eventTime,
    refreshDemoNow: refreshDemoNow,

    /** Saves and notifies after an action has changed the demo slice. */
    commit: function () {
      persist();
      notify();
    },

    /** The demo's own "today", never the real date. */
    now: function () {
      return current.demo.demoNow;
    },

    replace: function (newState) {
      current = newState;
      current.version = FOC.config.stateVersion;
      persist();
      notify();
    },

    /** Applies a start point: resets all demo data, keeps language and sign-in. */
    applyPreset: function (letter) {
      var keep = { lang: current.lang, persona: current.persona, user: current.user, demoBar: current.demoBar };
      current = defaultState(letter);
      current.demoBar = keep.demoBar;
      current.lang = keep.lang;
      current.persona = keep.persona;
      current.user = keep.user;
      FOC.presets.build(letter);
      persist();
      notify();
    },

    reset: function () {
      this.applyPreset('A');
    },

    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (l) {
          return l !== fn;
        });
      };
    },

    syncFromOtherWindow: syncFromOtherWindow,

    isUsingMemoryFallback: function () {
      return usingMemoryFallback;
    },

    freshDemo: freshDemo
  };
})();
