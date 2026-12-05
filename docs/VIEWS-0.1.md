# Version 0.1: specification of the views

The code and the texts are written separately, against this file. Texts live in `src/js/texts.js` as `window.HL3_TEXTS = {pl: {...}, en: {...}}`, with exactly the keys below, in both languages. The code calls `t(key, vars)`, which replaces `{name}` placeholders with live values. **Texts never contain a count typed by hand.** Counts come from the data through placeholders.

## Data (window.HL3_DATA, from half-life-3 v0.6.0)

| Table | Fields used |
|---|---|
| `tables.census` | `class_id`, `group`, `structure`, `components`, `n_min`, `n_max`, `organization`, `scale`, `setting`, `relation_to_life`, `life_limit`, `unit_whose_carbon_counts`, `c14_status`, `c14_unit_measured`, `c14_result`, `carbon_code`, `key_source_doi`, `source_authors_year`, `reading_level`, `next_measurement`, `method`, `cost_indicative`, `notes`, `is_structure`, `duplicate_of`, `poi_gate`, `component_kind`, `source_pool`, `offset_code` |
| `tables.census_ranking` | `rank`, `class_id`, `structure`, `relation_to_life`, `c14_status`, `prior_change`, `access`, `next_measurement`, `method`, `cost_indicative_gbp`, `priority` |
| `tables.census_poi` | `rank`, `class_id`, `structure`, `life_limit`, `source_pool`, `c14_status`, `next_measurement`, `cost_indicative_gbp`, `access` |
| `tables.suspects` | `suspect`, `claim`, `verdict`, `carbon`, `status`, `title` |
| `sites.sites[]` | `id`, `name`, `lat`, `lon`, `approx`, `classes[]`, `suspects[]`, `kind` |
| `provenance[]` | `table`, `repo`, `tag`, `commit`, `path`, `sha256`, `url` |

**Structures in nature** are the census rows with `is_structure` = `yes`, an empty `duplicate_of`, and a `structure` that does not start with "none known". Counts shown on the page are computed from this set:
- `n_nature`;
- `n_measured` (`c14_status` = `measured`);
- `n_bulk` (`bulk-only`);
- `n_compound` (`compound`);
- `n_unmeasured` (`unmeasured`);
- `n_na` (`not-applicable`);
- `n_offset` (`offset_code` is `older`, `younger` or `equal`);
- `n_poi` (rows in `census_poi`);
- `n_classes` (all rows that are not "none known").

The census field `group` holds the setting group. Normalise it to five values: ocean, freshwater-soil-sediment, atmosphere-ice, deep-hydrothermal-archives, space-laboratory. Use the class_id prefix (OC, FW, AT, DS, SP; GP rows by their `group` text or `setting`) if the text varies.

## Page layout (src/index.html)

1. **Header:** `site.title`, `site.subtitle`, a language toggle (PL | EN, remembered in localStorage), and navigation links to the sections.
2. **Section `#clock`**, "The clock in every atom":
   - **Texts:** `clock.title`, `clock.lead`, `clock.what`, `clock.verdicts_title`, `verdict.alibi`, `verdict.recycled`, `verdict.dclh`, `verdict.poi`, `verdict.norecord`.
   - **Chart A, the bomb pulse**, 1940–2026. Use the schematic curve, exactly the function `schematic(year)` of half-life-3 `analysis/bomb_profiles.py`:
     - 1.0 before 1955;
     - linear to 1.9 at 1964;
     - 1 + 0.9·exp(−(y−1964)/16) to 2000;
     - after 2000, 1 + 0.9·exp(−36/16)·exp(−(y−2000)/6.5).

     Captions: `clock.bomb_caption`, plus the label `clock.schematic_label` drawn on the chart. On hover, show the year and F¹⁴C.
   - **Chart B, the source-pool trap.** A slider sets the F¹⁴C of the food or source pool (0.50–1.20, step 0.01). It shows the apparent radiocarbon age of something that lives today and eats it. For F < 1 the age is −8033·ln(F) years, the conventional Libby mean life. For F ≥ 1 it shows `clock.pool_bomb`. Texts: `clock.pool_title`, `clock.pool_text`, `clock.pool_result` (placeholders `{F}` and `{age}`), `clock.pool_note`.
