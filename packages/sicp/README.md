# SICP · TP Books

This book uses `tp-markdown-multi-pages` and `tp-scheme mode="simple"`.

- `source/sicp.md`: unchanged supplied Markdown, retained only for provenance; its missing Scheme passages make it unsuitable as the reading source.
- `source/upstream/xml/`: original XML archive at the revision recorded in `source/upstream.json`.
- `source/sicp-canonical.md`: reading text regenerated from Scheme/PDF branches.
- `public/original/sicp.pdf`: unchanged authoritative PDF, linked from every reading section.
- `source/pdf-definitions.json`: definitions recovered from the supplied Scheme Edition PDF, with PDF page numbers.
- `scripts/adapt.mjs`: reproducible section splitting and query/result adaptation.
- `pages.json`: source ranges for each level-one/level-two section.
- `src/book-navigation.js`: show top-level sidebar entries initially. Opening the current page’s branch and keeping its link visible are handled by the shared multi-page component, including direct links and browser history.
- `examples.json`: programs, queries and expected results for interactive examples.
- `public/docs/examples.md`: generated List of examples, grouped by reading section, with book anchors and Scheme source links.
- `public/docs/examples/example-NNN.scm`: generated Scheme source files loaded by each `tp-scheme` through `src="examples/example-NNN.scm"`. Queries and expected results stay in the reading pages. `pnpm adapt` regenerates these files from the verified programs; persistent corrections belong in the adaptation scripts.
- `verification.json`: actual isolated LIPS execution results and comparison categories.
- `browser-verification.json`: executions of the actual reading-page cells in Chromium, including source/query preservation.
- `scripts/execution-adaptations.mjs` and `scripts/scheme/`: labelled TP support programs and exercise reference implementations.
- `reports/audit.md`: readable verification report and limitations.

Press Return in an interpreter's query field to run its program and query. Changed source is reloaded automatically. Adjacent queries are grouped to preserve their execution order and state. Each interpreter has its own environment; reading a previous page is not required.

## Citations

Author-date citations use `tp-ref` and local `tp-biblio` definitions. Each citing page ends with `tp-listof`; References collects all notices with `tp-global-listof merge`, including uncited entries, and links to their occurrences. `bibliography.json` records source notices and reviewed plain-text citations; eight restored notices are identified in the audit. Run `node scripts/verify-bibliography.mjs` with the development server running to check tooltips, merging and navigation.

## Verification

```sh
pnpm adapt
pnpm exec node scripts/verify.mjs
# With the book development server running:
pnpm exec node scripts/verify-browser.mjs
pnpm exec node scripts/audit.mjs
pnpm test
pnpm build
```

`pnpm test` limits file concurrency to two. Execution regressions and worker verification share each example’s declared time budget; example 110 uses 120 seconds. The outer regression-test budget adds five seconds for cleanup. To refresh only this example, run `SICP_IDS=example-110 node scripts/verify.mjs`, then `SICP_IDS=example-110 BOOK_URL=http://127.0.0.1:4344/ node scripts/verify-browser.mjs` against the compiled book preview.

A complete browser verification (without `SICP_IDS`) writes `browser-verification-run.json` and refreshes all 119 entries in `browser-verification.json`. Each entry records the book result, actual transcript, comparison category, Run duration, total cell-check duration and verification timestamp. Regenerate the audit with `node scripts/audit.mjs` to publish the timing table and downloadable comparison data.

The 119 detected interactive cells are verified separately from the remaining book listings. Missing exercise procedures receive clearly labelled editable TP reference implementations. Chapter 4 and 5 transcripts include the relevant evaluator, query engine or register-machine simulator. The audit identifies runtime adaptations, numerical printing equivalences, exercise answers and intentional errors; it does not claim that all SICP programs run unchanged in LIPS. Printed book results remain separate from actual execution results.

The original Markdown has extraction defects; the reading edition instead restores the original XML Scheme content. PDF pagination and typography are not reproduced in the web edition. The printed index is available in the linked original PDF. No automatically generated exercise solution is presented as original book content.

## Text conformity

