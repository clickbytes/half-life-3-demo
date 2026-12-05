# Stack

| Layer | Choice | Version | Why |
|---|---|---|---|
| Page | plain HTML5, CSS, JavaScript (classic scripts, no modules) | — | opens from a file; inlines into one HTML file without a bundler |
| 2D charts and map | [D3](https://d3js.org) | 7.9.0 (UMD build from jsDelivr) | SVG charts, scales, the world map projection (d3-geo) |
| World map | [world-atlas](https://github.com/topojson/world-atlas) `countries-110m.json` with [topojson-client](https://github.com/topojson/topojson-client) | 2.0.2 / 3.1.0 | Natural Earth data (public domain), small; no tile server, no API key |
| 3D | [three.js](https://threejs.org) with OrbitControls | 0.147.0 | the last release that still ships a classic `build/three.min.js` and `examples/js/controls/OrbitControls.js` (global `THREE`), so it inlines without a module loader |
| Data | `scripts/build_data.py` (Python 3, standard library) | — | fetches the lab's tables at pinned tags into `src/data/data.js` (`window.HL3_DATA`), with sha256 and commit per file |
| Build | `scripts/build.py` (Python 3, standard library) | — | inlines CSS, JS and data into `dist/index.html`; `--offline` also inlines the libraries and the map into `dist/half-life-3-demo-offline.html`; `--pin` records sha384 integrity hashes in `scripts/pins.txt` |
| Publication | GitHub Pages, workflow `.github/workflows/pages.yml` | — | on every push to `main`: data check, `node --check` on every script, build, deploy `dist/` |

## Layout

```
src/index.html       the page; local files by relative path, libraries as <script data-cdn="name">
src/css/style.css
src/js/*.js          one file per view, plus texts (pl, en) and the app
src/data/data.js     generated: window.HL3_DATA (tables, provenance, sites)
src/data/sites.json  approximate site coordinates for the world map, with census and suspect IDs
scripts/build_data.py, scripts/build.py, scripts/pins.txt
dist/                built output (not committed)
docs/BRIEF.md, docs/STACK.md
```

## Commands

```sh
python scripts/build_data.py            # refresh data from the pinned tags
python scripts/build.py                 # dist/index.html (libraries from the CDN)
python scripts/build.py --offline       # also the one-file offline page
python -m http.server -d dist 8000      # view at http://localhost:8000
```

Opening `src/index.html` directly also works: the libraries load from the CDN and the local scripts by relative path.

## Rules

- **A number on the page comes from a table in `data.js`,** and the provenance footer names its file, tag and commit. Texts may round a number, never change it.
- **A view works without the 3D cube** (fallback to the 2D grid) and without a network when built offline.
- **To update the data:** change the pinned tag in `scripts/build_data.py`, rebuild, and say in the commit what moved.
