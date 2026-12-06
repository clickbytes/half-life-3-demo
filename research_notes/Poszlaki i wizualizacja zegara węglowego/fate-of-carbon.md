# fate-of-carbon: leads the carbon-clock site could show

**Repository read:** `/home/ppotepa/git/lab/projects/earth-science/fate-of-carbon`, branch `main`, commit `8a0af3ef2c620c86ca9420321d6ee9b9bdc8ea49` (5 December 2026, "Merge pull request #8 … research/lost-city-to-main"), tags `v0.1.0`, `v0.2.0`. Working tree clean before and after. The README and brief say "Version 0.2.0, released 2026-12-04"; `main` already holds one later record (`claims/C-0079.md`, `introduced: 0.3.0`) and dated lines of 5 December 2026.

**Path convention.** Every path below is relative to that repository root unless it starts with `/`. Record IDs are the repo's own (C = claim, S = source, Q = question, D = decision, I = iteration, T = task).

**How a lead is written here.** ID and path · what it says, numbers as the record gives them · *Level* = the record's own `status` / `statement_check` and the `reading_level` of its source (`fulltext`, `extract`, `abstract`) · *Census* = half-life-3 class_id · *Site* = why it matters. **The census mapping is mine**: fate-of-carbon names no class_id anywhere (a search for `OC|FW|DS|SP|GP` + two digits finds none). I matched by the class names in `/home/ppotepa/git/lab/projects/earth-science/half-life-3/data/census.csv` (140 rows) and mark every mapping "(inferred)".

**Where I sampled instead of reading everything.**
- Read whole: `README.md`, `HYPOTHESIS.md`, `OPEN_QUESTIONS.md`, `CHANGELOG.md`, `decisions/D-0002.md`, `D-0003.md`, `D-0004.md`, `iterations/I-0002.md`, `manuscript/00-front.md`, `manuscript/01-hypothesis.md`, `analysis/README.md`, `data/README.md` and the five `data/*/README.md`, `data/field-search-2026-12-04.md`, `reviews/2026-12-04-conduct-audit.md`, and the body of all 79 claims (for C-0023 to C-0077 my extraction cut each quoted abstract sentence at 260 characters; statements, alternatives, "what would end it" and "against the source" were read whole).
- Sampled: sources (only S-0005, S-0006, S-0029, S-0030, S-0056, S-0058 read whole; the other 53 known from the README table and from the claims that cite them); questions (closing conditions of all 16 via `OPEN_QUESTIONS.md`; "Where it stands" of Q-0002, Q-0004, Q-0005, Q-0007, Q-0008, Q-0010 to Q-0016; not the bodies of Q-0001, Q-0003, Q-0006, Q-0009); `iterations/I-0001.md` (prediction headings and outcome lines only); tasks (T-0015, T-0019, T-0022 in part; the rest by title); decisions D-0001, D-0005, D-0006 by title; `build/BRIEF.md` first 80 lines; `build/paper.md`, `docs/`, `tests/`, `tools/` not read (except running `python tools/findings.py`, which writes nothing, to see its JSON).
- CSV files: header and row count of all 39; full contents printed for 31; partial for `analysis/results/iron-exchange-2017.csv` (header only), `analysis/results/search-hits.csv` (4 of 160 rows), `data/reche2025/edta-readings.csv` (5 of 520 rows, plus min and max), `data/reche2025/edta-columns.csv` (8 of 70), `data/thomasarrigo2018/isotopes.csv` (14 of 126), `data/thomasarrigo2018/minerals.csv` (the 18 zero-hour rows; the later hours were read through `analysis/results/iron-exchange.csv`), `data/thomasarrigo2017/isotopes.csv` (16 of 64), `data/wu2016/table-s1.csv` (3 of 23; the 21 measured quantities were read through `analysis/results/water-chemistry.csv`).

---

## 1. The road (decision D-0004 and the README section "The road, step by step"): what is recorded as shown, by which claims, at what status, and what is missing

### Takeaway
The road has nine steps and six marks, fixed before anything was placed (D-0004). As the records stand, 48 of 79 claims sit on it; only `one-carbon` and `small-compounds` carry the mark `earth` (four claims, three places: Lost City, Kidd Creek, Atlantis Massif), `chains` have one disputed mark `space`, `bodies`, `keeping` and `copied` are marked from laboratories alone, and `variation` and `lineage` have no mark without living things. A mark says how a step was *shown*, never that it *goes on today*: that question (Q-0010) is open, and the site's current sentence "It checks which of these steps go on today without life" says more than the records do.

### Cited Findings

