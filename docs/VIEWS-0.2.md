# Version 0.2: specification of the views

This file extends [VIEWS-0.1.md](VIEWS-0.1.md), which holds wherever this file is silent. Each v0.2 task cites its sections. **No text contains a count typed by hand.**

**Data.** `scripts/build_data.py` pins half-life-3 at **v0.7.0** (adding `data/lenses.csv`) and adds the local tables of §4.1.

## 1. Theme (#16, #17)

### 1.1 Tokens (`src/css/tokens.css`)

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0b1020` | `#ffffff` |
| `--surface` (panels, cards, modal; replaces `--card`) | `#141c38` | `#f4f6fb` |
| `--fg` | `#e8ecf8` | `#141a2e` |
| `--muted` | `#a9b3d1` | `#4a5573` |
| `--line` (decorative only) | `#2a3560` | `#c9d0e6` |
| `--accent` / `--accent-fg` | `#7fb0ff` / `#0b1020` | `#1f5fd1` / `#ffffff` |
| `--st-measured` | `#F0E442` | `#101543` |
| `--st-bulk` | `#56B4E9` | `#0c95d0` |
| `--st-compound` | `#D55E00` | `#d67411` |
| `--st-unmeasured` | `#7c86a1` | `#696a6e` |
| `--st-na` (always hatched) / `--st-na-hatch` (45° stripes) | `#465275` / `#a9b3d1` | `#8d8e90` / `#ffffff` |
| `--nebula-a` / `--nebula-b` | `rgba(124,92,255,.22)` / `rgba(86,180,233,.16)` | `rgba(124,92,255,.10)` / `rgba(86,180,233,.12)` |
| `--star` / `--star-alpha` (maximum) | `#e8ecf8` / `.7` | `#4a5573` / `.35` |
| `--veil` (`--bg` share over the stars behind sections) | `88%` | `94%` |
| `--curve` / `--backdrop` (modal scrim) | `var(--accent)` / `rgba(0,0,0,.6)` | `var(--accent)` / `rgba(20,26,46,.45)` |
| `--shadow` | `none` | `0 4px 16px rgba(20,26,46,.08)` |

`--card` and `--st-na-line` are renamed as shown. In each theme measured has the strongest contrast (yellow on dark, indigo on light); bulk stays blue and compound orange.

`scripts/palette_check.py` parses `tokens.css` and requires, per theme:
- `--fg`, `--muted` and `--accent` at least 4.5:1 on `--bg`, on `--surface`, on each nebula colour over `--bg`, and on `--star` at `--star-alpha × (1 − veil)` over `--bg`;
- `--accent-fg` at least 4.5:1 on `--accent`;
- each status at least 3:1 on `--bg` and `--surface` (dark `--st-na`: its hatch instead);
- a minimum distance of at least 0.2 between any two statuses, in linear RGB, in normal vision and under Machado 2009 (severity 1.0) protanopia, deuteranopia and tritanopia.

Computed for this spec: minimum distance 0.252 (dark), 0.216 (light); light statuses ≥ 3.03:1; text on composites ≥ 12:1. #16 changes a value only if its script disagrees, pasting the output into the PR.

### 1.2 The cosmic look (#17)

- **Starfield:** `<canvas id="starfield" aria-hidden="true">`, first in `body`, fixed over the viewport (`z-index: -1`, `pointer-events: none`, `devicePixelRatio`-aware). It is drawn on load, resize (debounced 150 ms) and theme change, never animated. It holds `min(350, round(w·h/9000))` stars, radius 0.3–1.1 CSS px, alpha 0.15 to `--star-alpha`, placed by mulberry32 (seed `20261205`) so screenshots repeat.
- **Nebula headers:** the site header and each `main section` use this background (gradients unrepeated, top 180 px):

  ```css
  radial-gradient(60% 140px at 12% 0, var(--nebula-a), transparent 70%),
  radial-gradient(45% 120px at 88% 0, var(--nebula-b), transparent 70%),
  color-mix(in srgb, var(--bg) var(--veil), transparent)
  ```

  No images; nothing changes size after load.
