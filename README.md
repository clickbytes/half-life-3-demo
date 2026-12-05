# half-life-3-demo

A popular-science, interactive website for the clickbytes lab's axis: **the radiocarbon (¹⁴C) of the carbon inside the carbon-based structures we find in nature** — how old it is, where it came from, how little of it has been measured, and where to look next. The research behind it is [half-life-3](https://github.com/clickbytes/half-life-3) and its sibling repositories.

- **Live site:** https://clickbytes.github.io/half-life-3-demo/ (GitHub Pages, built from `main`).
- **One file:** `python scripts/build.py --offline` writes `dist/half-life-3-demo-offline.html`, which opens without a network.
- **Brief:** [docs/BRIEF.md](docs/BRIEF.md). **Stack:** [docs/STACK.md](docs/STACK.md). **Licences of bundled libraries:** [LICENSES-THIRD-PARTY.md](LICENSES-THIRD-PARTY.md).

Every number on the page comes from a table of the lab at a pinned tag (`src/data/data.js`; provenance in the page footer). The bomb-pulse curve is schematic and labelled so.

"Half-Life" is a trademark of Valve Corporation. This site and the research repositories are not affiliated with Valve; the name is a pun on radioactive half-life.

Licence: texts and data CC-BY-4.0, code MIT (see [LICENSES/](LICENSES/)), as in the lab's research repositories. Third-party libraries: [LICENSES-THIRD-PARTY.md](LICENSES-THIRD-PARTY.md).