**R-1. The full step table (current, generated from the claims' `step` and `shown` fields).** — `README.md` lines 71–88; definitions in `decisions/D-0004.md`

| Step | What happens to the carbon (D-0004) | `earth` | `space` | `laboratory` | `with-life` | `calculation` |
| --- | --- | --- | --- | --- | --- | --- |
| `atom` | the atom itself: what carbon can bond to, counted by formula | | | | | C-0017, C-0023, C-0067 |
| `one-carbon` | a compound of a single carbon atom forms, other than CO2 and carbonate (formate, CO, methane, HCN, formaldehyde) | C-0044 (Lost City methane), C-0073 (Kidd Creek formate) | C-0043 (Bennu formaldehyde) | C-0046 (CO2 + H2 on minerals) | | |
| `small-compounds` | carbon joined to carbon or nitrogen in a small compound (amino acid, sugar, base, fatty acid, nucleotide) | C-0027 (Atlantis Massif amino acids), C-0045 (Lost City C2–C4) | C-0041 (Murchison), C-0042 (Bennu), C-0050 (ribose in meteorites) | C-0028, C-0047, C-0048, C-0049, C-0051, C-0077 | | |
| `chains` | small compounds joined in a row, each join giving off water (peptide, strand) | none | C-0068 (glycine dimer in two meteorites; not confirmed by C-0069) | C-0029, C-0052, C-0053, C-0054 | | |
| `bodies` | compounds gather, with no bond made between them, into a body with an inside (vesicle, droplet, particle) | none | none (C-0070 Tagish Lake globules recorded, not placed) | C-0055, C-0056, C-0057, C-0071, C-0074, C-0075 | | |
| `keeping` | a body, material or set of reactions keeps a form or function while its material is replaced, or rebuilds it, and is not copied | none | none | C-0058 (designed, fuel-driven material) | C-0010 (iron solids with plant polymer) | |
| `copied` | an entity is made again from other material because one like it was there | none | none | C-0032, C-0033, C-0034, C-0035, C-0040, C-0059, C-0060, C-0063 | C-0030, C-0031, C-0061 | |
| `variation` | copies differ, the differences are copied, and which kinds persist depends on them | none | none | none | C-0036, C-0062, C-0064, C-0065, C-0076 | |
| `lineage` | a body keeps itself and is copied with variation, generation after generation | none | none | none | C-0066 | |

No claim carries the mark `not-shown`. — `README.md`

**R-2. The six marks, verbatim sense.** `earth`: found on the Earth, in material that by its source was formed there with no living thing making it. `space`: found in material from beyond the Earth (meteorite, returned sample). `laboratory`: made in a laboratory where, by what was read of the source, nothing made by a living thing was supplied. `with-life`: shown only with something a living thing made (enzyme, cell, extract, virus, organic matter of living origin); an entity copied only inside cells is marked so. `calculation`: holds by arithmetic or in a model, no process observed. `not-shown`: the source itself says it has not been done. — `decisions/D-0004.md` point 4

**R-3. The road is not one line (visual constraint for the "small road").** `chains` and `bodies` stand side by side ("a body needs no chains and a chain needs no body"); after them the road forks into `keeping` and `copied`, with no order between them; `variation` follows `copied`; `lineage` needs both branches. The parent project's axis has four steps (formation, maintenance, heredity, lineage); the first four road steps after `atom` are its "formation". — `decisions/D-0004.md` points 1–2

**R-4. What a mark does not say (must be printed beside any road graphic).** "That a step shown in a laboratory goes on anywhere: the experimenter chose the compounds, their amounts and the order of the steps. That steps shown apart can follow one another (C-0024). That nothing entered unnoticed (C-0025). That an entity placed at a step arose without ancestors." Also: "*Made by a living thing* … is not said of atoms. By what is remembered and not yet read (T-0014), nearly every carbon atom at the surface of the Earth has passed through living things, the reagents of a laboratory among them, and no mark is about that." — `decisions/D-0004.md` points 5 and 7. README: "A step shown in a laboratory is not thereby one that goes on anywhere, and steps shown apart are not thereby a chain." — `README.md` line 48

**R-5. Per step: what is recorded as shown on Earth, and what is missing.** — `README.md`; `HYPOTHESIS.md` "What remains"; `manuscript/00-front.md`; `questions/Q-0010.md`
- `atom`: three calculations, no source; nothing is "found" at this step by definition (Q-0016's clue table says "it is counted, not found").
- `one-carbon`: on Earth, methane in Lost City fluids (C-0044, abstract; the source's word is "compatible") and formate at Kidd Creek (C-0073, extract; authors: "suggest an important role for abiotic organic synthesis"). Missing: when the compounds formed, and any production rate of an abiotic producer.
- `small-compounds`: on Earth, aromatic amino acids at depth beneath the Atlantis Massif (C-0027, abstract; "a late stage of the alteration of the massif is not today") and C2–C4 hydrocarbons at Lost City (C-0045, abstract; rests on the isotope trend alone). Missing: amounts, dates, and for C2–C4 any radiocarbon.
- `chains`: nothing on Earth; one `space` mark on a report "that a later search did not confirm" (C-0068, C-0069). Every laboratory claim for nucleotide strands starts from nucleotides "supplied as triphosphates or in a form that its abstract calls activated" (`iterations/I-0002.md`).
- `bodies`: laboratory only. In two Yellowstone waters vesicles formed only after amphiphiles were added (C-0071); Tagish Lake hollow globules are recorded and not placed because "the images show a shape and not how it was assembled" (C-0070, C-0078).
- `keeping`: one designed synthetic material (C-0058) and one case with a plant polymer (C-0010). "For a material of carbon that nobody designed, the only claim is C-0010, marked `with-life`" (`iterations/I-0002.md`). No function kept is shown anywhere.
- `copied`: eight laboratory claims, all of "entities of one form or of a few, or strands whose order was in the pieces supplied" (`iterations/I-0002.md`).
- `variation`: no mark without living things since C-0062 moved from `laboratory` to `with-life` on 4 December 2026 (provisional until the author's choice T-0019).
- `lineage`: one claim, a cell (C-0066).

**R-6. "Goes on today" is open, not answered.** Q-0009 ("how far is each step shown") is answered "at the level of its reading", i.e. abstracts. Q-0010 ("Which steps of the road go on somewhere on the Earth of today, at what rate, and what removes their products there?") is open; `iterations/I-0002.md` ends "Nothing read here bears on whether any step goes on today." The site text in `/home/ppotepa/git/lab/projects/earth-science/half-life-3-demo/src/js/texts.js` (key `lab.foc`) says "It checks which of these steps go on today without life." — `README.md` (questions table); `questions/Q-0010.md`; `iterations/I-0002.md`

**R-7. Steps were shown apart; one pair is shown joined.** Assumption C-0024: steps shown apart are taken to be able to follow one another. Q-0011's table of six neighbouring pairs: only "small compounds → bodies" is shown in one unpurified mixture, in a designed copper-catalysed system (C-0077 + C-0074, source S-0057 read in full). One-carbon → small compounds: "Formate and acetate coexist at Kidd Creek … Co-occurrence leaves the pair open." The other four pairs lack a handoff. — `questions/Q-0011.md`; `claims/C-0024.md`
- *Site:* a road graphic could draw the links between steps as dashed (not shown) except one, which is the honest picture of "a list of things each possible alone".

**R-8. The marks are provisional and fragile.** All 24 `laboratory` marks of the second iteration "rest in part on what an abstract leaves out" (C-0025). Four sources were then read in full, "and the marks of two of the six claims compared changed (C-0061, C-0062), which moved the main finding of the iteration." "Until T-0015 is done the table of the road is provisional." — `reviews/2026-12-04-conduct-audit.md` point 3; `tasks/T-0015.md`; `iterations/I-0002.md`

**R-9. Reading-level meter for the whole road.** 59 sources: 9 `fulltext`, 40 `abstract`, 10 `extract`. 79 claims: 6 assumed, 51 reported, 6 checked, 1 reproduced, 11 computed, 1 open, 3 refuted. "Changes, by the way each cut: 0 against, 0 for, 41 neutral." Quotation checker: "79 found, none that differs, 258 from sources of which no text is held." — `build/BRIEF.md` (head table); `reviews/2026-12-04-conduct-audit.md`

**R-10. A machine-readable feed of the road already exists.** `python tools/findings.py` prints one JSON document (schema `clickbytes-findings/1`, about 88 kB) with keys `claims`, `counts`, `hypothesis`, `last_iteration`, `open_questions`, `overturned`, `released`, `repository`, `road`, `schema`, `state`, `title`, `version`. `road.steps[]` holds `step`, `means`, `shown[]`, `claims[]`; each of the 79 `claims[]` holds `id`, `path`, `title`, `type`, `status`, `novelty`, `statement_check`, `introduced`, `statement`, `step`, `shown`, `sources`, `cites`, `dois`. It "writes nothing into the repository, so it cannot drift from the records". — `tools/findings.py` (run read-only); `README.md` map ("the shape that `tools/findings.py` prints … is a contract with the index outside this repository")
- *Site:* the demo's rule is that every number comes from `src/data/data.js` built by a script; this JSON at a pinned commit is the natural input for the road view.

**R-11. What will count as a clue at each step (fixed before any search; the third iteration's protocol).** `one-carbon`: a one-carbon compound "measured in a place, with an amount and a denominator, that its source does not ascribe wholly to living things". `small-compounds`: C–C or C–N compound in such a place or in material from beyond the Earth. `chains`: "two or more units joined, found where living things are shut out or counted, or in a greater amount than the life of the place accounts for". `bodies`: "a bounded organic structure, in such a place, that no cell is shown to have made". `keeping`: "a natural material that keeps or regains a property after a loss, with cells absent or shown not to be the cause". `copied`: "a product whose amount rises faster than in step with time, or that speeds its own making, in a sample with no cells". `variation`: "a difference between runs or samples that lasts through a transfer or a generation". Any step: "the furthest step reached in one place, set against that place's exposure in litre-years". "A clue is never called evidence." — `OPEN_QUESTIONS.md` (Q-0016); `questions/Q-0016.md`
- *Site:* this is the lab's own definition of "poszlaka" for this repo; Q-0016 defines a clue as an observation that fits a step taken without life "and that **also has a standard explanation**".

**R-12. "How far carbon gets, set against the exposure, where nothing lives" (a test the plan does not yet have).** Each place gives a pair: its exposure (volume × the time it has run as one batch) and the furthest road step found in it. "If over many orders of ten of exposure the furthest step stays where it is, at small compounds and perhaps a chain of two (C-0068, C-0069), that counts against the road being taken unaided." Three figures in that text are from memory and "owed a source before any table uses it". The parent's figure for upper-oceanic-crust fluid, "about 2.7 × 10^19 litres", is quoted as "not read in its source here". — `questions/Q-0015.md`
- *Site:* a "where to look next" visual (exposure on one axis, furthest step on the other) is proposed by the records but has no data yet.

### Inferences
- Counts computed by me from R-1: 48 placed claims = 3 `calculation` + 4 `earth` + 5 `space` + 26 `laboratory` + 10 `with-life`; by step: atom 3, one-carbon 4, small-compounds 11, chains 5, bodies 6, keeping 2, copied 11, variation 5, lineage 1.
- Census mapping of the four `earth` claims (inferred): C-0044 → DS03 (Lost City methane); C-0045 → DS04 (Lost City C2–C4 hydrocarbons); C-0073 → DS09 (deep fracture-fluid DOC and small organic acids, Kidd Creek); C-0027 → DS05 (serpentinite-hosted organic matter, Atlantis Massif).
- The result table inside `iterations/I-0002.md` is historical: it still shows `variation` with a `laboratory` mark (C-0062) and nine `laboratory` claims at `copied` (with C-0061). The README table and `tools/findings.py` are the current state; a site should read those, not the iteration text.
- A road view with honest statuses would show three tiers: found in nature (steps 2–3, plus one disputed chain from space), made in a vessel (steps 4–7), only with life (steps 8–9), with one footnote that the laboratory tier rests mostly on abstracts.

### Gaps
- No step has a production or removal rate assigned to a named abiotic process on Earth (Q-0010 open).
- No `earth` or `space` claim exists for bodies, keeping, copied, variation, lineage; no search with a fixed protocol has been run for keeping, copied or variation (the one recorded search, T-0017, covered chains and bodies).
- The table "which step and mark here should go with which grade" of the parent project is planned (T-0022, test 1) and not written.
- `HYPOTHESIS.md` says "On the branch of keeping the first step with no claim marked as shown without living things is the lineage"; the README table agrees (keeping has C-0058), but that one `laboratory` claim is a designed material with no regeneration described, so "keeping without life" rests on one abstract.

---

## 2. All claims (`claims/C-0001.md` to `claims/C-0079.md`): grouped by step or theme, with status, key numbers and sources; refuted, moved and isotope-bearing claims flagged

### Takeaway
There are 79 claims (not 80+): 76 stand and 3 are refuted predictions of the project itself (C-0021, C-0022, C-0078). Two marks were moved after full-text reading (C-0061, C-0062), one `space` mark is contested (C-0068 vs C-0069), and the Lost City claims were qualified on 5 December 2026 by a second-hand radiocarbon record (C-0079). Radiocarbon appears in only three claims (C-0044, C-0045, C-0079); other isotope evidence is iron-57 tracer work (C-0007 to C-0014, C-0020, C-0037, C-0038), hydrogen isotopes (C-0072), carbon-13 (C-0050, C-0073), nitrogen-15 and D/H (C-0042, C-0070).

### Cited Findings

Each row: claim file is `claims/<ID>.md`. "Level" gives `status` / `statement_check`; source and its `reading_level`.

**2a. `atom` (mark `calculation`)**

| Claim | Level | Says | Caveat in the record | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0017 | computed / found in part; S-0006 extract (formula of PGA only) | Carbon is 44.45 % of the mass of the cellulose repeating unit C6H10O5 (162.141 g/mol) and 40.92 % of polygalacturonic acid C6H8O6 (176.124 g/mol) | "A material is not its formula"; polymer "at least 90 percent pure" | GP03 (cellulose remains) · reference value |
| C-0023 | computed / not compared; no source | Carbon % of mass: methane 74.87, HCN 44.44, formaldehyde 40.00, glycine 32.00, formic acid 26.10, urea 20.00, glucose 40.00, palmitic acid 74.94, cellulose 44.45, PGA 40.92. Three near-identical pairs: HCN and cellulose (44.44, 44.45), formaldehyde and glucose (40.00 both), methane and palmitic acid (74.87, 74.94) | "The share of a compound follows from its formula. It is the same for a compound whatever made it." Column "known from places without life" is typed from general knowledge, "not sharp either way" | SP23, DS03 · strong visual: a carbon *share* cannot tell origin |
| C-0067 | computed / not compared; no source | By formula adenine C5H5N5 = 5 HCN; ribose C5H10O5 = 5 CH2O; glycine = HCN + CH2O + H2O; AMP C10H14N5O7P = 5 HCN + 5 CH2O + H3PO4 − 2 H2O; a chain of n units gives off n − 1 waters (glycylglycine 1, triglycine 2) | "A balance is not a path" (C-0026); guanine does not balance from HCN alone | SP23 · "atom counting" panel |

**2b. `one-carbon`**

| Claim | Mark · Level | Says | Caveat | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0044 | `earth` · reported / found; S-0030 abstract | Lost City: C1–C4 hydrocarbons in hydrogen-rich venting fluids show an "inverse" isotope trend "compatible with FTT genesis"; "Radiocarbon evidence rules out seawater bicarbonate as the carbon source" | Source's words are "compatible" and "may"; abstract does not name methane; dated line 5 Dec 2026: "a living rival is documented in the same field" (C-0079); "This showing stands" | DS03 · **radiocarbon** |
| C-0073 | `earth` · reported / found; S-0029 extract | Kidd Creek fracture water: formate 480–1000 µmol/L, acetate 1200–1900 µmol/L; four boreholes 2.4 km down, May–August 2007; borehole 12299 followed Feb 2008–Apr 2014 | "Residence in old rocks does not date either molecule"; isotope interpretation "attributed to the authors" | DS09 · carbon-isotope signatures |
| C-0043 | `space` · reported / found; S-0028 abstract | Formaldehyde is listed among compounds detected in Bennu samples | Named once in a list; nothing on how artefact formation was excluded | SP12 |
| C-0046 | `laboratory` · reported / found; S-0031 abstract | CO2 + H2 on greigite, magnetite, awaruite in alkaline water at 100 °C: formate up to 200 mM, methanol up to 100 µM, methane (no amount) | No run without CO2 or with labelled CO2 named in the abstract; "it does not report" vent formate or methane | DS20, DS02 |

**2c. `small-compounds`**

| Claim | Mark · Level | Says | Caveat | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0027 | `earth` · reported / found; S-0012 abstract | Aromatic amino acids "formed abiotically and subsequently preserved at depth beneath the Atlantis Massif"; before this, abiotic amino acids "not … demonstrated in terrestrial settings" | "The rock at depth is not empty of life"; not dated: "the mark `earth` says where and not that it goes on" | DS05 |
| C-0045 | `earth` · reported / found; S-0030 abstract | Lost City C2–C4 hydrocarbons, same isotope trend "compatible with FTT genesis" | 5 Dec 2026: "radiocarbon is reported for methane only; C2–C4 are 'n.d.' … This showing rests on the isotope trend alone"; amounts not in abstract | DS04 · **radiocarbon absent** |
| C-0041 | `space` · reported / found; S-0027 abstract | Murchison solvent-accessible organics: "tens of thousands of different molecular compositions", "likely" millions of structures | "indigenous" not shown in abstract | SP03 |
| C-0042 | `space` · reported / found; S-0028 abstract | Bennu: amino acids incl. 14 of the 20 of biology, all five nucleobases, "about 10,000 kinds of compound that hold nitrogen"; chiral non-protein amino acids "racemic or nearly so"; 15N enrichments | Racemic result said only of non-protein amino acids | SP12 · 15N |
| C-0050 | `space` · reported / found; S-0034 abstract | Ribose and other sugars in 3 carbonaceous chondrites; "13C-enriched" isotope compositions "show that the sugars are of extraterrestrial origin" | Amounts and handedness not in abstract | SP03 · carbon-13 as a provenance mark |
| C-0028 | `laboratory` · reported / found; S-0013 abstract | Water microdroplets sprayed into N2, CH4, CO2, NH3 give molecules with carbon–nitrogen bonds, no external voltage | Abstract names no product; gas chosen by experimenters | none |
| C-0047 | `laboratory` · reported / found; S-0031 abstract | Same reaction as C-0046: acetate up to 100 µM, pyruvate up to 10 µM; "the largest amount of acetate is a two-thousandth of the largest amount of formate, and that of pyruvate a twenty-thousandth" (repo's arithmetic) | "Ten micromolar … is within the reach of a trace from hands, glass or reagents" | DS09 (lab comparator) |
| C-0048 | `laboratory` · reported / found; S-0032 abstract | 1950s volcanic spark apparatus gave "a wider variety of amino acids than the classic one" | No numbers; storage contamination not addressed in abstract | none |
| C-0049 | `laboratory` · reported / found; S-0033 abstract | Activated pyrimidine ribonucleotides from cyanamide, cyanoacetylene, glycolaldehyde, glyceraldehyde and phosphate, bypassing free ribose and bases | "The sequence was run by chemists"; covers half of the four letters | none |
| C-0051 | `laboratory` · reported / found; S-0035 abstract | Pyruvate + glyoxylate with Fe2+ build 9 of 11 Krebs-cycle intermediates; with hydroxylamine and Fe0, four amino acids | Starts from supplied C3 and C2 compounds; not self-sustaining | none |
| C-0077 | `laboratory` · reported / found; S-0057 fulltext | Copper-catalysed coupling of an alkyne lysolipid analogue and oleyl azide gives a triazole phospholipid "within minutes" | Designed analogue from advanced precursors; origin of commercial lysophospholipid unspecified | SP18 (lab reference) |

**2d. `chains`**

| Claim | Mark · Level | Says | Caveat / flag | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0068 | `space` · reported / found; S-0051 extract | Linear glycylglycine 11 pmol/g in Yamato-791198 and 4 pmol/g in Murchison; cyclic dimer 18 and 23 pmol/g; authors: "native to the chondrites and not from terrestrial contaminants" | **Contested**: hot-water extraction, one group; see C-0069 | SP03 · the only chain marked from nature |
| C-0069 | no step · reported / found; S-0052 fulltext (conference report) | Parker et al. 2023, Murchison USNM 5453, 0.5 g, unhydrolysed room-temperature water extract: targeted homopeptides below identification by LC assay (limits 0.4–7.9 fmol, not per gram); second MS method gave a "tentative" glycylglycine | "These data do not establish the absence of the dimer throughout Murchison" | SP03 · measured near-negative |
| C-0029 | `laboratory` · reported / found; S-0014 abstract | NTPs on rock glass give RNA averaging 100–300 nt at 2 × 10^-3 pmol of triphosphate per hour per gram of glass (25 °C, pH 7.5), stable for months | Abstract's own condition: "if triphosphates were" | none |
| C-0052 | `laboratory` · reported / found; S-0036 abstract | Activated monomers: about 10-mers in solution, up to 55 units on montmorillonite, illite, hydroxylapatite with repeated feeding | "akin to solid-phase synthesis" | none |
| C-0053 | `laboratory` · reported / found; S-0037 abstract | Carbonyl sulfide joins amino acids into peptides, yields up to 80 % in minutes to hours at room temperature | Lengths not given; unnamed "additives" | none |
| C-0054 | `laboratory` · reported / found; S-0038 abstract | Wet-cool/dry-hot cycles give depsipeptides that become richer in amino acids | "The chains are not peptides" | none |

**2e. `bodies`**

| Claim | Mark · Level | Says | Caveat / flag | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0055 | `laboratory` · reported / found; S-0039 abstract (review) | Non-polar substances extracted from Murchison "can produce boundary structures which resemble membranes" | Made from an extract in a laboratory, "not found in the meteorite" | SP04 |
| C-0075 | `laboratory` · reported / found; S-0040 abstract | Deamer 1985: components of the Murchison extract "have physical properties which lead to the formation of boundary structures" | Same author as C-0055 | SP04 |
| C-0056 | `laboratory` · reported / found; S-0041 fulltext | Fatty-acid micelles become vesicles, faster on montmorillonite; vesicles grow when fed and divide when extruded through pores | Division is imposed; myristoleate supplied, manufacturing origin not established | SP18, SP19 |
| C-0057 | `laboratory` · reported / found; S-0020 fulltext | Polymer vesicles form in one pot under green light from a non-assembling mixture | Bonds are made (polymerisation); feed is a PEG chain-transfer agent + hydroxypropyl methacrylate | none |
| C-0071 | `laboratory` · reported / found; S-0055 extract | Yellowstone: vesicles after adding dodecanoic acid to Bison Pool outflow water (68.4 °C, pH 7.9, DOC 49.4 µmol/L) and Midway Geyser Basin water (53.0 °C, pH 3.3, DOC 43.8 µmol/L) | Amphiphile was supplied; in seawater the mixture "failed to encapsulate dye"; "No native vesicle count or rate was read" | FW24 ("none known: cell-sized compartments free of cells"), FW14 |
| C-0074 | `laboratory` · reported / found; S-0057 fulltext | The new triazole phospholipid assembled into dye-enclosing vesicles in the same emulsion; "Neither membrane self-assembly nor encapsulation were observed in the absence of copper catalyst" | Designed system | SP18 |
| C-0070 | no step · reported / found; S-0053 abstract, S-0054 abstract, S-0059 fulltext | Hollow organic globules in Tagish Lake sections, also with sulfur instead of epoxy embedding; 15N/14N 1.2–2 times terrestrial and D/H 2.5–9 times terrestrial | "We record the natural object and leave its formation step unassigned" | SP02 · isotope ratios mark provenance, not age |

**2f. `keeping` and the iron-exchange family (first iteration)**

| Claim | Mark · Level | Says | Caveat / flag | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0010 | `keeping`, `with-life` · computed / found in part; S-0006 extract, S-0005 abstract | See section 3 | Qualified by C-0011; 5 Dec 2026 note on half-life-3's null | FW04 |
| C-0058 | `keeping`, `laboratory` · reported / found; S-0042 abstract | Synthetic molecules assemble into materials while a chemical fuel is consumed; fuel and rates set "lifetime, stiffness, and self-regeneration capability" | "names a capacity to regenerate … and does not describe a loss made good" | none |
| C-0009 | no step · computed / found in part; S-0006 extract | Ferrihydrite kept at 840 h over start, % (doses 0.5 / 1.0 / 5.0 mmol/L): Fh 25.1 / 24.7 / 24.0; Fh-PGA_0.05 10.0 / 19.9 / 30.1; Fh-PGA_0.7 57.0 / 56.2 / 48.3; Fh-PGA_1.2 97.0 / 95.9 / 86.2; Floc 5S 106.7 / 105.9 / 102.2; Fh-PGA_2.5 95.0 / 98.9 / 93.8. Rank correlation of carbon per iron with ferrihydrite kept +0.77, +0.89, +0.94 | "Six solids of one study: the correlations are a description and not a test" | FW04 |
| C-0011 | no step · computed / found in part; S-0006 extract | Mössbauer vs diffraction; see section 3 | Abstract says "up to 39%" lepidocrocite, Table S11 prints 53.4 | FW04 |
| C-0012 | no step · computed / found in part; S-0006 extract | Natural peatland floc; see section 3 | Iron recovered only 55–65 %; "one sample from one site" | FW04, FW13 |
| C-0013 | no step · computed / found in part; S-0008, S-0006 extract; S-0007 abstract | 2017 study, 0.1 mmol/L Fe(II), 168 h, pH 7, exchanged (printed): ferrihydrite 75.7 %, coprecipitate 9.2 %, floc 5S 21.9 %, floc 5L 24.6 %. Same coprecipitate with 0.5–5.0 mmol/L (2018): 85.6, 76.9, 77.0 % at 168 h. "the share exchanged … runs from a tenth to nine tenths, and what moves it is how much iron was supplied and for how long" | Cross-study comparison; an earlier report of the project "was wrong at the highest" dose | FW04 |
| C-0014 | no step · checked / found in part; S-0010 extract, S-0009 abstract | Five kinds of organic matter at nominal C/Fe 1.6: humic solids (measured 1.6, 1.6) end as goethite (56.52 % and 72.05 % goethite after 14 days); fulvic and river NOM solids (1.4, 1.2, 1.1) stay ferrihydrite. "the amount of carbon does not order what is kept, and the kind does" | Ratios span little (1.1–1.6) | FW04, FW05 |
| C-0015 | no step · computed / found in part; S-0010 extract | Zhou's "carbon content of the solid" (11.3–17.7 %) is calculated from C/Fe with the mineral as FeOOH, not measured; no single denominator reproduces all five printed values | "may be a slip" | FW04 |
| C-0016 | no step · checked / found in part; S-0006, S-0008, S-0010 extracts | Carbon of every iron solid: 0.1, 0.6, 6.7, 11.5, 16.7 % (made), 18.1 % (floc 5S), 21.8 % (floc 5L); C/Fe from under 0.01 to 3.22. "No solid here is near" 40–50 % | Values printed without method or spread | FW04 |
| C-0037 | no step · reported / found; S-0022 abstract | Goethite nanorods: "near-complete exchange of Fe atoms" with aqueous Fe(II) over 30 days; "no phase transformation … nor did the size or shape … change appreciably" | TEM "appear[s] to indicate that some recrystallization … may have occurred"; no carbon, so not placed | none (mineral without carbon; comparator for FW04) |
| C-0038 | no step · reported / found; S-0023 abstract | About 90 % of goethite iron exchanged at pH 7.5 with "no change in mineral phase, average particle size, crystallinity, or reactivity"; at pH 5.0 less than the surface share | "The amount is what a model gives" | none (comparator) |

**2g. First-iteration claims on particles in natural waters (no step)**

| Claim | Level | Says | Caveat | Census (inferred) · Site |
| --- | --- | --- | --- | --- |
| C-0001 | checked / found in part; S-0001, S-0002 fulltext | Wu et al. 2016: no value gives the carbon of the particles; carbon only as DOC of the five waters; six recorded searches (e.g. "a quantity given as a share of mass": 0 hits) | Figures not held; grids carry a carbon film | none clear · "nobody measured the particle's own carbon" |
| C-0002 | checked / found in part; S-0003, S-0004 extract | Reche et al. 2025: no carbon or mass of the particles; DOC of the lakes 18.2 and 4.2 mg/L | Text is an extraction of the PDF | FW02 |
| C-0003 | checked / found in part; S-0001, S-0002 fulltext | Four of five waters formed particles; soil water (DOC 3.206 ppm) did not, while seawater (0.547 ppm) did; YMS spring 14.415 ppm | "a description and not a test" | none clear |
| C-0004 | computed / found in part; S-0003, S-0004 extract | Lake particle size after EDTA at 2, 4, 6, 8, 10 mmol/L: 7206, 5261, 3178, 4048, 1720 nm (mean of readings); rank correlation −0.886 over ten vials; exact share 0.00162 of 113,400 assignments | pH after EDTA unknown; series "in the data and not in the article" | FW02 |
| C-0005 | computed / found in part; S-0004 extract | Smallest vial after EDTA 1674 nm (mean) vs 543 nm at the start (SE 117): particles do not return to the starting size | Starting size uncertain (862 nm if three sub-1-nm column means are dropped); 40° vs 45° scattering angle | FW02 |
| C-0006 | checked / found in part; S-0003, S-0004 extract | The article names only 10 and 6 mmol/L; the five-concentration series exists only in the spreadsheet | — | FW02 |
| C-0008 | reproduced / found in part; S-0008, S-0006 extract | The mixing measure gives back all 56 printed exchange values of 2017 within 0.5 points, 51 within 0.1 | Equation itself is in the unread article | FW04 |
| C-0018 | **open** / not found; S-0011 abstract | "about 48 percent" carbon of E. coli dry mass (Bratbak and Dundas 1984, Table 1) was not found in the abstract; "nothing in this repository should be called near or far from it until it has been read" | Table not reached (T-0006) | reference biomass |

**2h. Assumptions (status `assumed`)**

| Claim | Says | Site |
| --- | --- | --- |
| C-0007 | The "share of iron exchanged" is the output of an even-mixing model, x = N_added (f_spike − f) / (N_solid (f − f_solid)); it exceeds 100 % in 8 of 18 solid–dose pairs of the 2018 data | method limit for any exchange chart |
| C-0019 | Mössbauer records only iron-57, so a spectrum of a labelled solid "is mostly a picture of the new iron"; not read in a source | method limit |
| C-0020 | 2.12 % of the starting solids' iron is iron-57 (natural abundance), taken not measured; earlier study measured 2.09, 2.12, 2.04, 2.10 % | method limit |
| C-0024 | Steps shown apart are assumed able to follow one another | road links |
| C-0025 | A claim is placed by what its source says was supplied; contamination is taken on the source's word | road marks |
| C-0026 | No step makes or unmakes an atom; aside: "carbon-14 forms from nitrogen in the upper air and decays back … general knowledge and no source was read for it here" | the only place radiocarbon physics is mentioned; unsourced |

**2i. `copied`, `variation`, `lineage`**

| Claim | Mark · Level | Says | Caveat / flag |
| --- | --- | --- | --- |
| C-0030 | copied, `with-life` · reported / found; S-0015 abstract | Qβ replicase with no template makes RNA species that "differ between experiments" | Contamination dispute named in abstract |
| C-0031 | copied, `with-life` · reported / found; S-0016 abstract | T7 RNA polymerase, no template: replicating RNAs of 60–120 nt, no consensus; none found in vivo | — |
| C-0032 | copied, `laboratory` · reported / found; S-0017 abstract | Amino-acid/nucleobase macrocycles self-replicate with exponential growth | Designed molecules |
| C-0033 | copied, `laboratory` · reported / found; S-0018 abstract | Two different self-replicators emerge stochastically from two synthetic molecules | Not variation: no inheritance shown |
| C-0034 | copied, `laboratory` · reported / found; S-0019 abstract | QT45, a 45-nt polymerase ribozyme: complementary strand at 94.1 % per-nucleotide fidelity; copy of itself; both "~0.2% in 72 days" | "a strand makes far fewer than one copy of itself"; C-0034 "itself names the same difficulty" as C-0061 (enzymatic preparation) |
| C-0035 | copied, `laboratory` · reported / found; S-0020 fulltext | Polymer vesicles multiply via ejected "spores" | SI shows dilution, zinc porphyrin addition and slide transfer between synthesis and the growth series; no heritable variants |
| C-0040 | copied, `laboratory` · reported / found; S-0025 abstract | Aβ(1–40) fibril forms are passed on by seeding | Becomes `with-life` if the peptide came from cells |
| C-0059 | copied, `laboratory` · reported / found; S-0043 abstract | Hexamers from trimers on templates, four templates compete | One join; order was the chemists' |
| C-0060 | copied, `laboratory` · reported / found; S-0044 abstract | 32-residue peptide templates its own ligation from 15- and 17-residue pieces; parabolic growth | One join |
| C-0063 | copied, `laboratory` · reported / found; S-0046 fulltext | Non-enzymatic RNA template copying inside fatty-acid vesicles with citrate | "half of one round"; purchased oligonucleotides, lipids, citrate of unresolved origin |
| C-0061 | copied, **moved `laboratory` → `with-life`** · reported / found; S-0045 fulltext | Two RNA enzymes make each other from four pieces, doubling in about 1 hour, "in the absence of proteins or other biological materials" | Supporting material: RNA "transcribed outside cells by a polymerase produced in E. coli"; provisional until T-0019 |
| C-0062 | variation, **moved `laboratory` → `with-life`** · reported / found; S-0045 fulltext | Competing cross-replicators: recombinants "grew to dominate"; 93 recombinants among 100 sequenced clones after 20 transfers | Same move; kinds are a closed set |
| C-0036 | variation, `with-life` · reported / found; S-0021 abstract | Self-encoded-replicase RNA diversifies into five coexisting lineages | Machinery from bacteria "remembered, and was not read" |
| C-0064 | variation, `with-life` · reported / found; S-0047 abstract | Viroid mutation rate 1/400 per site, "the highest reported for any biological entity" | Length not given |
| C-0065 | variation, `with-life` · reported / found; S-0049 abstract | Prions "devoid of a nucleic acid genome" are "subject to mutation and selective amplification" | — |
| C-0076 | variation, `with-life` · reported / found; S-0048 extract | Spiegelman 1967: "By the 74th transfer the replicating molecule had eliminated 83 per cent of its original genome" | Biological RNA and enzyme |
| C-0066 | lineage, `with-life` · reported / found; S-0050 abstract | JCVI-syn3.0: 531 kbp, 473 genes, 149 of unknown function (from 1079 kbp) | Mark "leans on what the abstract leaves out and memory supplies" |
| C-0039 | no step · reported / found; S-0024 abstract | Stirred sodium chlorate: 99.7 % of crystals of one sample share one mirror form | No carbon; "a thing that is copied and does not keep itself" |

**2j. Refuted (the README's "What has been overturned")** — `README.md`; `build/BRIEF.md`

| Claim | What failed | Numbers |
| --- | --- | --- |
| C-0021 (conjecture, refuted) | Prediction L1(b) of I-0001: lake particle size after a cation binder does not depend on its concentration | Rank correlation −0.90 over five means; size falls more than fourfold; the lowest dose is already "about forty times the cations" |
| C-0022 (conjecture, refuted) | Prediction F1(3) of I-0001: exchange at the highest carbon per iron is at least half that at the lowest | Ratio to ferrihydrite alone: 2017 made solid "under an eighth"; 2017 flocs "between a quarter and a third"; 2018 made solid 0.71, 0.72, 0.49; 2018 floc 0.34, 0.38, 0.26 |
| C-0078 (conjecture, refuted) | Second half of prediction R2 of I-0002: no chain and no body marked `earth` or `space` | Ended for chains by C-0068 (4–11 pmol/g); "It stands for `bodies`"; search register of 41 dated queries |

Note: C-0021 carries no isotope evidence (it is a light-scattering size series); C-0022 rests on the iron-57 tracer measure.

**2k. Field records without a step**

| Claim | Level | Says | Census (inferred) |
| --- | --- | --- | --- |
| C-0072 | reported / found; S-0056 extract | See section 4 (Kidd Creek acetate clock) | DS09 |
| C-0079 | reported / **not compared**; `sources: []`; introduced 0.3.0 | See section 4 (Lost City living rival) | DS01, DS03, DS04 |

**2l. Claims carrying isotope evidence (flag list).** Radiocarbon: C-0044, C-0045 (absence), C-0079. Iron-57 tracer: C-0007, C-0008, C-0010, C-0011, C-0012, C-0013, C-0014, C-0019, C-0020, C-0022, C-0037, C-0038. Hydrogen isotopes as a clock: C-0072. Carbon isotopes (13C) as a provenance or origin mark: C-0044, C-0045, C-0050, C-0073. Nitrogen-15 and D/H as provenance marks: C-0042, C-0070. Controls with labelled CO2 are named as *missing* from the abstracts of C-0046 and C-0047. — the claim files named

### Inferences
- The repository's radiocarbon content is thin and second-hand: one abstract sentence (S-0030) and one record copied from half-life-3 (C-0079). For the carbon clock the repo mainly supplies *context for* dated carbon (what step a compound sits on, and what else could explain it), not ages.
- Isotopes do four different jobs in these records, which a site could separate visually: age or source of carbon (14C), provenance from beyond Earth (13C, 15N, D/H), a residence clock (H exchange between acetate and water), and a tracer of material exchange (57Fe).
- Several census "none known" classes get support from this repo's searches (inferred): FW24 (C-0071: vesicles only after amphiphile was added), SP16 (field-search runs 33 and 39 for nucleotide polymers in space material: 959 records, zero passed the setting filter; then 2 hits, neither on point).

### Gaps
- No claim gives a radiocarbon value for acetate, formate, amino acids, lipids of vesicles, meteorite organics or iron-bound carbon; the census (half-life-3) holds those, not this repo.
- 40 of 59 sources are abstracts; the amounts behind C-0044, C-0045, C-0027 are not in the records.
- I did not read 53 of the 59 source records themselves; their reading levels come from the README table.

---

## 3. The iron-exchange experiment (ThomasArrigo et al. 2018 and 2017): the numbers behind "about a third of the iron is new after five weeks while diffraction still finds 85 and 94 percent ferrihydrite", the tables and scripts, and what a chart needs

### Takeaway
In the two polygalacturonic-acid coprecipitates richest in carbon, 36.7 % and 32.6 % of the solid's iron is new after 840 hours at the highest dose, while X-ray diffraction still fits 84.85 % and 93.68 % ferrihydrite; without carbon the same dose leaves 23.80 % ferrihydrite and 70.26 % magnetite. The records then qualify the headline three ways: a second method (Mössbauer) puts much of the new iron in sites diffraction does not report (C-0011), in the one natural floc the iron that never left can account for everything kept (C-0012), and the organic matter is a plant polymer, so the case is marked `with-life` and shows structure, not function.

### Cited Findings

**I-1. The design.** Six freeze-dried solids: ferrihydrite alone (`Fh`), four coprecipitates with polygalacturonic acid (`Fh-PGA_0.05`, `_0.7`, `_1.2`, `_2.5`, named by molar C/Fe), and a natural peatland floc sieved under 40 µm (`Floc 5S`). Each suspended at 10 mmol/L solid Fe(III), reacted at pH 7 with 0.5, 1.0 and 5.0 mmol/L dissolved Fe(II) enriched in iron-57 (95.08 % 57Fe; natural iron 2.12 %), sampled at 0, 6, 24, 72, 168, 336 and 840 hours. The solid's isotopes were measured once, at 840 h. Fully mixed system: 6.55, 10.57 and 33.11 % 57Fe at the three doses. — `sources/S-0006.md`; `sources/S-0005.md`; `data/thomasarrigo2018/table-s3.csv`; `data/thomasarrigo2018/README.md`
- *Level:* S-0006 `extract` (supporting information, tables read by script); S-0005 `abstract`; the article itself was not read (T-0003).

**I-2. The headline table (C-0010, status `computed`, check `found in part`, step `keeping`, mark `with-life`).** At 5.0 mmol/L, 840 h, "without any model of mixing": — `claims/C-0010.md`

| | `Fh-PGA_1.2` (11.5 % C of dry mass; C/Fe 1.19) | `Fh-PGA_2.5` (16.7 %; 2.47) |
| --- | --- | --- |
| New iron in the solid, from the solid's 57Fe, % of its iron | 36.7 (36.5 to 36.9) | 32.6 (31.9 to 33.3) |
| The same by balance, % | 32.5 | 32.7 |
| Old iron of the solid now dissolved, % of starting iron | 20.0 | 14.1 |
| Ferrihydrite by diffraction at the end, % of phases fitted | 84.85 | 93.68 |
| Ferrihydrite at the end over the start, % | 86.2 | 93.8 |
| The most of the solid's iron that can still be old, % | 63.3 | 67.4 |
| Ferrihydrite by diffraction beyond that, points | +21.6 | +26.3 |
| Iron recovered at the end, % | 82 | 87 |

"So a third of the iron of these solids arrived during the experiment, a seventh to a fifth of the iron they started with is in solution, and diffraction still calls them ferrihydrite." At lower doses: new iron 4.9 and 4.9 % (0.5 mmol/L), 9.9 and 8.8 % (1.0 mmol/L). "Of the eighteen pairs of solid and dose, the ferrihydrite found exceeds the old iron by more than a point in four: these two solids at the two higher doses." "What is kept is structure, by one method. No function was read."

**I-3. How the number is computed.** Share of a pool that is new iron = (f − f_solid) / (f_spike − f_solid), with f the measured 57Fe fraction of the pool, f_spike that of the added iron, f_solid that of the starting solid. "The dissolved iron and the solid are each measured, so the two routes to the new iron in the solid are independent of each other, and they differ by 4.2 points for the first solid and 0.1 for the second." Script functions: `new_share`, `old_share`, `mixed_share`, `even_mixing`, `approach`, `new_iron_in_sites`, `end_table`. Command: `python analysis/iron_exchange.py`; tests `tests/test_calculations.py::test_new_iron_and_old_iron_in_the_carbon_rich_coprecipitates` and `::test_old_and_new_iron_make_the_whole_pool`. — `claims/C-0010.md`; `analysis/iron_exchange.py`; `analysis/README.md`

**I-4. All six solids at the highest dose (the row set a chart needs).** — `analysis/results/iron-exchange-end.csv` (18 rows; 5.0 mmol/L rows shown), minerals from `analysis/results/iron-exchange.csv`

| Solid | C, % dry mass | C/Fe | New iron, % (low–high) | Old iron dissolved, % | Ferrihydrite XRD, % | Beyond old iron, points | Other phases at 840 h, % | Recovered, % |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `Fh` | 0.1 | 0.01 | 32.8 (32.6–32.9) | 1.7 | 23.80 | −43.4 | magnetite 70.26, goethite 3.57, lepidocrocite 1.33, siderite 1.03 | 101 |
| `Fh-PGA_0.05` | 0.6 | 0.05 | 26.4 (26.2–26.5) | 1.3 | 29.80 | −43.8 | magnetite 51.40, lepidocrocite 9.33, goethite 8.80 | 84 |
| `Fh-PGA_0.7` | 6.7 | 0.68 | 33.9 (33.9–34.0) | 17.1 | 48.13 | −17.9 | magnetite 25.66, lepidocrocite 25.64, goethite 0.58 | 83 |
| `Fh-PGA_1.2` | 11.5 | 1.19 | 36.7 (36.5–36.9) | 20.0 | 84.85 | +21.6 | goethite 10.81, lepidocrocite 4.34 | 82 |
| `Floc 5S` | 18.1 | 2.18 | 32.1 (31.3–33.0) | 16.2 | 57.73 (start 56.50) | −10.1 | lepidocrocite 19.72, goethite 19.51, magnetite 2.63 | 65 |
| `Fh-PGA_2.5` | 16.7 | 2.47 | 32.6 (31.9–33.3) | 14.1 | 93.68 | +26.3 | goethite 6.32, lepidocrocite 0.00 | 87 |

Starting ferrihydrite by diffraction: 99.36, 99.15, 99.60, 98.47, 56.50, 99.89 % in the same order. — `data/thomasarrigo2018/minerals.csv`

**I-5. Time course available for an animation or small multiples.** `analysis/results/iron-exchange.csv` has 108 rows (6 solids × 3 doses × 6 hours after the start) with the dissolved 57Fe fraction, the even-mixing fraction, mineral fractions and "ferrihydrite kept". Example at 5.0 mmol/L: `Fh-PGA_2.5` dissolved 57Fe 48.17, 43.11, 40.47, 38.73, 36.94, 36.69 % (even mixing 33.11), ferrihydrite 96.89, 96.58, 96.23, 97.99, 96.10, 93.68 %; `Fh` dissolved 57Fe 47.54, 34.31, 25.32, 23.32, 23.40, 23.11 %, ferrihydrite 23.12, 25.53, 16.97, 19.27, 19.90, 23.80 %, magnetite 14.97, 53.96, 76.04, 73.66, 72.84, 70.26 %. — `analysis/results/iron-exchange.csv`
- Limit: new iron *in the solid* exists only at 840 h ("the tables give no isotope composition of the solid at the earlier hours", `sources/S-0006.md`).

**I-6. First qualification: the second method (C-0011, `computed`, `found in part`).** Mössbauer at 5 K (Table S11): signal in lepidocrocite-like sites 53.4 % (`Fh-PGA_1.2`, 5.0 mmol/L) and 38.7 % (`Fh-PGA_2.5`), where diffraction finds 4.34 and 0.00 % lepidocrocite. After the reaction 96.3 and 95.6 % of the solids' 57Fe is added iron, so "each spectrum is mostly a picture of the new iron and not of the solid." New iron in lepidocrocite-like sites: 18.9–20.4 and 11.7–13.2 % of the solid's iron; in ferrihydrite-or-goethite-like sites 10.8–12.2 and 12.6–14.2 %. "The two methods cannot both be read as shares of the iron by mineral." "What C-0010 records as kept is therefore kept by diffraction." Fourth site (Fe(III)-S3, "poorly magnetically ordered", 9.3 and 10.1 %) "could correspond to Fe(III) associated with organic matter, or poorly ordered ferrihydrite". — `claims/C-0011.md`; `data/thomasarrigo2018/table-s11.csv`
- Contradiction recorded: the abstract gives "up to 39% lepidocrocite" for C:Fe ≥ 1.2; Table S11 prints 53.4. "The difference is recorded and not explained here."
- Authors' own reading (abstract): the Mössbauer lepidocrocite "consisted of nanosized clusters with lepidocrocite-like local structure". — `sources/S-0005.md`

**I-7. Second qualification: the natural floc (C-0012, `computed`, `found in part`).** `Floc 5S` (18.1 % C; C/Fe 2.18; arsenic 1.28–1.3 mg/g) starts as 56.50 % ferrihydrite, 35.71 % lepidocrocite, 6.23 % goethite. After 840 h: ferrihydrite 60.27, 59.83, 57.73 % at the three doses; new iron 5.7, 10.9, 32.1 %; iron recovered only 55, 57, 65 %. "The share of ferrihydrite did not fall at any dose, while at the highest dose a third of the floc's iron was new. But the old iron left in the floc is more than the ferrihydrite found, at every dose. Nothing here requires that ferrihydrite was kept through the exchange." Mössbauer: 33.0 % lepidocrocite-like before, 72.5, 73.2, 61.5 % after. — `claims/C-0012.md`

**I-8. Third qualification: the "exchange" numbers in the literature are a model.** Under even mixing the same two solids read 86.7 and 84.5 % "mixed" at 5.0 mmol/L; "These are the numbers a reader of the literature will meet; nothing above rests on them." The model exceeds 100 % in 8 of 18 pairs (e.g. 171.4 % for `Fh` at 5.0 mmol/L, 840 h). — `claims/C-0010.md`; `claims/C-0007.md`; `analysis/results/iron-exchange-first-and-last.csv`

**I-9. Supply and kind matter more than the carbon share.** Same coprecipitate, 0.1 mmol/L Fe(II) for one week (2017): 9.2 % exchanged (printed) vs 75.7 % for ferrihydrite alone; new iron in the solid only 0.70 and 0.38 %. At pH 5.5 ferrihydrite 10.0 %, floc 13.9 %. Across five kinds of organic matter at the same nominal C/Fe the humic solids turned to goethite and the others stayed ferrihydrite. — `claims/C-0013.md`; `claims/C-0014.md`; `analysis/results/iron-exchange-2017-end.csv`; `data/zhou2018/table-s2.csv`

**I-10. Comparators without carbon.** Goethite exchanged "near-complete[ly]" in 30 days (C-0037) and about 90 % at pH 7.5 (C-0038) with form unchanged, both abstracts; not placed on the road because no carbon compound is named. Q-0007 asks whether keeping a form needs the organic carbon at all. — `claims/C-0037.md`; `claims/C-0038.md`; `OPEN_QUESTIONS.md` (Q-0007)

**I-11. The 5 December 2026 cross-note.** "the sibling repository half-life-3 reads form persisting through exchange against a fresh structure formed under the same conditions (its eighth decision). Against that null no case here has been read. Separately, the carbon-free ferrihydrite loses its form, so the form follows the polymer." — `claims/C-0010.md` (Alternative explanation, last paragraph)

**I-12. Three readings the tables cannot separate.** (1) the new iron became ferrihydrite ("The structure is then kept as a kind and not as the same atoms"); (2) the new iron is in the solid but not in ferrihydrite (diffraction's denominator leaves out what does not diffract); (3) part of the added iron sits on the solid as Fe(II) (Mössbauer: 5.4 and 9.7 % adsorbed Fe(II)). — `claims/C-0010.md`

**I-13. What would end it.** A different 57Fe fraction than the one read; a starting solid not at natural abundance; "or the article's own account of the samples showing that the diffraction patterns and the isotope fractions are of different preparations." — `claims/C-0010.md`

**I-14. Source slips and limits worth a footnote.** Three cells kept as printed though they look like slips (Table S5 `Fh` 1.0 mmol/L 840 h: solid iron "180 (110)" and ratio "0.19 (0.30)"; Table S1 floc arsenic "0.7 (1)"). Residue iron of `Fh` after the highest dose printed as 830 mg/g, above the about 724 mg/g of magnetite. A diffraction fraction is "a share of the phases the fit includes"; "in mixtures with more than half goethite its share may be underestimated". The floc's minerals are described as "ca. 50% of each" where diffraction gives 56.50 and 35.71 and Mössbauer 67.0 and 33.0. — `sources/S-0006.md`; `data/thomasarrigo2018/README.md`; `claims/C-0012.md`

**I-15. What a chart of it would need (files and fields).**
- "Form without material", one panel: for the six solids at 5.0 mmol/L, two bars or a slope each: `new_iron_in_the_solid_pct` (with `new_iron_low_pct`, `new_iron_high_pct`) and `ferrihydrite_by_diffraction_pct`, ordered by `carbon_per_iron_mol_per_mol`; optional third mark `old_iron_at_most_pct` to show where diffraction exceeds what old iron can supply (`ferrihydrite_beyond_the_old_iron_points`). All in `analysis/results/iron-exchange-end.csv`.
- Dose toggle (0.5, 1.0, 5.0 mmol/L): same file, 18 rows.
- Time slider: `analysis/results/iron-exchange.csv` (`hours`, `ferrihydrite_pct`, `goethite_pct`, `lepidocrocite_pct`, `magnetite_pct`, `siderite_pct`, `f57_dissolved_pct`, `f57_at_even_mixing_pct`).
- "Two methods disagree" inset: `moessbauer_lepidocrocite_pct` vs `lepidocrocite_by_diffraction_pct`, same file as the first item (Mössbauer columns are empty for the three carbon-poor solids at 5.0 mmol/L: "could not be fit unambiguously").
- Required labels by the lab's own rules (D-0002): which carbon (total carbon per dry mass of freeze-dried solid, and mol C per mol Fe), unit observed (a batch; the floc "one sample of one site"), structure not function, model kept apart from measurement.
- half-life-3 already holds a byte-identical copy at `/home/ppotepa/git/lab/projects/earth-science/half-life-3/data/inputs/fate-of-carbon-iron-exchange-end.csv` and uses the 18 pairs as cases F01 onward in `/home/ppotepa/git/lab/projects/earth-science/half-life-3/data/exchange.csv` (I checked the copy with `cmp`; I saw rows F01–F10 of the exchange table).

### Inferences
- "About a third" is set by the dose, not by the solid: 5 mmol added to 10 mmol gives 33.11 % at even mixing, and all six solids end between 26.4 and 36.7 % new iron. What differs with carbon is what the solid *is* afterwards (23.80 % ferrihydrite without carbon, 93.68 % with the most carbon per iron). The honest caption is "the same share of new iron, a different fate of the form" rather than "carbon-rich solids take in a third".
- The "form without material" phrase is stronger than the records: at most 36.7 % of the material is new, at least 63.3 % can still be old, and the second method says roughly half of the new iron is not in ferrihydrite-like sites. A site title such as "form kept while a third of the material is replaced (by one method)" matches C-0010 and C-0011.
- Census (inferred): FW04 "iron flocs and Fe-organic coprecipitates"; the floc also touches FW13 (peat). The census row FW04 lists radiocarbon as "bulk-only"; nothing in fate-of-carbon dates the carbon of these solids.
- Because the organic matter is a plant polymer, the case belongs on the site as an analogy for "structure persists through exchange of atoms", which is the same logic as asking whether a structure's carbon is as old as the structure. That link is mine, not the repo's.

### Gaps
- Licence: the tables come from supplements under CC BY-NC 4.0; "The licence of these tables is not settled … Until then the repository is private" (`data/thomasarrigo2018/README.md`, task T-0010). A public chart of these numbers needs that decision.
- Whether isotope and diffraction samples came from the same bottles, and at what hour the Mössbauer solids were taken, is in the unread article (T-0003).
- No function was measured: whether the floc keeps holding its arsenic through exchange is Q-0004, open; the arsenic figure (S9) was not read; "All Asaq concentrations remained below … 0.13 µM" is the caption only.
- The table of successive extracts in Zhou et al. (label inside one solid) is unread (T-0002).
- No figure exists; nothing has been charted.

---

## 4. Lost City as recorded here (methane, C2–C4, formate, the living rival on dead carbon), and Kidd Creek (acetate and formate, the isotope clock that bounds residence time)

### Takeaway
Lost City enters through one abstract (Proskurowski et al. 2008) giving two `earth` claims, and through C-0079, a second-hand record from half-life-3: methane is 14C-free (F14C 0.002 to 0.006) but so, largely, are the lipids of the methanogens living there (F14C 0.13 to 0.68), so "dead radiocarbon cannot separate a non-living source from living things on the same carbon"; C2–C4 have no radiocarbon at all. Kidd Creek gives the repo's best-read field numbers: formate 480–1000 and acetate 1200–1900 µmol/L, and a hydrogen-isotope clock (not radiocarbon) that bounds acetate residence time below one million years. Lost City formate is not recorded in this repository.

### Cited Findings

**LC-1. Methane (C-0044; `one-carbon`, `earth`; reported / found; S-0030 `abstract`).** Abstract of Proskurowski et al. 2008 (Science 319, 604–607; PMID 18239121): "we present concentration, and stable and radiocarbon isotope, data from hydrocarbons dissolved in hydrogen-rich fluids venting at the ultramafic-hosted Lost City Hydrothermal Field"; "A distinct 'inverse' trend in the stable carbon and hydrogen isotopic composition of C1 to C4 hydrocarbons is compatible with FTT genesis"; "Radiocarbon evidence rules out seawater bicarbonate as the carbon source for FTT reactions, suggesting that a mantle-derived inorganic carbon source is leached from the host rocks." No concentrations or isotope values are in what was read. "The fluids are venting now, by the abstract's wording; when the methane formed is not said." — `claims/C-0044.md`; `sources/S-0030.md`
- *Census (inferred):* DS03. *Site:* the cleanest example that a radiocarbon result can rule out one carbon source (seawater bicarbonate) without establishing the maker.

**LC-2. C2–C4 hydrocarbons (C-0045; `small-compounds`, `earth`; reported / found; S-0030 `abstract`).** Same abstract. 5 December 2026 line: "in the sources half-life-3 read, radiocarbon is reported for methane only; C2–C4 are 'n.d.' in Lang et al. 2018, Table 1 (C-0079), and the Proskurowski supplement, which would decide it, was not read. This showing rests on the isotope trend alone." Alternative "with more force" than for methane: heat breaks buried organic matter into hydrocarbons of just these sizes. — `claims/C-0045.md`
- *Census (inferred):* DS04. *Site:* a "not measured" tile: the step from one carbon to several, at the best-known site, has no radiocarbon in the lab's records.

**LC-3. The living rival on dead carbon (C-0079; no step; reported / not compared; no source record; introduced 0.3.0).** "lipids of the dominant archaea (Methanosarcinales, methanogens) 'largely lack 14C' (Lang et al. 2018, Table 1, Marker 7: squalene F14C 0.17, phytanic acid 0.22, individual PMIs 0.24 to 0.49; bacterial fatty acids 0.13 to 0.68). In the same table the methane is 14C-free (F14C 0.002 to 0.006, compiled), while ethane, propane and butane are 'n.d.' (not determined). Clumped isotopologues read the methane as 'probably dominantly abiotic' (Labidi et al. 2020), leaving microbially mediated re-ordering and mixtures open." "The rival does not make the methane biological: it shows only that dead radiocarbon cannot separate a non-living source from living things on the same carbon." — `claims/C-0079.md`
- *Level:* second hand. "Read by the sibling repository half-life-3 (its claims six, thirteen and sixteen; … Lang et al. 2018, doi:10.1038/s41598-017-19002-5, read as an extract of the full text, and Labidi et al. 2020, doi:10.1016/j.gca.2020.08.013, read in full). This repository holds the reading at second hand." "Not compared with the primary sources here."
- What would end C-0044: "A showing that the methane at Lost City traces to methanogens … The one-carbon step falls only if C-0043, C-0046 and C-0073 are also so traced."
- *Census (inferred):* DS01 (chimney lipids), DS03, DS04. Cross-check I made: the census rows DS03 ("F14C 0.002-0.006 … 'C-14-free methane'"), DS04 ("n.d.") and DS01 (lipid values) carry the same numbers. *Site:* the key method-limit lead for a radiocarbon site: "old carbon" is not "carbon made without life".

**LC-4. Amino acids at Lost City (S-0058, `abstract`; cited by no claim).** Lang et al. 2013 (Geobiology 11, 154–169): "the reported total hydrolyzable amino-acid concentration in vent fluids was 736–2300 nmol/L. The authors use amino-acid distributions across the field and the chimney isotope data to argue for microbial production." Limit: a hydrolysed pool "measures neither the identity of an intact peptide nor the rate at which an abiotic peptide formed or disappeared." — `sources/S-0058.md`; `questions/Q-0010.md`
- *Census (inferred):* DS02 or DS01 (unclear which). *Site:* a counterweight to C-0027: in the fluids the authors favour a microbial source.

**LC-5. Same massif, in the rock (C-0027; `small-compounds`, `earth`; S-0012 `abstract`).** Aromatic amino acids "formed abiotically and subsequently preserved at depth beneath the Atlantis Massif", possibly "through Friedel-Crafts reactions catalysed by an iron-rich saponite clay during a late alteration stage". — `claims/C-0027.md`

**LC-6. Laboratory mirror of the vent (C-0046, C-0047; S-0031 `abstract`).** Formate to 200 mM, acetate to 100 µM, pyruvate to 10 µM from CO2 + H2 on vent minerals at 100 °C; the abstract "says that the result bears on the formate and the methane of the vents of today; it does not report them." — `claims/C-0046.md`; `claims/C-0047.md`

**KC-1. Kidd Creek formate and acetate (C-0073; `one-carbon`, `earth`; reported / found; S-0029 `extract`).** "480–1000 µmol of formate per litre of Kidd Creek fracture water, alongside 1200–1900 µmol/L acetate." "Four boreholes 2.4 km below the surface were sampled in May–August 2007. The time series for borehole 12299 includes February 2008 through April 2014." Authors: "acetate and formate suggest an important role for abiotic organic synthesis". "The range combines the spatial and temporal samples." "Only formate is placed at one-carbon." Source: Sherwood Lollar et al. 2021, Geochim. Cosmochim. Acta 294, 295–314, DOI 10.1016/j.gca.2020.11.026, read as the authors' revised manuscript (abstract, sampling, isotope interpretation, conclusions, Tables 1–2). "Their measurements do not identify a unique route, duration or rate of formation." — `claims/C-0073.md`; `sources/S-0029.md`
- Record history worth knowing: the source was first "not read" (PubMed does not hold it; three queries) and recovered on 4 December 2026 from a university repository.
- *Census (inferred):* DS09.

**KC-2. The isotope clock on acetate (C-0072; no step; reported / found; S-0056 `extract`).** Mueller et al. 2024 (Nature Communications 15, 9130, DOI 10.1038/s41467-024-53438-4): "inferred an acetate residence time below one million years in Kidd Creek and Birchtree fracture fluids. Under their steady-state assumption this implies production and consumption above 1 nmol per litre per year at Kidd Creek and above 0.1 nmol per litre per year at Birchtree." "Three Kidd Creek boreholes were sampled between 2008 and 2018. Acetate and water differed from calculated hydrogen-isotope equilibrium. A laboratory temperature series extrapolated to 25 °C gave an exchange half-time of 250,000 ± 70,000 years (twice the root-mean-square deviation)." The flux needs "assuming present-day concentrations are at steady-state". "The carbon could cycle by microbial or abiotic reactions, or both." "No particular removal process was measured at the quoted rate." — `claims/C-0072.md`; `sources/S-0056.md`
- *Census (inferred):* DS09 (the census row quotes "acetate residence time <1 Myr" and lists 14C as unmeasured). *Site:* a second kind of clock beside radiocarbon: hydrogen exchange between acetate and water, with a half-time of 250,000 ± 70,000 years; it bounds how long the molecule has sat there, not when its carbon left the atmosphere.

**KC-3. What Kidd Creek does and does not show for the road.** Q-0010: "If the pool is stationary, production and consumption each exceed 1 nmol/L/year there (C-0072). The bound combines all processes. A same-site direct flux for a particular abiotic producer or biological sink remains open." Next priority: "whether production and loss of acetate at Kidd Creek can be assigned to specific abiotic and microbial processes in the same fracture water." Q-0011: "Formate and acetate coexist … Co-occurrence leaves the pair open." C-0073: "The acetate turnover estimate in C-0072 does not measure a formate-to-acetate flux." Site-specific searches for removal: `"Kidd Creek" AND acetate AND turnover` 2 hits (the Mueller article and its preprint); `"Kidd Creek" AND formate AND (removal OR consumption OR turnover)` 0 hits. — `questions/Q-0010.md`; `questions/Q-0011.md`; `data/field-search-2026-12-04.md` runs 29 and 38

**KC-4. Predictions about these sites can no longer be blind.** "What the lines above record was read in the task T-0018, when no iteration had taken this question and no prediction for it had been committed … Nothing about their direction can be predicted any more." — `questions/Q-0010.md`; `reviews/2026-12-04-conduct-audit.md` point 1

### Inferences
- The two sites illustrate two different limits of a radiocarbon clock: at Lost City the carbon is radiocarbon-dead whether or not life handled it (source limit); at Kidd Creek nobody has measured radiocarbon on the acetate or formate and the available clock is a different isotope system (coverage limit).
- A compact site graphic: one F14C axis from 0 to 1 with Lost City methane (0.002–0.006), archaeal lipids (0.17, 0.22, 0.24–0.49), bacterial fatty acids (0.13–0.68), and an empty slot for C2–C4 ("n.d."). The values should be taken from half-life-3's records (which read Lang et al. 2018), with C-0079 cited only as the pointer.
- "Lost City formate" should be sourced from half-life-3 (census DS02), not from here.

### Gaps
- Lost City formate: no claim or source in this repository records it (the only mentions are a line of remembered literature in `iterations/I-0002.md` and the laboratory abstract of C-0046).
- Proskurowski's article and supplement were not read; concentrations, δ13C, δD and the radiocarbon values themselves are absent here.
- No radiocarbon for Kidd Creek acetate or formate; no source-resolved production or removal rate.
- C-0079 has `sources: []` and `evidence: []`; this repo holds no source record for Lang et al. 2018 or Labidi et al. 2020.

---

## 5. The 39 CSV files (18 under `data/`, 21 under `analysis/results/`), and what is under `analysis/` and `build/`

### Takeaway
All 39 tables are small, script-written and test-compared; by my count they split into the iron exchange (21 files, counting the two carbon-per-iron tables), the lake binder series (10), the five incubated waters (4), formula arithmetic (2) and the two search logs (2). The single most chart-ready file is `analysis/results/iron-exchange-end.csv`; the road itself has no CSV (it is computed from claim fields; use `tools/findings.py`). There are no figures anywhere in the repository.

### Cited Findings

**5a. `data/` working tables (values "as the source prints" them; each folder's README names the source and licence).** — `data/*/README.md`; headers and counts read directly

| File | Rows | Columns | Striking values | Chart it could feed |
| --- | --- | --- | --- | --- |
| `data/thomasarrigo2018/table-s1.csv` | 6 | sample, carbon/iron/arsenic mg per g before, C/Fe as synthesised and final, carbon/iron/arsenic after each dose with spreads | Carbon 1, 6, 67, 115, 181, 167 mg/g; iron 552…314 mg/g; floc arsenic 1.3 mg/g | carbon content of the six solids (x-axis of every iron chart) |
| `data/thomasarrigo2018/table-s3.csv` | 5 | iron, dose, f54, f56, f57, f58 % | natural 57Fe 2.12 %, spike 95.08 %, whole system 6.55 / 10.57 / 33.11 % | reference lines |
| `data/thomasarrigo2018/isotopes.csv` | 126 | sample, dose, hours, dissolved Fe(II) and spread, f57 dissolved and spread, solid iron, f57 solid, ratio, recovered % | `Fh-PGA_2.5` 5.0 mmol/L: solid f57 32.42 ± 0.64 % at 840 h | label decay curves |
| `data/thomasarrigo2018/minerals.csv` | 126 | sample, dose, hours, fit quality (rwp, gof), ferrihydrite, magnetite, siderite, goethite, lepidocrocite, quartz % | start: 99.36, 99.15, 99.60, 98.47, 56.50, 99.89 % ferrihydrite | stacked mineral bars over time |
| `data/thomasarrigo2018/table-s11.csv` | 42 | sample, treatment, species, population %, fit error | Lepidocrocite-like 53.4 % (`Fh-PGA_1.2`, 5.0 mM); floc 33.0 % before, 72.5 % after 0.5 mM | Mössbauer vs diffraction |
| `data/thomasarrigo2017/solids.csv` | 4 | sample, arsenic, carbon, iron as printed (mg/kg) and mg/g | flocs 5S, 5L carbon 181, 218 mg/g; arsenic 1280, 1230 mg/kg | context |
| `data/thomasarrigo2017/table-s3.csv` | 8 | sample, dose, pH, f54–f58 at equilibrium | 57Fe at equilibrium 2.51–8.37 % | reference lines |
| `data/thomasarrigo2017/isotopes.csv` | 64 | table, dose, pH, sample, hours (0, 3, 6, 12, 24, 72, 120, 168), dissolved Fe(II), f57, **authors' own exchange %**, solid iron, f57 solid, recovered | ferrihydrite exchange 1.7 → 75.7 % over 168 h; coprecipitate flat near 9 % | "low supply" time series |
| `data/zhou2018/table-s1.csv` | 5 | organic matter, carbon %, carboxyl, phenolic, aromatic %, aliphatic % | humic acids: carbon 56.4, 59.5 %; aromatic 47, 41 % | kind of organic matter |
| `data/zhou2018/table-s2.csv` | 5 | organic matter, C/Fe nominal and measured, carbon % as computed, end minerals | PPHA, ESHA → G (goethite); SRFA, PPFA, SRNOM → Fh | "kind, not amount" dot plot |
| `data/zhou2018/table-s5.csv` | 5 | days (0, 0.083, 1, 7, 14), dissolved, extracted and solid iron with f57 (fractions of one) | dissolved f57 0.95 → 0.19; solid 0.02 → 0.18 | one-solid label curve |
| `data/wu2016/table-s1.csv` | 23 | quantity as printed, seawater, Jiaoxi, Wulai, YMS, soil water | sampling 2008 and 2012; DOC 0.547–14.415 ppm | water chemistry |
| `data/wu2016/formation.csv` | 6 | water, size increase significant, figure, sentence fragment (typed by hand) | soil water "no"; soil water with salt "yes" | yes/no column |
| `data/reche2025/water.csv` | 8 | lake, quantity, value, unit, sentence fragment (typed by hand) | Hummingbird: DOC 18.2 mg/L, pH 3.8, Ca 1.57 mg/L, Fe 0.55 mg/L; Paul: 4.2, 5.6, 1.07, 0.13 | context |
| `data/reche2025/phase1-final.csv` | 12 | hours (0, 23, 47, 79, 94, 119), vial, five kept column means, vial mean, mean of vials, SE | mean size 543 → 2445 → 2224 → 1890 → 3407 → 9015 nm | assembly growth curve |
| `data/reche2025/edta-final.csv` | 12 | concentration (0–10 mmol/L), vial, five kept means, vial mean, mean of vials, SE | 9015 (no binder), 7423, 5103, 3168, 4112, 1649 nm | dose-response |
| `data/reche2025/edta-columns.csv` | 70 | concentration, vial, column, readings, mean, mean in sheet | — | audit |
| `data/reche2025/edta-readings.csv` | 520 | concentration, vial, column, row, size nm | single readings from 129 to 19,510 nm | strip plot of raw readings |

**5b. `analysis/results/` (each "written by its script and never typed"; `tests/test_calculations.py` regenerates and compares).** — `analysis/README.md`

| File | Rows | Columns (short) | Striking values | Chart |
| --- | --- | --- | --- | --- |
| `iron-exchange-end.csv` | 18 | sample, carbon two ways, dose, dissolved iron, f57 dissolved and solid, new iron (value, low, high, by balance), old iron dissolved, old iron at most, added share of 57Fe, ferrihydrite and lepidocrocite by diffraction, "beyond the old iron", four Mössbauer populations, bounds of new iron by site kind, recovered | section 3 | **main chart** |
| `iron-exchange.csv` | 108 | sample, carbon, dose, hours, f57 dissolved, even mixing, approach, mixed share (with bounds), beyond-even-mixing flag, ferrihydrite start/now/kept, goethite, lepidocrocite, magnetite, siderite | `Fh-PGA_0.05` 0.5 mmol/L: ferrihydrite 0.00 % at 336 h, goethite 98.28 % | time slider |
| `iron-exchange-ranks.csv` | 12 | hours, dose, carbon stated as, five rank correlations | carbon vs ferrihydrite kept +0.77 to +1.00; carbon vs new iron −0.09 and −0.03 at 5.0 mmol/L | "carbon orders the form, not the uptake" |
| `iron-exchange-first-and-last.csv` | 12 | hours, dose, solid, mixed share, that of ferrihydrite alone, ratios | ferrihydrite alone 171.4 % (impossible share) | model-limit note |
| `iron-exchange-2017.csv` | 56 | table, sample, dose, pH, hours, printed exchange and spread, recomputed, difference, rounding bounds, within rounding | all 56 within 0.5 points, 51 within 0.1 (C-0008) | reproduction scatter |
| `iron-exchange-2017-end.csv` | 8 | sample, carbon, dose, pH, added iron as % of solid, printed and recomputed exchange, old iron dissolved, f57 solid, new iron, recovered | printed 75.7 % vs new iron in solid 0.38 % | "what the model says vs what is measured" |
| `iron-even-mixing.csv` | 11 | study, sample, dose, pH, computed vs printed even-mixing 57Fe | agree to within 0.005 points | audit |
| `iron-exchange-zhou.csv` | 4 | days, f57 dissolved, mixed share with bounds, old iron dissolved and extracted, f57 solid, new iron with bounds | mixed share 88.2 % (82.2–94.9); new iron 17.2 % at 14 days | comparison point |
| `carbon-of-formulas.csv` | 10 | substance, formula, mass, carbon % | 44.44 vs 44.45; 40.00 vs 40.00; 74.87 vs 74.94 | paired dots "share does not tell origin" |
| `carbon-per-iron-2018.csv` | 6 | sample, carbon and iron mg/g, carbon %, C/Fe computed and printed | 2.473 computed vs 2.46 printed | audit |
| `carbon-share-zhou.csv` | 5 | organic matter, C/Fe, printed carbon %, two recomputations with bounds, end minerals | printed 17.7 vs 15.63 with whole organic matter | denominator pitfall |
| `formula-balances.csv` | 7 | product, formula, built from, atoms, carbon atoms, waters given off, holds | AMP = 5 HCN + 5 CH2O + H3PO4 − 2 H2O | atom-count diagram |
| `lake-dose-vials.csv` | 10 | concentration, vial, readings, mean, median, column-mean mean, source mean, columns left out | 7671 nm (2 mmol/L) to 1674 nm (10 mmol/L) | dose-response with vials |
| `lake-dose-summary.csv` | 3 | way of summarising, sizes at five doses, rank correlation, exact share, assignments, ratio | −0.886; 0.00162 of 113,400; ratio 4.19–4.50 | caption numbers |
| `lake-dose-readings.csv` | 5 | concentration, readings, under 1000 nm, above 5000 nm | under 1000 nm: 2, 10, 17, 10, 33 | small/large split |
| `lake-size-before-the-binder.csv` | 7 | hours, source mean, SE, three ratios | start 543.0 nm (SE 117.2) or 862.2 nm corrected | baseline line |
| `lake-binder-over-cations.csv` | 2 | lake, Ca, Fe, sums in mmol/L, binder ratios | binder 40.8 to 204.0 times Ca + Fe (Hummingbird) | annotation |
| `water-chemistry.csv` | 21 | quantity, five waters, where soil water stands | DOC 0.547, 1.520, 1.436, 14.415, 3.206 ppm | "DOC does not order particle formation" |
| `water-extremes.csv` | 5 | water, formed particles, counts at extremes | seawater alone at an end of 15 of 21 quantities | caveat |
| `searches.csv` | 14 | search, input, sha256, meant to catch, pattern, case, occurrences | "share of mass" searches: 0 and 0 | "we looked and found none" tile |
| `search-hits.csv` | 160 | search, occurrence, place, words around it | every hit in context | audit |

**5c. Scripts under `analysis/` (2,810 lines of Python in all, standard library only).** `iron_exchange.py` (C-0007 to C-0013, C-0020), `lake_dose.py` (C-0004, C-0005), `water_chemistry.py` (C-0003), `formula_carbon.py` (C-0014 to C-0017, C-0023), `formula_balance.py` (C-0067), `absences.py` (recorded searches), `quotes.py` (quotation check), `rank_statistics.py`, readers `extract_iron.py`, `extract_lake.py`, `extract_wu.py`, `pdf_text.py`, `doc_text.py`, `xls_cells.py`, `texts.py`, `inputs.py`, `fetch_inputs.py`. Rule in the guide: "A figure that displays data is generated from the data, not drawn." No source file is committed; inputs are fetched into `external/` and checked against `data/inputs.tsv` (30 non-comment lines, each with a size and SHA-256). — `analysis/README.md`; `data/inputs.tsv`

**5d. `build/`.** Two generated Markdown files: `build/BRIEF.md` (the state on one page, leading with what was overturned) and `build/paper.md` (the manuscript sections with tables filled from the records). No images. — `README.md` map

**5e. A non-CSV table worth charting: the field-search register.** 41 dated Europe PMC queries with hit counts and a disposition table of 63 rows (one per screened record). Zero hits for 17 of the first 22 targeted queries (e.g. `Ryugu AND peptide` 0, `Bennu AND vesicle` 0, `meteorite AND nucleotide AND strand` 0); two broad runs returned 959 and 1,107 records, of which 0 and 7 passed a mechanical setting filter. Conclusion: "No screened primary report measured the present-day rate of native abiotic chain or vesicle formation and removal at a terrestrial site." — `data/field-search-2026-12-04.md`

### Inferences
- Lake series for the site: the EDTA dose-response is the only place where a failed prediction of the lab can be shown against the data that refuted it (prediction: no dependence; data: rank correlation −0.90, fourfold fall). Census (inferred): FW02 for the lake particles; OC24 is the marine analogue. half-life-3 "found no radiocarbon measurement of lake particles' own carbon" (`questions/Q-0005.md`, line of 5 December 2026), which is the radiocarbon hook for this dataset.
- The Wu et al. water table has no clear census class (mineralo-organic particles forming in filtered seawater, spring and soil water); I could not map it with confidence.
- Wu and Reche tables are CC BY 4.0; the three iron supplements are CC BY-NC 4.0 with the licence of the working tables "not settled".

### Gaps
- No CSV holds the road, the claims or the search register; those live in Markdown records (and in the JSON that `tools/findings.py` prints).
- I did not print every row of five larger tables (listed at the top).
- `tests/` not read; I did not run the test suite.

---

## 6. Open questions, decisions, and what the README says "has been overturned" and "stands"

### Takeaway
Fourteen of sixteen questions are open or proposed; two are answered (Q-0003 "yes", one system; Q-0009 at the level of abstracts). Six decisions are in force, none superseded. Three claims are overturned, all the project's own predictions; 76 stand, of which 51 are "reported" from sources and none is "derived". Every one of the 41 changelog entries is marked neutral for the hypothesis, by design.

### Cited Findings

**Q-1. The hypothesis and its status.** "Life may still be arising on the Earth. This is the hypothesis of the parent project … It is held loosely. What can be noticed now are materials at stages on the way. The whole may never be observed." Status: "a research programme, not a confirmed theory. Unpublished and not peer reviewed." "Nothing in this repository can end it." What can be ended here is a part of the scenario: a step as taken without living things; a step as going on today ("A missing observation does not do this, and a measured negative does"); the chain between two neighbouring steps. — `HYPOTHESIS.md`

**Q-2. Four senses of "living" that must not be conflated.** `alive:made-by-living` (a step falls on this sense), `alive:reference-class` (comparisons such as "the amino acids living things use"), `origin:provenance` (origin of a sample), `alive:itself-living` ("the hypothesis is about this fourth sense"). — `HYPOTHESIS.md`; `decisions/D-0006.md` (title only read)
- *Site:* matches the lab rule "never say life was found"; nothing in this repo claims the fourth sense for any object.

**Q-3. Decisions in force.** D-0001 research compendium of records (2026-12-03). D-0002 how a carbon share is stated and what counts as kept through exchange (2026-12-03): seven rules, among them "A value for the water is not a value for the particles that formed in it", "There is no threshold", structure vs function "One never stands in for the other", and the model kept apart from what holds without it. D-0003 the hypothesis is the parent's; the repository follows carbon atom by atom (2026-12-04; formulation changed). D-0004 the steps and marks (2026-12-04). D-0005 the README is the index (2026-12-04). D-0006 shared vocabulary of likeness (2026-12-04). — `README.md` decisions table; `decisions/D-0002.md`; `decisions/D-0003.md`; `decisions/D-0004.md`
- D-0003 found, on review, that "In every solid of the first iteration the organic matter was, by its name, made by living things … So what was kept there (C-0010) is no showing of anything done without living things."
- D-0003 consequence: "a step shown is marked neutral. What can cut against is a step that needs something the Earth of today nowhere has, or a product that is measured to be removed faster than it is made."

**Q-4. Open questions, in the queue order of `HYPOTHESIS.md`, with what would close each (short).** — `HYPOTHESIS.md` "What remains"; `OPEN_QUESTIONS.md`

| Q | Question (short) | Status · needs | What would close it / where it stands | Site relevance |
| --- | --- | --- | --- | --- |
| Q-0010 | Which steps go on somewhere on Earth today, at what rate, what removes their products | open · data | A source measuring the product or conditions "in a named place on the Earth of today, with an amount or a rate and its denominator", plus a removal rate; "against" only by a measured negative. Stands: Kidd Creek bound (C-0072, C-0073); Yellowstone, Lost City, meteorites give no native rate | **"where to look next"** |
| Q-0011 | Has one experiment or place carried material through two neighbouring steps | open · data | Six pairs; one shown (small compounds → bodies, designed system) | dashed links on the road |
| Q-0012 | Smallest entity known to be copied, in carbon atoms | open · data | A computed table from sequences; sizes read so far: strand of 6 units, peptides of 32 and 40, RNA of 45 nt, RNAs of 60–120 nt, cell of 473 genes | possible "size ladder" |
| Q-0013 | A material with nothing a living thing made that keeps or rebuilds itself | open · data | A `keeping` claim marked `earth`, `space` or `laboratory` where what is kept is a function | iron view caveat |
| Q-0014 | What singles out carbon: number of forms, or that they last | open · data | A script count of skeletons and a table of bond strengths vs silicon | background |
| Q-0007 | Does keeping a form through exchange need the organic carbon | open · data | Studies of solids without organic matter with traced exchange; a search for ferrihydrite with silicate, phosphate or aluminium instead | iron view: "is carbon needed?" |
| Q-0004 | Does the natural floc keep holding its arsenic while its iron is exchanged | open · data | Three fixed measures; threshold a tenth of the floc's arsenic; fallback bound 0.13 µM | function vs structure |
| Q-0006 | A second system of another kind with the three measurements on the same samples | open · data | One further system with open data | — |
| Q-0005 | Has the carbon of the particles themselves been measured, per mass | open · data | A recorded search; four queries so far (275, 2, 30, 18 hits, read by title, none on point); 5 Dec 2026: half-life-3 "found no radiocarbon measurement of lake particles' own carbon (its first iteration, case S11)" | **"how few have been measured"** |
| Q-0002 | Does a carbon share near that of biomass pick out structures that keep a function | open · data; blocked by Q-0004, Q-0006 | Forecast written 3 Dec 2026: "The first road will end with nothing in its support: about nine chances in ten" | carbon share ≠ signal |
| Q-0008 | Are abiotic carbon compounds anywhere narrowed to a few, or to one hand | open · data | A recorded search; so far "No abstract read shows a narrowing to a few without living things" (C-0041, C-0042) | background |
| Q-0001 | The hypothesis stated so that an observation could refute it | proposed · author | A formulation adopted by decision | — |
| Q-0016 | What clues are there at each step and span | proposed · data | A graded register with a blind second grading | definition of "clue" |
| Q-0015 | What span "still" covers | proposed · author | Author's decision; three readings (window of years, present conditions, time a place has run) | time axis idea |

**Q-5. Settled.** Q-0003 answered "yes" by I-0001 (C-0010, C-0001, C-0002): one system outside marine microgels (iron oxyhydroxide with organic matter) has the three measurements on the same samples; for the two particle groups "the join breaks at the particle". Q-0009 answered by I-0002 "at the level of its reading". — `README.md`; `OPEN_QUESTIONS.md`; `CHANGELOG.md` (0.1.0)

**Q-6. "What has been overturned" (README).** C-0021, C-0022, C-0078, all `refuted`; see table 2j. Framework rule: "a claim changes status and is never reworded to earn one; a wrong claim stays, marked as refuted." — `README.md` lines 4 and 149–153

**Q-7. Other things recorded as overturned or corrected (changelog and dated lines).** — `CHANGELOG.md`; claim files
- The repository's first question (carbon share as a selector) "is no longer the question of the programme" (D-0003).
- The project's reading of the author's statement as a weaker claim was "Overturned by the author".
- Marks of C-0061 and C-0062 moved `laboratory` → `with-life` after reading the methods (4 Dec 2026).
- "The third part of prediction F1 was reported as held for the made solid, and by its letter it failed at the highest dose" (C-0013); it had also been said "that at the two lower doses the old iron could account for all the ferrihydrite found, which is not so at the middle dose" (C-0010).
- After the audit: `HYPOTHESIS.md` and the abstract "still named the lineage as the first step with no showing without living things, and chains as known from laboratories alone, which the records no longer say" (corrected).
- Lost City claims qualified on 5 Dec 2026 (C-0044, C-0045, C-0079) and C-0010 given the half-life-3 null (commits `1704554`, `80f6236`).

**Q-8. "What stands" (README).** "76 claims stand: 6 assumed, 51 reported, 6 checked, 1 reproduced, 11 computed, 1 open. No claim is derived yet." — `README.md` line 159

**Q-9. The predictions scoreboard.** First iteration (five predictions W1, W2, L1, F1, F2): "three held" (W1, W2, F2); L1 "(a) held, (b) failed, (c) held"; F1 "(1) held in part, (2) held, (3) failed where little iron was supplied and for the natural floc, (4) held". "The predictions are dated by the working session's own record alone." Second iteration (R1–R6): "All six held. That was close to assured and shows little: the list of sources was drawn from the same memory as the predictions"; the second half of R2 was later overturned by a search (C-0078). — `iterations/I-0001.md` (outcome lines); `iterations/I-0002.md`; `manuscript/00-front.md`

**Q-10. The outside audit (kept whole).** Verdict: "As a map of evidence from the literature the work is conducted soundly. As a test of the hypothesis it is not one, and the repository says so itself." Five corrections asked, among them "Nobody outside has read this" and "The sources of the second iteration come from the memory of a model, the same memory as the predictions. The first real search (T-0017, 41 queries) changed the picture at once." The reviewer is "an assistant (Claude Fable 5.2)". — `reviews/2026-12-04-conduct-audit.md`

**Q-11. Open author decisions that affect what the site may say.** T-0019 (how to mark an input made in vitro by a cell-produced enzyme; "Two readers placed it differently, meeting the decision's reversal condition"); T-0010 (whether the repository is public and the licence of tables read from CC BY-NC supplements); T-0021 (whether a reader from the field reviews the placing); T-0022 (a five-test plan across the four repositories: "Three of the five can cut against the hypothesis and none can cut for it, since the project measures nothing"). — `tasks/T-0019.md`; `tasks/T-0022.md`; `README.md` tasks table

**Q-12. One quantitative comparison the plan already holds (from the parent, second hand).** "copying by an enzyme was run at 1 to 4 millimolar of each nucleotide, and the most free ATP it finds outside cells is 0.48 micromolar in the broth of a reactor and 138 picomolar in the upper ocean, three to seven orders of ten lower (its Section 25 …)". — `tasks/T-0022.md` (test 2; a secondary reading of the parent project)

### Inferences
- For the site's "how few have been measured" theme the repo's sharpest lines are C-0001, C-0002 and Q-0005: in both particle studies carbon is given for the water and for no particle, and no radiocarbon of the particles' own carbon was found by the sibling repo.
- The "0 for, 0 against, 41 neutral" tally and the kept refuted predictions are themselves showable: they are the lab's evidence that it is not selling a result.
- The README's version line (0.2.0) undercounts what `main` holds; a site that pins this repo should pin the commit, not the tag, if it wants C-0079.

### Gaps
- I did not read `questions/Q-0001.md` (the author's eight statements), `questions/Q-0003.md`, `Q-0006.md`, `Q-0009.md`, D-0001, D-0005, D-0006, or most tasks beyond their titles.
- No decision yet says what "still" or "today" covers (Q-0015), so any site sentence with "today" has no defined span in the records.

---

## 7. Existing figures, and text written for a general reader that the site could adapt

### Takeaway
There are no figures: a search for PNG, SVG, JPG, GIF, PDF, HTML and notebook files finds none, and `build/` holds only two Markdown files. The prose is plain by design and several passages can be adapted almost as they stand: the hypothesis statement, the README road tables, the manuscript abstract, and a handful of one-sentence results inside claims.

### Cited Findings

**G-1. No figure exists.** File search over the whole repository: 0 image, PDF, HTML or notebook files. The analysis guide's rule ("A figure that displays data is generated from the data, not drawn") has no instance yet. `tools/render.py` only "prints a Markdown file to HTML and PDF where Pandoc and a browser are installed; not part of the validated build". — repository file listing; `analysis/README.md`; `README.md` map

**G-2. The hypothesis in plain words (two paragraphs).** "Life may still be arising on the Earth … It is held loosely. What can be noticed now are materials at stages on the way. The whole may never be observed, because it is a matter of chance and no laboratory holds the setting it needs. It may have been easier early, which does not exclude that it still happens." and "What this repository does is follow carbon along the road, atom by atom: from the compounds of a single carbon atom that form where nothing lives, to an entity that is copied, and to a material that keeps or rebuilds itself without being copied, since life need not replicate … The scenario is the chain of these steps, and it is as near as its least shown step." — `HYPOTHESIS.md`; `README.md` "What the project proposes"

**G-3. The road tables in plain words.** The README's step and mark tables use everyday glosses ("compounds gather, with no bond made between them, into a body with an inside: a vesicle, a droplet, a particle"; "shown only with something that a living thing made"). — `README.md` lines 50–69

**G-4. The paper's abstract (five paragraphs, written from the records).** Usable sentences: "From the Earth only compounds of one carbon atom and small compounds are so marked (C-0044, C-0073, C-0027). Bodies, keeping and copying are marked from laboratories alone, and every such mark rests in part on what an abstract leaves out (C-0025)." "In the two solids richest in carbon a third of the iron is new after five weeks, and diffraction still finds the starting mineral (C-0010). A second method puts much of that new iron where diffraction does not report (C-0011), and in the one solid taken from the field the iron that never left can account for all that was kept (C-0012). What was kept is structure. No function was read." "For the hypothesis all of this is neutral: the standard account expects the same links." — `manuscript/00-front.md`

**G-5. One-sentence results inside claims that read well to a general reader.**
- "The share of a compound follows from its formula. It is the same for a compound whatever made it." — `claims/C-0023.md`
- "The water poorest in dissolved organic carbon formed particles, and a water holding almost six times as much did not." — `claims/C-0003.md`
- "So a third of the iron of these solids arrived during the experiment, a seventh to a fifth of the iron they started with is in solution, and diffraction still calls them ferrihydrite." — `claims/C-0010.md`
- "The structure is then kept as a kind and not as the same atoms." — `claims/C-0010.md`
- "The rival does not make the methane biological: it shows only that dead radiocarbon cannot separate a non-living source from living things on the same carbon." — `claims/C-0079.md`
- "Residence in old rocks does not date either molecule." — `claims/C-0073.md`
- "A balance is not a path." — `claims/C-0067.md`
- "`not found` is not *false*: the table was not reached." — `claims/C-0018.md`
- "A value for the water is not a value for the particles that formed in it." — `decisions/D-0002.md`
- "The marks also make plain something that a list of results hides: a step can be shown many times over and every time with something that a living thing made." — `decisions/D-0004.md`

**G-6. The framework's self-description (useful for an "about the lab" card).** "What the project knows is held in records, one file each … Evidence is append-only; a claim changes status and is never reworded to earn one; a wrong claim stays, marked as refuted." "An abstract supports its own words and nothing more." — `README.md` lines 4 and 242

**G-7. Text in Polish.** `docs/research-prompt-2026-12-03.pl.md` is the author's original research prompt "kept whole, in Polish" (about 14.6 kB). It is a working brief addressed to an assistant, not reader-facing copy. — `README.md` map (file not read beyond a keyword search)

**G-8. Visual ideas that follow directly from the records (each names its data).**
1. *The small road.* Nine stations, a fork after `bodies`, `lineage` joining both branches (D-0004 point 2); each station coloured by its best mark, with counts per mark (table R-1); links dashed except small compounds → bodies (Q-0011). Data: `tools/findings.py` → `road.steps`.
2. *Where the showing is.* A 9 × 5 dot matrix (steps × marks), one dot per claim; the `earth` and `space` columns empty below the fourth row.
3. *Form without material.* Section 3, I-15.
4. *A share cannot tell the maker.* Paired dots for HCN and cellulose, formaldehyde and glucose, methane and palmitic acid. Data: `analysis/results/carbon-of-formulas.csv`.
5. *Dead carbon with a living rival.* F14C axis for Lost City (LC-3), with an empty slot for C2–C4.
6. *Two clocks.* Kidd Creek: concentrations (KC-1) beside the hydrogen-exchange half-time 250,000 ± 70,000 years and the bound "below one million years" (KC-2).
7. *A prediction that failed.* Lake particle size against binder concentration with the predicted flat band. Data: `analysis/results/lake-dose-vials.csv`, `lake-dose-summary.csv`.
8. *We looked and found none.* The search funnel: 41 queries; 959 → 0 and 1,107 → 7 after the setting filter (5e); and the zero-hit searches for carbon per mass of particles (`analysis/results/searches.csv`).
9. *How deep was each source read.* 9 full texts, 10 extracts, 40 abstracts (R-9), optionally per step.
10. *The disputed chain.* 11 and 4 pmol/g reported in 2002 against "tentative" in 2023 (C-0068, C-0069).

### Inferences
- The repository's plain style (short declaratives, no jargon, limits stated in the same breath as results) matches the site's stated rule that every number needs a source and a reading level; adapting text is mostly a matter of selecting, not rewriting.
- Because no figure exists, any chart on the site would be the first rendering of these tables; the analysis guide's rule implies it should be generated from the committed CSVs at a pinned commit.

### Gaps
- `build/paper.md`, `docs/FRAMEWORK.md`, `docs/RESEARCH_PROGRAMME.md` and `docs/iteration-1/*` were not read; they may hold further reader-facing prose.
- No Polish reader-facing text exists in this repository for the site to reuse.
