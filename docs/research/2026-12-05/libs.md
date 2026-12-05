# Library verification (checked 2026-12-05; npm registry + jsDelivr)

Method: registry JSON, jsDelivr file listings, files downloaded and measured (`gzip -9`). Globals were read from the UMD headers by static inspection. I did not execute the downloaded code (the sandbox refused it), so "works inlined" means by inspection, not by test. Base URL `https://cdn.jsdelivr.net/npm/`. Sizes are bytes: min / gzip.

## Molecules 2D

| Lib | Latest (date) | Licence | Classic build and global | Size | Notes |
|---|---|---|---|---|---|
| smiles-drawer | 2.4.2 (2026-11-17) | MIT. LICENSE.md line 1: "MIT License" | `smiles-drawer@2.4.2/dist/smiles-drawer.min.js` sets `window.SmilesDrawer` and `window.SmiDrawer` | 197,349 / 59,205 | No worker, no WASM, no dependencies. Pushed 2026-12-04, 65 open issues. D3 and three do not interact. |
| kekule | 1.0.4 (2026-05-22) | MIT (`licenses:[{type:MIT}]`, no `license` field). LICENSE line 1: "MIT License" | `kekule@1.0.4/dist/kekule.min.js`, global `Kekule`. It sets `__$kekule_single_min_bundle__` | 2,657,405 / n.m. | Heavy. Widgets need `dist/themes/default/kekule.css` (174,728 B) plus icon assets. `dist/extra/*.wasm` (openbabel, indigo, inchi) and a worker file are optional and load from separate URLs. Core inlines but is oversized for drawing a few molecules. |
| @rdkit/rdkit | 2026.9.3 (2026-11-26) | BSD-3-Clause. The package has no LICENSE file on jsDelivr, so there is no line to quote | `@rdkit/rdkit@2026.9.3/dist/RDKit_minimal.js`, global function `initRDKitModule()` | JS 106,303 / 27,462. WASM 7,493,201 / 2,430,872 | The WASM is fetched at runtime via `locateFile`. It can be inlined: the loader accepts a `wasmBinary` option, so base64-decode into an ArrayBuffer (about 9.99 MB of base64, about 3.3 MB gzipped). Needs `await`. Mind WASM-compile limits on `file://`. Overkill for drawing. |
| openchemlib | 9.26.0 (2026-11-11) | BSD-3-Clause. LICENSE line 1: "Copyright (c) 2015-2017, cheminfo" | None. `dist/openchemlib.js` ends in `export {...}`, so it is an ES module only | 1,101,184 / 341,209 | Rejected: no classic build. |

## Molecules 3D

| Lib | Latest (date) | Licence | Build and global | Size | Notes |
|---|---|---|---|---|---|
| 3dmol | 3.0.0 (2026-11-22) | BSD-3-Clause. LICENSE line 1: "3Dmol.js incorporates code from GLmol, Three.js, and jQuery and" | `3dmol@3.0.0/build/3Dmol-min.js` (UMD). Sets `window.$3Dmol`. | 580,276 / 168,174 | Bundles its own WebGL layer, so it does not touch the global `THREE` r147. It starts a surface-calculation Worker built in-process (`new Worker($3Dmol.SurfaceWorker)`, no URL). Offline-safe; only the surface mode uses it. Its npm deps (pako, upng-js, …) are bundled. |
| ngl | 2.5.0 (2026-09-03) | MIT. LICENSE line 1: "The MIT License" | `ngl@2.5.0/dist/ngl.js` (UMD, `define(["exports"])`), global `NGL`. NOT `ngl.umd.js`, which needs external three, chroma-js, signals, sprintf-js | 1,292,474 / 357,153 | Uses blob-URL workers built in-process, so inlinable. Its package.json pins three ^0.158 and molstar as dependencies, but the dist bundle is self-contained. Heavier than 3Dmol for the same job. |
| molstar | 5.13.1 (2026-10-08) | MIT. LICENSE line 1: "The MIT License" | `molstar@5.13.1/build/viewer/molstar.js` plus `molstar.css`, global `molstar` | JS 5,268,685 / 1,504,406. CSS 72,904 / 16,121 | Full viewer app. Inlines, but at 5 MB it is out of proportion. Not recommended. |

