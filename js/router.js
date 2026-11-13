/*
 * js/router.js
 *
 * Small hash router. Hash routing (not the History API) is required so
 * the prototype works both from a double-clicked index.html (file://)
 * and once published on GitHub Pages, with no server-side routing either
 * way (spec section 11).
 *
 * A route looks like "#/label/dashboard" or "#/label/style/:id". Views
 * register routes with FOC.router.register, then FOC.router.start()
 * renders whatever route matches the current hash and re-renders on
 * every hashchange.
 */

window.FOC = window.FOC || {};

FOC.router = (function () {
  var routes = [];
  var notFoundHandler = null;
  var guard = null;
  var lastPath = null;

  /**
   * Splits a hash into path segments. A "?key=value" tail is NOT part of
   * the path: screens use it for a tab or a filter (#/label/style/X?tab=rule),
   * and it must not end up inside the last route parameter.
   */
  function toSegments(path) {
    return path
      .split('?')[0]
      .replace(/^#?\/?/, '')
      .replace(/\/$/, '')
      .split('/')
      .filter(Boolean);
  }

  /** The value of one "?key=value" parameter in the current hash. */
  function queryParam(name) {
    var tail = currentHash().split('?')[1];
    if (!tail) {
      return null;
    }
    var found = null;
    tail.split('&').forEach(function (pair) {
      var parts = pair.split('=');
      if (decodeURIComponent(parts[0]) === name) {
        found = decodeURIComponent(parts[1] || '');
      }
    });
    return found;
  }

  function match(routeSegments, actualSegments) {
    if (routeSegments.length !== actualSegments.length) {
      return null;
    }
    var params = {};
    for (var i = 0; i < routeSegments.length; i++) {
      var r = routeSegments[i];
      var a = actualSegments[i];
      if (r.charAt(0) === ':') {
        params[r.slice(1)] = decodeURIComponent(a);
      } else if (r !== a) {
        return null;
      }
    }
    return params;
  }

  function currentHash() {
    return window.location.hash || '#/start';
  }

  /**
   * Renders whatever route matches the current hash. Focus only moves to
   * #app-main for an actual navigation (a real route change), never on
   * the page's initial load or a same-route re-render (e.g. a language
   * switch) - otherwise a keyboard user's very first Tab press would
   * already be past the skip link and header controls, because focus
   * had been stolen to #app-main before they pressed anything.
   */
  function render(moveFocus) {
    // The guard may send the visitor elsewhere first, e.g. to the
    // sign-in page when a screen needs an account.
    var redirect = guard ? guard(currentHash()) : null;
    if (redirect && redirect !== currentHash()) {
      window.location.hash = redirect;
      return;
    }
    var actualSegments = toSegments(currentHash());
    for (var i = 0; i < routes.length; i++) {
      var params = match(routes[i].segments, actualSegments);
      if (params) {
        routes[i].render(params);
        // A new screen starts at the top; a tab or filter change on the
        // same screen (only the "?..." tail differs) keeps its place.
        var path = currentHash().split('?')[0];
        if (moveFocus && path !== lastPath) {
          window.scrollTo(0, 0);
          focusMainForScreenReaders();
        }
        lastPath = currentHash().split('?')[0];
        return;
      }
    }
    if (notFoundHandler) {
      notFoundHandler();
    }
  }

  /** Moves focus to the main region so screen reader users land on new content. */
  function focusMainForScreenReaders() {
    var main = document.getElementById('app-main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  }

  return {
    /** Registers a route pattern and the function that renders it. */
    register: function (path, renderFn) {
      routes.push({ segments: toSegments(path), render: renderFn });
    },

    /** fn(hash) returns a hash to redirect to, or null to carry on. */
    setGuard: function (fn) {
      guard = fn;
    },

    registerNotFound: function (fn) {
      notFoundHandler = fn;
    },

    /** Changes the current route. Pushes a new hash entry. */
    navigate: function (path) {
      if (window.location.hash === path) {
        render(true);
      } else {
        window.location.hash = path;
      }
    },

    getParams: function (path) {
      return toSegments(path);
    },

    queryParam: queryParam,

    /** Re-renders the current route in place, e.g. after a language change. Does not move focus. */
    rerender: function () {
      render(false);
    },

    start: function () {
      window.addEventListener('hashchange', function () {
        render(true);
      });
      render(false);
    }
  };
})();