3. **Section `#candidates`**, "The map of candidates":
   - **Texts:** `cand.title`, `cand.lead` (placeholders `{n_classes}`, `{n_nature}`), `cand.counts` (`{n_measured}`, `{n_bulk}`, `{n_compound}`, `{n_unmeasured}`, `{n_na}`, `{n_offset}`), `cand.how_to_read`, `cand.legend_measured`, `cand.legend_bulk`, `cand.legend_compound`, `cand.legend_unmeasured`, `cand.legend_na`.
   - **Filters:** relation to life (all, or one of the six values; labels `rel.made-by-life`, `rel.hosts-life`, `rel.made-without-life`, `rel.no-life-detected`, `rel.not-known`, `rel.mixed-sources`) and radiocarbon status.
   - **2D grid** (D3/SVG or HTML): rows are the five setting groups (labels `group.ocean`, `group.freshwater`, `group.atmosphere`, `group.deep`, `group.space`), columns the organizations (labels `org.compartment`, `org.gel-network`, `org.aggregate-particle`, `org.film-layer`, `org.mineral-bound`, `org.dispersed-molecules`). Each cell is a small stacked bar of statuses with its count. A click lists the cell's classes, and a click on a class opens its card.
   - **3D cube** (three.js), shown by a toggle `cand.toggle3d`:
     - axes: setting group × organization × relation to life;
     - one sphere per class, coloured by status and jittered within its cell;
     - OrbitControls; hover shows a tooltip with the structure; a click opens the card;
     - axis labels drawn as sprites or HTML overlays;
     - if WebGL is unavailable, hide the toggle and show `cand.no3d`.
   - **Card**, a side panel or modal:
     - the structure;
     - the components (A + … + N) and n_min–n_max;
     - organization, scale and setting;
     - relation to life and the life limit;
     - the unit whose carbon counts;
     - radiocarbon status, what was measured, the result and the carbon code;
     - the source pool and offset;
     - the key source as a DOI link (`https://doi.org/…`), with authors, year and reading level;
     - the next measurement, method and indicative cost;
     - notes, collapsed.

     Labels `card.*`: `card.components`, `card.organization`, `card.relation`, `card.unit`, `card.status`, `card.result`, `card.pool`, `card.source`, `card.next`, `card.notes`, `card.close`.
4. **Section `#where`**, "Where to look":
   - **Texts:** `where.title`, `where.lead`, `where.map_caption`, `where.approx`, `where.ranking_title`, `where.ranking_text` (explains the house rule in plain words), `where.poi_title`, `where.poi_text`, `where.cols.*` (`rank`, `structure`, `relation`, `status`, `next`, `method`, `cost`).
   - **World map:** D3 geoNaturalEarth1 with world-atlas countries (from `window.HL3_WORLD` when offline, otherwise fetched from `window.HL3_WORLD_URL`). Each site is a dot; hover gives its name; a click opens a panel with `kind`, its census classes (links to cards) and its suspect IDs.
   - **Ranking table:** the top 15 of `census_ranking`, with a "show all" button.
   - **Persons-of-interest table:** `census_poi`, with `life_limit` and the next measurement.
5. **Section `#beyond`**, "Beyond radiocarbon": cards with texts `beyond.title`, `beyond.lead`, `beyond.clocks`, `beyond.pathway`, `beyond.labels`, `beyond.chirality`, `beyond.distribution`, `beyond.complexity` (each card: what it measures and what question it answers that radiocarbon cannot).
6. **Section `#lab`**, "The lab": `lab.title`, `lab.lead`, and five cards (`lab.hl3`, `lab.foc`, `lab.oo`, `lab.ra`, `lab.lw`) with links (URLs in code).
7. **Footer:**
   - the provenance table (table, repository@tag, commit to 7 characters, sha256 to 12, link);
   - `foot.schematic`, `foot.coords`, `foot.trademark`, `foot.licence`, `foot.updated` (placeholder `{tag}`).

## Code layout

| File | Content |
|---|---|
| `src/js/i18n.js` | `t()`, language toggle, re-render on change; a built-in table of interface strings `ui.*` that `texts.js` may override |
| `src/js/model.js` | helpers over `HL3_DATA`: nature set, counts, group normalisation |
| `src/js/clock.js`, `candidates.js`, `cube3d.js`, `where.js`, `beyond.js`, `lab.js`, `footer.js` | one per view |
| `src/js/app.js` | wires everything after `DOMContentLoaded` |

**Rules for the code:**
- Classic scripts only (no ES modules), each wrapped in an IIFE exposing one object on `window.HL3`.
- `src/index.html` includes the libraries as `<script data-cdn="d3" src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"></script>`, then `topojson`, `three` and `orbit` in that order, with the URLs exactly as in `scripts/build.py`. They are followed by the marker comment `<!--WORLD-->` and the local scripts. Local files are included as `<link rel="stylesheet" href="css/style.css">` and `<script src="js/….js"></script>`. `scripts/build.py` inlines exactly these patterns. Opened directly, `src/index.html` works as it is: the libraries come from the CDN, and the world map is fetched from `window.HL3_WORLD_URL`, which the dev page sets in a small inline script that the build replaces.
- Colours for status:
  - measured: a strong colour;
  - bulk-only: lighter;
  - compound: distinct;
  - unmeasured: grey;
  - not-applicable: pale.

  Colour-blind safe; contrast AA.
- Responsive down to 360 px. Keyboard reachable. Each chart has a text alternative.