## Animation

| Lib | Latest (date) | Licence | Build and global | Size | Notes |
|---|---|---|---|---|---|
| animejs v3 | 3.2.2 (2023-11-28) | MIT | `animejs@3.2.2/lib/anime.min.js`, global `anime` (function) | 17,384 / 7,131 | Old but stable. Small. |
| animejs v4 | 4.2.0 (2025-09-29) | MIT | `animejs@4.2.0/dist/bundles/anime.umd.min.js`, global `anime` as a namespace: `anime.animate`, `anime.createTimeline`, `anime.stagger` | 87,900 / 30,923 | Different API from v3. |
| animejs v5 (npm `latest`) | 5.0.0 (2026-12-01) | MIT. LICENSE.md line 1: "The MIT License" | `animejs@5.0.0/dist/bundles/anime.umd.min.js`, global `anime` | 131,047 / 45,535 | Four days old; I would not pin it. So v3 and v4 both have a UMD, and so does v5. |
| gsap | 3.15.1 (2026-11-04; 4.0.0-beta.5 is on jsDelivr only as a prerelease) | `package.json` says "Standard 'no charge' license: https://gsap.com/standard-license". The npm package ships no LICENSE file. Terms (Webflow, effective 2025-04-30, modified 2025-05-30), quoted: "You may use the code at no charge in commercial or non-commercial apps, web sites, games, components, and other software as long as end users are not charged a fee of any kind to use your product or gain access to any part of it." It also says all former members-only plugins (SplitText, MorphSVG) are covered. | `gsap@3.15.1/dist/gsap.min.js`, global `gsap`. `dist/ScrollTrigger.min.js`, global `ScrollTrigger` | gsap 73,357 / 28,432. ScrollTrigger 44,683 / 18,051 | Free only while nobody pays to use the product. The licence is not OSI open source and carries a no-competing-tool clause (I read the summary, not every clause). Fine for a free site; I would still avoid it. |
| motion (Motion One) | 15.0.1 (2026-12-04) | MIT. LICENSE.md line 1: "The MIT License (MIT)" | `motion@15.0.1/dist/motion.js`, global `Motion` (`Motion.animate`, `scroll`, `inView`) | 205,036 / 70,077 | Larger than anime v3 and uses WAAPI. Released yesterday. |

## Scrollytelling

| Lib | Latest (date) | Licence | Build and global | Size | Notes |
|---|---|---|---|---|---|
| scrollama | 3.2.0 (2022-06-17) | MIT. LICENSE line 1: "MIT License" | `scrollama@3.2.0/build/scrollama.min.js`, global `scrollama` (function) | 4,768 / 2,095 | IntersectionObserver based, no dependencies, no worker. No release in 4 years; the API is small and stable. A hand-written IntersectionObserver would be about 20 lines. |

## 2D canvas / vector, physics, timeline, helpers

