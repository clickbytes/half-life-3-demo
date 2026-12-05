/* windows: which clock reads which span of time (data/clocks.csv, VIEWS-0.2 section 4) */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var $ = function (id) { return document.getElementById(id); };

  // chapter 1 texts quote the radiocarbon half-lives; their numbers come from the 14C row of data/clocks.csv
  function c14Row() {
    var T = (window.HL3_DATA && window.HL3_DATA.tables && window.HL3_DATA.tables.clocks) || [];
    for (var i = 0; i < T.length; i++) if (T[i].method_id === 'c14') return T[i];
    return null;
  }
  function c14Var(k) {
    return function () {
      var r = c14Row(); if (!r) return null;
      var c = c14Values(r);
      if (k === 'tau_convention') return hlText({ value: Math.round(c.convention.value / Math.LN2), unc: '', unit: c.convention.unit });
      return c[k] ? hlText(c[k]) : null;
    };
  }
  if (HL3.i18n && HL3.i18n.vars) HL3.i18n.vars({ hl_shown: c14Var('shown'), hl_evaluation: c14Var('evaluation'), hl_convention: c14Var('convention'), tau_convention: c14Var('tau_convention') });

  var DMIN = 1 / 365.25, DMAX = 4.6e9;       // one day to the age of the Earth, in years
  var REF_YEAR = 2026;                       // calendar years are turned into ages against this year
  var BOMB_FROM = 1952;                      // start of the bomb-pulse window (137Cs row, Holmes 1998)
  var ROW = 28, ML_WIDE = 200, ML_NARROW = 104, MR = 28, MT = 40, MB = 34;
  var UNITS = { d: 1 / 365.25, y: 1, yr: 1, ky: 1e3, ka: 1e3, my: 1e6, ma: 1e6, gy: 1e9, ga: 1e9 };
  var WORDS = {
    days: DMIN, decades: 10, 'several hundred': 300, 'several million': 3e6,
    'several hundred thousand': 3e5, 'millions of years': 1e6, present: 0, 'age of the solar system': 4.567e9
  };
  var shown = null, pinned = null, rows = [], lastW = 0;

  function rowsOf() {
    var d = window.HL3_DATA;
    return (d && d.tables && d.tables.clocks) || [];
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function trans(key, fallback) { var s = HL3.th(key); return s === key ? fallback : s; }
  function numFmt(n, sig) {
    try { return new Intl.NumberFormat(HL3.i18n.lang(), sig ? { maximumSignificantDigits: sig } : { maximumFractionDigits: 3 }).format(n); }
    catch (e) { return String(n); }
  }
  function fmtAge(y) {
    if (HL3.model && HL3.model.fmtAge) return HL3.model.fmtAge(y);
    if (y < 1) return numFmt(Math.round(y * 365.25), 3) + ' ' + t('unit.d');
    if (y < 1e3) return numFmt(y, 3) + ' ' + t('unit.yr.' + new Intl.PluralRules(HL3.i18n.lang()).select(Math.round(y)));
    if (y < 1e6) return numFmt(y / 1e3, 3) + ' ' + t('unit.kyr');
    if (y < 1e9) return numFmt(y / 1e6, 3) + ' ' + t('unit.myr');
    return numFmt(y / 1e9, 3) + ' ' + t('unit.gyr');
  }
  function unitYears(u) { var k = String(u || '').trim().toLowerCase(); return UNITS.hasOwnProperty(k) ? UNITS[k] : null; }

  // One end of a window, in years of age: a number, a known word, or null (blank / not understood).
  function endAge(raw, unit, calendar) {
    var s = String(raw == null ? '' : raw).trim().toLowerCase();
    if (!s) return null;
    if (calendar) {
      if (s === 'present') return 0;
      if (/^\d{4}$/.test(s)) return REF_YEAR - +s;
      if (s === 'mid-20th century') return REF_YEAR - 1950;
      return null;
    }
    if (/^[\d.]+$/.test(s)) { var f = unitYears(unit); return f == null ? null : +s * f; }
    return WORDS.hasOwnProperty(s) ? WORDS[s] : null;
  }

  function parseWindow(r) {
    var unit = String(r.window_unit || '').trim(), u = unit.toLowerCase();
    var calendar = /calendar/.test(u), qual = /qualitative/.test(u);
    var parts = u.split(/\s+to\s+/);
    var fromRaw = String(r.window_from || '').trim(), toRaw = String(r.window_to || '').trim();
    var a = qual ? null : endAge(fromRaw, parts[0], calendar);
    var b = qual ? null : endAge(toRaw, parts[parts.length - 1], calendar);
    function lab(raw, age, un, cal) {
      if (cal) return raw === 'present' ? t('windows.to_present') : raw;
      if (/^[\d.]+$/.test(raw)) return fmtAge(age);
      return raw;
    }
    var w = { calendar: calendar, qualitative: qual };
    if (qual) {
      w.kind = 'qual'; w.label = fromRaw + ' – ' + toRaw;
    } else if (a != null && b != null) {
      w.kind = 'bar'; w.lo = Math.min(a, b); w.hi = Math.max(a, b);
      var la = lab(fromRaw, a, parts[0], calendar), lb = lab(toRaw, b, parts[parts.length - 1], calendar);
      w.label = la + ' – ' + lb;
    } else if (a != null || b != null) {
      w.kind = 'end'; w.hi = a != null ? a : b;       // only one end is read: no bar is drawn
      w.label = t('windows.one_end', { to: fmtAge(w.hi) });
    } else {
      w.kind = 'none'; w.label = t('windows.no_window');
    }
    return w;
  }

  function typeOf(r) {
    if (r.method === '14C') return 'c14';
    if (/marker/i.test(r.method)) return 'marker';
    if (/racemization|OSL|noble-gas/i.test(r.method)) return 'other';
    return 'decay';
  }

  function halfLives(r) {
    var vals = String(r.half_life || '').split(';'), unc = String(r.half_life_uncertainty || '').split(';');
    var f = unitYears(r.half_life_unit), out = [];
    vals.forEach(function (v, i) {
      v = v.trim();
      if (!v || f == null || isNaN(+v)) return;
      out.push({ value: +v, unc: unc[i] ? unc[i].trim() : '', unit: String(r.half_life_unit).trim(), years: +v * f });
    });
    return out;
  }
  function unitText(u, v) {
    if (u !== 'y' && u !== 'yr') return u;
    var form = 'other';
    try { form = new Intl.PluralRules(HL3.i18n.lang()).select(Math.round(v)); } catch (e) { /* default form */ }
    return t('unit.yr.' + form);
  }
  function hlText(x) { return numFmt(x.value) + (x.unc ? ' ± ' + numFmt(+x.unc) : '') + ' ' + unitText(x.unit, x.value); }

  // Radiocarbon: three published values. Shown 5,730; evaluation from the row; convention from the notes.
  function c14Values(r) {
    var n = String(r.notes || '');
    var shownV = /page uses (\d+)/.exec(n), conv = /Libby (\d+)/.exec(n);
    var ev = halfLives(r)[0];
    return {
      shown: { value: shownV ? +shownV[1] : 5730, unc: '', unit: 'y' },
      evaluation: ev ? { value: ev.value, unc: ev.unc, unit: ev.unit } : null,
      convention: { value: conv ? +conv[1] : 5568, unc: '', unit: 'y' }
    };
  }
  function hlList(rw) {
    if (rw.type === 'c14') {
      var c = rw.c14;
      return [['shown', c.shown], ['evaluation', c.evaluation], ['convention', c.convention]].filter(function (p) { return p[1]; })
        .map(function (p) { return t('clocks.role.' + p[0]) + ': ' + hlText(p[1]); });
    }
    return rw.hl.length ? [rw.hl.map(hlText).join(' / ')] : [t('clocks.no_half_life')];
  }
  function hlShort(rw) {
    if (rw.type === 'c14') return hlText(rw.c14.shown);
    return rw.hl.length ? rw.hl.map(hlText).join(' / ') : t('clocks.no_half_life');
  }

  function build() {
    rows = rowsOf().map(function (r) {
      var id = r.method_id || slug(r.method), w = parseWindow(r), type = typeOf(r);
      return {
        r: r, id: id, type: type, w: w, hl: halfLives(r), c14: type === 'c14' ? c14Values(r) : null,
        name: trans('clocks.method.' + id, r.method),
        material: trans('clocks.material.' + id, r.material || ''),
        cannot: trans('clocks.cannot.' + id, r.cannot_see || '')
      };
    });
    rows.sort(function (a, b) { return mid(a) - mid(b); });
  }
  function mid(rw) {
    var w = rw.w;
    if (w.kind === 'bar') return Math.sqrt(Math.max(w.lo, DMIN) * w.hi);
    if (w.kind === 'end') return w.hi;
    return Math.sqrt(DMIN * DMAX);
  }

  function dois(s) {
    var m = String(s || '').match(/10\.\d{4,9}\/[^\s,;)"]+/g) || [], seen = {};
    return m.map(function (d) { return d.replace(/[.:]+$/, ''); }).filter(function (d) { return seen[d] ? false : (seen[d] = true); });
  }
  function doiLinks(s) {
    var out = [];
    dois(s).forEach(function (d, i) {
      if (i) out.push(', ');
      out.push(h('a', { href: 'https://doi.org/' + d, target: '_blank', rel: 'noopener noreferrer', text: 'doi:' + d }));
    });
    return out;
  }
  function kindOf(rw) { return t('clocks.kind.' + (rw.type === 'c14' ? 'decay' : rw.type)); }
  function level(rw) { return t('level.' + rw.r.reading_level); }

  function aria(rw) {
    return rw.name + ': ' + rw.w.label + '; ' + t('windows.d.half_life') + ' ' + hlList(rw).join('; ') + '; ' +
      t('windows.d.material') + ' ' + rw.material + '; ' + t('windows.d.cannot') + ' ' + (rw.cannot || t('windows.not_stated'));
  }

  function panel() {
    var host = $('windows-panel');
    if (!host) return;
    host.textContent = '';
    var rw = shown != null ? rows[shown] : (pinned != null ? rows[pinned] : null);
    if (!rw) { host.appendChild(h('p', { class: 'note', text: t('windows.hint') })); return; }
    function item(k, content) { return [h('dt', { text: t('windows.d.' + k) }), h('dd', {}, content)]; }
    host.appendChild(h('h3', { text: rw.name }));
    host.appendChild(h('dl', { class: 'wdetails' },
      item('kind', kindOf(rw)), item('window', rw.w.label),
      item('half_life', hlList(rw).map(function (s) { return h('div', { text: s }); })),
      item('material', rw.material), item('cannot', rw.cannot || t('windows.not_stated')),
      item('lenses', t('windows.no_lens_links')),
      item('source', doiLinks(rw.r.source)), item('level', level(rw))));
  }

  function select(i, pin) {
    shown = i;
    if (pin) pinned = (pinned === i) ? null : i;
    paintRows();
    panel();
  }
  function paintRows() {
    var svg = document.querySelector('#windows-chart svg');
    if (!svg) return;
    var gs = svg.querySelectorAll('.wrow');
    for (var i = 0; i < gs.length; i++) {
      gs[i].classList.toggle('sel', i === shown || i === pinned);
    }
  }

  function chart() {
    var host = $('windows-chart');
    host.textContent = '';
    if (!window.d3) { host.appendChild(h('p', { class: 'note', text: t('ui.lib_fail') })); return; }
    var W = Math.max(320, Math.round(host.clientWidth || 960));
    lastW = W;
    var narrow = W < 640, ML = narrow ? ML_NARROW : ML_WIDE;
    var H = MT + rows.length * ROW + MB + 12, bottom = MT + rows.length * ROW;
    var x = d3.scaleLog().domain([DMIN, DMAX]).range([ML, W - MR]);
    var svg = d3.select(host).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('class', 'svgchart wchart')
      .attr('role', 'group').attr('aria-label', t('windows.caption'));
    var defs = svg.append('defs');
    var pat = defs.append('pattern').attr('id', 'w-hatch').attr('width', 6).attr('height', 6).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)');
    pat.append('line').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 6).attr('class', 'whatch');

    // bomb-pulse band: from the present back to the start of the bomb pulse
    var xb = x(REF_YEAR - BOMB_FROM);
    svg.append('rect').attr('class', 'wbomb').attr('x', ML).attr('y', MT - 6).attr('width', Math.max(2, xb - ML)).attr('height', bottom - MT + 6);
    svg.append('text').attr('class', 'wbomb-label').attr('x', xb + 4).attr('y', MT - 10).text(t('windows.bomb_band'));

    // axis
    var ticks = [DMIN, 1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, DMAX];
    ticks.forEach(function (v, i) {
      var px = x(v), skip = (i === ticks.length - 2 && narrow);
      svg.append('line').attr('class', 'wgrid').attr('x1', px).attr('x2', px).attr('y1', MT - 4).attr('y2', bottom);
      if (!skip && !(narrow && (v === 10 || v === 1e4 || v === 1e8))) {
        svg.append('text').attr('class', 'wtick').attr('x', px).attr('y', bottom + (i === ticks.length - 1 ? 31 : 18)).attr('text-anchor', i === 0 ? 'start' : (i === ticks.length - 1 ? 'end' : 'middle')).text(fmtAge(v));
      }
    });

    // radiocarbon older end: where radiocarbon goes blind
    rows.forEach(function (rw) {
      if (rw.type === 'c14' && rw.w.kind === 'end') {
        var px = x(Math.min(rw.w.hi, DMAX));
        svg.append('line').attr('class', 'wc14end').attr('x1', px).attr('x2', px).attr('y1', MT - 4).attr('y2', bottom);
      }
    });

    rows.forEach(function (rw, i) {
      var y = MT + i * ROW, w = rw.w, cy = y + ROW / 2;
      var g = svg.append('g').attr('class', 'wrow wtype-' + rw.type).attr('tabindex', i === 0 ? 0 : -1).attr('role', 'img')
        .attr('aria-label', aria(rw)).attr('data-i', i)
        .on('pointerenter', function () { select(i, false); })
        .on('pointerleave', function () { if (document.activeElement !== this) select(null, false); })
        .on('focus', function () { rovingTo(this); select(i, false); })
        .on('blur', function () { select(null, false); })
        .on('click', function () { select(i, true); })
        .on('keydown', function (e) { key(e, i); });
      g.append('rect').attr('class', 'rowbg').attr('x', 2).attr('y', y).attr('width', W - 4).attr('height', ROW).attr('rx', 4);
      g.append('text').attr('class', 'wname' + (rw.type === 'c14' ? ' strong' : '')).attr('x', ML - 8).attr('y', cy + 4).attr('text-anchor', 'end')
        .text(narrow ? rw.name.split(' (')[0] : rw.name);
      var x0, x1;
      if (w.kind === 'bar' || w.kind === 'qual') {
        x0 = w.kind === 'qual' ? ML : (w.lo <= 0 || w.lo <= DMIN ? ML : x(w.lo));
        x1 = w.kind === 'qual' ? x(DMAX) : x(Math.min(w.hi, DMAX));
        if (x1 - x0 < 3) { x1 = x0 + 3; }
        g.append('rect').attr('class', 'wbar wbar-' + (w.kind === 'qual' ? 'qual' : rw.type)).attr('x', x0).attr('y', cy - 7).attr('width', x1 - x0).attr('height', 14).attr('rx', 2);
        if (w.kind === 'bar' && w.hi > DMAX) g.append('path').attr('class', 'wcap').attr('d', 'M' + x1 + ',' + (cy - 7) + 'L' + (x1 + 7) + ',' + cy + 'L' + x1 + ',' + (cy + 7) + 'Z');
        if (w.kind === 'bar' && w.lo > 0 && w.lo < DMIN) g.append('path').attr('class', 'wcap').attr('d', 'M' + x0 + ',' + (cy - 7) + 'L' + (x0 - 7) + ',' + cy + 'L' + x0 + ',' + (cy + 7) + 'Z');
      } else if (w.kind === 'end') {
        x1 = x(Math.min(w.hi, DMAX)); x0 = x1;
        g.append('path').attr('class', 'wend wbar-' + rw.type).attr('d', 'M' + x1 + ',' + (cy - 8) + 'L' + x1 + ',' + (cy + 8) + 'M' + x1 + ',' + cy + 'L' + (x1 - 12) + ',' + cy);
      }
      // half-life ticks
      (rw.type === 'c14' ? [{ years: rw.c14.shown.value }] : rw.hl).forEach(function (q) {
        if (q.years >= DMIN && q.years <= DMAX) g.append('path').attr('class', 'whl').attr('d', 'M' + x(q.years) + ',' + (cy - 11) + 'L' + x(q.years) + ',' + (cy + 11));
      });
      // short window label beside the bar (side with room; over the bar when neither side fits)
      var tw = w.label.length * 6.4, lx, anchor = 'start', cls = 'wlab';
      if (x1 == null) { lx = ML + 8; }
      else if (x1 + 8 + tw <= W - 4) { lx = x1 + 8; }
      else if (x0 - 8 - tw >= ML) { lx = x0 - 8; anchor = 'end'; }
      else { lx = (x0 + x1) / 2; anchor = 'middle'; cls += ' wlab-over'; }
      g.append('text').attr('class', cls).attr('x', lx).attr('y', cy + 4).attr('text-anchor', anchor).text(w.label);
    });
    paintRows();
  }

  function rovingTo(el) {
    var gs = el.parentNode.querySelectorAll('.wrow');
    for (var i = 0; i < gs.length; i++) gs[i].setAttribute('tabindex', gs[i] === el ? '0' : '-1');
  }
  function focusRow(i) {
    var g = document.querySelector('#windows-chart .wrow[data-i="' + i + '"]');
    if (g) g.focus();
  }
  function key(e, i) {
    if (e.key === 'ArrowDown' && i < rows.length - 1) { e.preventDefault(); focusRow(i + 1); }
    else if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); focusRow(i - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i, true); }
    else if (e.key === 'Escape') { pinned = null; select(shown, false); }
  }

  function legend() {
    var host = $('windows-legend');
    host.textContent = '';
    function sw(cls, label) {
      var s = h('li');
      s.innerHTML = '<svg class="wsw" width="28" height="14" aria-hidden="true">' + cls + '</svg>';
      s.appendChild(h('span', { text: label }));
      return s;
    }
    host.appendChild(sw('<rect class="wbar wbar-decay" x="1" y="2" width="26" height="10"/>', t('clocks.kind.decay')));
    host.appendChild(sw('<rect class="wbar wbar-marker" x="1" y="2" width="26" height="10"/>', t('clocks.kind.marker')));
    host.appendChild(sw('<rect class="wbar wbar-other" x="1" y="2" width="26" height="10"/>', t('clocks.kind.other')));
    host.appendChild(sw('<rect class="wbar wbar-qual" x="1" y="2" width="26" height="10"/>', t('windows.legend_qual')));
    host.appendChild(sw('<path class="whl" d="M14,0L14,14"/>', t('windows.legend_hl')));
    host.appendChild(sw('<rect class="wbomb" x="1" y="0" width="26" height="14"/>', t('windows.bomb_band')));
  }

  function table() {
    var host = $('windows-table-host');
    host.textContent = '';
    var cols = ['method', 'half_life', 'window', 'material', 'cannot', 'source'];
    var tbl = h('table', { class: 'data small', id: 'windows-table' },
      h('caption', { class: 'sr-only', text: t('windows.table_title') }),
      h('thead', {}, h('tr', {}, cols.map(function (c) { return h('th', { scope: 'col', text: t('windows.cols.' + c) }); }))),
      h('tbody', {}, rows.map(function (rw) {
        return h('tr', {},
          h('th', { scope: 'row', text: rw.name }),
          h('td', {}, hlList(rw).map(function (s) { return h('div', { text: s }); })),
          h('td', { text: rw.w.label }), h('td', { text: rw.material }),
          h('td', { text: rw.cannot || t('windows.not_stated') }),
          h('td', {}, doiLinks(rw.r.source).concat([' (' + level(rw) + ')'])));
      })));
    host.appendChild(h('div', { class: 'table-scroll', tabindex: '0', 'aria-label': t('windows.table_title') }, tbl));
    var det = $('windows-details');
    if (det && window.matchMedia) det.open = window.matchMedia('(max-width: 559px)').matches;
  }

  function render() {
    var sec = $('windows');
    if (!sec) return;
    shown = null;
    if (!rowsOf().length) {
      $('windows-chart').textContent = '';
      $('windows-chart').appendChild(h('p', { class: 'note', text: t('windows.no_data') }));
      return;
    }
    build();
    pinned = null;
    var c14 = null;
    rows.forEach(function (rw) { if (rw.type === 'c14') c14 = rw.c14; });
    var note = $('windows-c14-note');
    note.textContent = '';
    if (c14) note.innerHTML = HL3.th('windows.c14_note', {
      hl_evaluation: c14.evaluation ? hlText(c14.evaluation) : '', hl_shown: hlText(c14.shown), hl_convention: hlText(c14.convention)
    });
    chart(); legend(); panel(); table();
  }

  var timer = null;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var host = $('windows-chart');
      if (rows.length && host && Math.abs((host.clientWidth || 0) - lastW) > 8) { chart(); }
    }, 150);
  });

  HL3.windows = {
    render: render, parseWindow: parseWindow,
    halfLifeTexts: function (r) {
      var type = typeOf(r);
      return hlList({ r: r, type: type, hl: halfLives(r), c14: type === 'c14' ? c14Values(r) : null });
    }
  };
})();
