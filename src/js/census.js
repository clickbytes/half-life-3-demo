/* census: index of every census row (VIEWS-0.2 section 2.4), filter by spine / reason */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var M = function () { return HL3.model; };
  var $ = function (id) { return document.getElementById(id); };
  var state = { filter: 'all' };

  function passes(r) {
    if (state.filter === 'all') return true;
    var reason = M().outsideReason(r);
    return state.filter === 'spine' ? reason === null : reason === state.filter;
  }
  function rows() {
    return M().census.filter(passes).slice().sort(function (a, b) { return a.class_id < b.class_id ? -1 : a.class_id > b.class_id ? 1 : 0; });
  }

  function render() {
    var host = $('census-all');
    if (!host) return;
    var c = M().counts, f = M().fmt;
    var hadFocus = host.contains(document.activeElement) && document.activeElement.id === 'census-filter';
    host.textContent = '';
    host.appendChild(h('summary', { text: t('census.title', { n_rows: f(c.n_rows) }) }));
    host.appendChild(h('p', { text: t('census.lead', { n_rows: f(c.n_rows), n_nature: f(c.n_nature), n_outside: f(c.n_outside) }) }));
    var opts = [['all', t('census.filter_all')], ['spine', t('census.filter_spine', { n: f(c.n_nature) })]]
      .concat(M().REASONS.map(function (k) {
        return [k, t('census.filter_reason', { label: t('reason.' + k.replace(/-/g, '_')), n: f(M().reasonCounts[k]) })];
      }));
    host.appendChild(h('div', { class: 'field' }, h('label', { for: 'census-filter', text: t('census.filter') }),
      h('select', { id: 'census-filter', onchange: function (e) { state.filter = e.target.value; render(); $('census-filter').focus(); } },
        opts.map(function (o) { return h('option', { value: o[0], text: o[1], selected: o[0] === state.filter }); }))));
    var cols = ['id', 'structure', 'group', 'status', 'place'];
    var body = rows().map(function (r) {
      return h('tr', {},
        h('th', { scope: 'row' }, h('button', { type: 'button', class: 'linkbtn', onclick: function (e) { HL3.card.open(r.class_id, e.currentTarget); } }, h('b', { text: r.class_id }))),
        h('td', { text: r.structure }),
        h('td', { text: t(M().groupKey(r._g)) }),
        h('td', {}, r.c14_status ? [h('span', { class: 'sw st-' + r.c14_status, 'aria-hidden': 'true' }), t(M().statusKey(r.c14_status))] : '–'),
        h('td', { text: r.setting || '–' }));
    });
    host.appendChild(h('div', { class: 'table-scroll', tabindex: '0' }, h('table', { id: 'census-table', class: 'data' },
      h('thead', {}, h('tr', {}, cols.map(function (k) { return h('th', { scope: 'col', text: t('census.cols.' + k) }); }))),
      h('tbody', {}, body))));
    if (hadFocus) $('census-filter').focus();
  }

  HL3.census = { render: render, state: state, rows: rows };
})();
