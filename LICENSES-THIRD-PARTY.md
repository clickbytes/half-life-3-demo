# Third-party licences

The offline build (`python scripts/build.py --offline`) inlines these libraries and data. Each inlined copy carries a `/*! name version — licence — url */` notice at its top. Versions and URLs are the pinned ones in `scripts/build.py`.

| Name | Version | Licence | Homepage | Pinned URL |
|---|---|---|---|---|
| D3 | 7.9.0 | ISC | https://d3js.org | https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js |
| topojson-client | 3.1.0 | ISC | https://github.com/topojson/topojson-client | https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js |
| three.js | 0.147.0 | MIT | https://threejs.org | https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js |
| three.js OrbitControls | 0.147.0 | MIT | https://threejs.org | https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js |
| world-atlas (`countries-110m.json`) | 2.0.2 | ISC; the underlying Natural Earth data is in the public domain | https://github.com/topojson/world-atlas | https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json |