| Lib | Latest (date) | Licence | Build and global | Size | Notes |
|---|---|---|---|---|---|
| two.js | 0.8.24 (2026-08-29) | MIT. LICENSE line 1: "MIT License" | `two.js@0.8.24/build/two.min.js`, global `Two` | 205,366 / 49,711 | Not needed: D3 already draws SVG. |
| paper | 0.17.0 (2026-11-03; jsDelivr also lists 1.0.0-rc.1) | MIT. LICENSE.txt: no plain first line to quote | `paper@0.17.0/dist/paper-core.min.js`, global `paper` | 311,756 / 105,441 | Not needed. |
| roughjs | 4.6.6 (2023-11-20) | MIT. LICENSE line 1: "MIT License" | `roughjs@4.6.6/bundled/rough.js` (not minified), global `rough` | 27,762 / 8,950 | Hand-drawn style only. Optional. No release in 3 years. |
| matter-js | 0.20.0 (2024-06-23) | MIT. LICENSE line 1: "The MIT License (MIT)" | `matter-js@0.20.0/build/matter.min.js`, global `Matter` | 83,476 / 25,807 | Rigid-body physics (about 282 open issues). Not needed for particles. |
| vis-timeline | 8.5.6 (2026-10-26) | `(Apache-2.0 OR MIT)`. LICENSE.md heading: "# License" | `vis-timeline@8.5.6/standalone/umd/vis-timeline-graph2d.min.js`, global `vis`. CSS: `styles/vis-timeline-graph2d.min.css` | JS 548,303 / 155,526. CSS 19,837 / 3,666 | The `peer/umd` build needs vis-data and moment; use `standalone`. Heavy (about 312 open issues). |
| d3-sankey | 0.12.3 (2019-09-02) | BSD-3-Clause. LICENSE line 1: "Copyright 2015, Mike Bostock" | `d3-sankey@0.12.3/dist/d3-sankey.min.js`, extends global `d3` (`d3.sankey`, `d3.sankeyLinkHorizontal`). The UMD wants `d3-array` and `d3-shape`, which the D3 7.9.0 bundle already provides | 5,652 / 2,042 | Last release 2019, but it is stable and works with D3 7. Load it after d3. |
| d3-force | 3.0.1 (npm) | ISC | Already in the D3 7.9.0 UMD bundle as `d3.forceSimulation` and the other force functions. Confirmed from the D3 7 module list; I did not open the project's own d3.min.js. | 0 added | Use it for particles and graph layouts. |

## Compatibility with D3 7 and three r147
- All the UMD builds above put one global each on `window`. None uses `THREE` or `d3` except d3-sankey (extends `d3`). 3Dmol and NGL carry their own WebGL code, so they do not touch the global `THREE` r147.
- No classic build exists for openchemlib (ES module only). Mol* and Kekule are inlinable but huge.
- Nothing recommended below loads a worker URL, a dynamic import or a WASM file. Only RDKit, Kekule extras and (in-process, offline-safe) 3Dmol surfaces use any of those.

## Recommendation (minimal)

| Need | Choice | Pinned URL |
|---|---|---|
| 2D molecular structures | smiles-drawer 2.4.2 | `https://cdn.jsdelivr.net/npm/smiles-drawer@2.4.2/dist/smiles-drawer.min.js` |
| 3D molecules (optional) | 3Dmol 3.0.0, loaded only on the molecule view | `https://cdn.jsdelivr.net/npm/3dmol@3.0.0/build/3Dmol-min.js` |
| Animation | anime.js 3.2.2, 17 KB. d3-transition (already in D3) and CSS or WAAPI may be enough, so check before adding it. | `https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js` |
| Scrollytelling | scrollama 3.2.0, or about 20 lines of IntersectionObserver | `https://cdn.jsdelivr.net/npm/scrollama@3.2.0/build/scrollama.min.js` |
| Particle simulation | Plain canvas plus `d3.forceSimulation`. Matter.js is not needed. | none |
| Timeline | D3 (`d3.scaleTime` plus `d3.axisBottom`). vis-timeline is not worth 548 KB. | none |
| Sankey (if wanted) | d3-sankey 0.12.3 | `https://cdn.jsdelivr.net/npm/d3-sankey@0.12.3/dist/d3-sankey.min.js` |

### Added bytes

| Set | Online page: gzip over the wire | Offline file: raw bytes inlined |
|---|---|---|
| smiles-drawer + anime 3.2.2 + scrollama | 68,431 | 219,501 |
| + d3-sankey | 70,473 | 225,153 |
| + 3Dmol (optional) | 238,647 (with sankey) | 805,429 (with sankey) |

Per line: smiles-drawer 197,349 + anime 17,384 + scrollama 4,768 = 219,501. 3Dmol adds 580,276 raw and 168,174 gzip. d3-sankey adds 5,652 raw and 2,042 gzip. GitHub Pages serves gzip, so the online column is the gzip figure. The offline file is not gzipped, so it grows by the raw size. Only the WASM variant would need base64 (a 4/3 factor) on top.

Alternative sizes for comparison (raw, offline): RDKit JS + WASM as base64 is about 10.1 MB; Kekule 2.66 MB plus 0.17 MB CSS; Mol* 5.34 MB; GSAP + ScrollTrigger 118,040.
