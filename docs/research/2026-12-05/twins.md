# Twins (look-alikes): extraction and mapping packet

Marks: **[R]** = stated in a lab record; **[V]** = from the vocabulary/reading list; **[inf]** = inferred by this packet, not in any record. DOIs marked (CR) were checked in Crossref on 2026-12-05 (title and year matched). Reading levels are the lab's: many sources were read at abstract level only.

Sources used: recurrent-abiogenesis `docs/VOCABULARY.md` (VOC), `manuscript/supplements/D-register-...md` (D.4, nanobacteria row), `E-criteria-of-assessment.md` E.8, `sources/audit/assessment-2026-12-04-distant-twins.md` (AUD), `register/` records (X1, M1), `claims/clue-03.01.md`; half-life-3 `data/census.csv` and `claims/C-0012, C-0013, C-0014`.
Note: `recurrent-abiogenesis-supplement` is the photogranule project; it holds no twin data. Supplement D has no separate "relation kinds" file; relation kinds are in D.4 (T1-T5 plus Elvis taxon, polyphyly, dubiofossil, deep homology).

## 1. Nine dimensions (VOC section 2) and six causes (VOC section 1)

| ID | English (popular) | Polski |
|---|---|---|
| D1 | Sequence: do they spell the same letters (DNA, RNA, protein)? | Sekwencja: czy "pisza" te same litery (DNA, RNA, bialko)? |
| D2 | Structure: is the fold or architecture the same? | Struktura: czy zwiniecie lub budowa jest taka sama? |
| D3 | Function: do they do the same job? | Funkcja: czy robia te sama robote? |
| D4 | Morphology: same shape, size, texture? | Morfologia: ten sam ksztalt, rozmiar, faktura? |
| D5 | Chemistry: same lipids, handedness, isotopes, elements? | Chemia: te same lipidy, chiralnosc, izotopy, pierwiastki? |
| D6 | Space: do they live in the same place? | Przestrzen: czy wystepuja w tym samym miejscu? |
| D7 | Time: same age, same order, same duration? | Czas: ten sam wiek, kolejnosc, czas trwania? |
| D8 | Scale: same size and rate? | Skala: ten sam rozmiar i tempo? |
| D9 | Name: are they filed under the same name? | Nazwa: czy sa zapisane pod ta sama nazwa? |

| ID | Cause | English (popular) | Polski |
|---|---|---|---|
| I | Homology | Alike because of one common ancestor. | Podobne, bo maja wspolnego przodka. |
| II | Xenology | Alike because one borrowed it from the other (gene transfer, capture). | Podobne, bo jedno przejelo cos od drugiego (transfer genow, przechwycenie). |
| III | Homoplasy | Alike because each arrived there independently (convergence). | Podobne, bo kazde doszlo tam samodzielnie (konwergencja). |
| IV | Abiotic mimicry | Looks alive but is only chemistry or minerals. | Wyglada na zywe, ale to tylko chemia lub mineraly. |
| V | Method artefact | Alike (or unlike) because our method made it so (contamination, blind search). | Podobne (lub nie), bo tak wyszlo z metody (zanieczyszczenie, slepe wyszukiwanie). |
| VI | Catalogue / time artefact | Alike (or apart) because of how we named, sampled or dated it. | Podobne (lub osobne) przez to, jak nazwano, probkowano lub datowano. |

(Polish given without diacritics; adjust for the site.) Rule [V]: independent origin of life is "an extreme case of III" and needs I, II, IV, V, VI excluded (VOC s.1); otherwise the record says *unresolved*. The twin vector (E.8, VOC s.6) = each of D1-D9 as same / different / unknown, with method and limit, plus one cause with rivals listed.

## 2. Twin pairs

Cause column: the cause the records name, or [inf]. "Vector" is only filled where a record gives it; only the Desulforudis pair has a full record (VOC s.6). Everything else is "not recorded", with an [inf] sketch where a record's words imply one.

