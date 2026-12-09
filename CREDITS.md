# Credits

This project is in the public domain (CC0 1.0, see [`LICENSE`](LICENSE)). It stands on the work of others, listed here with the licence under which their material is used. Their material is **not** in the public domain: it keeps its own licence, and the files that hold it are marked in [`REUSE.toml`](REUSE.toml).

## Material held in this repository

| Who | What | Where in this repository | Licence |
|---|---|---|---|
| Paweł Potępa, clickbytes lab: [half-life-3](https://github.com/clickbytes/half-life-3) at tag v0.6.0 (commit `936882225bd84188900f2a7034e161a35d79754c`) | Data tables of half-life-3, compiled into one JavaScript object with their provenance and SHA-256 checksums | `src/data/data.js` | CC-BY-4.0 |

The third-party libraries listed in [`LICENSES-THIRD-PARTY.md`](LICENSES-THIRD-PARTY.md) are not held in this repository. The build loads them from a CDN at pinned versions, and `python scripts/build.py --offline` inlines them into the one-file page. Their licences are in that file.

## Works this project builds on (cited, not copied)

- D3 7.9.0 (ISC), https://d3js.org. Draws the two-dimensional views. Loaded from a CDN; inlined by the offline build.
- topojson-client 3.1.0 (ISC), https://github.com/topojson/topojson-client. Decodes the world map. Loaded from a CDN; inlined by the offline build.
- three.js 0.147.0 (MIT), https://threejs.org. Draws the three-dimensional views. Loaded from a CDN; inlined by the offline build.
- three.js OrbitControls 0.147.0 (MIT), from the same release (`examples/js/controls/OrbitControls.js`). Camera controls for the three-dimensional views.
- world-atlas 2.0.2, `countries-110m.json` (ISC), https://github.com/topojson/world-atlas. The underlying Natural Earth data are in the public domain. Loaded from a CDN; inlined by the offline build.
- half-life-3, data tables at v0.6.0 (CC-BY-4.0), https://github.com/clickbytes/half-life-3. Every number on the page comes from these tables, held in `src/data/data.js`, and from the local tables in `data/`.
- Sources cited in each row of the local tables in `data/*.csv` (for example Kondev et al. 2021, *Chinese Physics C* 45, 030001; IPCC AR6 WG1, Chapter 5). They are cited with their DOIs in the rows, not copied.
- PubChem, NCBI/NLM: compound identifiers, formulas and structures in `docs/research/2026-12-05/molecules.csv`. NLM asks for acknowledgment; the notes of that packet are in `docs/research/2026-12-05/molecules-notes.md`. No blanket licence is stated.
- Valve Corporation: "Half-Life" is a trademark of Valve Corporation. This site and the research repositories are not affiliated with Valve. The name is a pun on radioactive half-life; see the notice in [`README.md`](README.md).
