# Radiocarbon measurement frontier (A) and open datasets with licences (B)

Notes for "The carbon clock". Pages and licence texts were read on **5 December 2026**, except lines marked **(6 Dec)**, which were read on 6 December 2026.

Verification marks:
- **[FT]** full text or the licence page itself read as raw text (curl, PDF text, downloaded file, API record).
- **[FT*]** full page read through a summarising fetch tool: I did not see the raw text, so check the number on the page before it is shown.
- **[A]** abstract read (Crossref, OpenAlex or Europe PMC record).
- **[A*]** a search-engine excerpt of the abstract or page, not the record itself. Treat as unverified.
- **[T]** DOI resolves and the title matches (Crossref or DataCite metadata), content not read. Licence fields taken from DataCite or Crossref metadata are marked [T].
- **[R]** recalled from memory, not resolved.

What the lab already holds and I did not repeat: clock windows and half-lives (`data/clocks.csv`), IPCC AR6 Figure 5.12 stocks and fluxes read at full text (`data/pools.csv`, `data/fluxes.csv`), Minamitani et al. 2023 read at full text and Welte et al. 2016 at abstract level (`data/laser.csv`), the per-spot sigma of 0.015 F14C assumed in `analysis/bomb_profiles.py`, and the belief that the Hua et al. compilation has no open licence (`docs/BRIEF.md`). Author names are given as returned by the page or API; where an API returned only a title I cite the title and DOI.

Two sites refused my fetches and were not read: heiDATA (bot wall) and ipcc.ch (HTTP 403). I stopped there and did not look for a way around the blocks; a person must open them.

## A0. Methods table: how little carbon, how small a spot, at what precision and price

### Takeaway
Routine AMS needs about 1 mg C, small-sample graphite about 25 to 100 µg C, and gas-ion-source and ultra-small graphite methods reach about 2 to 25 µg C with process blanks of 0.3 to 1.3 µg C. The only spatially resolved method is laser ablation, at about 100 µm on carbonates online and 250 µm on organics offline; optical methods need about 1 mg C.

### Cited Findings

| Method | Minimum carbon | Spatial resolution | Precision | Blank (extraneous carbon) | Materials so far | Indicative price per sample | Level |
|---|---|---|---|---|---|---|---|
| Conventional graphite AMS | about 1 mg C routine | none (bulk) | 0.2 to 0.3 % for 1 mg C; NOSAMS lists "± 2.2 ‰" for a modern sample | not the limit at this size | any carbon-bearing material | USD 290 (NOSAMS, US-funded, organic ready to combust; USD 522 full price); EUR 410 (Groningen); GBP 325 (SUERC); GBP 390 (Oxford); SEK 3,500 (Uppsala); NZD 800 (Waikato) | [A] precision; [FT] and [FT*] prices |
| Small-sample graphite | 25 to 100 µg C | none | about 1 % at 100 µg C | grows in weight below 100 µg C | as above | NOSAMS surcharge USD 30 (US-funded) or USD 54 (full) for 25 to 100 µg C | [A]; [FT] |
| Ultra-small graphite | 2 µg C (KCCAMS, "down to 0.002 mg"); 6 to 25 µg C (NOSAMS ultra-small reactors) | none | not stated in the abstracts read | 0.3 ± 0.1 µg C, Fm 0.43 ± 0.3 (NOSAMS reactors) | CO2 from any source; lipids | not posted | [A] |
| Gas-ion-source AMS (MICADAS and similar, CO2 fed directly) | 2 to 3 µg C stated as the minimum; 3 to 30 µg C and 5 to 100 µg C in the instrument papers; 2.5 to 50 µg C tested at Cologne | none | 14C/12C repeatable "to better than 1.0%"; NOSAMS lists "± 10 ‰" for MICADAS EA-AMS | 0.34 ± 0.13 µg C (tin capsule, 65 pMC); 0.30 ± 0.08 µg C (Cologne) | combusted organics, carbonates, aerosol filters, foraminifera, DIC | USD 140 (NOSAMS, US-funded, batches over 10; USD 252 full); EUR 295 (Groningen, CO2 ampoules) | [A]; [FT]; [FT*] |
| Compound-specific (preparative GC or HPLC, then AMS) | 10 to 50 µg C per compound; conservative 30 µg C (fatty acids) and 50 µg C (alkenones); 15 µg C (n-alkanes) | none; resolves single compounds | under 5 % on the 14C age at those sizes for old samples (F14C about 0.1) | 0.9 to 4.9 µg C per procedure | lipids, alkenones, amino acids, lignin phenols | GBP 850 (Oxford, hydroxyproline); not offered at KCCAMS; not listed by NOSAMS | [A]; [A*]; [FT*] |
| Ramped pyrolysis-oxidation (RPO) | splits of roughly 30 µg C to several 100 µg C [A*]; blank 3.7 µg C per run sets the floor | none; resolves thermal-stability fractions | about 100 14C years for material under 10,000 years, about 300 14C years up to 20,000 years | 3.7 ± 0.6 µg C per run (NOSAMS); 8.8 ± 4.4 µg modern plus 4.1 ± 5.5 µg dead (older system) | sediment and soil organic carbon | "Contact for pricing" (NOSAMS) | [A]; [FT] |
| Laser-ablation AMS, online (ETH, 193 nm ArF laser into gas ion source) | no discrete sample; continuous CO/CO2 stream | about 100 µm; laser spot 75 × 140 µm after 2020 (110 × 680 µm before) | 1 to 5 % by mode (2016); "less than 1% for modern samples" (2020 abstract) | background F14C 0.009 ± 0.002 | carbonates only: stalagmite, deep-sea coral, mollusc shell, fish otolith, *Arctica islandica* shell | none posted | [A] |
| Laser ablation, offline (Tokyo, 5.5 W diode laser, then graphite AMS) | 0.1 mg C per measurement | 250 µm | not stated in the abstract | background F14C 0.0085 ± 0.0005 | organics: standards and tree rings (bomb peak seen) | none posted | [A]; lab has [FT] |
| Positive-ion mass spectrometry (PIMS) | not stated in the abstracts read | none | not stated | fossil methane blank reads older than 50,000 years | CO2 and methane gas; prototype at SUERC; 2026 preprint not peer reviewed | none | [A] |
| Saturated-absorption cavity ring-down (SCAR) | about 1 mg C typical; 1.4 mg C smallest measured; vendor states 0.6 mg C | none | ± 1, ± 0.6 and ± 0.4 pMC after 30 min, 1 h and 2.5 h | range 1 to 10^5 pMC, so dating limit about 37,000 years in theory, about 18,000 in practice | CO2 from air, sediment, food, medicines; commercial (ppqSense) | no figure given; "much less cost" than AMS is the vendor-affiliated authors' claim | [A]; [FT*] |
| Linear cavity ring-down with quantum cascade laser | not stated | none | detection limit about one third of contemporary 14C (LLNL 2016); 130 fmol/mol, F14C 0.11 (NIST 2017); 50 parts per trillion (VTT 2015) | not applicable | labelled biological samples, biofuel CO2, nuclear-plant emissions | none | [A] |

