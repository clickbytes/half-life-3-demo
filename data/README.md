# Local data tables

Tables in `data/*.csv` hold values that live in this repository (clocks, pools, the radiocarbon
history strip). They are checked by `validate_local()` in `scripts/build_data.py`, which runs in
`python scripts/build_data.py` and `--check` (gate G1 in WORKFLOW.md).

## Schema

One row per value. Every table has these columns, in addition to its own:

| Column | Allowed values |
|---|---|
| `status` | `read`, `approximate`, `unverified` |
| `reading_level` | `full-text`, `abstract`, `bibliographic` |
| `source` | where the value was read (recommended) |

A row with `status` other than `read` must not be rendered. The build fails if such a row is in a
table that is rendered.

## Tables that are not rendered

A table that keeps unverified or approximate rows as working notes declares it in a leading
comment line of the CSV:

```
# rendered: false
```

Such a table may contain any allowed `status`, but must never be read by the page. Lines starting
with `#` are ignored as data. A missing column or a value outside the lists above always fails.

## Notes on tables

- `laser.csv`: Yeman et al. (Radiocarbon 62, 2020; online 2019; doi:10.1017/rdc.2019.139) was read at abstract level and gives no spot size or precision, so it is not a row. Welte et al. 2016 is carbonate, abstract level; Minamitani et al. 2023 is organic, full text.
- `clocks.csv`: one row per method. `method_id` is the stable key the page and `src/js/texts.js` use (`clocks.method.<id>`, `clocks.material.<id>`, `clocks.cannot.<id>`); `method` is the label as read. A blank `window_from` means the younger end was not read, and the page draws only the older end.
