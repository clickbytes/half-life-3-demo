# Site audit: the visualizations of half-life-3-demo ("The carbon clock") and what is already planned for them

**Scope and version.** Audited on 5 December 2026: `src/` at commit `39fc5ff` (local `main`; `src/` is byte-identical to `dcf0f25`, where the audit began) and the built one-file page `dist/half-life-3-demo-offline.html` (built 5 Dec 13:55, 1,468,511 bytes). All `path:line` anchors below are relative to the repository root, now `/home/ppotepa/git/lab/projects/earth-science/half-life-3-demo`, and refer to `39fc5ff`. When checked on 5 Dec the remote `main` was at `39176c2` (PRs #75 and #76 merged): there the class card lives in `src/js/card.js` (lines 70–132) instead of `src/js/candidates.js:115-183`, and `src/js/census.js` and `src/css/tokens.css` exist; `candidates.js` lines 1–113 are unchanged, so the grid anchors hold in both.

**Recheck on 6 December.** The remote `main` had moved to `f0328e2`: PRs #77 (cosmic theme), #78 (clocks' windows view) and #79 (texts v0.2) are merged on top of #75 and #76. The local `main` and `dist/` were still at `39fc5ff`. I exported `f0328e2` with `git archive` into `/tmp/claude-1000/s/943659236776/scratchpad/build-main`, built it there, and re-shot the key views (IDs N1–N6). Findings from that build are marked "on `f0328e2`". Between the two commits `cube3d.js`, `where.js`, `clock.js`, `beyond.js`, `lab.js` and `footer.js` are unchanged, and `candidates.js` lines 1–113 are unchanged, so those anchors hold. In `src/css/style.css` the anchored rules sit 3 lines higher on `f0328e2` (for example `table.grid` 92 → 89, `table.data` 141 → 138, `.cube-canvas` 113 → 110, `.site .dotsite` 128 → 125, `.svgchart text` 61 → 58, the hidden subtitle 165 → 162). In `src/index.html` the library script tags moved from 127–130 to 162–165, `#cand-counts` from 71 to 88 and `#cand-list` from 81 to 98.

**Method.** Headless Chromium on a copy of the offline file with a small injected probe (clicks, language, measurements); nothing in the repository was edited. Two harness limits matter for anyone repeating this: a screenshot taken after scrolling comes out blank, so lower sections were brought to the top by hiding earlier ones in the copy; and `--dump-dom` clamps the viewport to 500 px, so all 390 px measurements were taken inside a 390 × 844 iframe. Numbers marked "measured" come from that probe; "computed" come from my scripts over `src/data/data.js` or the CSS colours.

**Evidence index (screenshots).** IDs are used in the findings.

| ID | File | Shows |
|---|---|---|
| L0 | `/tmp/claude-1000/s/943659236776/scratchpad/shots/light-0.png` | desktop light: header, bomb curve |
| L1 | `/tmp/claude-1000/s/943659236776/scratchpad/shots/light-1.png` | pool slider, verdicts, counts paragraph |
| L2 | `/tmp/claude-1000/s/943659236776/scratchpad/shots/light-2.png` | 2D grid, world map |
| L3 | `/tmp/claude-1000/s/943659236776/scratchpad/shots/light-3.png` | site chips, ranking table |
| C1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/cube-hide.png` | 3D cube open, light, 1280 px |
| C2 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/d-cube.png` | 3D cube open, page's own dark theme |
| C3 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/cube-nolife.png` | cube filtered to the 6 measured classes |
| C4 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-cube.png` | cube at 390 px |
| F1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/filter-measured.png` | grid filtered to "measured" |
| P1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/pl-grid-list.png` | Polish, cell selected, class list |
| S1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/site-panel.png` | map with a site open |
| K1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/card-light.png` | class card DS05, desktop |
| B1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/beyond-lab-foot.png` | "Beyond radiocarbon" and "The lab" |
| T1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/poi-table.png` | persons-of-interest text and table |
| D1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/d-top.png` | dark theme: bomb curve |
| D2 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/d-grid-map.png` | dark theme: grid and map |
| M1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/mobile-top.png` | 390 px: header, bomb curve |
| M2 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-grid.png` | 390 px: candidates section |
| M3 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-map.png` | 390 px: map and chips |
| M4 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-rank.png` | 390 px: ranking table |
| M5 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-card.png` | 390 px: class card |
| M6 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-pool.png` | 390 px: pool slider and chart |
| M7 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/m-grid-pl.png` | 390 px, Polish: candidates section |
| M8 | `/tmp/claude-1000/s/943659236776/scratchpad/audit/out/d-m-grid.png` | 390 px, dark: candidates section |
| N1 | `/tmp/claude-1000/s/943659236776/scratchpad/audit2/out/n-cube-dark.png` | on `f0328e2`: cube, new dark theme, 1280 px |
| N2 | `/tmp/claude-1000/s/943659236776/scratchpad/audit2/out/n-cube-light.png` | on `f0328e2`: cube, new light theme |
| N3 | `/tmp/claude-1000/s/943659236776/scratchpad/audit2/out/n-grid-map-light.png` | on `f0328e2`: grid, census index, map, light |
| N4 | `/tmp/claude-1000/s/943659236776/scratchpad/audit2/out/n-windows-dark.png` | on `f0328e2`: the new clocks' windows view |
| N5 | `/tmp/claude-1000/s/943659236776/scratchpad/audit2/out/n-m-windows.png` | on `f0328e2`: clocks' windows at 390 px, Polish |
| N6 | `/tmp/claude-1000/s/943659236776/scratchpad/audit2/out/n-m-cube.png` | on `f0328e2`: cube at 390 px, dark |

Scripts behind the computed numbers: `/tmp/claude-1000/s/943659236776/scratchpad/audit/contrast.py` (contrast, colour-blind simulation), `/tmp/claude-1000/s/943659236776/scratchpad/audit/overlap.js` (cube occlusion), `/tmp/claude-1000/s/943659236776/scratchpad/inspect1.js` and `/tmp/claude-1000/s/943659236776/scratchpad/inspect2.js` (census cross-tabs, field usage).

## 1. Per view: what it answers, what the marks encode, what is hidden, and concrete defects

### Takeaway
The page has five graphics (bomb curve, pool curve, 2D grid, 3D cube, world map), three tables and eleven text cards. Only the two clock charts carry their message graphically; the candidates grid normalises every cell to the same bar length and wastes its widest column on a category that is empty by definition, the map shows 9 identical dots that cover none of the top-15 ranked classes, and the ranking, persons-of-interest, "beyond" and "lab" views are text or tables.

### Cited Findings

**Clock: bomb curve** (`src/js/clock.js:19-58`)
- It answers "how did radiocarbon in air change from 1940 to 2026", as a shape only: x = year, linear, 1940–2026; y = F¹⁴C, 0.95–2.0; one line; a dashed reference at F = 1; an orange dot and dashed vertical at the selected year; a text readout below; an italic label "Schematic: shape of the curve only" inside the plot — `src/js/clock.js:7,24-25,32-37,43`; L0.
- Defect: the y-axis title "F¹⁴C" is drawn at (12, 12) and collides with the top tick label "2.0" (tick at y = 16) — `src/js/clock.js:30`; visible in L0 and D1.
- Defect: nothing the caption says is marked on the chart (start of the rise in 1955, the 1963–1964 peak, the test ban, "today is back near 1"); the only marks are the curve and the selected dot — caption in `src/js/texts.js:105`; L0.
- Defect: a visible kink at 2000 is an artefact of the piecewise schematic function, not an event — `src/js/clock.js:14-15`; L0.
- Defect: the readout and the hidden table print two-decimal values taken from the schematic ("Year 1964: F¹⁴C = 1.90") — `src/js/clock.js:43,54-57`; L0.
- Defect: the F = 1 baseline is drawn in `--line`, 1.37:1 against the light background and 1.62:1 against the dark one (computed) — `src/css/style.css:65`.
- Defect: the selected-year dot uses `--st-compound`, the colour that means "compound by compound" in the candidates legend — `src/css/style.css:66`.
- Defect at 390 px: the SVG has a fixed 760-unit viewBox and 12 px text, so axis text renders at 5.7 px (measured) — `src/js/clock.js:23,26`, `src/css/style.css:61`; M1.
- Good: keyboard arrows move the year, the readout is a live region, and a hidden table gives a value every five years — `src/js/clock.js:48-57`, `src/index.html:41`.

**Clock: source-pool slider** (`src/js/clock.js:60-94`)
- It answers "how old would something alive look if its food carries this much radiocarbon": a native slider 0.50–1.20 (step 0.01), a result sentence, the curve age = −8033·ln F for 0.5–1.0, a dashed flat line at 0 for 1.0–1.2, and a dot at the slider value — `src/index.html:50`, `src/js/clock.js:17,68-69,83-87`; L1.
- Hidden: the slider stops at F = 0.5, so the largest apparent age it can show is about 5,570 years; the "radiocarbon-dead" end (near 0) named in the section's own text cannot be reached — `src/index.html:50`, `src/js/texts.js:103`.
- Hidden: the text names deep-ocean life, hard-water lakes, caves and vents, but no real pool is marked on the F axis — `src/js/texts.js:108`; L1.
- Defect: the y-axis title "Apparent age (years)" at (8, 10) collides with the tick "6,000" — `src/js/clock.js:82`; L1.
- Defect at 390 px: axis text renders at 5.1 px (measured); the chart is 320 × 93 px — M6.
- Defect: the chart's accessible name is the title plus the whole explanatory paragraph, and there is no table alternative — `src/js/clock.js:78`.
- The five verdicts are a bullet list; no view assigns a verdict to any class or suspect — `src/index.html:58-65`.

**Candidates: 2D grid** (`src/js/candidates.js:66-113`)
- It answers "in which setting and organisation do the 97 classes sit, and how well is each group measured": an HTML table of 5 settings × 6 organisations; each cell is a button holding a 10 px stacked bar whose segments are sized by `flex: count`, and the cell's count as a number; empty cells are dashed and disabled; two dropdown filters; a click lists the cell's classes in a panel below — `src/js/candidates.js:30-44,72-93,96-108`, `src/css/style.css:96-102`; L2.
- Defect (empty column): no class among the 97 has the organisation `dispersed-molecules`, so the whole column "Dispersed molecules (reference)" is five dashes, and it is the widest column, 243 px of the 855 px of data columns at 1280 px (measured) — `src/js/model.js:15`; L2. The v0.2 specification makes `dispersed` a reason for being outside the 97, so the column cannot fill — `docs/VIEWS-0.2.md:70`.
- 22 of 30 cells are occupied (computed).
- Defect (bar length means nothing across cells): every bar spans its cell, so one unmeasured class is a 92 px bar (Atmosphere / Compartment), six unmeasured classes are 98 px (Ocean / Gel), and one measured class is 16–26 px depending on the cell (measured at 1280 px) — `src/js/candidates.js:80-83`.
- Consequence: summed over the grid, bar length is 65.1% unmeasured, 24.4% bulk, 4.7% measured, 0.8% compound, 5.0% not applicable, against true shares of 55.7%, 29.9%, 6.2%, 1.0% and 7.2% (measured and computed).
- Hidden: the six measured classes appear as five small dark segments in five different cells and are never added up; there are no row totals, column totals or grand total — L2.
- Hidden: with the status filter set to "measured" the grid shows five cells with full-width bars and counts 1, 1, 2, 1, 1, with no denominator — `src/js/candidates.js:67,75`; F1.
- Hidden: relation to life is only a dropdown filter; no view shows its breakdown (39 made by life, 28 hosts life, 17 made without life, 9 not known, 2 no life detected, 2 mixed; computed) — `src/js/candidates.js:38-40`.
- Defect: in the class list the status is a colour swatch marked `aria-hidden` with no text, so status is colour-only there and absent for a screen reader — `src/js/candidates.js:105-106`; P1.
- Defect: clicking a selected cell to deselect it rebuilds the grid and restores focus only when a cell is selected, so keyboard focus is lost — `src/js/candidates.js:88`.
- Defect: the class list opens below the grid without a focus move or a live region — `src/index.html:81`.
- Defect at 390 px: the table has `min-width: 640px` inside a 362 px container, so about 2.5 of 6 columns are visible, and the grid starts about 690 px below the section heading, after the filters and legend — `src/css/style.css:92`; M2.

**Candidates: class card** (`src/js/candidates.js:115-183`; on remote main `src/js/card.js`)
- It answers "what does the census say about this class": a modal with nine label–value rows and collapsed notes, all text — `src/js/candidates.js:141-166`; K1.
- Raw codes reach the reader: "nm-um", "not-read", "D14C", "AMS ~GBP250-500 per sample, indicative" — `src/js/candidates.js:153,157,161`; K1.
- Reading-level strings containing the word "UNVERIFIED" are rendered for FW06, DS05, DS10 and DS18 (computed); K1 shows "title and citation only (abstract not read: UNVERIFIED)" for DS05 — `src/js/candidates.js:157,160`.
- The source pool and offset are text only; an offset is read for 1 of the 97 (GP01, "older"), and `source_pool_d14c` is "not-read" for all 97 (computed) — `src/js/candidates.js:150,158`.
- Good: focus trap, Escape, and focus returned to the opener — `src/js/candidates.js:124-133,168-183`.

**Where: world map** (`src/js/where.js:22-94`)
- It answers "where on Earth are the sites the census names": a Natural Earth projection of the whole globe in a 960 × 480 viewBox; 9 sites as identical orange dots (r = 6) with an invisible hit circle (r = 15); a tooltip with the name on hover or focus; a click opens a panel with the site's kind, class ids and suspects; the same 9 sites repeat as chips below — `src/js/where.js:11,27,41-65,68-94`, `src/css/style.css:127-128`; L2, S1.
- Hidden: no labels on the map and one colour and size for all dots, so status, the two persons of interest (Nankai, Atlantis Massif) and rank are not shown — L2.
- Disconnect from the ranking: the 9 sites cover 12 of the 97 classes; none of the top-15 ranked classes has a site; the best-ranked class with a site is GP07 at rank 30, then DS11 at 33; DS02, DS03, DS04 and DS09 are not in the ranking at all; Dallol has no census class, only suspect S15 (computed from `sites` and `census_ranking`).
- 7 of the 17 suspects are reachable from the map; S01–S07, S11, S12 and S14 appear nowhere on the page (computed).
- Defect: the dot colour is `--st-compound`, the "compound by compound" status colour — `src/css/style.css:128`.
- Defect: the panel lists classes as bare ids ("DS01 DS02 …"); the structure name is only in a `title` attribute — `src/js/where.js:83`; S1.
- Defect: 9 points occupy a 1060 × 530 px figure at desktop; at 390 px the map is 362 × 181 px, dots are 4.5 px wide and hit targets 11.3 px (measured) — L2, M3.
- Defect: focusable `role="button"` sites sit inside an SVG with `role="img"` — `src/js/where.js:30,42`.

**Where: ranking table** (`src/js/where.js:107-124`)
- It answers "what to measure first": 7 columns (rank, structure, relation, status, next measurement, method, cost); the top 15 of 84 rows with a "show all" button; long cells are cut at 110 characters into a disclosure — `src/js/where.js:96-100,108,113-123`; L3.
- Hidden: `priority`, `prior_change` and `access` are not shown, although the paragraph above explains the rule in words — `src/js/texts.js:161`.
- Hidden ties: 84 ranks carry only 27 distinct priority values; rank 1 is 0.188, ranks 2–3 are 0.104, ranks 5–9 are all 0.083 (computed).
- Other facts a chart could carry: cost runs from £800 to £40,000, median £2,400; the top 15 are 11 unmeasured and 4 bulk-only classes; none comes from the deep (DS) or space (SP) groups (computed).
- Defect at 390 px: `min-width: 760px` in a 362 px container shows about 2.5 of 7 columns; cost and next measurement are off-screen — `src/css/style.css:141`; M4.

**Where: persons-of-interest table** (`src/js/where.js:126-136`)
- Two rows (DS11, DS05) × 6 columns; the detection-limit quote is cut at 140 characters into a disclosure — `src/js/where.js:131-135`; T1.
- Hidden: their score (0.0156 and 0.0025) and their place in the main ranking (33 and 69) — computed from `census_poi` and `census_ranking`.

**Beyond radiocarbon** — six text cards, no figure; the clocks' time scales are in prose — `src/js/beyond.js:5-15`, `src/js/texts.js:173`; B1.

**The lab** — five text cards with links; the brief asked for "five repositories as one map of questions" — `src/js/lab.js:6-14`, `docs/BRIEF.md:61`; B1.

**Provenance footer** — a table of 6 files (table, repository@tag, commit, sha256, link); it lists `bomb_profiles` and `exchange`, which no view uses — `src/js/footer.js:11-17`.
- The brief says every number links to its record, tag and file; numbers on the page are plain text, and provenance is per file in the footer — `docs/BRIEF.md:16`, `src/js/candidates.js:18-22`.

**Recheck of the views above on `f0328e2`**
- The grid keeps its encoding and its empty "Dispersed molecules" column; not-applicable is now hatched; a collapsed "The full census: all 140 rows" index follows the grid — N3.
- The map is unchanged; its dots are still the "compound" orange — N3; `src/css/style.css:125` on `f0328e2`.
- The clock charts are unchanged (same file).

**New on `f0328e2`: the clocks' windows view** (`src/js/windows.js`, 384 lines; section `#windows` at `src/index.html:127`)
- It answers "which clock reads which span of time": a log axis from 1 day to 4.6 Gyr; 16 rows, one per method, sorted by the middle of the window; fill, outline, dashes and hatching for the kind of method; white ticks for half-lives; a shaded band for the bomb pulse; the window in words beside each bar; a detail panel on hover or focus; the same data as a table in a disclosure — N4.
- Defect (the page's own subject has no bar): the radiocarbon row's `window_from` is blank in `data/clocks.csv`, and a bar is drawn only when both ends are filled, so carbon-14 appears as a small end cap at 55 kyr, a half-life tick and the words "read up to 55 kyr; younger end not read". Lead-210 and thorium-230/uranium-234 are drawn the same way, and chlorine-36 shows "window not read" under the raw label "36Cl" — `src/js/windows.js:74,249-251`; `data/clocks.csv` (4 of 16 rows have a blank end); N4.
- Defect (collisions): "mid-20th century – to the present" runs over half-life ticks, and "historical – beyond the Archean" is printed on its own hatched bar — N4.
- Defect at 390 px: the 104 px label margin clips long method names on the left, lead-210's note overlaps its row label, and window texts from the CSV stay English in the Polish page ("several hundred thousand", "decades – millions of years") — `src/js/windows.js:28,223`; N5.
- Good: the chart is drawn at container width, so its text stays 12 px at 390 px (measured), unlike the two clock charts; kinds are told apart by pattern; rows use a roving `tabindex`; there is a table alternative — `src/js/windows.js:257,297,342`.

### Inferences
- The ranking's three inputs and its ties are the clearest case of a table where a chart would carry the point: the rule is a trade-off (how much a result could change, access, cost), and the page shows only its sorted outcome.
- The map and the ranking answer different questions under one heading. The map shows well-known extreme sites; the ranking's top is soils, corals, shells and snow, which have no place on the map.
- A two-decimal readout from a schematic curve can be read as data, even with the "schematic" label in the plot.
- The card rendering "UNVERIFIED" may conflict with the spirit of gate G1, though G1 names the markers `[P]`, `[U]`, `[A]` and local tables, not census free text. I did not find a rule that settles it.

### Gaps
- I did not test with a real screen reader or on a physical phone; touch behaviour is read from the code.
- I did not check the grid, map or tables at widths between 390 and 1280 px.

## 2. Does the page deliver the five-step story, and where is "6 of 97" visible at a glance?

### Takeaway
All five steps are present in order, but only step 1 is shown; steps 2 to 5 are told in paragraphs, a table or cards. "6 of 97" appears once, as a bold digit in a paragraph; no mark on the page encodes it as a part of a whole.

### Cited Findings
- Step 1 (what radiocarbon is and can say): the clock section with two charts and the verdict list — `src/index.html:34-66`; L0, L1.
- Step 2 (how many kinds of structure): one sentence (131 classes, 97 natural) and the grid by setting × organisation — `src/js/texts.js:118`, `src/js/candidates.js:21`; L1, L2.
- Step 3 (how few are measured): the paragraph "Of the 97 natural classes: **6** were measured on the structure itself, **29** only as a bulk fraction, **1** compound by compound, **54** not measured…, **7** do not apply", plus the grid's colours — `src/js/texts.js:119`, `src/js/candidates.js:22`, `src/index.html:71`; L1.
- Step 4 (where the gaps are worth filling): the map of 9 sites, the ranking table, the persons-of-interest table — `src/index.html:84-101`; L2, L3, T1.
- Step 5 (what other measurements add): six text cards — `src/index.html:103-107`; B1.
- The only place "6 of 97" is stated is that paragraph; in the grid the six are five dark segments, 107 px of 2,269 px of bar length at 1280 px (4.7%), spread over five cells (measured).
- The header subtitle asks the question ("which have had their own radiocarbon measured, and which are still silent?") without a number, and it is hidden at widths up to 560 px — `src/js/texts.js:100`, `src/css/style.css:165`; M1.
- "Not life" is carried by text in several places: the clock lead ("It does not tell us whether something is alive"), the person-of-interest verdict ("a reason to look, not a finding"), the persons-of-interest paragraph ("Neither has its own carbon measured"), and the lab card ("Nothing in it claims that such life has been found") — `src/js/texts.js:102,115,163,184`.
- The offset from the source pool, which the brief treats as the meaningful reading, is known for 1 of the 97 and appears as a last sentence in the counts paragraph — `docs/BRIEF.md:40`, `src/js/texts.js:119`.

### Inferences
- A reader who skims figures and skips paragraphs leaves the candidates section with "a grid that is mostly grey", not with "6 of 97".
- The caveats against "they found life" are all textual. The graphics neither help nor hurt: nothing visual marks the persons of interest as unmeasured candidates, and the map gives them the same dot as every other site.
- The vocabulary (candidates, suspects, persons of interest) leans on a detective metaphor; the page relies on prose to keep it from reading as a discovery.

### Gaps
- I did not test comprehension with readers; the statements about what a skimming reader takes away are inference.

## 3. The 3D cube: does it show anything the 2D grid cannot?

### Takeaway
The cube adds one thing: relation to life as a third axis. In its default view it cannot be read: 6 of 17 tick labels and 2 of 3 axis titles fall outside the canvas at desktop width, sphere colours do not match the legend, 16 spheres are hidden behind others, and nothing ties a sphere to its cell. It has no keyboard access and captures wheel and touch scrolling.

### Cited Findings
- Design: axes are setting (x, 5) × organisation (y, 6) × relation to life (z, 6); one sphere of radius 0.17 per class, jittered inside its cell and coloured by status; a wireframe box; HTML labels projected each frame; OrbitControls with pan disabled — `src/js/cube3d.js:8,57-59,66-87,111-128,164-169`.
- What it adds: the relation-to-life axis. Of 180 cells, 44 are occupied (15 with one class, 17 with two, 6 with three, 3 with four, 3 with six); the whole organisation layer "Dispersed molecules" is empty (computed).
- Defect (framing): the camera at (8.5, 5.5, 10.5) with a 42° field of view cuts the bottom of the box. At 1280 px the labels "Atmosphere and ice", "Deep subsurface…", "Space…", "No life detected", "Not known", "Mixed sources" and the axis titles "Setting" and "Relation to life" lie below the canvas edge and are clipped (measured positions; visible in C1 and C2) — `src/js/cube3d.js:55-56`, `src/css/style.css:113`.
- Defect (framing at 390 px): only "Ocean" and "Hosts life" are fully visible of 17 tick labels, and no axis title is; organisation labels are cut on the left ("eference)", "particle", "twork") — measured; C4.
- Defect (colour): rendered sphere colours differ from the legend. Light theme: bulk `#86b9e3` renders about `#b0f4ff`, unmeasured `#858585` renders `#b5b5b5`, and not-applicable `#e8e8e8` renders `#ffffff`, the same as the card background. Dark theme: unmeasured `#8f979f` renders `#c2cdd8`, lighter than the legend's "measured" (pixels sampled from C1 and C2) — lights at `src/js/cube3d.js:61-64`.
- Defect (occlusion): 20 pairs of spheres intersect in 3D (centre distance below one diameter); at the default camera 78 pairs overlap on screen and 16 spheres have their centre covered by a nearer one; 4 of the 6 measured classes (AT07, AT19, GP03, GP04) are overlapped (computed from the page's own hash and positions) — `src/js/cube3d.js:25-29,83`.
- Defect (no reference): there are no cell boundaries, grid planes or drop lines, so a sphere's three categories cannot be read; with the filter on "measured", six spheres float in an empty box — C3.
- Defect (size): projected sphere diameter is 12.5–21.4 px at 1280 px and 7.6–13.0 px at 390 px (computed), and labels are 11 px — `src/js/cube3d.js:75,143`, `src/css/style.css:116`.
- Defect (keyboard): the canvas has no `tabindex` and the file registers no key handler; OrbitControls' key listener is never attached; a card opens only on pointer-up — `src/js/cube3d.js:48-53,93-100`.
- Defect (text alternative): the canvas is labelled only "3D view", and switching to 3D hides the grid, so the hint "The grid above has the same data" is wrong while the cube is shown — `src/js/cube3d.js:51-52`, `src/js/candidates.js:59-64`, `src/js/i18n.js:21`; C1.
- Defect (scroll capture): OrbitControls calls `preventDefault` on the wheel, and the wrapper sets `touch-action: none`, so wheel or one-finger scrolling over the 340–560 px canvas zooms or rotates instead of moving the page — `src/css/style.css:113`; OrbitControls r147 as inlined in the offline file.
- Defect (touch): the hover tooltip never appears on touch; a tap opens a card only if it hits a sphere of about 8–13 px — `src/js/cube3d.js:181-185,93-100`.
- Good: rendering is on demand (no animation loop), the cube pauses off-screen, and the 2D grid is the fallback without WebGL — `src/js/cube3d.js:13-23,154-171`.
- Planned changes to the cube are limited to the lens overlay: classes without lens rows drop to opacity 0.2 and classes with a lens at level A get a wireframe shell — `docs/VIEWS-0.2.md:145`.
- Recheck on `f0328e2`: `cube3d.js` is unchanged and every defect above is still there in the new theme: the same labels are clipped at 1280 and 390 px, the hint still says "The grid above has the same data", and the canvas still has no `tabindex` (measured) — N1, N2, N6.
- What the new palette changes in the cube: in the dark theme the six measured classes are yellow and stand out; not-applicable spheres are flat-coloured (hatching exists only in CSS) and are now visible against the panel in the light theme — N1, N2.

### Inferences
- The one thing the cube adds can be shown in 2D. Relation to life has six values, two of which hold 2 classes each; a faceted or grouped 2D layout would show the same cross-tabulation without occlusion.
- The colour mismatch most likely comes from ambient light 0.75 plus directional light 0.7 on a Lambert material, which pushes light colours to white.
- The weight argument points the same way: three.js and OrbitControls are 43% of the offline file (see section 6) for a view that is hidden by default.

### Gaps
- I did not rotate the cube to search for a better default angle; the findings describe the default camera only.
- I did not test on a device with real touch input.

## 4. Which loaded data are used by no view?

### Takeaway
Two whole tables (`bomb_profiles`, `exchange`) and most analytical fields are loaded and never drawn. The fields named in the task that do reach the page reach it only as text in the class card; none is encoded in a chart.

### Cited Findings
- `window.HL3_DATA.tables` holds `bomb_profiles` (190 rows), `census` (140), `census_poi` (2), `census_ranking` (84), `exchange` (28), `suspects` (19) — computed.
- `bomb_profiles` is used by no view; `clock.js` mentions it only in a comment. It holds 10 radial profiles (F at r = 0.0 … 1.0 for ten growth scenarios) and 180 scenario pairs with a χ² verdict "distinguishable" or "not distinguishable" for four spot counts (3, 10, 30, 100) — `src/js/clock.js:10`; computed.
- `exchange` is used by no view. It holds 28 cases, 23 of them iron, with verdicts "within the old material" (14), "beyond the old material" (4) and "not computable" (10) — computed.
- `suspects`: only `title` is shown, in the map's site panel, for the 7 suspects tied to a site; `verdict` (13 no-record, 3 not-applicable, 3 incomplete), `carbon` and `claim` are unused — `src/js/where.js:86-88`; computed.
- Census fields shown only as text in the card: `scale`, `n_min`, `n_max`, `source_pool`, `offset_code`, `life_limit` (also in the persons-of-interest table), `cost_indicative`, `carbon_code` — `src/js/candidates.js:148-161`, `src/js/where.js:133`.
- Census fields used nowhere: `component_kind` (42 mixed, 19 mineral-organic, 14 aromatic-humic, 10 polysaccharide, 7 peptide, 4 lipid, 1 nucleic acid), `access`, `prior_change`, `separable` (65 partly, 26 no, 6 yes), `samples_needed`, `n_kinds`, `n_source_pools` (18 one, 51 two, 25 three, 3 four), `source_pool_d14c` ("not-read" for all 97), `ug_c_per_unit` (filled for 8), `poi_gate` — computed over the 97.
- Ranking fields used nowhere: `prior_change` (50 at 0.5, 32 at 0.1, 2 at 1), `access` (16 at 1, 43 at 3, 25 at 10), `priority` — computed.
- `census_poi` fields used nowhere: `score`, `access`, `source_pool` — `src/js/where.js:131-135`.
- Value distributions that limit what a chart can show: `carbon_code` is "not-read" for 75 of 97 (11 mixed, 4 old, 7 not applicable); `offset_code` is "not-read" for 96; `life_limit` has a real value for 22 — computed.
- Weight: the two unused tables are 84,478 bytes of JSON, 24% of `data.js`; the 43 census rows outside the 97 are another 64,929 bytes — computed.

### Inferences
- `bomb_profiles` has a planned use: the v0.3 profile view computes profiles in JS and uses the table as its parity test (#30, #31).
- `exchange` has no planned view that I could find. The brief's view 6 ("Form without material") is named in the roadmap as restored "as card sections", but no issue mentions it or the table.
- The ranking inputs, the suspects' verdicts and `component_kind`, `separable`, `n_source_pools` are not named in any issue I read either.

### Gaps
- Field usage was found by pattern search over `src/js/*.js` and then read by hand for the fields in the task; a field read through a computed property name would be missed, and I saw none.

## 5. Mobile (390 × 844), the page's own dark theme, and Polish

### Takeaway
Nothing overflows the page at 390 px and the dark theme and Polish texts break no layout, but on a phone every graphic except the slider is either illegible or mostly off-screen. Polish pages show all census content in English.

### Cited Findings
**Mobile, 390 × 844**
- No element is wider than the viewport; the nav, grid, ranking, persons-of-interest and provenance tables scroll sideways inside their own containers (nav 737 px, grid 640, tables 760, provenance 640, in 362–390 px) — measured.
- The page is 12,239 px tall in English, 14.5 screens (13,083 px in Polish) — measured.
- Chart text: 5.7 px on the bomb curve and 5.1 px on the pool chart — measured; M1, M6.
- Grid: about 2.5 of 6 columns visible — M2. Ranking table: about 2.5 of 7 columns — M4.
- Map: 362 × 181 px, dots 4.5 px, hit targets 11.3 px — measured; M3.
- Cube: 362 × 340 px, most labels clipped (section 3) — C4.
- The card works: one column, sticky title and close button — `src/css/style.css:162`; M5.
- The subtitle that states the page's question is hidden — `src/css/style.css:165`; M1.
- Recheck on `f0328e2` at 390 px: the bomb and pool charts are unchanged (5.7 and 5.1 px text), the map is unchanged, and the nav now scrolls over 896 px for six links; the header holds two switches, the title wraps to two lines, and header plus nav take about 125 px of the 844 px screen; with the cube open the page is 16,971 px tall (measured) — N5, N6.

**Dark theme (the page's own, via `prefers-color-scheme`)**
- It applies only by system setting; there is no switch — `src/css/style.css:8-14`. A switch is planned in #17.
- No layout or legibility break in the header, charts, grid, map, tables or card — D1, D2, M8.
- Lightness order flips: "measured" is the lightest blue (L* 70), "bulk" a darker blue (L* 45), and "unmeasured" grey (L* 62) is nearly as light as "measured"; grey bars are the brightest large marks in the grid — computed; D2.
- Not-applicable is `#2c3139` on a `#1b1f26` card, 1.26:1, saved in 2D by a 3.15:1 outline and nearly invisible in the cube — computed; C2.
- A system theme change at runtime refreshes only the cube's colours; the D3 charts use CSS variables and follow on their own — `src/js/app.js:32-36`.

**Polish**
- No layout break observed at 1280 or 390 px; the page is 2.5% taller at desktop (8,821 against 8,605 px) and 7% taller at 390 px — measured; P1, M7.
- At 390 px the Polish column headers wrap to three lines in columns as narrow as 46 px — measured; M7.
- All census content stays English inside the Polish page: structure names in the class list, every card value, the map's site names and kinds, suspect titles, the ranking's "next measurement" and method — P1 shows a Polish heading over English class names; `src/js/candidates.js:106`, `src/js/where.js:79,88,118`.
- The v0.2 specification keeps lens `object` and `result` as English text too — `docs/VIEWS-0.2.md:102`.

### Inferences
- On a phone the reader gets the story from the paragraphs alone; the graphics do not survive the width.
- In the dark theme the "nothing measured" state is visually the most present. That matches the message ("most is unmeasured") but reverses the usual rule that missing data recedes; the planned palette changes this (section 7).

### Gaps
- The v0.2 acceptance tests name 360 px; I tested 390 px only.
- I did not screenshot the Polish card or the Polish ranking table.

## 6. Accessibility and performance against gate G6

### Takeaway
Text contrast passes AA in both themes and the five status colours stay distinguishable under simulated colour blindness, but two status fills fail the 3:1 non-text threshold in the light theme, status is colour-only in the bar segments and the class list, and the cube is unreachable by keyboard. The offline file is 1.40 MiB, 43% of it three.js.

### Cited Findings
**Contrast (computed with the WCAG formula from `src/css/style.css:2-3,10-11`)**
- Text passes AA everywhere checked. Light: body 15.8:1, muted 6.7:1, links 6.4:1, pressed button 6.7:1. Dark: 15.2:1, 8.3:1, 8.8:1, 8.7:1.
- Status fills against the card, light theme: measured 7.49, bulk 2.09, compound 4.79, unmeasured 3.69, not-applicable 1.23 with an outline at 2.35. Bulk and the not-applicable outline are below 3:1.
- Status fills against the card, dark theme: measured 7.18, bulk 3.09, compound 6.70, unmeasured 5.58, not-applicable 1.26 with an outline at 3.15.
- Structural lines in `--line` (cell borders, the F = 1 baseline, the cube's box) are 1.4:1 in light and 1.5:1 in dark.
- Map dots against land: 3.44:1 light, 4.30:1 dark.

**Colour-blind safety (Machado 2009 simulation, severity 1.0, CIEDE2000; computed)**
- Every pair of the five statuses keeps a distance of at least 19 in normal vision and under protanopia, deuteranopia and tritanopia, in both themes. The closest pairs are measured against unmeasured in dark (18.9) and bulk against not-applicable in light under protanopia (19.4).
- Several pairs have nearly equal luminance, so they merge without hue: dark measured against compound 1.07:1 and against unmeasured 1.29:1; light compound against unmeasured 1.30:1.
- Status is carried by colour alone in the bar segments (counts per status are only in the `aria-label`) and in the class list — `src/js/candidates.js:76-83,105-106`.

**Keyboard**
- 90 focusable elements at load: header 7, clock 2, candidates 25, where 43, lab 5, footer 7, skip link 1 — measured.
- Grid: reachable; 22 cell buttons with full `aria-label`s and `aria-pressed`; focus is lost on deselect — `src/js/candidates.js:76-88`.
- Map: reachable; 9 sites with Enter and Space, then the same 9 as chips, 18 stops for 9 sites — `src/js/where.js:42-48,61-65`.
- Cube: not reachable (section 3).
- Bomb chart: focusable with arrow and page keys; card: trapped focus and Escape — `src/js/clock.js:48-51`, `src/js/candidates.js:124-133`.
- The grid's scroll container has no `tabindex`, unlike the three table containers; it holds focusable buttons — `src/index.html:78,96,100,118`.

**Text alternatives and roles**
- Bomb curve: caption as label plus a hidden table — `src/js/clock.js:27,54-57`. Pool chart: a long label, no table — `src/js/clock.js:78`. Map: chips list — `src/js/where.js:61-65`. Cube: label "3D view" only — `src/js/cube3d.js:51-52`.

**Motion**
- Nothing animates; the cube renders on demand. Smooth scrolling is turned off in CSS under `prefers-reduced-motion`, but one script call asks for smooth scrolling explicitly — `src/css/style.css:16,167`, `src/js/where.js:93`.

**Weight (measured from the built files)**
- Offline file: 1,468,511 bytes, 379,730 gzipped. `dist/index.html`: 439,430 bytes, 87,543 gzipped.
- Share of the offline file: three.js 607,951 (41.4%), OrbitControls 26,879 (1.8%), D3 279,847 (19.1%), data 347,042 (23.6%), world map 107,852 (7.3%), texts 27,382, the site's own scripts 47,249 (3.2%), CSS 12,005.
- three.js and OrbitControls load eagerly as plain script tags in the online build too — `src/index.html:129-130`.
- 1,120 DOM nodes at load; no script errors in any scenario run — measured.
- On `f0328e2`: the offline file is 1,569,703 bytes (408,261 gzipped); data grew to 379,682 bytes and texts to 50,705; three.js is still loaded eagerly — `src/index.html:164-165` there; measured from the scratch build.
- On `f0328e2`: 2,788 DOM nodes and 272 focusable elements in the DOM, about 143 of them inside the closed census index; no script errors — measured.

### Inferences
- G6 is not met on three counts at `39fc5ff`: non-text contrast of two statuses in light, colour-only status in two places, and the cube's keyboard reach. The first is addressed by the merged palette (section 7); I found no issue for the other two apart from the general audits #27 and #55.
- The explicit smooth-scroll call probably ignores the CSS reduced-motion rule; I did not test it in a browser with reduced motion set.
- Loading three.js only when the 3D toggle is pressed would cut the offline file's parse cost for most readers; issue #63 already plans that pattern for 3Dmol.js.

### Gaps
- No Lighthouse or axe run, no screen-reader test, no load-time measurement.
- WCAG target-size was judged from measured pixel sizes, not from a tool.

## 7. What is already planned: issues, specifications, worktrees and data tables

### Takeaway
Versions 0.2 to 0.6 are specified as 51 issues (5 epics and 46 tasks). They add a theme and a clocks chart (both merged by 6 December), a lens layer, a profile view, a pools view, a history strip, the Lost City case file, components in cards, and a scroll narrative. None of them changes the grid's encoding, the map, the ranking table, the mobile layout, or adds a headline figure for "6 of 97".

### Cited Findings
**State on 5 December.** Issues #2–#56, #62, #63, #67, #71 exist; PRs #57–#61, #64–#66, #68–#70, #72–#76 are merged and #77 (cosmic theme) is open — `gh issue list` and `gh pr list` on clickbytes/half-life-3-demo. The worktrees named in the task (15, 19, 22, 23, 24, 67, 71) were gone; their branches are merged. Present then: 16, 17, 18, 20, 21. The issue lines below give the state on 5 December.

**State on 6 December.** #17, #20 and #21 are closed (PRs #77, #78 and #79 merged; remote `main` at `f0328e2`). The open v0.2 tasks are #26 (lens layer), #27 (review) and #28 (release). In v0.3 to v0.6 everything is open except the data tasks #22, #23, #24 and #67. Worktrees under `/home/ppotepa/git/lab/worktrees/half-life-3-demo`: 16, 17, 18, 20, 21, 25, 26 and `release`. Worktree 25 (`research/25-fluxes`) has uncommitted changes to `data/fluxes.csv` and a new `data/fluxes-pending.csv`. Worktree 26 (`research/26-lenses`) has merged `main`, edits `docs/VIEWS-0.2.md`, and has an uncommitted change to `scripts/build_data.py`; it holds no `src/js/lenses.js` yet. `release` sits at the merge of PR #78 — `git` and `gh` read-only checks, 6 December.

**v0.2 — epic [#3](https://github.com/clickbytes/half-life-3-demo/issues/3)**, specified in `docs/VIEWS-0.2.md`
- [#15](https://github.com/clickbytes/half-life-3-demo/issues/15) (closed): the v0.2 specification.
- [#16](https://github.com/clickbytes/half-life-3-demo/issues/16) (closed): new palette in `src/css/tokens.css`, checked in CI. Measured becomes yellow `#F0E442` on dark and indigo `#101543` on light; bulk stays blue, compound orange; not-applicable is always hatched. The file is not linked from the page until #17 — `docs/VIEWS-0.2.md:11-38`.
- [#17](https://github.com/clickbytes/half-life-3-demo/issues/17) (open, PR #77): static starfield canvas, nebula gradients in headers, a dark/light switch, no colour literals, no motion — `docs/VIEWS-0.2.md:40-57`.
- [#18](https://github.com/clickbytes/half-life-3-demo/issues/18) (closed): a card for all 140 census rows with a badge and reason for rows outside the 97, a deep link `#card=<id>`, and a collapsed index table of every row with a filter — `docs/VIEWS-0.2.md:59-90`.
- [#19](https://github.com/clickbytes/half-life-3-demo/issues/19) and [#71](https://github.com/clickbytes/half-life-3-demo/issues/71) (closed): `data/clocks.csv`, 16 dating methods with half-lives and windows; 36Cl still pending.
- [#20](https://github.com/clickbytes/half-life-3-demo/issues/20) (open; `windows.js`, 362 lines, uncommitted in worktree 20): a new section after "Beyond": one bar per method on a log time axis from 1 day to 4.6 Gyr, pattern instead of colour, radiocarbon and the bomb window highlighted, a detail panel, arrow-key rows, a table alternative, and a line on where radiocarbon is blind — `docs/VIEWS-0.2.md:167-177`.
- [#26](https://github.com/clickbytes/half-life-3-demo/issues/26) (open): the lens layer: five toggles; glyph counts "◆ k" and "◇ m" added to grid cells; dimming and wireframe shells in the cube; a recount table (any, two or more, one at level A, two at level A × in the 97, outside, all); a class × lens matrix; a lens section in the card — `docs/VIEWS-0.2.md:92-149`.
- [#21](https://github.com/clickbytes/half-life-3-demo/issues/21) (open; worktree 21 adds 324 lines of texts), [#27](https://github.com/clickbytes/half-life-3-demo/issues/27) review, #28 release.

**v0.3 — epic [#4](https://github.com/clickbytes/half-life-3-demo/issues/4)** (specification #29 not written)
- [#30](https://github.com/clickbytes/half-life-3-demo/issues/30): port the bomb-profile model to JS with a parity test against `bomb-profiles.csv`.
- [#31](https://github.com/clickbytes/half-life-3-demo/issues/31): view: a year slider 1950–2026, a growth-mode selector, a spot-size selector, and a "distinguishable / not" verdict, with the schematic label always visible.
- [#22](https://github.com/clickbytes/half-life-3-demo/issues/22) (closed): `data/laser.csv`, 3 rows of laser-ablation spot size and carbon mass.
- [#23](https://github.com/clickbytes/half-life-3-demo/issues/23) and [#67](https://github.com/clickbytes/half-life-3-demo/issues/67) (closed): `data/pools.csv`, 9 carbon pools with stocks; Δ14C filled for 3 of them (permafrost, marine DOC, fossil fuel).
- [#32](https://github.com/clickbytes/half-life-3-demo/issues/32): view: pools as proportional areas by stock, coloured by Δ14C; clicking a pool lists the census classes with that source pool; no flows.
- [#24](https://github.com/clickbytes/half-life-3-demo/issues/24) (closed): `data/history.csv`, 10 radiocarbon events from 1949 to 2023, in Polish and English.
- [#33](https://github.com/clickbytes/half-life-3-demo/issues/33): view: a horizontal strip, time axis 1945–2026, one marker per event, in chapter 1.

**v0.4 — epic [#5](https://github.com/clickbytes/half-life-3-demo/issues/5)**
- [#38](https://github.com/clickbytes/half-life-3-demo/issues/38), [#39](https://github.com/clickbytes/half-life-3-demo/issues/39): the Lost City case file: four columns (age, pathway, handling, setting) with verdict chips, lens cells and links to cards.
- [#40](https://github.com/clickbytes/half-life-3-demo/issues/40): "what radiocarbon cannot separate": twin cards in a mirror layout with a row of markers that do not separate them.
- [#41](https://github.com/clickbytes/half-life-3-demo/issues/41): "what we do not know": per protocol, the question, what a result would change, indicative cost, the kind of lab.

**v0.5 — epic [#6](https://github.com/clickbytes/half-life-3-demo/issues/6)**
- [#45](https://github.com/clickbytes/half-life-3-demo/issues/45), [#46](https://github.com/clickbytes/half-life-3-demo/issues/46): 2D structure drawings (SmilesDrawer 2.4.2) and a components section in every card: which component's carbon counts, µg C, separability.
- [#47](https://github.com/clickbytes/half-life-3-demo/issues/47), [#48](https://github.com/clickbytes/half-life-3-demo/issues/48): a small horizontal "road of precursors" with drawn molecules and status chips.
- [#62](https://github.com/clickbytes/half-life-3-demo/issues/62), [#63](https://github.com/clickbytes/half-life-3-demo/issues/63): an optional 3D viewer for small molecules, 3Dmol.js loaded only on click.

**v0.6 — epic [#7](https://github.com/clickbytes/half-life-3-demo/issues/7)**
- [#25](https://github.com/clickbytes/half-life-3-demo/issues/25): `data/fluxes.csv` exists with 17 flux rows, marked not rendered; several are "approximate".
- [#53](https://github.com/clickbytes/half-life-3-demo/issues/53): particle flows between pools with radiocarbon decay, bomb and fossil toggles, a pause button and a static fallback.
- [#54](https://github.com/clickbytes/half-life-3-demo/issues/54): a scroll narrative through the clock, pools and profile chapters, without scroll hijacking.
- [#55](https://github.com/clickbytes/half-life-3-demo/issues/55): a full WCAG 2.2 AA audit.

**Decisions and cuts**
- Cut: the L/D mirror, the broad history of science, d3-sankey, Scrollama, molecular complexity as a lens. Kept after the author's decision: optional 3D for small molecules — `ROADMAP.md:26`, [#14](https://github.com/clickbytes/half-life-3-demo/issues/14).

**The planned palette, checked with my script**
- Light: every status is at least 3.03:1 on the panel colour; measured is 16:1. Dark: measured 12.7:1, bulk 7.3:1; not-applicable 2.17:1, covered by hatching. Smallest colour-blind distance (CIEDE2000) is 13.8 in light and 14.2 in dark — computed from `docs/VIEWS-0.2.md:13-23`.
- In the planned light palette bulk, compound and not-applicable have nearly equal luminance (ratios 1.01–1.03) — computed.
- The cosmic-theme branch keeps the chart dot and the map dots on `--st-compound` and hatches not-applicable in CSS only; cube spheres stay flat-coloured — worktree 17, `src/css/style.css:63,85,125` there.

**Not found in any issue or specification read**
- A part-of-whole or headline figure for "6 of 97".
- Any change to the grid's bar encoding or its empty column (only lens glyphs are added to cells).
- Any change to the cube beyond the lens overlay; nothing on its camera, labels, keyboard or scroll capture.
- Any change to the map or a chart for the ranking or its inputs.
- A view for the `exchange` table or the ladder of criteria (brief views 6 and 7); the roadmap restores them "as card sections" without an issue — `ROADMAP.md:31`, `docs/BRIEF.md:58-59`.
- A view of the 17 suspects and their verdicts outside the Lost City file.
- A mobile layout for the grid, tables or charts; the v0.2 tests only review screenshots at 360 px — `docs/VIEWS-0.2.md:243`.
- Lazy loading of three.js, or translation of census content into Polish.

### Inferences
- The largest gaps in the current page (the missing headline figure, the grid encoding, the cube's usability, the map–ranking disconnect, phone legibility) sit outside the planned work, so proposals there are new.
- The clocks' windows view is already built and merged, so a proposal for a time-range chart is not new; its defects in section 1 (radiocarbon without a bar, label collisions, clipped names at 390 px) are new material, and I found no issue for them.
- Proposals that would overlap planned work: a clocks time-range chart (#20), any source-pool figure or real pools on the slider's axis (#32), event marks on the bomb curve (#33 puts a separate strip in the same chapter), a profile across a structure (#31), status colours and hatching (#16, #17), an index of all classes (#18).
- The merged palette fixes the light-theme contrast failures of section 6 once #17 links it, and makes "measured" the strongest colour in both themes.

### Gaps
- I read the bodies of #3–#7, #14–#27, #29–#33, #37–#41, #44–#48, #52–#55, #62, #63, #67 and #71. For #2, #8–#13, #28, #34–#36, #42, #43, #49–#51 and #56 (process, texts, reviews, releases) I read titles only.
- Specifications for v0.3 to v0.6 do not exist yet, so those views are known only from one-paragraph issue bodies.
- For worktrees 25, 26 and `release` I read only the branch, the status and the list of changed files, not the changes themselves; I did not read the edits worktree 26 makes to `docs/VIEWS-0.2.md`, so the lens specification may have changed since the copy cited here.
- On `f0328e2` I re-shot the cube, grid, map and clocks view only; the card with its new badge and deep link, the census index and the Polish v0.2 texts were not inspected.
- I did not read the half-life-3 repository's own issues (lenses at 0.7, component dictionary at 0.8) that several tasks depend on.
