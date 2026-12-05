/* app: wires everything after DOMContentLoaded */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var VIEWS = ['clock', 'card', 'candidates', 'census', 'where', 'beyond', 'lab', 'footer'];

  function guard(name) {
    try { if (HL3[name] && HL3[name].render) HL3[name].render(); } catch (e) { if (window.console) console.error(name, e); }
  }
  function renderAll() { VIEWS.forEach(guard); }

  function nav() {
    var links = document.querySelectorAll('.nav a');
    if (!window.IntersectionObserver) return;
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        for (var i = 0; i < links.length; i++) {
          if (links[i].getAttribute('href') === '#' + e.target.id) links[i].setAttribute('aria-current', 'true');
          else links[i].removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('main section').forEach(function (s) { io.observe(s); });
  }

  function start() {
    HL3.i18n.init();
    renderAll();
    HL3.i18n.onChange(renderAll);
    nav();
    if (HL3.card) HL3.card.start();
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var f = function () { if (HL3.cube) HL3.cube.refreshColors(); };
      if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
