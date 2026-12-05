# Workflow

Every piece of work is a GitHub issue. Issues are grouped into epics, one per version, each with a milestone. Every task issue names the agent that does it, matched to the work. The orchestrator coordinates the work, reviews every pull request, and merges or sends it back.

## Roles (labels `agent:*`)

| Label | Who | Takes |
|---|---|---|
| `agent:orchestrator` | the coordinating session (strongest model) | specs into issues; branches; builds; headless tests; reviews of every PR; merges; releases; filing decisions for the author |
| `agent:opus` | strong model | version specifications; accuracy and red-team reviews; accessibility audits |
| `agent:sonnet` | mid-tier model | view code from a spec; texts (PL and EN); literature reading with verified sources |
| `agent:haiku` | small model | exact-spec data extraction and conversion; small scripts and checks; mechanical edits |
| `decision:author` | the author | licences, publication, anything only the owner may decide |

## The loop for one task

1. **Ready.** The issue is ready when its dependencies (`Depends on`) are closed.
2. **Brief.** The orchestrator briefs the named agent with the issue body: goal, steps, inputs, acceptance.
3. **Branch.** The agent works on `research/<issue>-<slug>` and never touches `main`.
4. **Pull request.** The orchestrator opens a PR whose body says `Closes #<issue>` and fills the checklist of the PR template.
5. **Review.** The orchestrator reviews against the issue's acceptance criteria and the gates below. A task labelled `type:review` is itself a strong-model review: its findings become new issues, or fixes on the same PR.
6. **Outcome.**
   - **Changes requested:** the PR goes back to the same agent with the review comments. It is fixed on the same branch and reviewed again.
   - **Approved:** merged into `main` with a merge commit, only when CI is green. The push to `main` publishes the site.
7. **Epic and release.** An epic closes when all its tasks are closed. The orchestrator then tags the version and writes a GitHub release with what changed and what was overturned.

## Gates (CI and review block a merge)

| Gate | Rule |
|---|---|
| **G1** | No value marked approximate, unverified or recalled (`[P]`, `[U]`, `[A]`) is rendered on the page. Data tables carry a `reading_level` and a `status` per value; the build fails otherwise. |
| **G2** | "Measured", and "separates" in the twins matrix, require reading level A (abstract read) or better. Level B (bibliographic match only) is shown as its own state and is never counted. |
| **G3** | One published result counts in one lens only. |
| **G4** | The texts contain no banned phrase ("life detected", "found life", "znaleźli życie", "biosignature" without its caveat). Chirality and molecular complexity always carry "chemistry can do this too". |
| **G5** | Carbon pools are shown statically until fluxes are read from a source. The bomb-pulse curve is the labelled schematic of half-life-3 `analysis/bomb_profiles.py`. |
| **G6** | Accessibility: AA contrast in both themes, colour-blind-safe statuses, a pause control and a static fallback for anything that moves, `role="img"` with labels for drawings. Keyboard reachable. |
| **Spine** | Every element with a `class_id` resolves to a census card. The build checks it. |

## Data homes

| Data | Lives in | Read by the site |
|---|---|---|
| Census, lenses, component dictionary | [half-life-3](https://github.com/clickbytes/half-life-3) | at a pinned tag |
| Twins (pairs, causes, vectors) | [recurrent-abiogenesis](https://github.com/clickbytes/recurrent-abiogenesis) | at a pinned tag |
| Clocks, pools, the radiocarbon history strip | `data/` of this repository | with `source`, `reading_level` and `--check` |

## Commits and PRs

- English in the repository (the page's Polish texts excepted).
- Commit messages say what changed and what was overturned.
- No generated file (`src/data/data.js`, `dist/`) is edited by hand.
