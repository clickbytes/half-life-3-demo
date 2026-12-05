/* clock: bomb pulse chart and source-pool trap */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var Y0 = 1940, Y1 = 2026;
  var yearSel = 1964;

  // exactly schematic(year) of half-life-3 analysis/bomb_profiles.py
  function schematic(y) {
    if (y < 1955) return 1;
    if (y <= 1964) return 1 + 0.9 * (y - 1955) / 9;
    if (y <= 2000) return 1 + 0.9 * Math.exp(-(y - 1964) / 16);
    return 1 + 0.9 * Math.exp(-36 / 16) * Math.exp(-(y - 2000) / 6.5);
  }
  function age(F) { return -8033 * Math.log(F); }

  function bomb() {
    var host = document.getElementById('bomb-chart');
    host.textContent = '';
    if (!window.d3) { host.appendChild(h('p', { class: 'note', text: t('ui.lib_fail') })); return; }
    var W = 760, H = 320, m = { l: 48, r: 16, t: 16, b: 40 };
    var x = d3.scaleLinear([Y0, Y1], [m.l, W - m.r]);
    var y = d3.scaleLinear([0.95, 2.0], [H - m.b, m.t]);
    var svg = d3.select(host).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('class', 'svgchart')
      .attr('role', 'img').attr('aria-label', t('clock.bomb_caption')).attr('tabindex', 0);
    svg.append('g').attr('class', 'axis').attr('transform', 'translate(0,' + (H - m.b) + ')').call(d3.axisBottom(x).tickFormat(d3.format('d')).ticks(9));
    svg.append('g').attr('class', 'axis').attr('transform', 'translate(' + m.l + ',0)').call(d3.axisLeft(y).ticks(6));
    svg.append('text').attr('class', 'axlabel').attr('x', 12).attr('y', 12).text('F¹⁴C');
    svg.append('text').attr('class', 'axlabel').attr('x', W - m.r).attr('y', H - 6).attr('text-anchor', 'end').text(t('ui.year'));
    svg.append('line').attr('class', 'ref').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(1)).attr('y2', y(1));
    var pts = d3.range(Y0, Y1 + 0.01, 0.5);
    svg.append('path').attr('class', 'curve').attr('d', d3.line().x(function (d) { return x(d); }).y(function (d) { return y(schematic(d)); })(pts));
    svg.append('text').attr('class', 'schem').attr('x', x(1978)).attr('y', y(1.95)).text(t('clock.schematic_label'));
    var dot = svg.append('circle').attr('class', 'dot').attr('r', 5);
    var vline = svg.append('line').attr('class', 'ref').attr('y1', m.t).attr('y2', H - m.b);
    function show(yr) {
      yr = Math.max(Y0, Math.min(Y1, Math.round(yr)));
      yearSel = yr;
      dot.attr('cx', x(yr)).attr('cy', y(schematic(yr)));
      vline.attr('x1', x(yr)).attr('x2', x(yr));
      document.getElementById('bomb-readout').textContent = t('ui.year') + ' ' + yr + ': F¹⁴C = ' + HL3.model.fmt(schematic(yr), 2);
    }
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', function (e) { show(x.invert(d3.pointer(e)[0])); })
      .on('pointerdown', function (e) { show(x.invert(d3.pointer(e)[0])); });
    svg.on('keydown', function (e) {
      var d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : e.key === 'PageUp' ? 10 : e.key === 'PageDown' ? -10 : 0;
      if (d) { e.preventDefault(); show(yearSel + d); }
    });
    show(yearSel);
    // text alternative: a table every five years, visually hidden
    var rows = [];
    for (var yr = Y0; yr <= Y1; yr += 5) rows.push(h('tr', {}, h('td', { text: String(yr) }), h('td', { text: HL3.model.fmt(schematic(yr), 2) })));
    host.appendChild(h('table', { class: 'sr-only' }, h('caption', { text: t('clock.bomb_caption') }),
      h('thead', {}, h('tr', {}, h('th', { text: t('ui.year') }), h('th', { text: 'F¹⁴C' }))), h('tbody', {}, rows)));
  }

  function pool() {
    var input = document.getElementById('pool-f');
    var out = document.getElementById('pool-out');
    var res = document.getElementById('pool-result');
    var host = document.getElementById('pool-chart');
    var F = parseFloat(input.value);
    function text() {
      out.textContent = F.toFixed(2);
      if (F < 1) res.innerHTML = HL3.th('clock.pool_result', { F: HL3.model.fmt(F, 2), age: HL3.model.fmt(Math.round(age(F) / 10) * 10) });
      else res.innerHTML = HL3.th('clock.pool_bomb');
      input.setAttribute('aria-valuetext', res.textContent);
    }
    host.textContent = '';
    if (window.d3) {
      var W = 760, H = 220, m = { l: 56, r: 16, t: 12, b: 40 };
      var x = d3.scaleLinear([0.5, 1.2], [m.l, W - m.r]);
      var y = d3.scaleLinear([0, 6000], [H - m.b, m.t]);
      var svg = d3.select(host).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('class', 'svgchart')
        .attr('role', 'img').attr('aria-label', t('clock.pool_title') + ': ' + t('clock.pool_text'));
      svg.append('g').attr('class', 'axis').attr('transform', 'translate(0,' + (H - m.b) + ')').call(d3.axisBottom(x).ticks(7));
      svg.append('g').attr('class', 'axis').attr('transform', 'translate(' + m.l + ',0)').call(d3.axisLeft(y).ticks(5));
      svg.append('text').attr('class', 'axlabel').attr('x', W - m.r).attr('y', H - 6).attr('text-anchor', 'end').text(t('ui.pool_axis'));
      svg.append('text').attr('class', 'axlabel').attr('x', 8).attr('y', 10).text(t('ui.age'));
      var fs = d3.range(0.5, 1.0001, 0.01);
      svg.append('path').attr('class', 'curve').attr('d', d3.line().x(function (d) { return x(d); }).y(function (d) { return y(age(d)); })(fs));
      svg.append('line').attr('class', 'curve dashed').attr('x1', x(1)).attr('x2', x(1.2)).attr('y1', y(0)).attr('y2', y(0));
      var dot = svg.append('circle').attr('class', 'dot').attr('r', 6);
      var upd = function () { dot.attr('cx', x(F)).attr('cy', y(F < 1 ? age(F) : 0)); };
      input.oninput = function () { F = parseFloat(input.value); text(); upd(); };
      upd();
    } else {
      input.oninput = function () { F = parseFloat(input.value); text(); };
    }
    text();
  }

  HL3.clock = { render: function () { bomb(); pool(); }, schematic: schematic };
})();
