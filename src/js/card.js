/* card: class card (modal) for every census row, deep link #card=<class_id> */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var M = function () { return HL3.model; };
  var $ = function (id) { return document.getElementById(id); };
  var PREFIX = '#card=';

  var modal = null, lastFocus = null, current = null, live = null;

  function announce(msg) {
    if (!live) {
      live = h('div', { id: 'card-live', class: 'sr-only', role: 'status', 'aria-live': 'polite' });
      document.body.appendChild(live);
    }
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 30);
  }

  function setHash(id) {
    var url = location.pathname + location.search + (id ? PREFIX + encodeURIComponent(id) : '');
    try { history.replaceState(null, '', url); } catch (e) { /* file: or sandboxed */ }
  }
  function hashId() {
    var m = /^#card=(.*)$/.exec(location.hash || '');
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }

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

  function row(label, nodes) { return [h('dt', { text: label }), h('dd', {}, nodes)]; }
  function reasonKey(reason) { return reason.replace(/-/g, '_'); }

  function badge(r) {
    var reason = M().outsideReason(r), n = { n_nature: M().fmt(M().counts.n_nature) };
    if (!reason) {
      return h('p', { class: 'badge-line in-spine' }, h('span', { class: 'badge in', 'data-badge': 'spine' }, h('span', { 'aria-hidden': 'true', text: '● ' }), t('card.in_spine', n)));
    }
    var k = reasonKey(reason), extra = null;
    var text = t('card.reason.' + k, { dup: r.duplicate_of || '', dup_structure: (M().byId[r.duplicate_of] || {}).structure || '' });
    if (reason === 'duplicate' && M().byId[r.duplicate_of]) {
      extra = h('button', { type: 'button', class: 'linkbtn inline', text: r.duplicate_of, onclick: function () { openCard(r.duplicate_of); } });
    }
    return h('div', { class: 'badge-line outside' },
      h('p', {}, h('span', { class: 'badge out', 'data-badge': 'outside', 'data-reason': reason },
        h('span', { 'aria-hidden': 'true', text: '◇ ' }), t('card.badge_outside', n) + ' · ' + t('reason.' + k))),
      h('p', { class: 'sub' }, text + ' ', extra));
  }

  function fill() {
    var r = M().byId[current];
    if (!r) return;
    var rel = r.relation_to_life ? t(M().relKey(r.relation_to_life)) : '–';
    $('card-title').textContent = r.class_id + ' ' + r.structure;
    $('card-close').textContent = t('card.close');
    $('card-close').setAttribute('aria-label', t('card.close'));
    var nr = r.n_min && r.n_max ? (r.n_min === r.n_max ? r.n_min : r.n_min + '–' + r.n_max) : (r.n_min || r.n_max || '');
    var doi = M().doiOf(r.key_source_doi);
    var offset = r.offset_code && r.offset_code !== 'not-applicable' && r.offset_code !== 'not-read' ? r.offset_code : null;
    var dl = h('dl', { class: 'kv' },
      row(t('card.components'), (r.components || '') + (nr ? ' (n = ' + nr + ')' : '')),
      row(t('card.organization'), [r.organization ? t(M().orgKey(r.organization)) : '–', r.scale ? ' · ' + r.scale : '', r.setting ? ' · ' + r.setting : '']),
      row(t('card.relation'), [h('span', { text: rel }), r.life_limit && r.life_limit !== 'n/a' ? h('div', { class: 'sub', text: t('ui.life_limit') + ': ' + r.life_limit }) : null]),
      row(t('card.unit'), r.unit_whose_carbon_counts || '–'),
      row(t('card.status'), [h('span', { class: 'sw st-' + r.c14_status, 'aria-hidden': 'true' }), r.c14_status ? t(M().statusKey(r.c14_status)) : '–', r.c14_unit_measured ? h('div', { class: 'sub', text: r.c14_unit_measured }) : null]),
      row(t('card.result'), [r.c14_result || '–', r.carbon_code ? h('div', { class: 'sub', text: r.carbon_code }) : null]),
      row(t('card.pool'), [r.source_pool || '–', offset ? h('div', { class: 'sub', text: t('ui.offset') + ': ' + offset }) : null]),
      row(t('card.source'), [doi ? h('a', { href: 'https://doi.org/' + doi, target: '_blank', rel: 'noopener noreferrer', text: 'doi:' + doi }) : (r.key_source_doi || '–'),
        h('div', { class: 'sub', text: [r.source_authors_year, r.reading_level].filter(Boolean).join(' · ') })]),
      row(t('card.next'), [r.next_measurement || '–', h('div', { class: 'sub', text: [r.method, r.cost_indicative].filter(Boolean).join(' · ') })]));
    var body = modal.querySelector('.card-body');
    body.textContent = '';
    body.appendChild(badge(r));
    body.appendChild(dl);
    if (r.notes) body.appendChild(h('details', {}, h('summary', { text: t('card.notes') }), h('p', { class: 'notes', text: r.notes })));
    body.appendChild(h('p', {}, h('button', { type: 'button', class: 'btn', id: 'card-permalink', text: t('card.permalink'), onclick: permalink })));
  }

  function permalink() {
    var url = location.href.split('#')[0] + PREFIX + encodeURIComponent(current);
    var done = function () { announce(t('card.copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
  }

  function openCard(id, opener) {
    if (!M().byId[id]) { announce(t('card.unknown', { id: id })); return false; }
    if (!modal) build();
    if (modal.hidden) lastFocus = opener || document.activeElement;
    current = id;
    fill();
    modal.hidden = false;
    document.body.classList.add('modal-open');
    setHash(id);
    $('card-close').focus();
    return true;
  }
  function closeCard() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    current = null;
    document.body.classList.remove('modal-open');
    if (hashId() !== null) setHash(null);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function fromHash() {
    var id = hashId();
    if (id == null) { if (modal && !modal.hidden) closeCard(); return; }
    if (id !== current) openCard(id);
  }

  HL3.card = {
    open: openCard, close: closeCard, fromHash: fromHash,
    current: function () { return current; },
    render: function () { if (current) fill(); },
    start: function () { window.addEventListener('hashchange', fromHash); fromHash(); }
  };
})();