- **Motion:** v0.2 adds none. Smooth scrolling stays off under `prefers-reduced-motion`.
- **Theme switch:** a group `.theme` beside `.lang`, with `aria-pressed` buttons `ui.theme_dark` and `ui.theme_light`.
  - Choice: `?theme=dark|light` (not stored), else localStorage `hl3-theme`, else `prefers-color-scheme` (light → light, otherwise dark). `?lang=pl|en` likewise overrides the language unstored.
  - An inline `<head>` script, before the stylesheets, sets `<html data-theme>` (no flash). Without JavaScript, `@media (prefers-color-scheme: light) { :root:not([data-theme]) {…} }` gives the light tokens. Each theme sets CSS `color-scheme`.
  - A switch is stored and notifies `HL3.theme.onChange` listeners: starfield, `HL3.cube.refreshColors`, every D3 chart. System-scheme changes apply only when nothing is stored.
- **No colour literals:** `style.css` and `src/js/*.js` use only `var(--…)` or `cssVar()`, whose fallback becomes `currentColor`.

## 2. A card for every census row (#18)

### 2.1 Rows outside the spine

The spine is the nature set of VIEWS-0.1. For other rows, `HL3.model.outsideReason(r)` returns the first match:

| Reason | Rule | Label |
|---|---|---|
| `none-known` | `structure` starts with "none known" (case-insensitive) | `reason.none_known` |
| `duplicate` | `duplicate_of` is not empty | `reason.duplicate` |
| `laboratory` | `setting` starts with "laboratory" | `reason.laboratory` |
| `dispersed` | `organization` = `dispersed-molecules` | `reason.dispersed` |
| `other` | anything else (`notes` say why) | `reason.other` |

At v0.6.0 they split the 43 rows outside the 97 as 9 / 4 / 9 / 16 / 5 (a check value; the page computes counts).

### 2.2 Card

The v0.1 modal opens for any row and shows, in order:
1. the title (`class_id` and `structure`);
2. the badge line: `card.in_spine`, or `card.badge_outside` with `reason.*` (text and an `aria-hidden` icon, never colour alone), then `card.reason.*`, plus a button to the target card for a duplicate;
3. the v0.1 fields, unchanged;
4. the section `card.lenses` (§3.4), hidden without `tables.lenses`;
5. `card.permalink`, copying the URL and announcing `card.copied`.

### 2.3 Deep link `#card=<class_id>`

On load and `hashchange`, a known id opens its card; an unknown one only announces `card.unknown`. Opening writes the hash (`history.replaceState`); closing removes it and returns focus as in v0.1. Card-to-card links replace the content, keeping the original focus return.

### 2.4 Reaching every row

`<details id="census-all">` closes `#candidates`: summary `census.title`, lead `census.lead`, a filter (all, spine, each reason, with counts), and a table by `class_id` (id button, structure, setting group, status swatch, place). The grid and cube still show the spine only. `check_spine.py` also resolves every `duplicate_of`.

## 3. The lens layer (#26)

### 3.1 Columns the UI reads (half-life-3 `data/lenses.csv`, v0.7.0)

