# molecules.csv notes

51 rows. Source: PubChem PUG REST, name lookup, fetched 5 Dec 2026, at about 4 requests/second. All 51 names resolved; none missing.

## Columns
- `smiles` = PubChem property `SMILES`. As of 2026 PubChem has renamed the old `CanonicalSMILES`/`IsomericSMILES` properties: `SMILES` is the isomeric SMILES (stereo kept where PubChem's record has it), `ConnectivitySMILES` is the stereo-free one. Both are in the CSV (columns `smiles` and `connectivity_smiles`, the latter an extra beyond the requested set). Use `smiles` for drawing; use `connectivity_smiles` if stereo marks clutter.
- `mw` is PubChem's string. `census_class_ids` come from half-life-3/data/census.csv `components` text, matched by compound name or class (e.g. "amino acids" -> SP03); matching is by me, not a field in the census.
- `lab_record`: only claims whose title/body names the compound or its class. Empty means the lab names none. "(by class)" or "(cellulose unit)" means the record names the polymer or class, not this exact compound. Check D-0004 steps against fate-of-carbon claims before publishing; I read titles only plus C-0079.
- `road_step` is my placement by D-0004 definitions (atom, one-carbon, small-compounds, chains, bodies, keeping, copied, variation, lineage). Rows for the last four steps: none; no compound is a step there (they are about processes). Lipids placed at `chains`/`bodies` are a judgement: D-0004 defines `chains` as condensation joins (peptide, nucleotide strand), so hydrocarbons/isoprenoids are strictly small-compounds-or-beyond; revise as you like. CO2 and carbonic acid are tagged one-carbon only as the pool; D-0004 excludes CO2/carbonate from that step.

## Caveats on records
- Claims were read by title; compounds without a lab_record (glycolaldehyde, cyanamide, urea, deoxyribose, squalene, hopane, GDGT-0, cholesterol, etc.) are chosen from the brief, not from the records.
- C-0027 names aromatic amino acids as a class; tyrosine and phenylalanine are my examples.
- "Lost City" compounds: methane C-0044, C2-C4 C-0045, formate (DS02; Kidd Creek formate C-0073). C-0079 flags a living rival for Lost City methane, so "abiotic marker" for methane is the lab's claim C-0044 only, with that caveat.

## PubChem quirks
- D-ribose resolved to CID 10975657, a pyranose ring form, not the open chain. Deoxyribose and glucose are also ring forms (pyranose); check anomer/ring if you want an open-chain or furanose drawing.
- Glyceraldehyde (CID 751) and isovaline (CID 94744) have no stereo (racemic/unspecified): fine for the drawing but not "D-".
- Formate and acetate are drawn as acids (formic, acetic acid); pyruvate as pyruvic acid. Carbonate row is carbonic acid.
- Not found: nothing. All requested items exist, including archaeol (CID 446373), hopane (10115), GDGT-0 (5771745).

## Likely trouble for a 2D drawer
- GDGT-0 (CID 5771745), archaeol, squalene, hopane, cholesterol: very long chains or many stereocentres/rings; GDGT-0 has two 40-carbon chains with cyclic-free but multiply branched isoprenoids and glycerol ends (SMILES is very long). Needs wide canvas or a skeletal-line scale-down; consider stereo-free `connectivity_smiles`.
- Hopane: five fused rings, stereo wedges crowd.
- Oleic acid: cis bond needs correct depiction.
- Cellobiose, AMP: glycosidic and phosphate stereo.
- Isoprene, ethane, CH4, CO2, CO: tiny; draw as text/labelled glyph rather than skeleton (methane and CO2 have no bonds to draw).

## Suggested grouping for the animation
1. atom: single C, bonding counts (no molecule rows).
2. one-carbon: CO2 (pool), CO, HCN, formaldehyde, formic acid, methanol, methane.
3. small-compounds: acetate, pyruvate, glycolaldehyde, glyceraldehyde, urea, cyanamide; amino acids (glycine, alanine L/D, isovaline, serine, aspartic acid); base (adenine, uracil); sugars (ribose, deoxyribose); C2-C4 alkanes; PAH and mellitic acid as a side branch (black carbon).
4. chains: gly-gly, AMP, cellobiose, GlcNAc, galacturonic acid, plus isoprenoid lipids (isoprene, squalene, phytane, archaeol, hopane).
5. bodies: decanoic, oleic, palmitic acids (vesicles), cholesterol, GDGT-0 (membranes).
6. Chirality as an inset: L- vs D-alanine, isovaline.
Marker overlays: Lost City set (methane, ethane, propane, butane, formate) as a highlighted "abiotic marker" cluster; biomarkers (archaeol, hopane, phytane, squalene, mellitic, levoglucosan, dipicolinic) as a "read the past" cluster.

## PubChem data licence / usage policy
Verified 5 Dec 2026 on https://www.ncbi.nlm.nih.gov/home/about/policies/ (NCBI policy page, which PubChem points to) and https://pubchem.ncbi.nlm.nih.gov/docs/downloads. Quotes:
- "NCBI itself places no restrictions on the use or distribution of the data contained therein. Nor do we accept data when the submitter has requested restrictions on reuse or redistribution. However, some submitters of the original data (or the country of origin of such data) may claim patent, copyright, or other intellectual property rights in all or a portion of the data (that has been submitted)."
- "Information that is created by or for the US government on this site is within the public domain... it is requested that in any subsequent use of this work, NLM be given appropriate acknowledgment."
- "...PubChem... may be protected by U.S. and foreign copyright laws... All persons reproducing, redistributing, or making commercial use of this information are expected to adhere to the terms and conditions asserted by the copyright holder."
Implication: no blanket licence; structures/formulas/CIDs of simple compounds are facts and low risk, but credit "PubChem, NCBI/NLM" on the public site and do not republish PubChem descriptions or depositor text. All three quotes are from the NCBI policy page; the downloads page only links to it. PubChem has no separate licence text that I fetched.
