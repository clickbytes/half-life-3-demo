# Notes for agents

- Read [docs/BRIEF.md](docs/BRIEF.md) and [docs/STACK.md](docs/STACK.md) first. Everything in the repository is in English except the Polish texts of the page.
- A number shown on the page must come from `src/data/data.js`. Never type a number into a text that the data do not hold; a text may round, not change.
- Never edit `src/data/data.js` by hand: run `python scripts/build_data.py`. Never commit `dist/`.
- Before a commit: `python scripts/build_data.py --check`, `node --check` on every file in `src/js/`, `python scripts/build.py --offline`.
- Use the lab's vocabulary of verdicts; never write that life was found.
- Branches: work on `research/<name>`, merge to `main` by a pull request whose checks are green; a push to `main` publishes the site.

## Dividing work among models
Specification and review of texts for accuracy: the strongest model. Texts and view code from a written specification: a mid-tier model. Data scripts and mechanical edits from an exact specification: a small model. The orchestrator builds, checks and merges.