All 33 reading sections are compared against the original PDF. See `reports/text-conformity.md`, `text-verification.json` and the reviewed exceptions in `source/text-review.json`. With Python and `pymupdf==2.1`, run `python3 packages/sicp/scripts/verify-text.py` from the repository root. New unreviewed differences fail the check. This content audit does not claim identical PDF typography or successful execution of every Scheme transcript.

## Interactive exercise definitions

Programming exercises are generated under `public/docs/exercises/` from the original exercise boundaries. Each Markdown definition supplies Title, Prompt, Program (or Source), Query and Solution. Corrections are authored for the TP edition, not attributed to the book authors. `exercises.json` records the selection and prompt/solution hashes; reading exercises remain in place.

Run `node scripts/verify-exercise-definitions.mjs` with `TP_BASE_URL` pointing to the tp-components development server to check all 257 source definitions and a real Scheme execution. Run `BOOK_URL=http://127.0.0.1:4343/ node scripts/verify-exercises.mjs` against the book to verify all 357 links. The proposed solutions contain copyable Scheme programs. Run `pnpm verify:solutions` for engine checks and `pnpm verify:solutions:browser` for the actual interpreters/playgrounds. `SICP_IDS=4.79,5.50` selects individual exercises. Run `pnpm verify:solutions:c` to compile and execute the C evaluator generated by exercise 5.52. Reports record source digests, expected results and actual results; the audit distinguishes current passes, failures and untested changes.

Run `BOOK_URL=http://127.0.0.1:4344/ node scripts/verify-book-solution-includes.mjs` against a preview of the built book to check all raw Scheme solution inclusions with the distributed component runtime. Rebuild tp-components after changing its bundled Markdown parser before rebuilding the book.

A complete `BOOK_URL=http://127.0.0.1:4344/ pnpm verify:solutions:browser` run verifies the distributed solution files with the compiled book components, rather than reconstructing them from the catalog. It records the exact source digest, loaded-source check, expected/actual output, Run duration and total cell-check duration. Playgrounds wait for the complete execution queue. `solution-browser-verification-run.json` identifies a complete campaign; `SICP_IDS` and `SICP_ONLY_STALE` remain available for targeted checks. Regenerate the audit to publish the per-solution timing table and downloadable records. The full campaign includes the long-running compiled metacircular evaluator in exercise 5.50.


### Firefox and Safari verification

Build the book with `pnpm build`, then serve that build with `pnpm preview --host 127.0.0.1 --port 4345` in another terminal. The commands below use this preview URL.

Use `BOOK_URL=http://127.0.0.1:4345/ SICP_BROWSER=firefox node scripts/verify-browser.mjs`, then the same environment with `node scripts/verify-solutions-browser.mjs`. Reports use the `-firefox.json` suffix and do not replace Chromium results. Run the campaigns sequentially to avoid competing test workloads when collecting durations.

For real Safari, enable **Allow remote automation** in Safari Settings > Developer, start `safaridriver -p 4445`, then run `BOOK_URL=http://127.0.0.1:4345/ node scripts/verify-safari.mjs`. This uses Apple's WebDriver, not Playwright WebKit, and writes separate `-safari.json` records. Its local proxy serves the compiled book and the current solution project without changing the distributed files. It checks examples on their book pages, and solutions in the actual interpreter or playground with their distributed Scheme source and reference file.

Run `node scripts/audit.mjs` to regenerate the linked cross-browser audit and downloadable full records. Missing or stale records are explicitly unverified; a complete campaign requires all records to share its run identifier and match the current sources.

## Separation of reading and adaptation reports

Generated reports are stored in `reports/`, outside the reading site. `@tp/book-home` publishes them with links back to SICP. Run `pnpm --filter @tp/book-home prepare:docs` to refresh that publication from current verification records. The reading navigation and cover focus on students; automatic-numbering demonstrations and adaptation/performance audits are in home.

`pnpm dev:sicp` prepares the collection site and serves it at `/tp-books/` on the same development server. The TP Books toolbar button opens that home site, even when no separate home server is running or Vite chooses another port. In the integrated site, the button returns to the parent collection directory, preserving any deployment prefix.
