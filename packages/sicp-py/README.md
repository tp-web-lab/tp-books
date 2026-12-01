# SICPy · TP Books

Source Academy’s Python edition, published chapters 1–3, rendered with TP Components.

- `pnpm dev:sicp-py` at the collection root opens this book (port 4343).
- `pnpm adapt` regenerates pages from the preserved upstream exports.
- `pnpm verify` executes examples and available reference solutions in CPython; set `SICP_PYTHON` to a standard Python 3 executable; no SICP package is required.
- `pnpm verify:browser` uses real `tp-python` / question components. Set `SICPY_BROWSER=chrome|firefox|safari`, `SICPY_KIND=example|exercise` and optional `SICPY_IDS`.
- Safari uses the installed Safari and `safaridriver` at port 4445, with remote automation enabled.
- `pnpm run audit` publishes evidence under `reports`; collection home publishes the audit.

`source/` is the unchanged upstream snapshot, generated upstream artifacts and original runtime wheel. `scripts/solutions` contains explicitly identified TP corrections. `reports/test-oracles.json` records the reference observations used by the initial unittest feedback suite; these tests check demonstrations, not every input of each exercise.

Use `SICPY_BATCH=1` to reuse a Python engine with fresh namespaces, `SICPY_RESUME=1` to resume only unchanged successful cases, and `SICPY_REPORT=reports/custom.json` for separate UI checks. `pnpm verify:reading` checks all published pages in the selected browser.

`pnpm verify:index` checks every indexed reading page, the complete global index and occurrence navigation. Set `SICPY_BROWSER=chrome|firefox|safari`. The generated `reports/index-catalog.json` records Python adaptations, hierarchy, occurrence anchors and excluded source cross-references; the collection audit publishes these results.

### Python execution traces

`pnpm verify:tracer` checks the selected examples through their real interpreter drawer. Set `SICPY_BROWSER=chrome`, `firefox` or `safari` (Safari WebDriver on port 4445). `scripts/tracer-candidates.json` records the pedagogical selection. Run `pnpm adapt` after verification: the generator enables `tracer` only for a passing Chrome result matching the current source and query. Floating values retain full precision; numeric results are checked against independent CPython execution. Full reports are published in the collection audit.
