/* where: world map of sites, ranking table, persons-of-interest table */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var M = function () { return HL3.model; };
  var $ = function (id) { return document.getElementById(id); };
  var WORLD_CDN = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json';
  var world = null, worldState = 'idle', showAll = false, activeSite = null;
  var W = 960, H = 480;

  function loadWorld() {
    if (world || worldState !== 'idle') return;
    worldState = 'loading';
    var p;
    if (window.HL3_WORLD) p = Promise.resolve(window.HL3_WORLD);
    else p = fetch(window.HL3_WORLD_URL || WORLD_CDN).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    p.then(function (w) { world = w; worldState = 'ok'; map(); }, function () { worldState = 'fail'; map(); });
  }

  function map() {
    var host = $('map');
    host.textContent = '';
    var sites = M().sites;
    if (!window.d3) { host.appendChild(h('p', { class: 'note', text: t('ui.lib_fail') })); return; }
    var proj = d3.geoNaturalEarth1().fitSize([W, H], { type: 'Sphere' });
    var path = d3.geoPath(proj);
    var svg = d3.select(host).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('class', 'svgchart worldmap')
      .attr('role', 'img').attr('aria-label', t('where.map_caption'));
    svg.append('path').attr('class', 'sphere').attr('d', path({ type: 'Sphere' }));
    svg.append('path').attr('class', 'graticule').attr('d', path(d3.geoGraticule10()));
    if (world && window.topojson) {
      svg.append('g').selectAll('path').data(topojson.feature(world, world.objects.countries).features).join('path').attr('class', 'country').attr('d', path);
    }
    var tip = $('map-tip');
    var g = svg.append('g');
    sites.forEach(function (s) {
      var p = proj([s.lon, s.lat]);
      if (!p) return;
      var n = g.append('g').attr('transform', 'translate(' + p[0] + ',' + p[1] + ')').attr('class', 'site' + (activeSite === s.id ? ' sel' : ''))
        .attr('tabindex', 0).attr('role', 'button').attr('aria-label', s.name)
        .on('pointerenter', function (e) { tipShow(s, p); })
        .on('pointerleave', function () { tip.hidden = true; })
        .on('focus', function () { tipShow(s, p); })
        .on('blur', function () { tip.hidden = true; })
        .on('click', function () { openSite(s.id); })
        .on('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSite(s.id); } });
      n.append('circle').attr('r', 15).attr('class', 'hit');
      n.append('circle').attr('r', 6).attr('class', 'dotsite');
    });
    function tipShow(s, p) {
      var rect = host.getBoundingClientRect();
      tip.hidden = false;
      tip.textContent = s.name;
      tip.style.left = Math.min(p[0] / W * rect.width + 12, rect.width - 160) + 'px';
      tip.style.top = Math.max(p[1] / H * rect.height - 34, 0) + 'px';
    }
    if (worldState === 'fail') host.appendChild(h('p', { class: 'note', text: t('ui.map_fail') }));
    // text alternative: list of sites
    var ul = $('site-list');
    ul.textContent = '';
    sites.forEach(function (s) {
      ul.appendChild(h('li', {}, h('button', { type: 'button', class: 'chip' + (activeSite === s.id ? ' sel' : ''), text: s.name, onclick: function () { openSite(s.id); } })));
    });
  }

  function openSite(id) {
    activeSite = id;
    var s = M().sites.filter(function (x) { return x.id === id; })[0];
    var p = $('site-panel');
    p.textContent = '';
    if (!s) { p.hidden = true; return; }
    p.hidden = false;
    var sus = M().suspects;
    p.appendChild(h('div', { class: 'panel-head' }, h('h3', { text: s.name }),
      h('button', { type: 'button', class: 'btn', text: t('card.close'), onclick: function () { activeSite = null; p.hidden = true; map(); } })));
    p.appendChild(h('dl', { class: 'kv' },
      [h('dt', { text: t('ui.site_kind') }), h('dd', { text: s.kind || '' }),
        h('dt', { text: t('ui.site_classes') }),
        h('dd', {}, (s.classes || []).length ? s.classes.map(function (c) {
          var r = M().byId[c];
          return h('button', { type: 'button', class: 'linkbtn inline', title: r ? r.structure : c, text: c, onclick: function (e) { HL3.card.open(c, e.currentTarget); } });
        }) : t('ui.none')),
        h('dt', { text: t('ui.site_suspects') }),
        h('dd', {}, (s.suspects || []).length ? s.suspects.map(function (id) {
          var r = sus.filter(function (x) { return x.suspect === id; })[0];
          return h('span', { class: 'suspect' }, h('b', { text: id }), r ? ' ' + r.title.replace(/^S\d+\s*/, '') : '');
        }) : t('ui.none'))]));
    map();
    var sel = document.querySelector('#map .site.sel');
    if (sel && sel.focus) sel.focus({ preventScroll: true });
    p.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function shortText(s, n) {
    if (!s) return '';
    if (s.length <= n) return s;
    return h('details', {}, h('summary', { text: s.slice(0, n).trim() + '…' }), h('p', { text: s }));
  }
  function structBtn(r) {
    return h('button', { type: 'button', class: 'linkbtn', onclick: function (e) { HL3.card.open(r.class_id, e.currentTarget); } }, h('b', { text: r.class_id }), ' ' + r.structure);
  }
  function stat(s) { return h('span', {}, h('span', { class: 'sw st-' + s, 'aria-hidden': 'true' }), t(M().statusKey(s))); }
  function cost(v) { return v ? '£' + M().fmt(Number(v)) : '–'; }

  function ranking() {
    var rows = M().ranking, shown = showAll ? rows : rows.slice(0, 15);
    var host = $('ranking');
    host.textContent = '';
    host.setAttribute('aria-label', t('where.ranking_title'));
    host.appendChild(h('table', { class: 'data' },
      h('thead', {}, h('tr', {}, ['rank', 'structure', 'relation', 'status', 'next', 'method', 'cost'].map(function (c) { return h('th', { scope: 'col', text: t('where.cols.' + c) }); }))),
      h('tbody', {}, shown.map(function (r) {
        var cd = M().byId[r.class_id];
        return h('tr', {}, h('td', { class: 'num', text: r.rank }), h('td', {}, structBtn(r)),
          h('td', { text: t(M().relKey(r.relation_to_life)) }), h('td', {}, stat(r.c14_status)),
          h('td', {}, shortText(r.next_measurement, 110)), h('td', { text: r.method || '' }), h('td', { class: 'num', text: cost(r.cost_indicative_gbp) }));
      }))));
    var b = $('rank-more');
    b.hidden = rows.length <= 15;
    b.textContent = showAll ? t('ui.show_top') : t('ui.show_all') + ' (' + M().fmt(rows.length) + ')';
    b.onclick = function () { showAll = !showAll; ranking(); };
  }

  function poi() {
    var host = $('poi');
    host.textContent = '';
    host.setAttribute('aria-label', t('where.poi_title'));
    host.appendChild(h('table', { class: 'data' },
      h('thead', {}, h('tr', {}, [t('where.cols.rank'), t('where.cols.structure'), t('ui.life_limit'), t('where.cols.status'), t('where.cols.next'), t('where.cols.cost')].map(function (c) { return h('th', { scope: 'col', text: c }); }))),
      h('tbody', {}, M().poi.map(function (r) {
        return h('tr', {}, h('td', { class: 'num', text: r.rank }), h('td', {}, structBtn(r)), h('td', {}, shortText(r.life_limit, 140)),
          h('td', {}, stat(r.c14_status)), h('td', {}, shortText(r.next_measurement, 110)), h('td', { class: 'num', text: cost(r.cost_indicative_gbp) }));
      }))));
  }

  HL3.where = {
    render: function () { map(); ranking(); poi(); if (activeSite) openSite(activeSite); loadWorld(); }
  };
})();
