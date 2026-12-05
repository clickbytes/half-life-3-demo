/* theme: dark/light switch; data-theme on <html>; stored in localStorage 'hl3-theme' (docs/VIEWS-0.2.md 1.2) */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var KEY = 'hl3-theme';
  var root = document.documentElement;
  var listeners = [];
  var fromQuery = /[?&]theme=(dark|light)\b/.test(location.search);

  function stored() {
    try { var v = localStorage.getItem(KEY); return v === 'dark' || v === 'light' ? v : null; } catch (e) { return null; }
  }
  function system() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  function get() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function mark() {
    var b = document.querySelectorAll('.theme button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', b[i].getAttribute('data-theme-set') === get() ? 'true' : 'false');
  }
  function apply(t, store) {
    root.setAttribute('data-theme', t);
    if (store) { try { localStorage.setItem(KEY, t); } catch (e) { /* private mode */ } }
    mark();
    listeners.forEach(function (f) { try { f(t); } catch (e) { if (window.console) console.error(e); } });
  }
  function set(t) { if (t === 'dark' || t === 'light') apply(t, !fromQuery); }

  function init() {
    var b = document.querySelectorAll('.theme button');
    for (var i = 0; i < b.length; i++) b[i].addEventListener('click', function (e) { set(e.currentTarget.getAttribute('data-theme-set')); });
    mark();
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: light)');
      var f = function () { if (!fromQuery && !stored()) apply(system(), false); };
      if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f);
    }
  }

  HL3.theme = { init: init, get: get, set: set, onChange: function (f) { listeners.push(f); } };
})();