| # | Pair | Cause | Vector (as recorded) | Census class_ids |
|---|---|---|---|---|
| 1 | Sulfur/carbon biomorphs vs microfossils | IV [V: cosmidis2016, nims2021] | not recorded. [inf] D4 same, D5 unknown | none; nearest DS17 [inf] |
| 2 | Apex chert "microfossils" vs real microfossils (pseudofossil) | IV [V: brasier2002] | not recorded. [inf] D4 same, context/composition differ | DS17 (Archean carbonaceous material) [inf] |
| 3 | Silica-carbonate "chemical garden" filaments vs microfossils | IV [V: garciaruiz2003] | not recorded. [inf] D4 same | none |
| 4 | Martian-meteorite globules, magnetite, PAHs vs relic biology | IV, ambiguous biosignature [V: mckay1996] | not recorded | SP06 [inf] |
| 5 | Abiotic vesicles (fatty-acid, coacervate, proteinoid, Jeewanu) vs cells and cell vesicles | IV | not recorded. [inf] D4 same, D1/D2 differ | abiotic: SP17, SP18, SP19, SP20, SP21; cell side: OC21, DS18, DS12. Empty "none known" twins: OC25, FW24, DS25 |
| 6 | Organic nanoglobules (chondrites, Ryugu) vs cells | IV | not recorded | SP02 vs DS18 [inf] |
| 7 | Abiotic (Fischer-Tropsch, mantle) vs biogenic hydrocarbons | IV | not recorded | DS20 vs DS03, DS04, DS08, DS15 |
| 8 | Nanobes in rock vs small cells | IV or V; unresolved [R: DS19 "probably mineral-protein or mineral artefacts"] | not recorded | DS19 vs DS18, DS10 |
| 9 | Nanobacteria (human blood) vs living cells | IV; settled as mineral [R: D-register row; martel2008, raoult2008] | not recorded. Reported: serial passage, "growth", budding shapes all reproduced by autocatalytic mineral chemistry | DS19 (class for "nanobacteria-like"); blood case outside the census |
| 10 | Ooids (carbonate grains) vs microbialites/stromatolites | IV vs biogenic; rivals open [inf: not named as a pair in the records] | not recorded | GP14 vs FW12, DS21 |
| 11 | Prion strains vs genetic strains | not assigned. [inf] heredity in composition, no nucleic acid [R: clue 3.1, X1] | not recorded | none (register X1) |
| 12 | Hammerhead ribozyme in unrelated lineages | III; rivals I, II [R: D.4 T2, M1] | not recorded. [inf] D3 same, D1 only catalytic core | none |
| 13 | Obelisk-alpha vs hepatitis delta virus | III or V (homology-blind); unresolved [R: D.4 T1] | not recorded. [inf] D2/D3 same-ish, D1 no detectable homology | none (census OC26/FW25 are "none known") |
| 14 | Non-homologous isofunctional enzymes (analogs) | III [V: omelchenko2010] | D3 same, D1/D2 different (by definition) | none |
| 15 | Stop-codon reassignment in Blastocrithidia, Condylostoma, Parduczia | III [R: D.4 T4] | outcome same, mechanism different (D3 same, D1/D5 differ) | none |
| 16 | Two *Desulforudis audaxviator* genomes, South Africa / USA / Russia | I (II not excluded by name) [R: VOC s.6, becraft2021] | **Recorded:** D1 same (ANI >99.5%; abstract says 99.2%); D2-D5 unknown; D6 different; D7 unknown (tectonic 165-55 Ma vs clock ~2,800 yr-3.1 Myr); D8 unknown; D9 not assessed | DS10 |
| 17 | Red-snow algae at both poles | I with VI open [R: AUD s.2, segawa2018] | 912 identical ITS2/18S sequences at both poles (37.3% of reads) but 55.1% of unique sequences endemic; no dating | none |
| 18 | Look-alikes filed apart (Pyrococcus spp., Paramecium aurelia siblings) vs lumped (Synechococcus by cell shape) | VI [R: D.4 splitting vs lumping] | D4 same, D9 different (split) or D9 same, D1 different (lumped) | none |

Also recorded, no census class: Aldabra rail flightlessness evolved twice (III), *Culex pipiens molestus* (rejected twin; shared ancestry), paulinella-type organellogenesis T5 (III, graded low), hammerhead-in-zeta-viruses T3. Textbook relations the lab names: Elvis taxon (erwindroser1993, Crossref-verified 10.2307/3515039), deep homology (shubin2009, 10.1038/nature07891 CR).

Note on "convergent vs homologous structures": the lab's own examples are molecular (rows 12-15). A morphological textbook pair (e.g. eye types) is only named as deep homology in VOC; not recorded as a pair. [inf]

## 3. Lenses (markers) per pair

Legend: **S** separates, **N** does not, **?** unknown / not recorded. Shape (D4) is added as a reference column because it is the lens most pairs fail. Only entries with a source are non-"?"; everything else is simply not in the records (it may be knowable from the literature; not checked here).

