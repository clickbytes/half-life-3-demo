/* model: helpers over HL3_DATA (nature set, counts, group normalisation) */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var D = window.HL3_DATA || { tables: { census: [], census_ranking: [], census_poi: [], suspects: [] }, sites: { sites: [] }, provenance: [] };
  var T = D.tables;

  var GROUPS = [
    { id: 'ocean', key: 'group.ocean', prefix: 'OC' },
    { id: 'freshwater', key: 'group.freshwater', prefix: 'FW' },
    { id: 'atmosphere', key: 'group.atmosphere', prefix: 'AT' },
    { id: 'deep', key: 'group.deep', prefix: 'DS' },
    { id: 'space', key: 'group.space', prefix: 'SP' }
  ];
  var ORGS = ['compartment', 'gel-network', 'aggregate-particle', 'film-layer', 'mineral-bound', 'dispersed-molecules'];
  var RELS = ['made-by-life', 'hosts-life', 'made-without-life', 'no-life-detected', 'not-known', 'mixed-sources'];
  var STATUSES = [
    { id: 'measured', key: 'cand.legend_measured', css: '--st-measured' },
    { id: 'bulk-only', key: 'cand.legend_bulk', css: '--st-bulk' },
    { id: 'compound', key: 'cand.legend_compound', css: '--st-compound' },
    { id: 'unmeasured', key: 'cand.legend_unmeasured', css: '--st-unmeasured' },
    { id: 'not-applicable', key: 'cand.legend_na', css: '--st-na' }
  ];

  function norm(s) { return String(s == null ? '' : s).toLowerCase(); }

  function groupOf(r) {
    var g = norm(r.group), s = norm(r.setting), p = String(r.class_id || '').slice(0, 2);
    var txt = g + ' | ' + s;
    if (/^ocean/.test(g)) return 'ocean';
    if (/^fresh|soil|sediment/.test(g)) return 'freshwater';
    if (/^atmos|ice/.test(g)) return 'atmosphere';
    if (/^deep|hydrotherm|geolog/.test(g)) return 'deep';
    if (/^space|laborator/.test(g)) return 'space';
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].prefix === p) return GROUPS[i].id;
    if (/ocean/.test(txt)) return 'ocean';
    if (/fresh|soil/.test(txt)) return 'freshwater';
    if (/atmos|ice/.test(txt)) return 'atmosphere';
    if (/deep|vent/.test(txt)) return 'deep';
    return 'space';
  }

  var census = T.census || [];
  var REASONS = ['none-known', 'duplicate', 'laboratory', 'dispersed', 'other'];
  function inSpine(r) {
    return r.is_structure === 'yes' && !r.duplicate_of && !/^none known/i.test(r.structure || '');
  }
  // Why a row is outside the spine: first match of VIEWS-0.2 section 2.1; null for the nature set.
  function outsideReason(r) {
    if (inSpine(r)) return null;
    if (/^none known/i.test(r.structure || '')) return 'none-known';
    if (r.duplicate_of) return 'duplicate';
    if (/^laboratory/i.test(r.setting || '')) return 'laboratory';
    if (r.organization === 'dispersed-molecules') return 'dispersed';
    return 'other';
  }
  var nature = census.filter(inSpine);
  var outside = census.filter(function (r) { return !inSpine(r); });
  var reasonCounts = {};
  REASONS.forEach(function (k) { reasonCounts[k] = 0; });
  outside.forEach(function (r) { reasonCounts[outsideReason(r)]++; });
  nature.forEach(function (r) { r._g = groupOf(r); });
  var byId = {};
  census.forEach(function (r) { byId[r.class_id] = r; if (!r._g) r._g = groupOf(r); });

  function count(st) { return nature.filter(function (r) { return r.c14_status === st; }).length; }
  var counts = {
    n_nature: nature.length,
    n_measured: count('measured'),
    n_bulk: count('bulk-only'),
    n_compound: count('compound'),
    n_unmeasured: count('unmeasured'),
    n_na: count('not-applicable'),
    n_offset: nature.filter(function (r) { return ['older', 'younger', 'equal'].indexOf(r.offset_code) >= 0; }).length,
    n_poi: (T.census_poi || []).length,
    n_rows: census.length,
    n_outside: outside.length,
    n_classes: census.filter(function (r) { return !/^none known/i.test(r.structure || ''); }).length
  };

  function statusKey(id) {
    for (var i = 0; i < STATUSES.length; i++) if (STATUSES[i].id === id) return STATUSES[i].key;
    return id;
  }
  function relKey(r) { return 'rel.' + r; }
  function orgKey(o) { return 'org.' + o; }
  function groupKey(id) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i].key; return id; }

  function fmt(n, digits) {
    var l = HL3.i18n ? HL3.i18n.lang() : 'en';
    return Number(n).toLocaleString(l, digits == null ? {} : { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || 'currentColor';
  }

  function doiOf(s) {
    var m = /10\.\d{4,9}\/[^\s;,)]+/.exec(s || '');
    return m ? m[0].replace(/[.]+$/, '') : null;
  }

  HL3.model = {
    data: D, nature: nature, outside: outside, census: census, REASONS: REASONS, reasonCounts: reasonCounts, outsideReason: outsideReason, byId: byId, counts: counts,
    GROUPS: GROUPS, ORGS: ORGS, RELS: RELS, STATUSES: STATUSES,
    groupOf: groupOf, statusKey: statusKey, relKey: relKey, orgKey: orgKey, groupKey: groupKey,
    fmt: fmt, cssVar: cssVar, doiOf: doiOf,
    ranking: T.census_ranking || [], poi: T.census_poi || [], suspects: T.suspects || [],
    sites: (D.sites && D.sites.sites) || [], provenance: D.provenance || []
  };
})();