Sources for the table rows:
- KCCAMS routinely obtains "0.2–0.3% precision for 1-mg carbon samples", "∼1% on samples with 100 μg of carbon", and prepares "ultra-small samples (down to 0.002 mg of carbon)" [A] — [AMS 14C Sample Preparation at the KCCAMS/UCI Facility, Radiocarbon 2007](https://doi.org/10.1017/s0033822200042181)
- "AMS nominally requires about 1 mg of carbon per sample"; small biological samples are "in the range of a few tens of µg" [A] — [Accelerator mass spectrometry of small biological samples, Rapid Commun. Mass Spectrom. 2008](https://doi.org/10.1002/rcm.3808)
- NOSAMS ultra-small reactors: "For samples containing 6 to 25 μg C"; blank "0.3 ± 0.1 μg C with an Fm value of 0.43 ± 0.3"; corrected values agree "for samples containing 6–100 μg C" with a few exceptions at 6 to 7 µg C [A] — [Ultra-Small Graphitization Reactors, Radiocarbon 2015](https://doi.org/10.2458/azu_rc.57.18118)
- MICADAS gas ion source: "feeding samples of 3–30 μg carbon quantitatively into the ion source", efficiency "3–6%", 14C/12C "repeated within statistical errors to better than 1.0%", "The blank was <1 pMC" [A] — [A Gas Ion Source for Radiocarbon Measurements at 200 kV, Radiocarbon 2007](https://doi.org/10.1017/s0033822200042235)
- Online elemental analyser to MICADAS: "carbon in the range of 5–100 μg"; best capsules "contained only 0.34 ± 0.13 μg carbon at 65 pMC" [A] — [On-line Radiocarbon Measurements of Small Samples Using Elemental Analyzer and MICADAS Gas Ion Source, Radiocarbon 2010](https://doi.org/10.1017/S003382220005637X)
- "Radiocarbon measurement requires a minimum of 2–3 µg C per sample disregarding the hyphenation method (Wacker et al., 2013)" [FT] — [Rauber et al. 2023, Atmos. Meas. Tech. 16, 825 (CC BY 4.0)](https://amt.copernicus.org/articles/16/825/2023/amt-16-825-2023.pdf); the cited instrument paper was only resolved [T] — [A versatile gas interface for routine radiocarbon analysis with a gas ion source, NIM B 2013](https://doi.org/10.1016/j.nimb.2012.02.009)
- CologneAMS: standards of "2.5–50 µg C"; gas processing gives "0.30 ± 0.08 µg exogenous C with 0.93 ± 0.23 F14C" [A] — [Exploring sample size limits of AMS gas ion source 14C analysis at CologneAMS, Radiocarbon 2019](https://doi.org/10.1017/rdc.2019.143)
- NOSAMS fee sheet, effective 1 April 2025: expected precision for a modern sample "± 2.2 ‰" (traditional graphitization) and "± 10 ‰" (MICADAS EA-AMS, CHS-AMS, headspace-AMS) [FT] — [NOSAMS fees PDF](https://www2.whoi.edu/site/nosams/wp-content/uploads/sites/124/2024/11/NOSAMSFees_increase_01Apr25.pdf)
- Compound-specific sizes, blanks, RPO, laser, PIMS and optical rows: see sections A2 to A4.

### Inferences
- Counting statistics set a floor that no blank correction removes. Using a modern 14C/C ratio of about 1.2 × 10^-12 [R], 10 µg of modern carbon holds about 6 × 10^5 atoms of 14C. With the 3 to 6 % ion-source efficiency quoted for the gas source [A], at most 2 to 4 × 10^4 are counted, so the Poisson limit is 0.5 to 0.7 %, in line with the "better than 1.0%" reported. At 1 µg C the same reasoning gives about 2 % at best; old carbon is worse in proportion to its F14C.
- The usable floor is the blank, not the detector: with 0.3 µg C of extraneous carbon, a 3 µg C sample is 10 % blank. Below about 2 to 5 µg C the result is mostly a statement about the blank.
- The lab's assumed per-spot sigma of 0.015 F14C equals 0.8 to 1.5 % for F14C between 1.0 and 1.9. That is the optimistic end of the 1 to 5 % range in Welte et al. 2016 and matches the "less than 1% for modern samples" in the 2020 conference abstract. A pessimistic run of `bomb_profiles.py` at 0.05 F14C (about 3 to 5 %) would bracket the published range.

### Gaps
- Precision at 2 to 10 µg C is not stated in any abstract read. The full texts of the KCCAMS 2007 NIM B paper ([doi:10.1016/j.nimb.2007.01.172](https://doi.org/10.1016/j.nimb.2007.01.172), [T]) and "Towards the limits: Analysis of microscale 14C samples using EA-AMS" ([doi:10.1016/j.nimb.2018.09.046](https://doi.org/10.1016/j.nimb.2018.09.046), [T]) would give it; neither has an abstract in Crossref or OpenAlex.
- No laboratory posts a price for laser-ablation AMS, PIMS or ultra-small samples.

## A1. Conventional, gas-ion-source and ultra-small AMS: mass, precision, blank

### Takeaway
Three size classes exist in practice: about 1 mg C (0.2 to 0.3 %), 25 to 100 µg C (about 1 %), and 2 to 25 µg C, where the measured blank of 0.3 to 1.3 µg C decides the outcome.

### Cited Findings
- Size classes used by a service laboratory: a "handling and analysis surcharge applies to small samples by traditional graphitization: 25-100 µg C (2-9 µmol)" [FT] — [NOSAMS fees PDF](https://www2.whoi.edu/site/nosams/wp-content/uploads/sites/124/2024/11/NOSAMSFees_increase_01Apr25.pdf)
- An ETH conference abstract says samples "ranging from 100 µg carbon (C) down to 10 µg C, are performed on a routine basis" [A*] — [EGU2018-6096](https://meetingorganizer.copernicus.org/EGU2018/EGU2018-6096.pdf)
- Flow-cytometry pollen procedure blank: "1.34±0.40 µg C and an F14C of 0.85±0.04" [A] — [Pollen 14C dating compared with established dating methods, Radiocarbon 2025 (CC BY 4.0)](https://doi.org/10.1017/rdc.2025.10168)
- Aerosol water-soluble carbon procedure blank: "0.9 ± 0.2 µg C with F14C = 0.20 ± 0.08" [FT] — [Rauber et al. 2023](https://amt.copernicus.org/articles/16/825/2023/amt-16-825-2023.pdf)
- A US national-laboratory facility reports its lower limit: "the lower limit for reportable 14C measurements at CAMS is 0.020 mg C and samples smaller than that size did not produce a 14C result" [FT] — [Tunno et al. 2021, Front. Ecol. Evol. (CC BY)](https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2021.668676/pdf)

### Inferences
- "How much an instrument needs" can be drawn as three bars with sourced ends: 1 mg C (routine), 20 to 25 µg C (lower limit of routine service at CAMS and NOSAMS), 2 to 3 µg C (stated floor of gas-source AMS), with a shaded blank band at 0.3 to 1.3 µg C.

### Gaps
- No source read gives a blank limit as a single agreed number; each laboratory reports its own. The values above (0.30, 0.3, 0.34, 0.9, 1.34 µg C) are the range found.
- Two statements seen only in search excerpts, with the source paper not identified, are left out of the findings: that below 20 µg C a MICADAS gas source is limited by contamination, and a Zurich estimate of 55 ng (gas) and 750 ng (graphite) of contaminant carbon.

## A2. Compound-specific radiocarbon, ramped pyrolysis-oxidation and other fraction methods

### Takeaway
Fraction methods trade mass for meaning: each isolated compound or temperature step must itself reach 15 to 50 µg C, and the isolation adds 1 to 5 µg C of blank, so the starting material is typically orders of magnitude larger than the structure of interest.

### Cited Findings
- Microscale compound-specific range is "10-50 μg of C"; "a conservative lower estimate of the sample sizes required to produce relatively high-precision 14C data (i.e., with acceptable errors of <5% on final 14C ages) ... in old samples (i.e., F14C ≈ 0.1) ... are 50 and 30 μg of C for alkenones and fatty acids, respectively" [A] — [Compound-Specific Radiocarbon Analysis by EA-AMS: Precision and Limitations, Anal. Chem. 2019](https://doi.org/10.1021/acs.analchem.8b04491)
- n-alkanes: "a minimum sample size of 15 µg C for dependable CSRA dates" [A] — [Assessing 14C blanks in the small-scale analysis of n-alkane CSRA, Radiocarbon 2024 (CC BY)](https://doi.org/10.1017/rdc.2024.26)
- Compound-specific dating "often requires working with small samples of < 100 µg carbon"; test aliquots were "6–151 µgC" [A]; procedural blanks of 4.88 ± 0.69 µg C (n-alkanoic acids) and 0.90 ± 0.23 µg C (lignin phenols) [A*] — [14C Blank Assessment in Small-Scale Compound-Specific Radiocarbon Analysis, Radiocarbon 2019](https://doi.org/10.1017/rdc.2019.108)
- An "ultra-micro" class of 5 to 25 µg C for individual lipids; earlier work needed more than 10^5 L of seawater per compound [A*] — [Shah and Pearson 2007, Radiocarbon 49(1)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/7152A40A8B68603F207D2CB6C18BFD05/S0033822200041904a.pdf/ultra-microscale-5-25-mg-c-analysis-of-individual-lipids-by-14c-ams-assessment-and-correction-for-sample-processing-blanks.pdf)
- RPO blank: "(3.7±0.6) μg C with an Fm value of 0.555±0.042" over a typical run (150 to 1000 °C at 5 °C per minute) [A] — [Hemingway et al. 2017, Radiocarbon](https://doi.org/10.1017/RDC.2017.3)
- Earlier ramped-pyrolysis system: "8.8 ± 4.4 μg (time-dependent) of modern carbon ... and 4.1 ± 5.5 μg (time-independent) of dead carbon"; dates with "precisions ∼100 (14)C years for materials deposited in the last 10,000 years and ∼300 (14)C years for carbon with (14)C ages of up to 20,000 years" [A] — [Blank Corrections for Ramped Pyrolysis Radiocarbon Dating, Anal. Chem. 2014](https://doi.org/10.1021/ac502874j)
- What RPO resolves: it "targets the autochthonous organic component in sediments that contain a distribution of acid-insoluble organic components from several sources of different ages" [A] — [Rosenheim et al. 2008, Geochem. Geophys. Geosyst.](https://doi.org/10.1029/2007GC001816)
- Nucleic acids as a fraction for living cells: "The radiocarbon content of nucleic acids, a biomarker for viable cells, isolated from size-fractionated particles (0.2-0.5 microm and >0.5 microm)" in the mesopelagic North Pacific [A] — [Hansman et al. 2009, PNAS](https://doi.org/10.1073/pnas.0810871106)

### Inferences
- For the census, "bulk fraction measured" (29 classes) usually means one of these routes. A fraction measurement needs the structure's carbon times the fraction's share to exceed 15 to 50 µg C, which explains why whole-structure values are rarer than fraction values for small structures.

### Gaps
- RPO split sizes ("about 30 µg C to several 100 µg C") come from a search excerpt only [A*]; the paper was not identified.
- HPLC-based amino-acid blanks (Bour et al. 2016, Anal. Chem.) were seen only as a search excerpt ("<50 μg C" recoverable) [A*].

## A3. Laser-ablation AMS: spot, speed, precision, materials

### Takeaway
Online laser-ablation AMS remains a carbonate method in every paper and abstract found up to 2026 (stalagmite, coral, shell, otolith). The one published extension to organic matter is an offline diode-laser system at 250 µm that needs 0.1 mg C per measurement.

### Cited Findings
- First system: "a precision of typically 1-5% combined with a spatial resolution of 100 μm"; "Prominent (14)C features, such as the atomic bomb (14)C peak, can be resolved by scanning several cm of a sample within 1 h"; "Stalagmite, deep-sea coral, and mollusk shell samples yielded comparable signal intensities" [A] — [Welte et al. 2016, Anal. Chem.](https://doi.org/10.1021/acs.analchem.6b01659)
- Mixing limits: the profile is smeared by "the minimal counting (integration) time of the AMS, the finite width of the laser beam and the gas washout of the ablation volume"; "only the slow scanning velocity can provide the necessary resolution to determine the width of the growth stop of 365 μm" [A] — [Yeman et al. 2019, Radiocarbon](https://doi.org/10.1017/rdc.2019.139)
- Improved cell: "The laser spot size was reduced from 110 μm x 680 μm to 75 μm x 140 μm"; "a precision of less than 1% for modern samples"; background "a F14C of 0.009 ± 0.002"; fluence raised from 1 to 2 up to 8 to 23 J per cm² [A] — [EGU2020-9495](https://meetingorganizer.copernicus.org/EGU2020/EGU2020-9495.html)
- Status 2023: the setup "has been successfully employed for a broad range of carbonate archives such as stalagmites (Welte et al., 2021), otoliths (Andrews et al., 2019), and shells of Arctica islandica"; "uncertainties associated with LA-AMS are significantly higher than for conventional measurement techniques" [A] — [EGU23-1551](https://doi.org/10.5194/egusphere-egu23-1551)
- Stalagmite application: 14C "at spatial resolution down to 100 µm" [A] — [Welte et al. 2021, Clim. Past 17, 2165 (CC BY)](https://doi.org/10.5194/cp-17-2165-2021)
- Otolith application: "a novel laser ablation–accelerator mass spectrometry technique to provide a continuous record of 14C uptake" [A] — [Andrews et al. 2019, Mar. Freshw. Res.](https://doi.org/10.1071/mf18265)
- Organic extension: "The system could extract adequate CO2 to analyze small masses (0.1 mg C) at a resolution of 250 µm by a 5.5 W diode laser"; "tungsten (VI) oxide was used as an oxidant"; "a low 14C background of F14C 0.0085 ± 0.0005"; applied to "tree-ringed spruce timber in Alaska" [A] — [Minamitani et al., Radiocarbon (online 2023, CC BY 4.0)](https://doi.org/10.1017/rdc.2023.71)

### Inferences
- The effective resolution along a scan is set by scan speed and washout as well as by the spot (Yeman et al.), so "100 µm" is a best case at slow speed. A 365 µm feature needed the slow scan to be resolved.
- Two searches for 2025 and 2026 work on organic matrices (bone, wood, mats, soil aggregates) returned only the Minamitani system and a 2026 stable-isotope (not 14C) laser study of oak rings. The lab's statement "organic carbon not yet shown online" still holds as of these searches.

### Gaps
- Scan speed in µm per second is not in any abstract; Yeman et al. 2019 full text (closed access) holds it.
- Carbon mass consumed per spot online is not stated in abstracts; the lab's `laser.csv` has it only for the offline system.

## A4. Positive-ion mass spectrometry and optical methods

### Takeaway
Neither route reduces the mass needed: SCAR, the most developed optical method and now commercial, uses about 1 mg C and reaches ± 0.4 to 1 pMC, and PIMS is a prototype whose 2026 preprint claims AMS-level performance without stating mass or precision in its abstract.

### Cited Findings
- PIMS concept: "only positive ions are energised and the use of a separate particle accelerator is optional" [A*] — Freeman et al. 2015, DOI not resolved; probable source, not opened: [core.ac.uk copy](https://core.ac.uk/download/42362005.pdf)
- PIMS 2026: "PIMS achieves simultaneous atomic and molecular interference removal through controlled ion–gas interactions in a collision cell", "delivering AMS-level performance within automated gas-phase workflows" [A, preprint, not peer reviewed] — [Positive Ion Mass Spectrometry Enables Simplified Radiocarbon Analysis, Research Square 2026 (CC BY 4.0)](https://doi.org/10.21203/rs.3.rs-9541988/v1)
- PIMS on methane at SUERC: "a prototype positive ion mass spectrometer (PIMS) is set up to directly analyze 14C in methane"; blank fossil methane "corresponds to a radiocarbon age greater than 50 kyr" [A] — [Direct radiocarbon analysis of methane using positive ion mass spectrometry, Radiocarbon 2026 (CC BY 4.0)](https://doi.org/10.1017/rdc.2025.10182)
- SCAR sensitivity: "We measure radiocarbon dioxide concentration down to a few parts per quadrillion ... with the sample gas cooled down to 170 K" [A] — [Galli et al. 2016, Optica](https://doi.org/10.1364/OPTICA.3.000385)
- SCAR in practice: "The dynamic range covers 1–10^5 pMC, and the measurement uncertainties in the range of 0.4–1 pMC can be achieved within 0.5–2.5 hr"; "The typical sample consumption is ∼1 mg of carbon mass and the time for sample preparation can be as short as 15 min" [A]; smallest sample measured 1.4 mg C, vendor value 0.6 mg C, the technique "has now been commercialized at the ppqSense company", authors declare competing interests [FT*] — [Laser spectroscopy: A potential versatile solution for radiocarbon analyses, Radiocarbon 2025 (CC BY-NC-SA 4.0)](https://doi.org/10.1017/rdc.2025.10)
- The same review gives AMS as "sample size down to 10 μgC" and 1 ‰ precision with 1 mg C [FT*] — [same review](https://doi.org/10.1017/rdc.2025.10)
- Linear ring-down for biology: "method detection limit of approximately one-third contemporary carbon-14 levels" [A] — [McCartt et al. 2016, Anal. Chem.](https://doi.org/10.1021/acs.analchem.6b02054)
- Linear absorption at NIST: performance stated at "14C/12C = 130 fmol/mol (F14C = 0.11)" (abstract text partly garbled in the record) [A] — [Fleisher et al. 2017, J. Phys. Chem. Lett.](https://doi.org/10.1021/acs.jpclett.7b02105)
- Ring-down for nuclear-plant monitoring: detection "as low as 50 parts-per-trillion" [A] — [Genoud et al. 2015, Opt. Lett.](https://doi.org/10.1364/OL.40.001342)
- Two-colour pump-probe ring-down: proof of principle on N2O, proposed for trace detection in the mid-infrared [A] — [J. Chem. Phys. 2021](https://doi.org/10.1063/5.0054792)

### Inferences
- For the "structure versus instrument" graphic, optical methods sit at the right-hand (large mass) end, next to conventional AMS, not at the frontier of small mass. Their gain is cost and speed.
- No optical or PIMS method offers spatial resolution.

### Gaps
- PIMS sample mass, precision and throughput: not in abstracts; the Research Square page returned no text to the fetch tool.
- SCAR instrument price: the review gives no figure.

## A5. Single particles, single cells, sorted populations; the smallest reported sample

### Takeaway
No measurement of natural-abundance 14C on a single cell or single particle was found, and arithmetic shows why: a 20 fg C bacterium holds on average about one thousandth of a 14C atom. The smallest sorted units actually dated are pollen grains (about 30,000 to 50,000 per date) and DNA from sorted cell nuclei; the smallest sample mass reported is 2 µg C.

### Cited Findings
- Sorted populations, pollen: "a minimum amount of ∼30,000 grains of pollen, with an optimum of 50,000 grains desired"; small samples were "20–40 µg C" [FT] — [Tunno et al. 2021 (CC BY)](https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2021.668676/pdf)
- Flow cytometry for pollen dating was introduced by Tennant et al. 2013, with ages "back to at least 40 ka BP" [A*] — [search record](https://cir.nii.ac.jp/crid/1362262943675575296); Mono Lake test, sorted pollen older than bounding tephras by about 400 years [A*] — [Zimmerman et al. 2019, OSTI record](https://www.osti.gov/biblio/1959676)
- Sorted populations, human cells: "the level of 14C in genomic DNA closely parallels atmospheric levels and can be used to establish the time point when the DNA was synthesized and cells were born" [A]; that the neuronal nuclei were separated by flow cytometry before DNA extraction is from memory [R] — [Spalding et al. 2005, Cell](https://doi.org/10.1016/j.cell.2005.04.028)
- Stable-isotope analogue: 13C of cells sorted by FACS, "for samples containing as little as 25 ng of carbon", "isotopic analyses require sorting roughly 10^4 eukaryotic or 10^7 bacterial cells per sample" [A] — [Carbon-isotopic analysis of microbial cells sorted by flow cytometry, Geobiology 2007](https://doi.org/10.1111/j.1472-4669.2006.00094.x)
- Single foraminifera by gas ion source: title only resolved [T] — [Towards radiocarbon dating of single foraminifera with a gas ion source, NIM B 2013](https://doi.org/10.1016/j.nimb.2012.08.038)
- Smallest sample: "ultra-small samples (down to 0.002 mg of carbon)" [A] — [KCCAMS status report, Radiocarbon 2007](https://doi.org/10.1017/s0033822200042181)
- The lab's own note stands: single gels are read by nanoSIMS for 13C and 15N, and "Natural 14C cannot be counted on a single gel" — lab protocol P1, not re-verified here.

### Inferences
- Atoms of 14C per unit, with 14C/C about 1.2 × 10^-12 for modern carbon [R]: a 20 fg C cell has about 1 × 10^9 carbon atoms and so about 0.0012 atoms of 14C, one atom per roughly 830 cells. A TEP particle of 5 µm radius (15 pg C by the Mari relation, section A7) has about one atom. A 50 µm radius TEP (5.4 ng C) has about 320 atoms, so even perfect counting could not beat about 6 %. This is a physical limit, independent of instrument.
- Flow sorting scales to the need: against the 13C threshold of 10^7 bacterial cells per sample, a 14C date at 10 µg C would need about 5 × 10^8 cells (section A7), fifty times more sorting.

### Gaps
- Two searches for natural-abundance 14C on flow-sorted microbial or phytoplankton cells found nothing. I cannot show absence; I can say none surfaced.
- The mass of DNA carbon used per date in the cell-birth-dating work was not read.

## A6. Posted price lists of AMS laboratories

### Takeaway
Seven laboratories post prices; a standard date costs roughly USD 290 to 520, EUR 410, GBP 325 to 390, SEK 3,500 or NZD 800, a gas-source small-sample date about half of that, and the one posted compound-specific price is GBP 850.

### Cited Findings

| Laboratory | Currency, date of list | Standard sample | Small or gas sample | Fraction or special | Level |
|---|---|---|---|---|---|
| NOSAMS, Woods Hole | USD, "Prices effective as of April 1, 2025", "please include a 2.5% annual fee increase" | Organic carbon, ready to combust, traditional graphitization: 290 (US federal and academic, 1 to 10 samples), 276 (over 10); full price 522 and 496. Graphite only: 115 and 109; full 207 and 197. Needs pre-processing: 360 | MICADAS EA-AMS: 140 (over 10, US-funded), 252 full. Surcharge 30 (US-funded) or 54 (full) for 25 to 100 µg C | Water DOC 525; water DIC 365; pure CO2 182; RPO "Contact for pricing"; high-precision surcharge 120 | [FT] |
| KCCAMS, UC Irvine | USD, no date on page | Not-UC not-for-profit: cleaning 90, combustion 55, graphite 70, AMS 130. UC bundle for organics 230. Commercial: 100, 65, 100, 200 | not listed | Total amino acids/XAD 270 (not-UC non-profit); individual compound separation not available | [FT*] |
| CIO, Groningen | EUR, "Rate 2026", excluding 21 % VAT; page modified 27 October 2026 | Solid: 410 (1 to 9), 385 (10 to 49), 370 (50 to 99), 350 (100 or more). Water 350 | CO2 ampoules ("Gas/small sample") 295 | 75 if pretreated sample yields too little carbon | [FT*] |
| SUERC, Glasgow | GBP excluding VAT, samples received from 1 August 2023; page current 21 September 2026 | 325 (under 10), 315 (10 to 39), 305 (40 or more); bone collagen 345, 340, 335 | not listed | high precision on enquiry | [FT*] |
| ORAU, Oxford | GBP excluding VAT, no date on page | 390 (1 to 4), 355 (5 to 9), 330 (10 to 19), 315 (20 or more); non-academic 700 | pre-prepared CO2 or graphite 260 (5 to 9), 250 (10 or more) | compound-specific hydroxyproline 850 | [FT*] |
| Tandem Laboratory, Uppsala | SEK excluding VAT; page modified 10 August 2026 | 3,500 including pretreatment, any material | not listed | 550 if too little carbon after pretreatment | [FT*] |
| Waikato | NZD, "as at 1/1/25"; New Zealand customers add 15 % GST | 800 (1 to 4), 755 (5 or more) | low-carbon charge +200 | water +100; methane +100 | [FT*] |

- Sources — [NOSAMS fees PDF](https://www2.whoi.edu/site/nosams/wp-content/uploads/sites/124/2024/11/NOSAMSFees_increase_01Apr25.pdf) and [NOSAMS fees page](https://www2.whoi.edu/site/nosams/client-services/fees); [KCCAMS pricing](https://sites.ps.uci.edu/kccams/?p=1090); [CIO Groningen](https://www.rug.nl/research/centre-for-isotope-research/customers/delivery-periods?lang=en); [SUERC costs](https://www.gla.ac.uk/research/az/suerc/c14/costs); [ORAU charges](https://radiocarbon.arch.ox.ac.uk/node/684276); [Uppsala price list](https://www.uu.se/en/centre/tandemlab/research-activities/radiocarbon-dating-and-ams/price-list); [Waikato price list](https://www.waikato.ac.nz/research/research-services-facilities/radiocarbon-dating/price-list/)
- Conflict: a search excerpt read earlier the same day gave Groningen solid samples as EUR 385 for 1 to 9 with a page date of 11 March 2026; the page itself, fetched afterwards, shows EUR 410 and 27 October 2026. The page read is used — [CIO Groningen](https://www.rug.nl/research/centre-for-isotope-research/customers/delivery-periods?lang=en)

### Inferences
- A not-for-profit external user at KCCAMS pays about USD 345 for an organic sample if all four steps are charged (90 + 55 + 70 + 130); the page does not print this sum.
- For the site, "about 300 to 500 US dollars or euros per date, about half for a small gas-source sample, several times more for a single compound" is supported; a per-spot price for laser ablation is not.

### Gaps
- Not obtained: Rafter (GNS) price list PDF (the server returned an HTML page), Ottawa (HTTP 402), Arizona (prices behind a submission portal), ETH Zurich, Poznań, commercial laboratories (Beta Analytic, DirectAMS). No ultra-small or laser-ablation price is posted anywhere I looked.

## A7. Carbon content of small structures, and units needed per measurement

### Takeaway
Sourced carbon contents start at about 12 to 30 fg C for a marine bacterium, so a date needs hundreds of millions of cells. Only the aerosol filter and, by my estimate from its sourced organic content, the cryoconite granule (about 1 to 8 µg C) come within reach of one measurement per unit.

### Cited Findings
- Bacterial cell, cultured natural assemblages: "the average per-cell carbon biomass was relatively constant at 20 +/- 0.08 fg of C" (as printed in the record) [A] — [Lee and Fuhrman 1987, Appl. Environ. Microbiol.](https://doi.org/10.1128/aem.53.6.1298-1303.1987)
- Bacterial cell, direct measurement: oceanic assemblages "12.4 +/- 6.3 ... fg cell-1"; coastal "30.2 +/- 12.3 fg of C cell-1" [A] — [Fukuda et al. 1998, Appl. Environ. Microbiol.](https://doi.org/10.1128/aem.64.9.3352-3358.1998)
- TEP particle: "TEP-C = 0.25 x 10-6 r2.55 (µg C TEP-1)", r the equivalent spherical radius in µm; C:N 7.3 ± 2.6 [FT* of the abstract page] — [Mari 1999, Mar. Ecol. Prog. Ser. 183, 59](https://orbit.dtu.dk/en/publications/carbon-content-and-cn-ratio-of-transparent-exopolymeric-particles/)
- TEP by dye binding: "The relationship between carbon and TEP was significant, linear and species-specific"; molar C:N "with a mean value of 26" [A]; conversion 0.75 µg C per µg xanthan equivalent is attributed to this paper by a later one [A*] — [Engel and Passow 2001, Mar. Ecol. Prog. Ser. 219, 1](https://doi.org/10.3354/meps219001)
- Marine snow aggregate: POC, PON and dry mass are functions of aggregate volume, similar for all aggregate types; POC is 17 to 39 % of dry mass [A*] — [Alldredge 1998, Deep-Sea Res. I 45, 529](https://doi.org/10.1016/s0967-0637(97)00048-4) ([T] for the DOI)
- Copepod fecal pellet: carbon was measured on "individual pellets" by high-temperature combustion; the carbon to volume ratio "increased approximately linearly with increasing chlorophyll concentration" (record text is OCR-damaged) [A] — [Urban-Rich et al. 1998, Mar. Ecol. Prog. Ser. 171, 199](https://doi.org/10.3354/meps171199)
- Fish fecal pellet for scale: about 21.7 µg C per pellet [A*] — [Sci. Rep. 2012, srep00716](https://www.nature.com/articles/srep00716)
- Cryoconite granule: organic content "varied from 1.30% for cryoconite from KG, to 6.07% for VF", with "TOC values of 1.48%, 2.76% and 3.27%" at three other sites (percent of dry weight); mean aggregate sizes 400, 500 and 600 by site, printed as "mm" in the extracted PDF text where the same text gives a 60 "mm" cryosection, so micrometres are meant [FT] — [Langford et al. 2010, Ann. Glaciol. 51(56)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/E0C1A44593D4D3E1854C916F1FA1A1A2/S0260305500258485a.pdf/the-microstructure-and-biogeochemistry-of-arctic-cryoconite-granules.pdf)
- Soil microaggregate: defined as "compound soil structures smaller than 250 µm" that can "persist in soils for several decades" [A] — [Totsche et al. 2018, J. Plant Nutr. Soil Sci. (CC BY)](https://doi.org/10.1002/jpln.201600451)
- Aerosol filter: loadings of the first thermal step ranged "0.9 to 3.7 µg C cm−2"; "for WSOC a minimum filter loading of 0.3 µg C cm−2 is required"; elemental carbon fractions yielded "3.9–16.8 µg C" [FT] — [Rauber et al. 2023 (CC BY 4.0)](https://amt.copernicus.org/articles/16/825/2023/amt-16-825-2023.pdf)
- Pollen: about 30,000 grains minimum for a date at a facility whose floor is 0.020 mg C [FT]; pollen is about 50 % carbon by mass [A*] — [Tunno et al. 2021](https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2021.668676/pdf)
- Laser spot for comparison (lab table): at most 5.2 µg C per 250 µm spot on cellulose — lab file `data/laser.csv`, from [Minamitani et al.](https://doi.org/10.1017/rdc.2023.71)

### Inferences
Units needed, computed from the cited contents (arithmetic mine, checked by script; "need" set at 10 µg C for a gas-source date and 1 mg C for a routine date):

| Structure | Carbon per unit (source above) | Units for 10 µg C | Units for 1 mg C |
|---|---|---|---|
| Oceanic bacterium | 12.4 fg | 8 × 10^8 | 8 × 10^10 |
| Bacterium, culture value | 20 fg | 5 × 10^8 | 5 × 10^10 |
| Coastal bacterium | 30.2 fg | 3.3 × 10^8 | 3.3 × 10^10 |
| TEP, radius 5 µm | 15 pg (Mari relation) | 6.6 × 10^5 | 6.6 × 10^7 |
| TEP, radius 50 µm | 5.4 ng (Mari relation) | about 1,900 | 1.9 × 10^5 |
| Pollen grain (practical yield) | at most about 0.7 ng (20 µg C from 30,000 grains) | about 15,000 | 1.5 × 10^6 |
| Cryoconite granule, 500 µm | about 1 to 8 µg, assuming a sphere and a dry density of 1 to 2 g per cm³ (density is my assumption, no source) | 1 to 12 | 125 to 1,200 |
| Aerosol filter | 0.9 to 5 µg C per cm² | 2 to 11 cm² | 200 to 1,100 cm² |

- A measured bulk value for bacteria therefore averages over hundreds of millions of cells; the site can say this with the two cited per-cell values.

### Gaps
- Marine-snow regression coefficients (POC against aggregate volume) were not read: the open PDF host timed out twice and an abstract mirror returned HTTP 403. Until read, no "units needed" row for marine snow.
- Carbon per copepod fecal pellet: no clean number read; the abstract gives only the method and the trend.
- Carbon concentration of soil microaggregates and mass of a single cryoconite granule: not found in the sources read.
- Marine microgel carbon per particle (as distinct from TEP): not searched.

## B0. Datasets table: URL, licence wording, format, what each would feed

### Takeaway
A measured bomb curve can replace the schematic today, from parts with clear licences: the annual three-zone compilation of Graven et al. 2017 (CC BY 4.0, a 5 KB CSV, 1850 to 2015) and the NOAA Niwot Ridge flask record (CC0 1.0, 2003 to 2021). The Hua et al. compilation itself still has no reuse licence, and the Cambridge Core terms forbid redistributing it.

### Cited Findings

| Dataset | URL or DOI | Licence wording found | Format, size | View it would feed | Catch | Level |
|---|---|---|---|---|---|---|
| Graven et al. 2017, Table S1 (annual Δ14CO2, NH, tropics, SH, 1850 to 2015) | [gmd-10-4405-2017 supplement](https://gmd.copernicus.org/articles/10/4405/2017/gmd-10-4405-2017-supplement.zip) | "© Author(s) 2017. This work is distributed under the Creative Commons Attribution 4.0 License." | CSV, 5,313 bytes, 166 yearly rows | bomb-pulse curve; atmosphere pool colour | "The copyright of individual parts of the supplement might differ from the CC BY 4.0 License."; ends 2015; annual means in Δ14C, not F14C | [FT] |
| Same compilation as CMIP6 forcing, v2.0 | [doi:10.22033/ESGF/input4MIPs.1602](https://doi.org/10.22033/ESGF/input4MIPs.1602) | DataCite rights: "Creative Commons Attribution Share Alike 4.0 International" | NetCDF | same | share-alike | [T] |
| CMIP7 carbon-isotope forcing, ImperialCollege-3-0, yearly 1700 to 2023 (6 Dec) | [doi:10.25981/ESGF.input4MIPs.CMIP7/2583902](https://doi.org/10.25981/ESGF.input4MIPs.CMIP7/2583902) | Two wordings that disagree. Controlled vocabulary: licence id "CC BY 4.0". File attribute: "Delta14co2 in air data produced by Imperial College is licensed under a Creative Commons Attribution \"Share Alike\" 4.0 International License (http://creativecommons.org/licenses/by/4.0/)." | NetCDF, `Delta14co2_input4MIPs_atmosphericState_C4MIP_ImperialCollege-3-0_gz_1700-2023.nc` | bomb curve to 2023 | names share-alike but links CC BY; treat as share-alike until the producer clarifies; values not read | [FT] of metadata |
| NOAA GML Δ14CO2, surface flasks, 2003 to 2021 (6 Dec) | [doi:10.15138/9R46-MR76](https://doi.org/10.15138/9R46-MR76); [file directory](https://gml.noaa.gov/aftp/data/trace_gases/co2c14/flask/surface/) | "These data were produced by NOAA and are not subject to copyright protection in the United States. NOAA waives any potential copyright and related rights in these data worldwide through the Creative Commons Zero 1.0 Universal Public Domain Dedication (CC0 1.0)" | text, zip 108,475 bytes; Niwot Ridge file 272 KB, 1,736 rows | recent end of the curve (Niwot Ridge, Colorado, 27 May 2003 to 25 May 2021) | "Please cite the product's citation when using data from this dataset."; flask events, not a smoothed curve | [FT] |
| Heidelberg stations, ICOS release 2022 (Alert, Jungfraujoch, Neumayer; two-week integrals) (6 Dec) | [doi:10.18160/THBP-DP5D](https://doi.org/10.18160/THBP-DP5D); 2021 release [doi:10.18160/K6P6-WBH5](https://doi.org/10.18160/K6P6-WBH5) | DataCite rights: "Creative Commons Attribution 4.0 International"; object metadata: "ICOS CCBY4 Data Licence"; ICOS: "ICOS data is licensed under the Creative Commons Attribution 4.0 International licence (CC BY 4.0)." | "ZIP archive with CSV file"; 9 to 13 KB each | measured station curves: Jungfraujoch 1986 to 2017, Alert 1987 to 2020, Neumayer 1983 to 2021 | "Please cite these data together with the accompanying paper by Levin et al."; no 1959 to 1985 Vermunt or Schauinsland data here | [FT] licence page and metadata |
| Hua et al. 2021 (Radiocarbon 64, 723), supplementary material 2 | [doi:10.1017/RDC.2021.95](https://doi.org/10.1017/RDC.2021.95) | no explicit licence found; page says "Copyright © The Author(s), 2021. Published by Cambridge University Press for the Arizona Board of Regents on behalf of the University of Arizona"; Crossref licence field points to cambridge.org/core/terms, which say downloaded content "should not be shared with any third party or distributed in any way" | "File 568.8 KB" | zonal monthly bomb curves to 2019 | free to read, not licensed for reuse: link, do not copy | [FT]; terms [FT*] |
| Hammer and Levin 2017, Jungfraujoch and Schauinsland monthly 1986 to 2016 | [doi:10.11588/data/10100](https://doi.org/10.11588/data/10100) | DataCite rights: "Custom terms specific to this dataset"; text not read (bot wall) | 22,985 bytes | superseded by the ICOS release | custom terms unread | [T] |
| Wellington record (Turnbull et al. 2017), 1954 to 2014 | [acp-17-14771-2017 supplement](https://acp.copernicus.org/articles/17/14771/2017/acp-17-14771-2017-supplement.zip) | "© Author(s) 2017. This work is distributed under the Creative Commons Attribution 3.0 License." | XLSX, 247 KB, five sheets | Southern Hemisphere curve | "The copyright of individual parts of the supplement might differ from the CC BY 3.0 License." | [FT] |
| Scripps CO2 program | [scrippsco2.ucsd.edu](https://scrippsco2.ucsd.edu/data/atmospheric-co2-data/sampling-station-records/) | "Scripps CO2 program data and graphics on scrippsco2.ucsd.edu are licensed under a CC BY license, Creative Commons Attribution 4.0 International License" | CSV | CO2 and 13C; 14C files not located | credit to Scripps Institution of Oceanography at UC San Diego | [FT] |
| IntCal20, SHCal20, Marine20 | [intcal.org/curves.html](https://www.intcal.org/curves.html); articles [10.1017/RDC.2020.41](https://doi.org/10.1017/RDC.2020.41), [.59](https://doi.org/10.1017/RDC.2020.59), [.68](https://doi.org/10.1017/RDC.2020.68) | articles: Crossref licence creativecommons.org/licenses/by/4.0/; intcal.org page states no terms | `.14c` text; intcal20.14c is 221,617 bytes, 9,512 lines | pre-1950 curve, calibration demo | curve files carry a citation header but no licence line | [FT] file; [T] licence |
| GLODAPv2.2023 | [doi:10.25921/zyrq-ht66](https://doi.org/10.25921/zyrq-ht66); [glodap.info](https://glodap.info/index.php/merged-and-adjusted-data-product-v2-2023/) | paper (6 Dec): "While GLODAPv2.2023 is made available without any restrictions, users of the data should adhere to the fair data use principles"; site: "The contents of this website, excluding organisation logos, are released under a Creative Commons Attribtuion 4.0 International Licence." (spelling as on the page) | CSV 853 MB (110 MB zipped), MAT 84 MB | ocean DIC Δ14C by depth and basin | no named licence on the product; citations "must be included"; large | [FT]; [FT*] |
| Global ocean Δ14C compilation 1700 to 2024 (Mamnun et al. 2026) (6 Dec) | [doi:10.5281/zenodo.22100029](https://doi.org/10.5281/zenodo.22100029); paper [ESSD 18, 8949](https://doi.org/10.5194/essd-18-8949-2026) | Zenodo licence id "cc-by-4.0"; DataCite rights: "Creative Commons Attribution 4.0 International" | CSV: ship DIC 13.3 MB (58,216 rows), biogenic carbonate 1.9 MB (10,327 rows) | ocean pools; bomb signal in corals | new (paper published 26 Nov 2026) | [A]; [FT] of record and README |
| ISRaD v2.2.3 (compiled 13 April 2022) | [soilradiocarbon.org](https://soilradiocarbon.org/database-1); [GitHub zip](https://github.com/International-Soil-Radiocarbon-Database/ISRaD/raw/master/ISRaD_data_files/database/ISRaD_database_files.zip) | "Anyone may share or adapt the ISRaD dataset, provided they do so in accordance with the Creative Commons Attribution 4.0 International Public License, also referred to as CC BY." | ZIP 20.2 MB; CSV, XLSX, RDA; fraction table 11 MB | soil pool spread; density and aggregate fractions | cite Lawrence et al. 2020 and the version; cite original studies for single entries; R package is GPL-2 | [FT] |
| MOSAIC v2.0 (6 Dec) | [mosaic.ethz.ch](http://mosaic.ethz.ch/); [doi:10.5281/zenodo.8322094](https://doi.org/10.5281/zenodo.8322094) | paper CC BY 4.0; Zenodo licence id "other-open" (no named licence) | ZIP 2.8 MB (SQL) | marine sediment pool | no explicit data licence: link only until clarified | [FT*]; [FT] of record |
| MOREPOC v1.1 (river particulate organic carbon) (6 Dec) | [doi:10.5281/zenodo.7055970](https://doi.org/10.5281/zenodo.7055970) | Zenodo licence id "cc-by-4.0" | CSV 539 KB, XLSX 500 KB | river carbon ages | none found | [FT*]; [FT] of record |
| River, soil-water and groundwater DOC radiocarbon (6 Dec) | [doi:10.5285/06b219a8-b3ff-4db7-870a-4b1038ff53e2](https://doi.org/10.5285/06b219a8-b3ff-4db7-870a-4b1038ff53e2) | DataCite rights: "Open Government Licence v3.0" | CSV | river and groundwater DOC ages | licence page itself not opened | [T] |
| Global Carbon Budget 2026 | data [doi:10.18160/GCP-2026](https://doi.org/10.18160/GCP-2026); preprint [doi:10.5194/essd-2026-895](https://doi.org/10.5194/essd-2026-895) | DataCite rights: "Creative Commons Attribution 4.0 International" | MS Excel | present-day fluxes | paper is a preprint under review; last final paper is GCB 2025 | [T] |
| IPCC AR6 WG1 Figure 5.12 | [ipcc.ch figure page](https://www.ipcc.ch/report/ar6/wg1/figures/chapter-5/figure-5-12) | not read (HTTP 403); search excerpt of the IPCC copyright page: "reproduction of limited number of figures or short excerpts of IPCC material is authorized free of charge and without formal written permission provided that the original source is properly acknowledged" | figure | pools (already read by the lab) | excerpt also says figures may not be altered; wording unverified | [A*] |
| PANGAEA, Lost City, Expedition 357, Site C0023 | see B6 | "Creative Commons Attribution 3.0 Unported" or "Creative Commons Attribution 4.0 International" per dataset | tab-separated text | site panels | small tables | [T] |

### Inferences
- Attribution that satisfies CC BY 4.0 for the bomb curve: name the authors and title (Graven et al. 2017, "Compiled records of carbon isotopes in atmospheric CO2 for historical simulations in CMIP6", Geosci. Model Dev. 10, 4405–4417), link the DOI and the licence, and state any change (conversion from Δ14C to F14C, interpolation, joining to another record).
- CC0 needs no attribution in law, but NOAA asks for the product citation; give it.
- The lab's `bomb_profiles.py --curve` expects `year,f14c`. Table S1 gives Δ14C at mid-year. The usual conversion is F14C = (1 + Δ14C/1000) × exp((year − 1950)/8267) [R]; with it the 1964.5 Northern Hemisphere value of 835.7 ‰ becomes F14C 1.839. The formula must be sourced before use and named as a change in the attribution.

### Gaps
- See the per-topic sections below.

## B1. Atmospheric 14CO2 and the bomb pulse

### Takeaway
The lab's belief about Hua et al. is confirmed (free to read, no reuse licence, and the publisher's terms forbid redistribution), but it no longer forces a schematic: Graven et al. 2017 Table S1 under CC BY 4.0 gives measured annual values with a Northern Hemisphere maximum of 835.7 ‰ in 1964.5, and NOAA's Niwot Ridge record under CC0 carries the curve to May 2021.

### Cited Findings
- Hua et al. 2021: Crossref lists the licence as "https://www.cambridge.org/core/terms", not a Creative Commons licence [T]; OpenAlex classes the article as "bronze" open access with no licence [T] — [Crossref record](https://api.crossref.org/works/10.1017/rdc.2021.95), [OpenAlex record](https://api.openalex.org/works/doi:10.1017/rdc.2021.95)
- Hua et al. 2021 article page: copyright line as quoted in B0; supplementary files listed as "supplementary material 1 PDF 737.2 KB", "supplementary material 2 File 568.8 KB", "supplementary material 3 File 78.3 KB"; no licence statement on the page [FT] — [Cambridge Core article page](https://www.cambridge.org/core/journals/radiocarbon/article/atmospheric-radiocarbon-for-the-period-19502019/28F8E4DD4BA3F32266541445EC3F64C8)
- Cambridge Core terms (6 Dec): use is "solely for the purposes of research, teaching or private study"; downloaded content "should not be shared with any third party or distributed in any way"; users may not "Display or distribute any part of any Restricted Content on any electronic network"; "Nothing in that clause shall restrict your use of gold open access Content". The terms do not mention supplementary material [FT*] — [Cambridge Core terms of use](https://www.cambridge.org/core/legal-notices/terms)
- A NOAA repository copy of the article gives "Rights Information: Other" [FT*] — [NOAA Institutional Repository](https://repository.library.noaa.gov/view/noaa/46602)
- The SoilR object Hua2021 "corresponds to Supplementary Material 2 from Hua et al. (2021)", five zones (NHZone1, NHZone2, NHZone3, SHZone1-2, SHZone3), columns Year, mean and sd of Delta14C and F14C; the documentation page has no licence statement for the data [FT*] — [SoilR Hua2021 documentation](https://search.r-project.org/CRAN/refmans/SoilR/html/Hua2021.html)
- Hua et al. 2013 and Levin and Kromer 2004: Crossref licence field cambridge.org/core/terms; OpenAlex "bronze" [T] — [Crossref 2013](https://api.crossref.org/works/10.2458/azu_js_rc.v55i2.16177), [Crossref 2004](https://api.crossref.org/works/10.1017/S0033822200033130)
- Graven et al. 2017 article: "© Author(s) 2017. This work is distributed under the Creative Commons Attribution 4.0 License."; the authors "compile existing data to produce records of Δ14C and δ13C in atmospheric CO2 for the historical period 1850–2015" [FT*, 6 Dec]; supplement title page as quoted in B0 [FT]; Table S1 header: "Annual means for three zonal bands are provided for Δ14CO2", columns "Date, NH Delta14co2, Tropics Delta14co2, SH Delta14co2, Global delta13co2" in per mil [FT] — [GMD article](https://doi.org/10.5194/gmd-10-4405-2017), [supplement zip](https://gmd.copernicus.org/articles/10/4405/2017/gmd-10-4405-2017-supplement.zip)
- Values read from Table S1 (file sha256 begins 9cb6198f5a28059a): 1955.5 NH −8.2; 1963.5 NH 718.3; 1964.5 NH 835.7, tropics 672.3, SH 520.6; 1965.5 tropics 697.5 and SH 637.3 (their maxima); 2015.5 NH 13.8, tropics 16.7, SH 19.2 [FT] — [supplement zip](https://gmd.copernicus.org/articles/10/4405/2017/gmd-10-4405-2017-supplement.zip)
- CMIP6 forcing version: "Compiled Historical Record of Atmospheric Delta14CO2 version 2.0", rights "Creative Commons Attribution Share Alike 4.0 International" [T] — [DataCite record](https://api.datacite.org/dois/10.22033/ESGF/input4MIPs.1602)
- CMIP7 forcing (6 Dec): source ID ImperialCollege-3-0, author Heather Graven, "license_id":"CC BY 4.0" in the controlled vocabulary, whose licence text reads "The input4MIPs data linked to this entry is licensed under a Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/)"; the file-level record for `Delta14co2_..._gz_1700-2023.nc` (yearly, 2 July 1700 to 2 July 2023) carries the "Share Alike" wording quoted in B0 [FT] — [input4MIPs source-id vocabulary](https://raw.githubusercontent.com/PCMDI/input4MIPs_CVs/main/CVs/input4MIPs_source_id.json), [licence vocabulary](https://raw.githubusercontent.com/PCMDI/input4MIPs_CVs/main/CVs/input4MIPs_license.json), [file database](https://raw.githubusercontent.com/PCMDI/input4MIPs_CVs/main/Database/input4MIPs_db_file_entries.json)
- CMIP7 uses four zonal bands for Δ14CO2 with a split at the equator, where CMIP6 used three [A*] — [WCRP summary](https://wcrp-cmip.org/cmip-2026-carbon-cycle-fire-and-earth-system-dynamics-key-insights-from-recent-research/)
- NOAA GML Δ14CO2 flask files (6 Dec): licence as quoted in B0; requested citation "J.B. Miller, M. Dyonisius, C. Wolak, P. Cappa, S. Morgan, A. Andrews, X. Lan, E. Moglia, and S.J. Lehman (2025), NOAA GML Global Greenhouse Gas Reference Network Measurements of the Radiocarbon Composition of Atmospheric Carbon Dioxide(Delta(14CO2)) at manual (non-PFP) surface flask sampling sites, 2003-2021 [Data set]. NOAA GML. https://doi.org/10.15138/9R46-MR76 Version: 2025-03-07"; the zip holds event files for sites nwr, tap, sdz and shipboard drp and poc; the Niwot Ridge file starts 2003-05-27 with 72.29 ± 2.82 ‰ and stops 2021-05-25 [FT] — [README](https://gml.noaa.gov/aftp/data/trace_gases/co2c14/flask/surface/README_co2c14_surface-flask_curl.html), [text zip](https://gml.noaa.gov/aftp/data/trace_gases/co2c14/flask/surface/co2c14_surface-flask_curl_text.zip)
- NOAA GML general policy: "These data are made freely available to the public and the scientific community in the belief that their wide dissemination will lead to greater understanding and new scientific insights. To ensure that GML receives fair credit for their work please include relevant citation text in publications." and "RECIPROCITY AGREEMENT Use of these data implies an agreement to reciprocate." [FT] — [GML/CCGG Data Policy](https://gml.noaa.gov/ccgg/data/datause.html)
- Conflict: a search summary on 5 Dec said no source showed CC0 for NOAA 14CO2 data; the dataset README read on 6 Dec states CC0 1.0 in its section "3. LICENSE". The README is the primary source — [README](https://gml.noaa.gov/aftp/data/trace_gases/co2c14/flask/surface/README_co2c14_surface-flask_curl.html)
- ICOS Heidelberg release: "two-week integrated 14C-CO2 observations from the global atmospheric monitoring stations Alert ..., Jungfraujoch ... and Neumayer"; "The current data sets replace the earlier releases" [FT of metadata]; file records (6 Dec): Jungfraujoch 1986-07-23 to 2017-12-18 (12,565 bytes), Alert 1987-11-16 to 2020-04-06 (9,161 bytes), Neumayer 1983-02-11 to 2021-01-25 (12,623 bytes), each "ICOS CCBY4 Data Licence"; citation string "Levin, I., Hammer, S. (2022). Atmospheric station results archive from Jungfraujoch (5.0 m), 1986-07-23–2017-12-18, https://hdl.handle.net/11676/ZLUTT-F8NUF7sRKbe3PY0Jky" [FT] — [ICOS collection 2022](https://meta.icos-cp.eu/collections/dWMlI9w8w_B1VUtqzjkB1AXG), [Jungfraujoch object](https://meta.icos-cp.eu/objects/ZLUTT-F8NUF7sRKbe3PY0Jky)
- ICOS licence page continues: "You are free to: Share — copy and redistribute the material in any medium or format; Adapt — remix, transform, and build upon the material for any purpose, even commercially. Under the following terms: Attribution — You must give appropriate credit, provide a link to the licence, and indicate if changes were made." [FT] — [ICOS data licence](https://www.icos-cp.eu/data-services/about-data-portal/data-license)
- The companion paper, Levin et al., "Radiocarbon in Global Tropospheric Carbon Dioxide", Radiocarbon, is CC BY 4.0 in Crossref and OpenAlex (6 Dec) [T] — [doi:10.1017/RDC.2021.102](https://doi.org/10.1017/RDC.2021.102)
- heiDATA record: rights "info:eu-repo/semantics/openAccess" and "Custom terms specific to this dataset" [T] — [DataCite record](https://api.datacite.org/dois/10.11588/data/10100)
- Wellington: article "distributed under the Creative Commons Attribution 3.0 License"; supplement workbook `BHD_14CO2_Datasets_20170803.xlsx` with sheets BHD_FINAL_SCREENED_DATA, BHD_TREERING_DATA, BHD_REMOVED_DATA, BHD_MONTHLY_SMOOTH_CURVE, BHDCGO_MONTHLY_SMOOTH_CURVE [FT] — [ACP article](https://acp.copernicus.org/articles/17/14771/2017/), [supplement zip](https://acp.copernicus.org/articles/17/14771/2017/acp-17-14771-2017-supplement.zip)
- Scripps usage restrictions, in full: "... licensed under a CC BY license, Creative Commons Attribution 4.0 International License (creativecommons.org/licenses/by/4.0/), which clarifies appropriate uses and requirements, including that credit be given to the Scripps Institution of Oceanography at UC San Diego. Some products from this site incorporate data from sources external to the Scripps CO2 program, as indicated. Additional credit must be given for these products, as appropriate for that source." [FT] — [Scripps sampling station records](https://scrippsco2.ucsd.edu/data/atmospheric-co2-data/sampling-station-records/)

### Inferences
- Redistributable in a public page with attribution: Graven Table S1 (CC BY 4.0), NOAA flask files (CC0, citation requested), ICOS Heidelberg release (CC BY 4.0, cite Levin et al. as asked), Wellington supplement (CC BY 3.0). Redistributable with share-alike: the input4MIPs CMIP6 NetCDF, and the CMIP7 file if its "Share Alike" wording is the intended one. Link only: Hua et al. supplementary files, the OxCal and CALIBomb bomb curves derived from them, and the heiDATA record.
- A measured curve from 1850 to 2021 with clean licences: Graven Table S1 for 1850 to 2015 (Northern Hemisphere band), then Niwot Ridge flask values for 2015 to 2021. The two overlap from 2003 to 2015, which lets the site show that the join is consistent. Averaging flask events to annual means and joining the records is the site's own processing and must be labelled as such. The Southern Hemisphere can use the Graven SH band or the Wellington smooth curve to 2014.
- The supplement caveat ("copyright of individual parts ... might differ") is on both Copernicus supplement title pages read here, so it reads as boilerplate, not as a specific reservation about Table S1. Quote it in the site's data notes all the same.
- The Graven compilation is itself built partly on the Heidelberg, Wellington and Hua et al. series, so it is a compiled product under its authors' CC BY licence, not a release of those underlying files.

### Gaps
- heiDATA custom terms: the repository refuses automated reading; a person must open the page.
- CMIP7 licence: the vocabulary and the file attribute disagree; only the producer can say which is meant. The NetCDF values were not read.
- Scripps 14C station files: not found on the station-records page (a gallery page for 14C returned HTTP 404).
- CALIBomb site: no answer within 30 s on 6 Dec; its terms are unread.

## B2. Calibration curves

### Takeaway
IntCal20, SHCal20 and Marine20 are published as CC BY 4.0 articles and the curve files are freely downloadable with a citation header; the post-bomb extensions in OxCal and CALIBomb are derived from Hua et al. and state no terms.

### Cited Findings
- Crossref licence for all three 2020 curve articles: "http://creativecommons.org/licenses/by/4.0/" [T] — [IntCal20](https://api.crossref.org/works/10.1017/RDC.2020.41), [SHCal20](https://api.crossref.org/works/10.1017/RDC.2020.59), [Marine20](https://api.crossref.org/works/10.1017/RDC.2020.68)
- IntCal20 article page: "© 2020 by the Arizona Board of Regents on behalf of the University of Arizona" and "This is an Open Access article, distributed under the terms of the Creative Commons Attribution licence" [FT*] — [IntCal20 article](https://www.cambridge.org/core/journals/radiocarbon/article/intcal20-northern-hemisphere-radiocarbon-age-calibration-curve-055-cal-kbp/83257B63DC3AF9CFA6243F59D7503EFF)
- intcal.org curves page lists `intcal20.14c`, `shcal20.14c`, `marine20.14c` and states no terms of use, licence or citation rule [FT*] — [intcal.org curves](https://www.intcal.org/curves.html)
- File read: `intcal20.14c`, 221,617 bytes, 9,512 lines, header "##Atmospheric data from Reimer et al (2020)" with the full citation and columns "CAL BP, 14C age,Sigma,Delta 14C,Sigma"; first data row "55000,50100,1024,528.5,193.9" [FT] — [intcal20.14c](https://www.intcal.org/curves/intcal20.14c)
- OxCal post-bomb curves Bomb21NH1, NH2, NH3, SH12, SH3 are from "Hua et al. 2022 - published online 2021", prepended with the last 5,000 years of IntCal20 or SHCal20; the help page states no licence or redistribution terms [FT*] — [OxCal calibration curves](https://c14.arch.ox.ac.uk/Oxcalhelp/hlp_curves.html)
- The R packages IntCal and rintcal ship post-bomb files downloaded from calib.org/CALIBomb, attributed to Hua et al. 2021 [A*] — [IntCal package README](https://stat.ethz.ch/CRAN/web/packages/IntCal/README)

### Inferences
- The pre-1950 part of the atmosphere (the slow curve before the bomb pulse) can be drawn from `intcal20.14c` under the article's CC BY 4.0 with the Reimer et al. 2020 citation; the file's Δ14C column avoids any conversion.
- Bomb21 files inherit the Hua et al. status: link, do not copy.

### Gaps
- No terms page was found on intcal.org; the licence rests on the article, not on the file.
- CALIBomb site terms were not read (site did not answer).

## B3. Ocean: GLODAP and compilations of DIC, DOC and POC radiocarbon

### Takeaway
Ocean DIC radiocarbon is well served by open data: GLODAPv2 is "made available without any restrictions" subject to fair-use citation, and a new CC BY 4.0 compilation of 68,543 values is far smaller and already filtered. No open global compilation of DOC radiocarbon was found, only single cruises and a river and groundwater set.

### Cited Findings
- GLODAPv2.2023 data availability (6 Dec): "The GLODAPv2.2023 merged and adjusted data product is archived at the OCADS of NOAA NCEI" (doi:10.25921/zyrq-ht66); "While GLODAPv2.2023 is made available without any restrictions, users of the data should adhere to the fair data use principles"; the abstract lists 13 core variables without radiocarbon and mentions "isotopic tracers" among the other variables [FT*] — [Lauvset et al. 2024, ESSD 16, 2047 (CC BY 4.0)](https://essd.copernicus.org/articles/16/2047/2024/)
- GLODAP fair data use: "Whenever GLODAPv2 is used, the following citations must be included: For data and data product: Olsen et al., 2016 and Key et al., 2015. For mapped product: Lauvset et al., 2016 and Key et al., 2015"; for single cruises, cite the cruise DOI and consider "contacting principal investigators" [FT] — [GLODAP fair data use statement](https://glodap.info/index.php/fair-data-use-statement/)
- GLODAPv2.2023 files: merged master file CSV 853 MB (110 MB zipped at GEOMAR), MAT 84 MB; regional files 98 to 349 MB CSV [FT*] — [GLODAPv2.2023 product page](https://glodap.info/index.php/merged-and-adjusted-data-product-v2-2023/)
- The NCEI landing page states no licence and does not list variables (6 Dec) [FT*] — [NCEI GLODAPv2.2023 page](https://www.ncei.noaa.gov/access/ocean-carbon-acidification-data-system/oceans/GLODAPv2_2023/)
- New compilation: "68 543 measurements from two complementary streams: 58 216 ship-based dissolved inorganic carbon (DIC) bottle samples (1955–2024) and 10 327 biogenic carbonate measurements from corals, bivalves, gastropods, and sclerosponges (1700–2020)"; it "builds on the Global Ocean Data Analysis Project (GLODAP)" [A] — [Mamnun et al. 2026, ESSD 18, 8949 (CC BY 4.0)](https://doi.org/10.5194/essd-18-8949-2026)
- Its Zenodo record (6 Dec): licence "cc-by-4.0", published 25 August 2026; files `ship_dic_delta14c_combined.csv` (13,299,779 bytes), `delc14_biogenic_carbonate_combined.csv` (1,866,973 bytes), `delc14_crossover_results.csv`, `compilation_source_index.xlsx`, `README.md`. README: ship rows by source "GLODAPv3 — 42,657; GLODAPv2.2023-only — 5,576; CCHDO — 2,509; Castrillejo et al. (2026) — 617; other published studies — 6,857"; columns include `DEPTH` (m), `DELC14` ("Δ¹⁴C of DIC (fractionation-corrected, Stuiver & Polach convention)"), `DELC14UNC`, `DELC14QC`, `SOURCE`; recommended subset `DELC14QC = 2` has 57,754 ship rows, of which 6,929 at 50 m or shallower [FT] — [Zenodo record](https://doi.org/10.5281/zenodo.22100029)
- Single-cruise DOC radiocarbon: Southwest Indian Ocean along 67° E, figshare, CC BY 4.0, 11,863 bytes [T] — [figshare record](https://doi.org/10.6084/m9.figshare.34907355)
- River POC: MOREPOC holds "3546 SPM data entries" of which "2283 with radiocarbon activity (Δ14C) values", "collected at 233 locations across 121 major river systems"; article CC BY 4.0 [FT*]; Zenodo licence "cc-by-4.0", `MOREPOC_v1.1.csv` 538,773 bytes [FT, 6 Dec] — [Ke et al. 2022, ESSD 14, 4743](https://essd.copernicus.org/articles/14/4743/2022/), [Zenodo record](https://doi.org/10.5281/zenodo.7055970)
- River, soil-water and groundwater DOC radiocarbon: "Global data for soil water, groundwater and riverine freshwater dissolved organic radiocarbon", NERC Environmental Information Data Centre, 2019, rights "Open Government Licence v3.0", CSV [T, 6 Dec]; riverine part with 1,163 published and 101 new values for 1962 to 2015 [A*] — [EIDC record](https://doi.org/10.5285/06b219a8-b3ff-4db7-870a-4b1038ff53e2)

### Inferences
- The blank Δ14C cells for surface and deep ocean DIC in the lab's `pools.csv` can be filled from the Mamnun ship CSV (CC BY 4.0, 13 MB against 853 MB for GLODAP) by a stated depth, basin and year filter with `DELC14QC = 2`; the filter is the site's own processing and must be stated.
- The marine DOC pool must stay on single published profiles (as now) until a compilation with a licence is found.

### Gaps
- GLODAP names no licence for the data product; "without any restrictions" plus mandatory citations is the wording to quote.
- No global DOC 14C compilation found (one search, one DataCite query). The NCEI DOM compilation was not checked for a 14C column.
- EIDC licence page itself not opened; the licence name is from DataCite metadata.

## B4. Soils and sediments: ISRaD, MOSAIC and others

### Takeaway
ISRaD is CC BY 4.0, 20 MB, and does hold fraction-level data: 3,976 fraction rows with radiocarbon, 1,870 of them density fractions but only 51 aggregate fractions, which quantifies the census gap for aggregates. MOSAIC is open to download but names no data licence.

### Cited Findings
- ISRaD licence and citation rule, from the database page: wording as quoted in B0, and "users should cite the source publication (Lawrence, et al. 2020) and reference the version of ISRaD data that was used for their work (e.g. ISRaD_data_v1.2.3.2020-01-30). Additionally, if users leverage individual data entries from the database, they should also cite the original source dataset" [FT] — [ISRaD database page](https://soilradiocarbon.org/database-1)
- ISRaD structure: "hierarchically-linked tables"; flat files for layer, flux, interstitial, fraction and incubation; download as ".xlsx, .csv, and .rda" [FT] — [ISRaD database page](https://soilradiocarbon.org/database-1)
- ISRaD download read: `ISRaD_database_files.zip`, 20,242,998 bytes, 14 files dated 13 April 2022, version "v 2.2.3"; `ISRaD_data_flat_fraction` is 11.0 MB with 257 columns including `frc_scheme`, `frc_property`, `frc_14c`, `frc_fraction_modern`, `frc_c_perc` [FT] — [ISRaD zip on GitHub](https://github.com/International-Soil-Radiocarbon-Database/ISRaD/raw/master/ISRaD_data_files/database/ISRaD_database_files.zip)
- Counts I computed from that file: 6,529 fraction rows, 3,976 with a radiocarbon value, from 153 entries (studies). By scheme, with radiocarbon: density 1,870; physical (other) 1,018; chemical 780; particle size 257; aggregate 51 (27 "microaggregate", 24 "macroaggregate") [FT] — [ISRaD zip on GitHub](https://github.com/International-Soil-Radiocarbon-Database/ISRaD/raw/master/ISRaD_data_files/database/ISRaD_database_files.zip)
- ISRaD paper is CC BY 4.0 [T]; the R package is "License: GPL-2" [FT]; the GitHub API reports no licence file for the repository [FT] — [Lawrence et al. 2020, ESSD 12, 61](https://doi.org/10.5194/essd-12-61-2020), [package DESCRIPTION](https://raw.githubusercontent.com/International-Soil-Radiocarbon-Database/ISRaD/master/Rpkg/DESCRIPTION)
- MOSAIC v2.0 "now holds data from more than 21 000 individual sediment cores"; coverage expanded "by >400 %"; "the SQL data can be found in the Supplement" and at Zenodo; article CC BY 4.0 [FT*]; Zenodo record (6 Dec): licence id "other-open", one file `MOSAIC-v2.0.zip`, 2,785,246 bytes [FT] — [Paradis et al. 2023, ESSD 15, 4105](https://essd.copernicus.org/articles/15/4105/2023/), [Zenodo record](https://doi.org/10.5281/zenodo.8322094)
- Aggregate radiocarbon outside ISRaD: macroaggregates (250 to 2000 µm) and microaggregates (53 to 250 µm) from two Australian soils both showed more than 100 pMC [A*] — [Radiocarbon paper, DOI not resolved](https://www.cambridge.org/core/journals/radiocarbon/article/mean-residence-time-of-soil-organic-carbon-in-aggregates-under-contrasting-land-uses-based-on-radiocarbon-measurements/C38DE10430B37E297A9C4207056077B5)

### Inferences
- ISRaD would let the site draw the soil pool as a measured spread (bulk layers plus density fractions) and show, with a count, how thin the aggregate record is: 51 aggregate values against 1,870 density values in a database of 153 fraction studies.
- The compiled zip on GitHub is version 2.2.3 of April 2022 although the repository was pushed to in June 2026, so newer entries may exist only as templates; state the version on the page.
- By the lab's rule ("repositories without a licence are linked, never copied"), MOSAIC is link-only for now.

### Gaps
- MOSAIC: "other-open" is Zenodo's label for an unspecified open licence; the terms inside the zip were not read.
- No open compilation found for aerosol radiocarbon, peat, or permafrost beyond what ISRaD and the lab's Schuur et al. 2023 source cover (one DataCite query for a permafrost radiocarbon synthesis returned nothing).

## B5. Carbon stocks and fluxes: Global Carbon Budget and IPCC AR6 Figure 5.12

### Takeaway
The latest edition is Global Carbon Budget 2026, a preprint since 10 November 2026 with data under CC BY 4.0; the latest edition published as a final paper is Global Carbon Budget 2025. The reuse terms of IPCC Figure 5.12 could not be read directly.

### Cited Findings
- GCB 2026 data: "Supplemental data of Global Carbon Budget 2026", ICOS Carbon Portal, rights "Creative Commons Attribution 4.0 International", format "MS Excel" [T] — [DataCite record](https://api.datacite.org/dois/10.18160/GCP-2026)
- GCB 2026 paper: "Global Carbon Budget 2026", Earth System Science Data Discussions, type posted-content, licence creativecommons.org/licenses/by/4.0/ [T]; described as under review [A*] — [Crossref record](https://api.crossref.org/works/10.5194/essd-2026-895)
- GCB 2025: final journal article in Earth System Science Data, CC BY 4.0 (6 Dec) [T]; data DOI with CC BY 4.0 [T] — [doi:10.5194/essd-18-3211-2026](https://doi.org/10.5194/essd-18-3211-2026), [GCP-2025 DataCite](https://api.datacite.org/dois/10.18160/GCP-2025)
- GCB 2024: final article, CC BY 4.0 [T] — [ESSD 17, 965](https://doi.org/10.5194/essd-17-965-2025)
- CEDA holds AR6 Chapter 5 figure data under CC BY 4.0 for Figure 5.33 ("Use of these data is covered by the following licence(s)" followed by the CC BY 4.0 link); no record for Figure 5.12 was found [FT*] — [CEDA record for Figure 5.33](https://catalogue.ceda.ac.uk/uuid/85409987ce6a4976b0845b512baa2843)
- IPCC copyright page, as excerpted by a search engine (6 Dec): "reproduction of limited number of figures or short excerpts of IPCC material is authorized free of charge and without formal written permission provided that the original source is properly acknowledged"; figures may not be altered, including the full caption; other uses need written permission from the Secretariat; AR6 figure pages refer "all usages" to the IPCC Copyright Policy [A*] — [IPCC copyright page](https://www.ipcc.ch/copyright/)

### Inferences
- Figure 5.12 is a synthesis diagram with numbers taken from cited papers, so there may be no underlying dataset at CEDA. The numbers are facts already read by the lab at full text; the open question is only whether the figure image may be reproduced, and the site redraws rather than copies it. If the excerpted wording is right, an unaltered copy with acknowledgement would be allowed and an altered one would not, which favours the lab's redraw with a "numbers from" credit.

### Gaps
- IPCC copyright page and Figure 5.12 page returned HTTP 403 to automated requests; the exact reuse wording is unread and a person must confirm it.

## B6. Site-specific open data on PANGAEA: Lost City, Atlantis Massif (Expedition 357), Nankai (Expedition 370)

### Takeaway
All three sites have small open tables on PANGAEA under CC BY 3.0 or 4.0, including radiocarbon of Lost City carbonates and of Atlantis Massif basement carbon, and the cell counts behind the Nankai temperature-limit paper.

### Cited Findings
All rows are DataCite metadata (title and rights), content not opened [T]:

| Site | Dataset title | DOI | Rights | Size |
|---|---|---|---|---|
| Lost City | (Table 4) Radiocarbon datings and 87Sr/86Sr ratios in samples from carbonate mounds of the Lost City hydrothermal field | [10.1594/PANGAEA.765161](https://doi.org/10.1594/PANGAEA.765161) | Creative Commons Attribution 3.0 Unported | 20 data points |
| Lost City | (Table 6) Isotopic composition of organic carbon from microbial communities within the Lost City hydrothermal field | [10.1594/PANGAEA.765164](https://doi.org/10.1594/PANGAEA.765164) | CC BY 3.0 Unported | 9 data points |
| Lost City | Carbon geochemistry in serpentinites from and beneath the Lost City Hydrothermal Field | [10.1594/PANGAEA.711445](https://doi.org/10.1594/PANGAEA.711445) | CC BY 3.0 Unported | 4 datasets |
| Atlantis Massif, Exp. 357 | Radiocarbon isotope data of carbonates and non-carbonate carbon from the southern wall of the Atlantis Massif | [10.1594/PANGAEA.935279](https://doi.org/10.1594/PANGAEA.935279) | Creative Commons Attribution 4.0 International | 267 data points |
| Atlantis Massif, Exp. 357 | Content and carbon and oxygen isotope composition of total carbon, total non-carbonate carbon, and total inorganic carbon of basement rocks | [10.1594/PANGAEA.935278](https://doi.org/10.1594/PANGAEA.935278) | CC BY 4.0 International | 1,955 data points |
| Atlantis Massif, Exp. 357 | Alkalinity and delta13C values for fluid samples from IODP Hole 357-M0072Z | [10.1594/PANGAEA.868042](https://doi.org/10.1594/PANGAEA.868042) | CC BY 3.0 Unported | 18 data points, tab-separated |
| Nankai, Exp. 370 | Microbial abundance and activity at IODP Site C0023, Nankai Trough subduction zone | [10.1594/PANGAEA.923088](https://doi.org/10.1594/PANGAEA.923088) | CC BY 4.0 International | 5 datasets |
| Nankai, Exp. 370 | Carbon isotopic composition of dissolved inorganic carbon (δ13C-DIC) at IODP Site 370-C0023 | [10.1594/PANGAEA.971450](https://doi.org/10.1594/PANGAEA.971450) | CC BY 4.0 International | 978 data points |

- The Nankai paper states a minimum quantification limit of 16 cells per cm³ and 120 ± 3 °C in the deepest sediment [A*] — [Heuer et al. 2020 record](https://authors.library.caltech.edu/106949)

### Inferences
- These tables are small enough to embed whole: a depth profile of cell counts against temperature for Nankai, and a short table of carbonate radiocarbon ages for Lost City.

### Gaps
- Dataset contents, authors and linked papers were not opened; each DOI page must be read before a value is shown.
