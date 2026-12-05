/* candidates: filters, 2D grid, class list, class card (modal) */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var M = function () { return HL3.model; };
  var state = { rel: 'all', status: 'all', cell: null, mode: '2d' };
  var $ = function (id) { return document.getElementById(id); };

  function passes(r) {
    return (state.rel === 'all' || r.relation_to_life === state.rel) && (state.status === 'all' || r.c14_status === state.status);
  }
  function visibleRows() { return M().nature.filter(passes); }
  function stKey(id) { return M().statusKey(id); }

  /* ---------- text blocks ---------- */
  function texts() {
    var c = M().counts, v = {};
    Object.keys(c).forEach(function (k) { v[k] = M().fmt(c[k]); });
    $('cand-lead').innerHTML = HL3.th('cand.lead', v);
    $('cand-counts').innerHTML = HL3.th('cand.counts', v);
    var lg = $('cand-legend');
    lg.textContent = '';
    M().STATUSES.forEach(function (s) {
      lg.appendChild(h('li', {}, h('span', { class: 'sw st-' + s.id, 'aria-hidden': 'true' }), t(s.key)));
    });
  }

  function filters() {
    var box = $('cand-filters');
    box.textContent = '';
    function sel(id, label, opts, cur, cb) {
      var s = h('select', { id: id, onchange: function (e) { cb(e.target.value); } },
        opts.map(function (o) { return h('option', { value: o[0], text: o[1], selected: o[0] === cur }); }));
      return h('div', { class: 'field' }, h('label', { for: id, text: label }), s);
    }
    box.appendChild(sel('f-rel', t('ui.filter_rel'),
      [['all', t('ui.all')]].concat(M().RELS.map(function (r) { return [r, t(M().relKey(r))]; })), state.rel,
      function (v) { state.rel = v; changed(); }));
    box.appendChild(sel('f-status', t('ui.filter_status'),
      [['all', t('ui.all')]].concat(M().STATUSES.map(function (s) { return [s.id, t(s.key)]; })), state.status,
      function (v) { state.status = v; changed(); }));
  }

  function toggle() {
    var w = $('cand-toggle-wrap');
    w.textContent = '';
    var ok = HL3.cube && HL3.cube.available();
    $('cand-no3d').hidden = ok;
    $('cand-no3d').textContent = ok ? '' : t('cand.no3d');
    if (!ok) { state.mode = '2d'; return; }
    w.appendChild(h('button', {
      type: 'button', class: 'btn', 'aria-pressed': state.mode === '3d' ? 'true' : 'false', text: t('cand.toggle3d'),
      onclick: function () { state.mode = state.mode === '3d' ? '2d' : '3d'; mode(); toggle(); }
    }));
  }

  function mode() {
    var is3 = state.mode === '3d';
    $('cand-cube').hidden = !is3;
    $('cand-grid').hidden = is3;
    if (is3) HL3.cube.show(); else if (HL3.cube) HL3.cube.hide();
  }

  /* ---------- grid ---------- */
  function cellRows(g, o) { return visibleRows().filter(function (r) { return r._g === g && r.organization === o; }); }

  function grid() {
    var host = $('cand-grid');
    host.textContent = '';
    var head = h('tr', {}, h('td', { class: 'corner' }), M().ORGS.map(function (o) { return h('th', { scope: 'col', text: t(M().orgKey(o)) }); }));
    var rows = M().GROUPS.map(function (g) {
      return h('tr', {}, h('th', { scope: 'row', text: t(g.key) }), M().ORGS.map(function (o) {
        var rs = cellRows(g.id, o), n = rs.length;
        var label = t(g.key) + ', ' + t(M().orgKey(o)) + ': ' + n + (n ? ' (' + M().STATUSES.map(function (s) {
          var k = rs.filter(function (r) { return r.c14_status === s.id; }).length;
          return k ? t(s.key) + ' ' + k : null;
        }).filter(Boolean).join(', ') + ')' : '');
        var bar = h('span', { class: 'bar', 'aria-hidden': 'true' }, n ? M().STATUSES.map(function (s) {
          var k = rs.filter(function (r) { return r.c14_status === s.id; }).length;
          return k ? h('span', { class: 'seg st-' + s.id, style: 'flex:' + k }) : null;
        }) : null);
        var sel = state.cell && state.cell.g === g.id && state.cell.o === o;
        var b = h('button', {
          type: 'button', class: 'cell' + (sel ? ' sel' : '') + (n ? '' : ' empty'), 'aria-label': label, 'aria-pressed': sel ? 'true' : 'false',
          disabled: n ? null : true,
          onclick: function () { state.cell = sel ? null : { g: g.id, o: o }; grid(); list(); if (state.cell) { var c = document.querySelector('#cand-grid .cell.sel'); if (c) c.focus(); } }
        }, bar, h('span', { class: 'n', text: n ? String(n) : '–' }));
        return h('td', {}, b);
      }));
    });
    host.appendChild(h('table', { class: 'grid' }, h('thead', {}, head), h('tbody', {}, rows)));
  }

  function list() {
    var p = $('cand-list');
    p.textContent = '';
    if (!state.cell) { p.hidden = true; return; }
    var g = state.cell.g, o = state.cell.o;
    var rs = cellRows(g, o);
    p.hidden = false;
    p.appendChild(h('h3', { text: t('ui.cell_classes') + ': ' + t(M().groupKey(g)) + ' / ' + t(M().orgKey(o)) }));
    p.appendChild(rs.length ? h('ul', { class: 'classlist' }, rs.map(function (r) {
      return h('li', {}, h('button', { type: 'button', class: 'linkbtn', onclick: function (e) { openCard(r.class_id, e.currentTarget); } },
        h('span', { class: 'sw st-' + r.c14_status, 'aria-hidden': 'true' }), h('b', { text: r.class_id }), ' ' + r.structure));
    })) : h('p', { text: t('ui.no_classes') }));
  }

  function changed() {
    grid(); list();
    if (HL3.cube) HL3.cube.update();
  }

  /* ---------- card ---------- */
  var modal = null, lastFocus = null, current = null;

  function build() {
    var title = h('h3', { id: 'card-title' });
    var body = h('div', { class: 'card-body' });
    var close = h('button', { type: 'button', class: 'btn close', id: 'card-close', onclick: closeCard });
    var box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'card-title' }, h('div', { class: 'modal-head' }, title, close), body);
    modal = h('div', { class: 'backdrop', hidden: true, onmousedown: function (e) { if (e.target === modal) closeCard(); } }, box);
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); closeCard(); }
      else if (e.key === 'Tab') {
        var f = box.querySelectorAll('a[href],button,summary,[tabindex="0"]');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.body.appendChild(modal);
  }

  function row(label, nodes) {
    return [h('dt', { text: label }), h('dd', {}, nodes)];
  }

  function fill() {
    var r = M().byId[current];
    if (!r) return;
    var rel = t(M().relKey(r.relation_to_life));
    $('card-title').textContent = r.class_id + ' ' + r.structure;
    $('card-close').textContent = t('card.close');
    $('card-close').setAttribute('aria-label', t('card.close'));
    var nr = r.n_min && r.n_max ? (r.n_min === r.n_max ? r.n_min : r.n_min + '–' + r.n_max) : (r.n_min || r.n_max || '');
    var doi = M().doiOf(r.key_source_doi);
    var offset = r.offset_code && r.offset_code !== 'not-applicable' && r.offset_code !== 'not-read' ? r.offset_code : null;
    var dl = h('dl', { class: 'kv' },
      row(t('card.components'), (r.components || '') + (nr ? ' (n = ' + nr + ')' : '')),
      row(t('card.organization'), [t(M().orgKey(r.organization)), r.scale ? ' · ' + r.scale : '', r.setting ? ' · ' + r.setting : '']),
      row(t('card.relation'), [h('span', { text: rel }), r.life_limit && r.life_limit !== 'n/a' ? h('div', { class: 'sub', text: t('ui.life_limit') + ': ' + r.life_limit }) : null]),
      row(t('card.unit'), r.unit_whose_carbon_counts || '–'),
      row(t('card.status'), [h('span', { class: 'sw st-' + r.c14_status, 'aria-hidden': 'true' }), t(stKey(r.c14_status)), r.c14_unit_measured ? h('div', { class: 'sub', text: r.c14_unit_measured }) : null]),
      row(t('card.result'), [r.c14_result || '–', r.carbon_code ? h('div', { class: 'sub', text: r.carbon_code }) : null]),
      row(t('card.pool'), [r.source_pool || '–', offset ? h('div', { class: 'sub', text: t('ui.offset') + ': ' + offset }) : null]),
      row(t('card.source'), [doi ? h('a', { href: 'https://doi.org/' + doi, target: '_blank', rel: 'noopener noreferrer', text: 'doi:' + doi }) : (r.key_source_doi || '–'),
        h('div', { class: 'sub', text: [r.source_authors_year, r.reading_level].filter(Boolean).join(' · ') })]),
      row(t('card.next'), [r.next_measurement || '–', h('div', { class: 'sub', text: [r.method, r.cost_indicative].filter(Boolean).join(' · ') })]));
    var body = modal.querySelector('.card-body');
    body.textContent = '';
    body.appendChild(dl);
    if (r.notes) body.appendChild(h('details', {}, h('summary', { text: t('card.notes') }), h('p', { class: 'notes', text: r.notes })));
  }

  function openCard(id, opener) {
    if (!modal) build();
    if (modal.hidden) lastFocus = opener || document.activeElement;
    current = id;
    fill();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    $('card-close').focus();
  }
  function closeCard() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    current = null;
    document.body.classList.remove('modal-open');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  HL3.card = { open: openCard, close: closeCard };
  HL3.candidates = {
    state: state, passes: passes, visibleRows: visibleRows,
    render: function () { texts(); filters(); toggle(); grid(); list(); if (current) fill(); if (HL3.cube && state.mode === '3d') HL3.cube.relabel(); },
    afterCube: function () { toggle(); mode(); }
  };
})();
