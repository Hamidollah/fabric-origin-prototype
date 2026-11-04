/*
 * js/state.js
 *
 * All demo state lives in one object and is persisted to localStorage so
 * that, in a single browser, every role shares the same data (spec
 * section 5: there is no backend, so this is how one person can play
 * through the whole chain of roles).
 *
 * Storage is wrapped in try/catch: some browsers throw in private mode or
 * when storage is full or disabled. If localStorage is unavailable, state
 * just lives in memory for the session instead of raising an error.
 */

window.FOC = window.FOC || {};

FOC.state = (function () {
  var memoryFallback = null;
  var listeners = [];

  function defaultState() {
    return {
      version: FOC.config.stateVersion,
      language: detectBrowserLanguage(),
      currentRole: null,
      moderatorPanelOpen: false,
      // "Owner approves before sharing" (spec P7): on for the producer,
      // off for the mill, each editable on that company's own profile.
      companyProfiles: {
        producer: { ownerApprovalRequired: true },
        mill: { ownerApprovalRequired: false }
      },
      // Populated by data/mock-data.js on first load (see FOC.mockData.seed).
      styles: [],
      posts: [],
      history: []
    };
  }

  function detectBrowserLanguage() {
    var navLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return FOC.i18n.supported.indexOf(navLang) !== -1 ? navLang : 'en';
  }

  function readStorage() {
    try {
      var raw = window.localStorage.getItem(FOC.config.stateStorageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function writeStorage(data) {
    try {
      window.localStorage.setItem(FOC.config.stateStorageKey, JSON.stringify(data));
      return true;
    } catch (err) {
      return false;
    }
  }

  var current = readStorage();
  var usingMemoryFallback = false;

  if (!current || current.version !== FOC.config.stateVersion) {
    current = defaultState();
    if (!writeStorage(current)) {
      usingMemoryFallback = true;
      memoryFallback = current;
    }
  }

  function persist() {
    if (usingMemoryFallback || !writeStorage(current)) {
      usingMemoryFallback = true;
      memoryFallback = current;
    }
  }

  function notify() {
    listeners.forEach(function (fn) {
      fn(current);
    });
  }

  return {
    /** Returns the whole state object, or the value at a dot path if given. */
    get: function (path) {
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
    },

    /** Sets a top-level or dot-path value, persists it, and notifies listeners. */
    set: function (path, value) {
      var parts = path.split('.');
      var node = current;
      for (var i = 0; i < parts.length - 1; i++) {
        if (typeof node[parts[i]] !== 'object' || node[parts[i]] === null) {
          node[parts[i]] = {};
        }
        node = node[parts[i]];
      }
      node[parts[parts.length - 1]] = value;
      persist();
      notify();
    },

    /** Replaces the entire state object (used by task presets and reset). */
    replace: function (newState) {
      current = newState;
      current.version = FOC.config.stateVersion;
      persist();
      notify();
    },

    /** Subscribes to any state change. Returns an unsubscribe function. */
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (l) {
          return l !== fn;
        });
      };
    },

    /** True if localStorage is not available and state only lives in memory. */
    isUsingMemoryFallback: function () {
      return usingMemoryFallback;
    },

    resetToDefault: function () {
      this.replace(defaultState());
    }
  };
})();
