/* i18n: t(), language toggle, re-render hooks, tiny DOM helper */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var KEY = 'hl3-lang';
  var lang = 'en';
  var listeners = [];

  // UI strings that are not in the specification's key list (texts.js wins when it defines them).
  var UI = {
    en: {
      'card.in_spine': 'In the {n_nature} natural structures', 'card.badge_outside': 'Outside the {n_nature} natural structures',
      'reason.none_known': 'None known', 'reason.duplicate': 'Duplicate', 'reason.laboratory': 'Laboratory reference', 'reason.dispersed': 'Dispersed molecules', 'reason.other': 'Other',
      'card.reason.none_known': 'The census found no structure of this kind in nature.',
      'card.reason.duplicate': 'The same structure is counted under {dup} ({dup_structure}).',
      'card.reason.laboratory': 'A laboratory reference, not a structure found in nature.',
      'card.reason.dispersed': 'Loose molecules, kept as a reference, not an organised structure.',
      'card.reason.other': 'Outside the natural structures for another reason; see the notes.',
      'card.permalink': 'Copy link to this card', 'card.copied': 'Link copied.', 'card.unknown': 'No census row {id}.',
      'census.title': 'All {n_rows} census rows', 'census.lead': 'The census has {n_rows} rows: {n_nature} natural structures and {n_outside} others. Every row opens a card.',
      'census.filter': 'Show', 'census.filter_all': 'All rows', 'census.filter_spine': 'Natural structures ({n})', 'census.filter_reason': '{label} ({n})',
      'census.cols.id': 'Class', 'census.cols.structure': 'Structure', 'census.cols.group': 'Setting group', 'census.cols.status': 'Status', 'census.cols.place': 'Place',
      'ui.skip': 'Skip to content', 'ui.theme': 'Theme', 'ui.theme_dark': 'Dark', 'ui.theme_light': 'Light', 'ui.all': 'All', 'ui.filter_rel': 'Relation to life',
      'ui.filter_status': 'Radiocarbon status', 'ui.show_all': 'Show all', 'ui.show_top': 'Show top 15',
      'ui.life_limit': 'Detection limit for life', 'ui.group': 'Setting', 'ui.close_panel': 'Close',
      'ui.cell_classes': 'Classes in this cell', 'ui.no_classes': 'No classes in this cell.',
      'ui.year': 'Year', 'ui.age': 'Apparent age (years)', 'ui.sites': 'Sites',
      'ui.site_kind': 'Kind', 'ui.site_classes': 'Census classes', 'ui.site_suspects': 'Suspects',
      'ui.none': 'none', 'ui.map_fail': 'The world map could not be loaded; the sites are listed below.',
      'ui.lib_fail': 'A chart library could not be loaded (no network?).', 'ui.rank_cost': 'GBP',
      'ui.table': 'Table', 'ui.prov_table': 'Table', 'ui.prov_repo': 'Repository@tag',
      'ui.prov_commit': 'Commit', 'ui.prov_sha': 'sha256', 'ui.prov_link': 'Link', 'ui.cube_hint': 'Drag to rotate, scroll to zoom, click a sphere for its card. The grid above has the same data.',
      'ui.view_grid': '2D grid', 'ui.pool_axis': 'F¹⁴C of the source pool', 'ui.count': 'Count', 'ui.offset': 'offset from the pool',
      "windows.title": "Clocks and their windows",
      "windows.lead": "Every dating method reads only a span of time. Radiocarbon is one clock among many, and past its older end it sees nothing.",
      "windows.how_to_read": "Each row is one method. The bar runs from the youngest to the oldest age it can read, on a logarithmic axis from one day to the age of the Earth. The black tick marks the half-life. Press Tab, then the arrow keys, to move between rows.",
      "windows.c14_note": "Radiocarbon half-life: the page uses {hl_shown}; the NUBASE2020 evaluation is {hl_evaluation}; conventional radiocarbon ages use Libby’s {hl_convention}.",
      "windows.caption": "Dating windows by method, from data/clocks.csv. Bar types: filled, outline, dashed and hatched.",
      "windows.bomb_band": "Bomb-pulse window",
      "windows.to_present": "present",
      "windows.table_title": "Text alternative: table of the windows",
      "windows.no_lens_links": "No lens in the data names this method yet.",
      "windows.no_data": "The clocks table is not available.",
      "windows.not_stated": "not stated",
      "windows.one_end": "read up to {to}; younger end not read",
      "windows.no_window": "window not read",
      "windows.hint": "Hover or focus a row to see the material, what the method cannot see, and the source.",
      "windows.legend_qual": "Window stated only in words",
      "windows.legend_hl": "Half-life",
      "windows.d.kind": "Kind",
      "windows.d.window": "Window",
      "windows.d.half_life": "Half-life",
      "windows.d.material": "Material",
      "windows.d.cannot": "Cannot see",
      "windows.d.organic": "Dates organic material",
      "windows.d.lenses": "Lenses",
      "windows.d.source": "Source",
      "windows.d.level": "Reading level",
      "windows.cols.method": "Method",
      "windows.cols.half_life": "Half-life",
      "windows.cols.window": "Window",
      "windows.cols.material": "Material",
      "windows.cols.cannot": "Cannot see",
      "windows.cols.source": "Source (reading level)",
      "clocks.kind.decay": "Decay clock",
      "clocks.kind.marker": "Marker (a step in time)",
      "clocks.kind.other": "Other (not a half-life clock)",
      "clocks.role.shown": "shown",
      "clocks.role.evaluation": "evaluation (NUBASE2020)",
      "clocks.role.convention": "convention (Libby)",
      "clocks.no_half_life": "no half-life applies",
      "level.full-text": "full text read",
      "level.abstract": "abstract read",
      "level.bibliographic": "bibliographic",
      "unit.d": "d",
      "unit.yr.one": "yr",
      "unit.yr.few": "yr",
      "unit.yr.many": "yr",
      "unit.yr.other": "yr",
      "unit.kyr": "kyr",
      "unit.myr": "Myr",
      "unit.gyr": "Gyr"
    },
    pl: {
      'card.in_spine': 'Wśród {n_nature} struktur naturalnych', 'card.badge_outside': 'Poza {n_nature} strukturami naturalnymi',
      'reason.none_known': 'Nieznane', 'reason.duplicate': 'Duplikat', 'reason.laboratory': 'Wzorzec laboratoryjny', 'reason.dispersed': 'Cząsteczki rozproszone', 'reason.other': 'Inne',
      'card.reason.none_known': 'Spis nie znalazł w przyrodzie struktury tego rodzaju.',
      'card.reason.duplicate': 'Ta sama struktura jest liczona jako {dup} ({dup_structure}).',
      'card.reason.laboratory': 'Wzorzec laboratoryjny, nie struktura znaleziona w przyrodzie.',
      'card.reason.dispersed': 'Luźne cząsteczki, trzymane jako wzorzec, nie uporządkowana struktura.',
      'card.reason.other': 'Poza strukturami naturalnymi z innego powodu; zob. uwagi.',
      'card.permalink': 'Kopiuj link do tej karty', 'card.copied': 'Skopiowano link.', 'card.unknown': 'Brak wiersza spisu {id}.',
      'census.title': 'Wszystkie wiersze spisu ({n_rows})', 'census.lead': 'Spis ma {n_rows} wierszy: {n_nature} struktur naturalnych i {n_outside} innych. Każdy wiersz otwiera kartę.',
      'census.filter': 'Pokaż', 'census.filter_all': 'Wszystkie wiersze', 'census.filter_spine': 'Struktury naturalne ({n})', 'census.filter_reason': '{label} ({n})',
      'census.cols.id': 'Klasa', 'census.cols.structure': 'Struktura', 'census.cols.group': 'Grupa środowisk', 'census.cols.status': 'Status', 'census.cols.place': 'Miejsce',
      'ui.skip': 'Przejdź do treści', 'ui.theme': 'Motyw', 'ui.theme_dark': 'Ciemny', 'ui.theme_light': 'Jasny', 'ui.all': 'Wszystkie', 'ui.filter_rel': 'Związek z życiem',
      'ui.filter_status': 'Status radiowęglowy', 'ui.show_all': 'Pokaż wszystkie', 'ui.show_top': 'Pokaż 15 pierwszych',
      'ui.life_limit': 'Granica wykrywalności życia', 'ui.group': 'Środowisko', 'ui.close_panel': 'Zamknij',
      'ui.cell_classes': 'Klasy w tej komórce', 'ui.no_classes': 'Brak klas w tej komórce.',
      'ui.year': 'Rok', 'ui.age': 'Pozorny wiek (lata)', 'ui.sites': 'Miejsca',
      'ui.site_kind': 'Rodzaj', 'ui.site_classes': 'Klasy spisu', 'ui.site_suspects': 'Podejrzani',
      'ui.none': 'brak', 'ui.map_fail': 'Nie udało się wczytać mapy świata; miejsca wypisano poniżej.',
      'ui.lib_fail': 'Nie udało się wczytać biblioteki wykresów (brak sieci?).', 'ui.rank_cost': 'GBP',
      'ui.table': 'Tabela', 'ui.prov_table': 'Tabela', 'ui.prov_repo': 'Repozytorium@tag',
      'ui.prov_commit': 'Commit', 'ui.prov_sha': 'sha256', 'ui.prov_link': 'Odnośnik', 'ui.cube_hint': 'Przeciągnij, by obracać; przewiń, by przybliżyć; kliknij kulę, by zobaczyć kartę. Siatka wyżej ma te same dane.',
      'ui.view_grid': 'Siatka 2D', 'ui.pool_axis': 'F¹⁴C puli źródłowej', 'ui.count': 'Liczba', 'ui.offset': 'odstęp od puli',
      "windows.title": "Zegary i ich okna",
      "windows.lead": "Każda metoda datowania czyta tylko pewien przedział czasu. Radiowęgiel to jeden zegar z wielu i poza swoim starszym końcem niczego nie widzi.",
      "windows.how_to_read": "Każdy wiersz to jedna metoda. Pasek biegnie od najmłodszego do najstarszego wieku, który metoda potrafi odczytać, na osi logarytmicznej od jednego dnia do wieku Ziemi. Czarna kreska to okres półtrwania. Naciśnij Tab, a potem strzałki, by przechodzić między wierszami.",
      "windows.c14_note": "Okres półtrwania radiowęgla: strona używa {hl_shown}; ocena NUBASE2020 to {hl_evaluation}; konwencjonalne wieki radiowęglowe używają wartości Libby’ego {hl_convention}.",
      "windows.caption": "Okna datowania według metod, z data/clocks.csv. Rodzaje pasków: pełny, kontur, kreskowany i zakreskowany.",
      "windows.bomb_band": "Okno piku bombowego",
      "windows.to_present": "obecnie",
      "windows.table_title": "Wersja tekstowa: tabela okien",
      "windows.no_lens_links": "Żadna soczewka w danych nie wymienia jeszcze tej metody.",
      "windows.no_data": "Tabela zegarów jest niedostępna.",
      "windows.not_stated": "nie podano",
      "windows.one_end": "odczytane do {to}; młodszy koniec nieodczytany",
      "windows.no_window": "okno nieodczytane",
      "windows.hint": "Najedź na wiersz lub przejdź do niego, by zobaczyć materiał, czego metoda nie widzi i źródło.",
      "windows.legend_qual": "Okno podane tylko słowami",
      "windows.legend_hl": "Okres półtrwania",
      "windows.d.kind": "Rodzaj",
      "windows.d.window": "Okno",
      "windows.d.half_life": "Okres półtrwania",
      "windows.d.material": "Materiał",
      "windows.d.cannot": "Czego nie widzi",
      "windows.d.organic": "Datuje materiał organiczny",
      "windows.d.lenses": "Soczewki",
      "windows.d.source": "Źródło",
      "windows.d.level": "Poziom odczytu",
      "windows.cols.method": "Metoda",
      "windows.cols.half_life": "Okres półtrwania",
      "windows.cols.window": "Okno",
      "windows.cols.material": "Materiał",
      "windows.cols.cannot": "Czego nie widzi",
      "windows.cols.source": "Źródło (poziom odczytu)",
      "clocks.kind.decay": "Zegar rozpadowy",
      "clocks.kind.marker": "Znacznik (krok w czasie)",
      "clocks.kind.other": "Inny (nie zegar półtrwania)",
      "clocks.role.shown": "pokazany",
      "clocks.role.evaluation": "ocena (NUBASE2020)",
      "clocks.role.convention": "konwencja (Libby)",
      "clocks.no_half_life": "brak okresu półtrwania",
      "level.full-text": "przeczytano pełny tekst",
      "level.abstract": "przeczytano abstrakt",
      "level.bibliographic": "bibliograficzny",
      "unit.d": "d",
      "unit.yr.one": "rok",
      "unit.yr.few": "lata",
      "unit.yr.many": "lat",
      "unit.yr.other": "roku",
      "unit.kyr": "tys. lat",
      "unit.myr": "mln lat",
      "unit.gyr": "mld lat"
    }
  };

  function dict(l) { return (window.HL3_TEXTS && window.HL3_TEXTS[l]) || {}; }

  function th(key, vars) {
    var s = dict(lang)[key];
    if (s == null) s = dict('en')[key];
    if (s == null) s = UI[lang][key];
    if (s == null) s = key;
    s = String(s).replace(/\{(\w+)\}/g, function (m, n) {
      var v = vars && vars[n] != null ? vars[n] : globals[n];
      if (typeof v === 'function') v = v();
      return v != null ? v : m;
    });
    return s;
  }

  // page-wide placeholder values (functions are called at render time, in the current language)
  var globals = {};
  function vars(o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) globals[k] = o[k]; }

  function t(key, vars) { return th(key, vars).replace(/<[^>]*>/g, ''); }

  // h('div', {class:'x', onclick: fn, 'aria-label': 's'}, child, 'text', ...)
  function h(tag, props) {
    var el = document.createElement(tag);
    var k, i, c;
    for (k in (props || {})) {
      var v = props[k];
      if (v == null || v === false) continue;
      if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (i = 2; i < arguments.length; i++) {
      c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x != null) el.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); });
      else el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return el;
  }

  function apply(root) {
    root = root || document;
    var n = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < n.length; i++) n[i].innerHTML = th(n[i].getAttribute('data-i18n'));
    document.documentElement.lang = lang;
    var title = t('site.title');
    document.title = title === 'site.title' ? 'The carbon clock' : title;
    var b = document.querySelectorAll('.lang button');
    for (i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', b[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    var g = document.querySelectorAll('[data-i18n-aria]');
    for (i = 0; i < g.length; i++) g[i].setAttribute('aria-label', t(g[i].getAttribute('data-i18n-aria')));
  }

  function set(l) {
    if (l !== 'pl' && l !== 'en') l = 'en';
    lang = l;
    try { if (!/[?&]lang=(pl|en)\b/.test(location.search)) localStorage.setItem(KEY, l); } catch (e) { /* private mode */ }
    apply();
    listeners.forEach(function (f) { try { f(l); } catch (e) { if (window.console) console.error(e); } });
  }

  function init() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
    var q = /[?&]lang=(pl|en)\b/.exec(location.search);
    lang = (q && q[1]) || saved || ((navigator.language || '').toLowerCase().indexOf('pl') === 0 ? 'pl' : 'en');
    if (lang !== 'pl' && lang !== 'en') lang = 'en';
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].addEventListener('click', function (e) { set(e.currentTarget.getAttribute('data-lang')); });
    apply();
  }

  HL3.t = t;
  HL3.th = th;
  HL3.h = h;
  HL3.i18n = { init: init, set: set, apply: apply, vars: vars, lang: function () { return lang; }, onChange: function (f) { listeners.push(f); } };
})();
