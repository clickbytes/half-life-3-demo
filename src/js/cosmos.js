/* cosmos: static seeded starfield on canvas#starfield. Drawn on load, resize and theme change; never animated. */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var SEED = 20261205;

  function mulberry32(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function draw() {
    var c = document.getElementById('starfield');
    if (!c || !c.getContext) return;
    var w = window.innerWidth, h = window.innerHeight, dpr = window.devicePixelRatio || 1;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var cs = getComputedStyle(document.documentElement);
    var maxA = parseFloat(cs.getPropertyValue('--star-alpha')) || 0.5;
    ctx.fillStyle = HL3.model.cssVar('--star');
    var rnd = mulberry32(SEED), n = Math.min(350, Math.round(w * h / 9000));
    for (var i = 0; i < n; i++) {
      var x = rnd() * w, y = rnd() * h, r = 0.3 + rnd() * 0.8, a = 0.15 + rnd() * (maxA - 0.15);
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  var timer = null;
  function init() {
    draw();
    window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(draw, 150); });
    if (HL3.theme) HL3.theme.onChange(draw);
  }
  HL3.cosmos = { draw: draw, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
