# Roadmap

**Status:** 5 December 2026. The plan behind this roadmap was checked against five research packets ([docs/research/2026-12-05](docs/research/2026-12-05/README.md)), an execution test of the libraries, and contrast and colour-blindness calculations. A strong-model red-team review then corrected it. The work is tracked as GitHub issues: one epic per version, one issue per task, each naming its agent ([WORKFLOW.md](WORKFLOW.md)).

## The spine and the layers

**The spine** is the axis: the radiocarbon of a structure's own carbon, across the census of half-life-3. It has 97 natural classes; a card exists for every census row. Everything else is a layer that answers a question about census classes:
- other lenses (other clocks, pathway isotopes, labels, chirality, distribution of compounds);
- the components of a class;
- the clocks' windows;
- the bomb pulse and the structure profile;
- the source pools;
- the Lost City case file;
- what we do not know.

The molecular-complexity hypothesis is described as a debated proposal, and is not a matrix column.

## What the review changed

- **The lens data are thin.** Of the 12 census classes with two or more lenses, 5 are in the spine. About 3 keep two independent lenses at reading level A. The page shows this honestly: recounted, in spine and out of spine.
- **Twins:**
  - after cleaning, no marker separates any recorded pair;
  - the only recorded twin vector has 2 of 9 dimensions known;
  - the site keeps a "what radiocarbon cannot separate" panel (pairs 5–8) in the Lost City case file;
  - the full twins matrix belongs in recurrent-abiogenesis.
- **Cut:** 3D molecules (SMILES has no coordinates; no conformers for large lipids), the L/D mirror, the broad history of science, d3-sankey and Scrollama. **Kept:** a strip of about 10 radiocarbon events.
- **The road of precursors** follows fate-of-carbon D-0004. Its statuses come from claims' `shown` marks; biomarkers stay off the road.
- **Molecules live in the class cards:** which component's carbon to extract, and how many µg of carbon it gives.
- **Carbon pools** are static until fluxes are read from a source (IPCC AR6 Fig. 5.12).
- **Licences:** CC0 1.0 for texts, data and code written for the site. The tables taken from half-life-3 and the bundled libraries keep their own licences (see [CREDITS.md](CREDITS.md)). PubChem fields are credited to NCBI/NLM.
- **Restored from the brief:** the Lost City case file, "what we do not know / how to help", form without material, and the ladder of criteria (as card sections).

## Versions

| Version | Scope | Upstream prerequisite |
|---|---|---|
| **Process** | workflow, PR template, CI on PRs; CI gates G1, G4 and the spine check; library smoke test; licence notices in the offline file | — |
| **v0.2** | cosmic theme (dark and light palettes, each checked); cards for every census row; the lens layer with an honest recount; the clocks' windows (half-lives read per method) | half-life-3 0.7: lenses as lab data |
| **v0.3** | bomb pulse and structure profile (JS model equal to `bomb_profiles.py` at 6 points); static source pools (AR6, GLODAP); radiocarbon history strip (dates checked) | — |
| **v0.4** | Lost City case file with lenses and the "what radiocarbon cannot separate" panel; what we do not know / how to help | recurrent-abiogenesis: twins pairs as data |
| **v0.5** | components in cards (2D SVG structures, µg C, separability); small road of precursors per D-0004 | half-life-3 0.8: component dictionary |
| **v0.6** | scroll narrative; particle flows only with sourced fluxes; accessibility audit | AR6 fluxes read |

## Decisions waiting for the author

Each is an issue labelled `decision:author`:
1. licences;
2. data homes;
3. the cuts;
4. the order of versions.