Import the released CSV under `tables.lenses`. Pin all half-life-3 inputs to commit `742004da3eedbb578716c27d95865fe6c097e6c3`, label them `v0.7.0` in provenance and hash the original bytes. The lens CSV has SHA-256 `5b4186079d8c169d6f5ca6db7413dd3c6b58f9ba5392cb54db219b199994faa8`. All six previously imported CSVs have identical bytes at v0.6.0 and v0.7.0. [Released lens rows](https://github.com/clickbytes/half-life-3/blob/742004da3eedbb578716c27d95865fe6c097e6c3/data/lenses.csv) · [Changes between pins](https://github.com/clickbytes/half-life-3/compare/v0.6.0...v0.7.0)

| Column | Values | Used in |
|---|---|---|
| `class_id` | a census id | everything |
| `lens` | `other-clocks`, `pathway-isotopes`, `labels`, `chirality`, `distribution` | toggles, matrix |
| `object`, `result` | text (EN) | card |
| `says` | `age`, `pathway`, `made-by-life-or-not`, `exchange` | card (`lens.says.*`) |
| `doi` | `10.…` | card link `https://doi.org/…` |
| `first_author_year` | "Author YYYY" | card, matrix |
| `reading_level` | `A`, `B` | state |
| `counted` | `yes`, `no` (upstream coding flag) | combine with level and material under §3.2 |
| `material` | `own`, `host` | distinguish a class's own material from a surrounding mineral or fluid |
| `notes` | text (EN) | card, collapsed |
| `method` | semicolon-separated clock names, possibly empty | §4.2 links |

Require all twelve columns. Preserve the strings for provenance, including `counted=yes` on bibliographic and host rows. Validate at the import boundary in `scripts/build_data.py` during both generation and `--check`. Reject unresolved class IDs, unknown vocabulary, blank or malformed DOIs (full match `10\.\d{4,9}/\S+`) and a method on a lens other than `other-clocks`. Map the released method names to local clock IDs after splitting on `;` and trimming. For this release the mapping is `210Pb → 210pb`, `137Cs → 137cs`, `3H → 3h`, `U-Th → 230th-u`, `36Cl → 36cl`, `noble-gas → noble-gas` and `AAR → aar`. An empty method yields no clock link. Molecular complexity stays in `#beyond`.

**G3.** Group rows marked `counted=yes` by class and case-insensitive DOI. Reject a group spanning different lenses unless the specific class, DOI and pair of lenses have been reviewed as distinct measurements. The sole released exception is SP12, DOI `10.1038/s41550-024-02472-9`, for `pathway-isotopes` and `chirality`. Glavin et al. report nitrogen isotope enrichment and enantiomer proportions independently. Their distribution inventory stays uncounted. Test that changing its flag to `yes` fails even for this same class and DOI. Also test that counting GP03's mirror chirality row fails, and that reuse of a DOI for different classes in the same lens succeeds. [Glavin et al., abstract and Extended Data Tables 1 and 4](https://doi.org/10.1038/s41550-024-02472-9) · [Upstream coding decisions and review](https://github.com/clickbytes/half-life-3/blob/742004da3eedbb578716c27d95865fe6c097e6c3/docs/searches/I-0007-lenses-coding.md)

### 3.2 States per class and lens

| State | Rule | Shown | Key |
|---|---|---|---|
| `a` | at least one row has `reading_level = A`, `counted = yes` and `material = own` together | ◆ A | `lens.state.a` |
| `a-uncounted` | at least one A row and no row meets all three conditions above | ◇ A | `lens.state.a_uncounted` |
| `b` | B rows only | ◇ B | `lens.state.b` |
| `none` | no row | – | `lens.state.none` |

Glyphs use `--fg`. Evaluate the states in table order. Level A means the result was read in the abstract or full text. Level B means a bibliographic match only. G2 excludes B from `k_A`, even when the CSV marks the row `counted=yes`. `k_A(class)` is the number of distinct lenses in state `a`. Host phases, reviews, inventories and copies of an existing result may all contribute to `a-uncounted`. Card labels for inclusion in the recount use the same three conditions as the matrix.

Test all four states at the released pin. GP06/labels is `a` with two qualifying rows in a single lens, FW15/other-clocks is `a-uncounted` (host calcite), FW16/other-clocks is `b` despite its flag, and GP06/chirality is `none`. For a mixed cell, DS20/distribution has A/no and B/yes rows and is `a-uncounted`.

### 3.3 Recount panel

It counts all five lenses whatever is toggled, so it can match half-life-3. Under `lens.recount_title`, a table:
- **rows:** `lens.recount.any` (any row), `two_any` (two or more lenses, any level), `one_a` (`k_A` ≥ 1), and `two_a` (`k_A` ≥ 2) in bold;
- **columns:** `in_spine`, `outside`, `all`; each number is a button listing its classes as card links.

Below it: `lens.recount_text`, `lens.b_note`, and `lens.absence` (a missing row means not found in one search pass, not unmeasured).

At the released pin, apply §2.1 to the census and group distinct lenses within each class. The first two metrics count coverage at any level, including host and uncounted rows. The last two use only the eligible own-material A rows. These values are test fixtures. The page computes them from the imported rows.

| Metric | In spine | Outside | All |
|---|---:|---:|---:|
| `any` | 19 | 7 | 26 |
| `two_any` | 5 | 7 | 12 |
| `one_a` | 9 | 5 | 14 |
| `two_a` | 2 (GP06, SP12) | 1 (SP03) | 3 |

The table has 56 rows, of which 46 are A and 10 are B. Its 10 B rows cover 10 distinct classes, including classes that also have A rows. As a sensitivity check, including host phases would give 11 in the spine and 6 outside for `one_a`. The two-or-more IDs stay the same. [Published own- and host-material counts](https://github.com/clickbytes/half-life-3/blob/742004da3eedbb578716c27d95865fe6c097e6c3/data/lenses-summary.csv) · [I-0007 result and decision](https://github.com/clickbytes/half-life-3/blob/742004da3eedbb578716c27d95865fe6c097e6c3/iterations/I-0007.md#result)

`HL3.lenses.recount()` returns an object with `any`, `two_any`, `one_a`, `two_a`, `b_rows` and `b_classes`. Each of the four metrics has integer `in`, `out` and `all` plus `ids: {in, out, all}`, three sorted arrays of class IDs. Both B fields are integers. `scripts/lens_recount.py` computes the same JSON independently from the pinned census and lens CSVs. Compare the whole Python object with the browser result before and after toggling. Assert the fixture counts and both sets of `two_a` IDs separately in Python.

### 3.4 Toggles and views

A subsection of `#candidates`, between the grid/cube and the census index, holds `lens.title`, `lens.lead`, the recount panel and the matrix; without `tables.lenses` it shows only `lens.no_data` and no toggles.

- **Toolbar:** the group `lens.toggle_label` holds five `aria-pressed` buttons `lens.name.*` and `lens.clear`; all start off.
- **Grid:** with a lens on, cells add "◆ k" (classes with a selected lens in state `a`) and "◇ m" (classes with rows in any selected lens and no selected lens in state `a`); `aria-label` appends `lens.cell_label`. `lens.grid_note` counts lens classes outside the spine.
- **Class list:** one chip (glyph, lens name) per selected lens with rows, opening the card at that lens.
- **Cube:** classes without selected-lens rows drop to opacity 0.2; each selected lens in state `a` adds a wireframe shell (radius 1.6×, `--fg`, at most two); tooltips name the states.
- **Matrix:** `<details open>` headed `lens.matrix_title`, one row per class with any row.
  - Columns: class button, place (spine or reason), the five lenses, `k_A`. Rows sort by `k_A` (highest first), then `class_id`.
  - Each cell is a button (named by lens and state) calling `HL3.card.open(id, opener, {lens})`, which focuses the heading for that lens and scrolls it into view. A cell in state `none` opens the same heading with the search-absence explanation. Closing returns focus to the activating button.
- **Card section `card.lenses`** groups rows by lens. Each citation shows `object`, `first_author_year` linked to its full DOI, reading level, material and whether it enters the recount. For A, show the result, `lens.says.*` and collapsible source notes. For B, show only bibliographic information, the object, material and its uncounted status. For example, SP11/chirality’s raw result calls it “measured” even though its abstract did not report the chirality result. Use the B label for that row in both languages. A class with no rows shows `card.no_lenses`.

## 4. The clocks' windows (#19 data, #20 view)

### 4.1 `data/clocks.csv` (as merged from #19 and #71)

**Orchestrator's decision on review of this spec:** the table keeps the layout already merged on main (one row per method), not one row per value. Each row's `status` and `reading_level` apply to every value filled in that row; a value that was not read is left blank, never filled with an unread number (G1). Reshaping a merged, checked table would add churn and no safety.

Columns used by the view: `method`, `half_life`, `half_life_unit`, `half_life_uncertainty`, `half_life_source`, `window_from`, `window_to`, `window_unit`, `window_source`, `material`, `cannot_see`, `source`, `reading_level`, `status`, `notes`. Pending methods stay in `data/clocks-pending.csv` (`# rendered: false`); at present only 36Cl.

Rules (`tests/test_clocks.py`):
1. One row per method; a method absent from `clocks.csv` is not drawn.
2. A window is drawn only when both ends are filled; qualitative windows (`window_unit` contains "qualitative") are drawn as a labelled band without numeric ends.
3. The page shows 5,730 years for radiocarbon (as in `clock.what`); the row's notes carry NUBASE2020's 5,700 ± 30 and Libby's 5,568 convention, and the view's text alternative states all three.
4. The stricter rule proposed in review ("`read` with `bibliographic` fails") is **not adopted**: a publication year read from metadata is a bibliographic fact. Measured claims are guarded by G2.

`build_data.py` adds each rendered local table as `tables.<stem>` (`-` → `_`), with provenance repo clickbytes/half-life-3-demo, tag `local`, empty commit, `path` and `sha256`.

### 4.2 View: section `#windows`, after `#beyond`

Nav link and heading `windows.title`; texts `windows.lead`, `windows.how_to_read`, `windows.c14_note`; caption `windows.caption`.

- **Axis:** a D3 SVG at container width, one 28 px row per method, sorted by the window's geometric middle. `x = d3.scaleLog().domain([1/365.25, 4.6e9])` in years; ticks 1 d, 1 yr, 10 yr … 1 Gyr and the end, labelled by `fmtAge`. Bars clamp to the domain with an arrow cap where a window goes on; a younger end of 0 reads `windows.to_present`.
- **Pattern, not colour:** `decay` filled with `--muted`; `marker` outline only; `other` dashed outline; `c14` filled with `--accent` and labelled in bold; `c14-bomb` `--accent` hatched, plus a full-height band (`--accent` at 8%) labelled `windows.bomb_band`.
- **Interaction:** each row is `<g tabindex="0" role="img" aria-label="…">` (method, window, shown half-life, material, cannot see). Hover or focus fills a detail panel (`aria-live="polite"`) with the `windows.d.*` items, including all three `c14` half-lives with `clocks.role.*` and the source's DOI and level. ArrowUp/ArrowDown move between rows; Enter pins, Esc unpins.
- **Lens links:** card buttons for classes whose `other-clocks` rows name this method (§3.1). Link each class once per method and open its clock-lens section with the reading level and material visible. With no matches or no lens table, show `windows.no_lens_links`.
- **Where radiocarbon is blind:** `windows.blind` names the `dates_organic = yes` methods reaching beyond the older end of `c14`; with none, `windows.blind_none`.
- **Text alternative:** `table#windows-table` in `<details>` (summary `windows.table_title`; open below 560 px): method, shown half-life ± uncertainty, window, material, cannot see, source with DOI and level.
- **No data:** `windows.no_data`.

## 5. Texts (#21)

**Rules:**
- PL and EN have identical key sets and, per key, identical placeholders.
- `CAVEAT_KEYS` (`beyond.chirality`, `beyond.complexity`, `lens.lead`, `lens.says.made-by-life-or-not`) contain "chemistry can do this too" (EN) or "chemia też to potrafi" (PL); `check_texts.py` enforces it (G4).
- **Count keys** (`card.in_spine`, `card.badge_outside`, `census.*`, `lens.cell_label`, `lens.grid_note`, `lens.recount_text`, `lens.b_note`, `windows.blind`, `windows.c14_note`, `clock.what`, `clock.pool_note`) keep no digit once placeholders and isotope names (carbon-14, węgiel-14, ¹⁴C, 14C) are removed.

**New keys** (placeholders in braces):
- **Theme:** `ui.theme`, `ui.theme_dark`, `ui.theme_light`.
- **Cards:**
  - `card.in_spine` {n_nature}; `card.badge_outside` {n_nature};
  - `reason.{none_known,duplicate,laboratory,dispersed,other}`;
  - `card.reason.{none_known,laboratory,dispersed,other}`; `card.reason.duplicate` {dup} {dup_structure};
  - `card.permalink`, `card.copied`, `card.unknown` {id}, `card.lenses`, `card.no_lenses`.
- **Census index:**
  - `census.title` {n_rows}; `census.lead` {n_rows} {n_nature} {n_outside};
  - `census.filter`, `census.filter_all`, `census.filter_spine` {n}, `census.filter_reason` {label} {n};
  - `census.cols.{id,structure,group,status,place}`.
- **Lenses:**
  - `lens.title`, `lens.lead`, `lens.toggle_label`, `lens.clear`;
  - `lens.name.{other-clocks,pathway-isotopes,labels,chirality,distribution}`;
  - `lens.says.{age,pathway,made-by-life-or-not,exchange}`;
  - `lens.state.{a,a_uncounted,b,none}`, `lens.level.{A,B}`, `lens.counted.{yes,no}`;
  - `lens.cell_label` {a} {u}; `lens.grid_note` {n_out} {n_nature};
  - `lens.recount_title`, `lens.recount.{any,two_any,one_a,two_a,in_spine,outside,all}`;
  - `lens.recount_text` {n_two_any} {n_two_any_spine} {n_two_a} {n_two_a_spine} {n_two_a_out} {n_nature};
  - `lens.b_note` {n_b_rows} {n_b_classes};
  - `lens.absence`, `lens.matrix_title`, `lens.no_data`.
- **Clocks' windows:**
  - `windows.{title,lead,how_to_read,caption,bomb_band,to_present,table_title,no_lens_links,no_data,blind_none}`;
  - `windows.blind` {c14_to} {methods}; `windows.c14_note` {hl_evaluation} {hl_shown} {hl_convention};
  - `windows.d.{kind,window,half_life,material,cannot,organic,lenses,source,level}`;
  - `windows.cols.{method,half_life,window,material,cannot,source}`;
  - per `method_id`: `clocks.method.<id>`, `clocks.material.<id>` and `clocks.cannot.<id>`. The EN text says what the CSV says;
  - `clocks.kind.{decay,marker,other}`, `clocks.role.{shown,evaluation,convention}`, `clocks.no_half_life`;
  - `level.{full-text,abstract,bibliographic}`.
- **Units:**
  - `unit.d`; `unit.yr.{one,few,many,other}`, chosen by `Intl.PluralRules(lang)`: EN always "yr"; PL "rok", "lata", "lat", "roku";
  - `unit.kyr`, `unit.myr`, `unit.gyr` (PL "tys. lat", "mln lat", "mld lat").

  `HL3.model.fmtAge(years)`: days below 1 yr, then yr, kyr, Myr, Gyr per factor of 1,000; three significant digits.

**Changed keys:**
- `clock.what`, `clock.pool_note`: half-lives become {hl_shown} and {hl_convention}, the mean life {tau_convention} (convention ÷ ln 2, rounded), from `tables.clocks`; `clock.js` renders them with vars.
- `beyond.clocks`: no numbers; points to `#windows`.
- `beyond.chirality`: the caveat.
- `beyond.complexity`: the caveat; a debated proposal (Marshall 2021), with Hazen 2024's critique and the note that the theory also requires abundance, which Hazen did not test.
- `foot.licence`: CC-BY-4.0 for texts and data, MIT for code (#13), library licences as now.

## 6. Code layout

| File | Task |
|---|---|
| `src/css/tokens.css`, `scripts/palette_check.py` (a CI step) | #16 |
| `src/js/theme.js`, `src/js/cosmos.js` | #17 |
| `src/js/card.js` (`HL3.card`, moved out of `candidates.js`), `src/js/census.js` | #18 |
| `data/clocks.csv`, `data/clocks-notes.csv`, `tests/test_clocks.py` | #19 |
| `src/js/windows.js` | #20 |
| `src/js/lenses.js`, `scripts/lens_recount.py`, `tests/test_lenses.py` | #26 |

**Script order:** data, texts, i18n, theme, model, cosmos, card, clock, candidates, census, lenses, cube3d, where, beyond, windows, lab, footer, app. `tokens.css` is linked before `style.css`. Scripts stay classic IIFEs.

## 7. Acceptance tests

Headless checks extend the probe of `scripts/smoke.sh`, one named step per check. Screenshots: `chromium --headless=new --screenshot` on `dist/index.html?theme=…&lang=…`, both themes and languages, 1280 and 360 px.

| Task | Checks |
|---|---|
| #16 | `palette_check.py` passes for both themes in CI; a unit test feeds it a broken token and expects failure |
| #17 | no colour literal (`#hex`, `rgb(`, `rgba(`) in `style.css` or `src/js/*.js`; `canvas#starfield` `aria-hidden` with lit pixels; no `requestAnimationFrame` call in 2 s idle; layout-shift sum < 0.01; `?theme=light` sets `data-theme` and `--bg`; the toggle stores and recolours the cube; 8 screenshots reviewed; Lighthouse accessibility ≥ 95 per theme (or no serious axe-core violation) |
| #18 | `HL3.card.open` on every census id: title starts with the id, badge exactly outside the spine; reasons sum to rows − `n_nature`; `#card=GP02` on load opens it, `#card=XX99` only announces; Esc clears the hash, restores focus; one index row per census row; spine check green |
| #19 | §4.1 rules and G1 pass; Crossref log (DOI, title, year) in the PR; reviewer checks three values against their sources |
| #20 | one row per method; the `c14` bar spans `x(value)…x(value_to)` within 1 px; Tab reaches the first row, ArrowDown the next, the panel names it; `#windows-table` complete; bomb band present; screenshots reviewed |
| #26 | `test_lenses.py`: columns, vocabularies, G3 at the boundary; Python recount equals half-life-3 v0.7.0's figures and the probe's `HL3.lenses.recount()`; toggling `chirality` changes the grid marks; every matrix cell opens its card at its lens; no B state shown contains "measured" or "zmierz" (G2) |
| #21 | G4 with `CAVEAT_KEYS`; identical PL and EN key sets; every §5 key exists (list in `tests/test_texts_v02.py`); same placeholders in PL and EN; digit rule for count keys |

## 8. Out of scope for v0.2

- v0.3: bomb-pulse profiles, carbon pools, the radiocarbon history strip.
- v0.4: the Lost City case file, twins, "what radiocarbon cannot separate".
- v0.5: molecule drawings (2D; optional 3D for small molecules, #14), components and µg C in cards; PubChem fields.
- v0.6: animation and scroll narrative.
- Never: complexity as a lens; the L/D mirror; the history of science; editing lens or census data here.
