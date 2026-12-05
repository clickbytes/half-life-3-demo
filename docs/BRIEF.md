# Brief: half-life-3-demo

**Status:** founding brief, 5 December 2026. It is written from the author's requests in the lab's working session, paraphrased and expanded, not quoted.

## What this is

A popular-science, interactive website that shows what the clickbytes lab knows about one question: **how old is the carbon inside the carbon-based structures we find in nature, and where did it come from?** The radiocarbon (¹⁴C) of a structure's own carbon is the lab's axis. Its research repository is [half-life-3](https://github.com/clickbytes/half-life-3).

The site leads a curious reader through five steps:
1. what radiocarbon is and what it can and cannot say;
2. how many kinds of carbon structure exist around us, made by life or not;
3. how few of them anyone has measured;
4. where the gaps are most worth filling;
5. what the other measurements (other clocks, isotopes of the pathway, the handedness of molecules) would add.

Every number on the page links to the record, tag and file it comes from.

## Who it is for

A curious non-specialist or student. They should leave knowing what is known and what is not. In particular, they should **not** leave thinking "they found life".

The site uses the lab's own vocabulary of verdicts:

| Verdict | Meaning |
|---|---|
| alibi | the carbon is modern, from today's production |
| recycled | the carbon is old, reworked material |
| dead carbon in living hands | radiocarbon-free carbon taken up by living things |
| person of interest | old or dead own carbon, plus a structure, plus a setting where no life was detected at a stated limit |
| no record | nothing measured |

## What we know (as of half-life-3 v0.6.0)

- **A census of 131 classes of carbon-based structure, 97 of them in nature.** It runs across oceans, fresh water and soils, the atmosphere and ice, the deep subsurface and geological archives, and material from space. Each class lists:
  - its components (A + B + … + N);
  - its organization (compartment, gel, aggregate, film, mineral-bound);
  - its relation to life;
  - the unit whose carbon would count;
  - whether that carbon's radiocarbon was measured.
- **The radiocarbon of the structure itself is measured in 6 of the 97.** For 29 only a bulk fraction is measured; for 54 nothing is found. An offset from the structure's own source pool is read for 3 census classes, 1 of them among the 97 natural structures. Living things in the deep ocean or in caves read "old" because their food is old, so absolute ages mislead.
- **Two candidates pass the gate for persons of interest:** the deep hot sediments of the Nankai Trough, and serpentinite organics at the Atlantis Massif. Neither has its own carbon measured.
- **The 17 first suspects** (microgels, marine snow, Lost City compounds, Dallol ponds…) and their verdicts.
- **Four lines of evidence for a case file** (age, pathway, handling, setting), worked through at Lost City. There, dead carbon does not mean no life: archaea live on the same carbon.
- **A ladder of clocks** (bomb pulse and ¹³⁷Cs for decades, ²¹⁰Pb, ¹⁴C, U–Th, ¹⁰Be) and a **ladder of criteria** (form kept while material is replaced; hidden arrangement; difference passed to descendants; lineage).
- **Predicted radiocarbon profiles across a structure** for different modes of growth. What a laser spot can and cannot tell apart.
- **Form kept while material is replaced** in iron–polymer solids, and why that is not yet life.
- **Settings without detected life** (Nankai, Dallol, Kidd Creek), and why "no life" always means "below a stated limit".

## Views (in story order)

| # | View | Content | Main data |
|---|---|---|---|
| 1 | The clock in every atom | radiocarbon basics; bomb-pulse curve (schematic, labelled); the source-pool trap as an interactive slider | formulae; schematic curve |
| 2 | The map of candidates | 2D grid and a 3D cube of the 97 classes by setting × organization × relation to life, coloured by radiocarbon status; click for a card | census |
| 3 | The case file | four lines of evidence at Lost City | suspects, census DS01–DS05 |
| 4 | Where to look | world map of sites; the ranking of next measurements; the track for persons of interest | census ranking, poi, sites |
| 5 | Profile across a structure | choose a mode of growth and see the predicted profile and its limits | bomb profiles |
| 6 | Form without material | iron exchange: material replaced, form kept | exchange table |
| 7 | Is anything in the middle? | the ladder of criteria and what reaches each rung | census and records |
| 8 | Beyond radiocarbon | layers still to add, each with what it would answer | this brief |
| 9 | The lab | five repositories as one map of questions, with links | — |
| 10 | What we do not know | open questions, protocols with indicative costs, how to help | protocols |

**Version 0.1 builds views 1, 2, 4, 8 and 9** and the provenance footer. The rest follow, one version each.

## Beyond radiocarbon (layers the site must keep in view)

- **Other clocks:**
  - ²¹⁰Pb, ¹³⁷Cs and ²³⁹⁺²⁴⁰Pu, tritium ³H (decades);
  - U–Th (hundreds of thousands of years);
  - ¹⁰Be and ³⁶Cl (millions of years);
  - noble gases (fluid ages);
  - amino-acid racemization (age of protein material).
- **Isotopes of the pathway:**
  - compound-specific δ¹³C (for example the trend at Lost City);
  - clumped isotopes of methane and carbonate;
  - δ¹⁵N, δ³⁴S and mass-independent Δ³³S;
  - iron isotopes.
- **Labels in experiments:** ¹³C, ¹⁵N and ⁵⁷Fe pulse-chase, read by nanoSIMS.
- **Non-isotopic signs of life:**
  - chirality (life builds with one hand of its molecules);
  - the distribution of compounds (chemistry without life spreads over all that is possible; life picks few);
  - molecular complexity.

Radiocarbon says where the carbon came from and when. These layers say how the carbon was made, and whether by life.

## The lab (links)

| Repository | Role for this axis |
|---|---|
| [half-life-3](https://github.com/clickbytes/half-life-3) | the axis: the census, case files, verdicts and protocols |
| [fate-of-carbon](https://github.com/clickbytes/fate-of-carbon) | the road of carbon step by step, and which steps leave which signature |
| [origins-of-organization](https://github.com/clickbytes/origins-of-organization) | models of networks in compartments, and what trace a heritable network would leave |
| [recurrent-abiogenesis](https://github.com/clickbytes/recurrent-abiogenesis) | the register of candidate objects and the hypothesis paper |
| [lifeform-wannabies](https://github.com/clickbytes/lifeform-wannabies) | cards of candidate life forms, A + … + N |

Repositories without a licence are linked, never copied.

## Constraints

- **Static site:** plain HTML, CSS and JavaScript. No framework, no server, no build tool beyond the two Python scripts (standard library).
- **Libraries** from a CDN at pinned versions with integrity hashes: D3 for 2D, three.js for 3D, a public-domain world map.
- **Compilable into one file:** `dist/index.html` for the web, and `dist/half-life-3-demo-offline.html`, which carries the libraries inside and opens without a network.
- **Published by GitHub Pages** from `main`.
- **Readable without interaction:** every view has a text and a table.
- **Polish and English.**
- **Data only at pinned tags.** The site never shows a number that is not in a pinned file.
- **The bomb curve is schematic and labelled so.** Hua et al.'s data have no open licence and are not mirrored.
- **Name.** "Half-Life" is a trademark of Valve. The research repository's name is a pun, noted in its brief. This site is not affiliated with Valve, and says so in its footer.

## Decisions waiting for the author

1. A licence for the site's code and text.
2. Whether the name stays for a public popular-science site.
3. Which view comes next after version 0.1.