| Pair | shape | 14C (own carbon) | other clocks | pathway isotopes (13C, clumped) | labels | chirality | compound distribution | molecular complexity |
|---|---|---|---|---|---|---|---|---|
| 1 biomorph / microfossil | N (cosmidis2016, nims2021) | ? | ? | ? | ? | ? | ? | ? |
| 2 Apex chert pseudofossil | N (brasier2002) | ? | ? | ? | ? | ? | ? | ? |
| 3 silica-carbonate garden | N (garciaruiz2003) | ? | ? | ? | ? | ? | ? | ? |
| 4 ALH84001 features | N (mckay1996: inorganic route possible) | ? | ? | ? | ? | ? | N (same source: PAH, magnetite, carbonate read both ways) | ? |
| 5 abiotic vesicle / cell | N [inf] | N: lab protocell carbon follows its feedstock, plant or petrochemical (census SP18, SP17) | ? | ? | ? | ? | ? | ? |
| 6 nanoglobules / cell | ? | N: "14C cannot separate life from not-life here" (census SP02) | ? | ? | ? | ? | ? | ? |
| 7 abiotic / biogenic hydrocarbons | ? | N for origin: "dead carbon cannot decide origin" (census DS20); methanogens also make methane from 14C-free carbon (C-0013, Lang 2018, 10.1038/s41598-017-19002-5 CR) | ? | ? (review: Etiope and Sherwood Lollar 2013, 10.1002/rog.20011 CR, not read) | ? | ? | ? | ? |
| 8 nanobes / cell | ? | unknown: mass too small for AMS (census DS19) | ? | ? | ? | ? | ? | ? |
| 9 nanobacteria / cell | N (budding shapes reproduced, D) | ? | ? | ? | N: apparent growth by mineral chemistry (D; martel2008) | ? | ? | S: composition is calcium carbonate-phosphate or mineral-fetuin complex (martel2008 10.1073/pnas.0711744105 CR; raoult2008 10.1371/journal.ppat.0040041 CR) [inf: filed under complexity] |
| 10 ooid / microbialite | ? | ? (14C of bound lipids would test continuous incorporation vs inherited carbon; census GP14) | ? | ? | ? | ? | partly: bound lipids of cyanobacterial, sulfate-reducer and leaf-wax origin (Summons 2013, 10.1111/gbi.12047 CR; census GP14) | ? |
| 11 prion / genetic strain | ? | ? | ? | ? | ? | ? | ? | S [inf]: no nucleic acid, yet mutation and selection (li2010, 10.1126/science.1183218 CR) |
| 16 Desulforudis distant genomes | ? | ? | N: tectonic age is not a clock; clock gives ~2,800 yr-3.1 Myr (becraft2021, 10.1038/s41396-021-00965-3 CR) | ? | ? | ? | S for descent: 138 shared CRISPR spacers (VOC s.6) | ? |

Take-away for the site [inf]: for the abiotic-vs-biotic pairs the lab's records show mostly *failures* of a single lens (shape, radiocarbon) and few successes; the matrix is mostly empty by design, and that emptiness is the point. Radiocarbon is a *source-of-carbon* lens, not a *life* lens (C-0012, C-0013, C-0014).

## 4. Proposed visuals

**A. Pairs-by-lenses matrix.** Rows = pairs 1-11 and 16 (sort by cause, grouped I / III / IV). Columns = the eight lenses above (shape first, greyed as "the one everyone trusts"). Cell = three states: filled dot (separates), hollow dot with bar (does not), open ring (unknown); tooltip carries the source key and reading level. Add a thin left rail colour-coded by cause I-VI and a right-hand column "dimensions stated n/9" (row 16 has 3 of 9 stated: D1, D6, and D7 as unknown-with-reason; the rest 0). Build the cells from a CSV (pair_id, lens, state, source, reading_level) so the figure is generated, not drawn (lab rule).

**B. Twin card (one pair per card).**
```
[ A ]  looks like  [ B ]            cause chip: IV  Abiotic mimicry
 photo/schematic each                (rivals still open: I, V ...)
----------------------------------------------------------
Nine dimensions strip:  D1 D2 D3 D4 D5 D6 D7 D8 D9
                        ?  ?  ~  =  ?  ?  ?  ?  ?     (= same, != different, ? unknown)
Lenses that separate them:   14C ? | clocks ? | isotopes ? | labels ? | chirality ? | compounds ? | complexity ?
One-line verdict: "Alike in shape; shape cannot tell them apart."
Census: class_ids of A and B (links)     Source + reading level (abstract/full text)
Status banner: settled / unresolved / false alarm
```
Keep the empty-ring state visible on every card: "not yet measured" is a finding. Add the English and Polish line from section 1 under the cause chip.

## 5. Caveats and gaps to flag
- Only pair 16 has a recorded twin vector; the rest need a pass to fill (E.8 would call them unrecorded, not "unknown").
- Pairs 10 and 11 are not named as twin pairs in the lab; they are textbook additions [inf]. Pair 5 and 6 class mapping is [inf].
- Chirality, labels and clumped isotopes have no lab record for any pair; do not state "separates" for them on the site without a new source.
- Reading levels: most source claims here are abstract-level (VOC s.9); the census 14C columns for DS19, SP02, DS20 are lab notes, several marked "not-read/removed: recalled from memory" (census, 5 Dec 2026), so treat the 14C cells as provisional.
- Census status "none known" classes (OC25, OC26, FW24, FW25, DS25, SP14-16, AT24) are the empty twins: the abiotic side exists, the natural counterpart has never been reported.
