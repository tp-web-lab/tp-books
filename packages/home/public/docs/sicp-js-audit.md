# SICP JavaScript — adaptation and verification

Updated: 2026-12-06.

## Source and scope

Source Academy snapshot `fb2c363abda45e26e174e6a22c771efde20962f0`, JavaScript edition, all five chapters. The original XML and generated JSON are preserved under source/. Pages are regenerated from that snapshot.

| Item | Count |
| --- | ---: |
| Chapter and section pages | 122 |
| Exercises retained | 356 |
| Exercises with a supplied source solution | 173 |
| Interactive questions with source files and feedback | 104 |
| Reading examples examined | 693 |
| Interactive examples | 465 |
| Notes | 338 |
| Figures | 110 |
| Bibliographic entries | 106 |
| Index entries | 3122 |
| Index occurrences | 3772 |

## Adaptations

- Split the five chapters into their original sections and subsections. Headings use sectionNumbering with each page’s original starting numbers.
- Keep program definitions in local .js files and put the final expression in the interpreter’s query. No implicit global sicp runtime is installed. Required list, stream and math helper definitions are explicit in each source.
- Replace the original click-to-open instructions in section 1.1.1 with instructions for the TP query field.
- In 1.3.1-14, use the displayed integration step 0.001, rather than the hidden upstream runnable program’s 0.002, to match the printed result. Remove LaTeX typesetting from JavaScript comments.
- Keep explanations, figures, exercises and supplied solutions. Pseudo-code containing mathematical notation is displayed as explanatory text with tp-math, not executable JavaScript.
- Use tp-ref, tp-note, tp-biblio, tp-index, local tp-listof and global appendices. Source file previews are scrollable and syntax-highlighted.
- Keep technical verification here, outside the reading book.

## Verification limits

Execution success is not proof of equality with the book. Browser checks compare the result with an independent native JavaScript run; floating-point comparisons allow a relative tolerance of 1e-12. Random and timing-dependent expressions are checked for execution, not an exact numeric value. 157 examples also have an explicit output in the source data; 129 interactive examples with a stated source output have been compared successfully (including nested Source lists and printed output sequences). The remaining stated outputs belong to reading-only examples and are not claimed as verified.

The 104 feedback files check one supplied solution scenario and reject an intentionally wrong answer. They are regression checks, not exhaustive grading suites. 252 exercises remain reading exercises, including conceptual questions and programming questions without a verified executable supplied solution. No missing solution has been silently invented.

## Browser execution

| Browser | Passed / checked | Elapsed execution time |
| --- | ---: | ---: |
| chrome 158.0.8127.38 | 465 / 465 | 17.0 s |
| firefox 153.0 | 465 / 465 | 25.4 s |
| safari 26.6.2 | 465 / 465 | 24.4 s |

## Question feedback and reading checks

| Browser | Questions: solution accepted and wrong answer rejected | Pages rendered |
| --- | ---: | ---: |
| chrome | 104 / 104 | 122 / 122 |
| firefox | 104 / 104 | 122 / 122 |
| safari | 104 / 104 | 122 / 122 |

These checks load each local source in the real tp-javascript component in simple mode and call its public run() method. They do not, by themselves, validate every layout, every navigation link or the tracer. Trace buttons are not enabled without a separate trace verification.

## List of examples

The list generator encodes line breaks and Markdown-sensitive code characters inside query previews. This keeps multiline queries inside their original list item and prevents multiplication signs from becoming emphasis. Executable queries and source files are unchanged.

- chrome: 465 entries checked; 0 mismatches; 13 items in section 1.1.1.
- firefox: 465 entries checked; 0 mismatches; 13 items in section 1.1.1.
- safari: 465 entries checked; 0 mismatches; 13 items in section 1.1.1.

## JavaScript tracing

318 of 465 interactive examples expose the trace button in the simple interpreter, including 1.1.1-9 through 1.1.1-13. Arithmetic, nested calls, recursion, higher-order functions and mutations can be inspected without changing their source programs.

| Browser | Passed / checked | Total time |
| --- | ---: | ---: |
| chrome 158.0.8127.38 | 318 / 318 | 162.9 s |
| firefox 153.0 | 318 / 318 | 255.4 s |
| safari 26.6.2 | 318 / 318 | 145.6 s |

Each check loads the real tp-javascript interpreter with its source and query, clicks the trace button, checks the 75% drawer, records in the Worker, compares the result with the independent JavaScript execution, checks up to five query subexpression highlights and replays saved JSON without recording again. Function-valued results are checked by type, not by proving function equivalence. These checks concern the supplied programs, not arbitrary edits.

The generator enables a trace only when the source hash and query match successful reports from all three browsers.

### Examples left without a trace button

- **1** — A literal value alone has no useful evaluation steps. Examples: `1.1.1-1`.
- **133** — Trace limit: 1,000 events.. Examples: `1.2.2-3`, `1.2.2-4`, `1.3.1-3`, `1.3.1-10`, `1.3.1-11`, `1.3.1-12`, `1.3.1-13`, `1.3.1-14`, `1.3.2-3`, `1.3.2-4`, `2.1.4-11`, `2.2.2-39`, `2.2.3-2`, `2.2.3-12`, `2.2.3-13`, `2.2.3-14`, `2.2.3-15`, `2.2.3-16`, `2.2.3-17`, `2.2.3-44`, `2.2.3-45`, `2.2.3-48`, `2.2.3-49`, `2.2.4-21`, `2.2.4-26`, `2.2.4-27`, `2.2.4-28`, `2.2.4-29`, `2.2.4-30`, `2.2.4-31`, `2.3.2-19`, `2.3.3-3`, `2.3.4-7`, `2.4.3-1`, `2.4.3-2`, `2.4.3-4`, `2.4.3-5`, `2.4.3-17`, `2.4.3-18`, `2.5.1-3`, `2.5.1-4`, `2.5.1-5`, `2.5.1-6`, `2.5.2-3`, `2.5.2-4`, `3.3.4-6`, `3.3.4-7`, `3.3.4-22`, `3.3.4-23`, `3.3.4-24`, `3.3.4-25`, `3.3.4-26`, `3.3.5-1`, `3.3.5-2`, `3.3.5-3`, `3.3.5-4`, `3.3.5-6`, `3.3.5-7`, `3.5.1-1`, `3.5.1-2`, `3.5.1-7`, `3.5.2-1`, `3.5.2-2`, `3.5.2-4`, `3.5.2-5`, `3.5.2-6`, `3.5.2-7`, `3.5.2-8`, `3.5.2-9`, `3.5.2-10`, `3.5.2-11`, `3.5.2-12`, `3.5.2-13`, `3.5.2-14`, `3.5.2-15`, `3.5.2-16`, `3.5.3-2`, `3.5.3-3`, `3.5.3-4`, `3.5.3-5`, `3.5.3-6`, `3.5.3-8`, `3.5.3-9`, `3.5.3-15`, `3.5.3-16`, `3.5.3-18`, `3.5.3-20`, `3.5.4-3`, `3.5.4-4`, `3.5.4-5`, `3.5.5-3`, `3.5.5-4`, `4.1.1-2`, `4.1.4-1`, `4.1.4-2`, `4.2.2-3`, `5.1.1-2`, `5.2-1`, `5.2-2`, `5.2-3`, `5.2-4`, `5.2-5`, `5.2.1-1`, `5.2.1-2`, `5.2.1-3`, `5.2.1-5`, `5.2.1-7`, `5.2.1-8`, `5.2.2-1`, `5.2.2-2`, `5.2.2-3`, `5.2.2-4`, `5.2.2-5`, `5.2.2-6`, `5.2.3-2`, `5.2.3-3`, `5.2.3-4`, `5.2.3-5`, `5.2.3-6`, `5.2.3-7`, `5.2.3-8`, `5.2.3-9`, `5.2.3-10`, `5.2.3-11`, `5.2.3-12`, `5.2.3-13`, `5.2.3-14`, `5.2.3-15`, `5.2.3-16`, `5.2.3-17`, `5.2.3-18`, `5.2.3-19`, `5.2.3-20`.
- **2** — Random or timing-dependent example. Examples: `1.2.6-4`, `1.2.6-5`.
- **2** — No recorded query result. Examples: `1.3.2-1`, `1.3.2-2`.
- **1** — Trace result differs from interpreter: [5,{"functionName":"anonymous"}]. Examples: `3.5.1-4`.
- **2** — Trace result differs from interpreter: [10000,{"functionName":"anonymous"}]. Examples: `3.5.1-8`, `3.5.1-9`.
- **1** — Trace result differs from interpreter: [10001,{"functionName":"anonymous"}]. Examples: `3.5.1-11`.
- **1** — Trace result differs from interpreter: [10007,{"functionName":"anonymous"}]. Examples: `3.5.1-13`.
- **1** — Trace result differs from interpreter: [10009,{"functionName":"anonymous"}]. Examples: `3.5.1-14`.
- **1** — Trace result differs from interpreter: [[1,[1,null]],{"functionName":"anonymous"}]. Examples: `3.5.3-13`.
- **1** — eval is outside synchronous tracing (line 3).. Examples: `4.1.5-2`.
- **1** — Source limit: 20,000 characters.. Examples: `5.3.2-5`.

- Actual book page in chrome: passed; 5 visible trace buttons for 1.1.1-9 through 1.1.1-13, with recording from the first button.

- Actual book page in firefox: passed; 5 visible trace buttons for 1.1.1-9 through 1.1.1-13, with recording from the first button.

- Actual book page in safari: passed; 5 visible trace buttons for 1.1.1-9 through 1.1.1-13, with recording from the first button.

The 1,000-event and 20,000-character limits deliberately bound trace size; affected examples remain executable in the interpreter. Random/timing-dependent programs and literal-only queries are omitted deliberately. Comparisons involving functions inside arrays are inconclusive because the independent JSON result replaces functions with null; they are not established recorder defects. Missing query results and eval support remain unverified.

Reproduce with `pnpm probe:tracer`, then `SICPJS_BROWSER=chrome pnpm verify:tracer` (also firefox and safari), and `pnpm sync:tracer`.

## Global figure previews

The shared tp-global-listof resolver now accepts root-relative repositories such as /docs and /books/sicp-js/docs without duplicating the docs segment. Figure captions carry the source-page link and appear once; authored caption links remain intact.

| Browser | Direct and mounted book | Figures | Loaded images |
| --- | ---: | ---: | ---: |
| chrome | 2 / 2 | 110 | 98 |
| firefox | 2 / 2 | 110 | 98 |
| safari | 2 / 2 | 110 | 98 |

The checks open all section panels, wait for image loading, reject broken images and duplicated captions, and verify the Figure 1.1 origin link.

## Mathematical rendering

Pseudo-code delimiters now distinguish an escaped dollar (\$) from a closing math delimiter. The generator splits the raw source before HTML escaping, so comparison and logical operators are escaped only once. This fixes exercise 4.57 and the same notation throughout the book.

Earlier page checks only searched for MathJax error nodes, which tp-math replaces with a warning callout. The checks now detect those callouts too. A separate exhaustive check renders every distinct formula from all pages and question documents with TpMath.prepare, requires an SVG and rejects both callouts and MathJax error nodes.

| Browser | Formulas rendered without error |
| --- | ---: |
| chrome 158.0.8127.38 | 782 / 782 |
| firefox 153.0 | 782 / 782 |
| safari 26.6.2 | 782 / 782 |

Run `SICPJS_BROWSER=chrome pnpm verify:math` (or firefox/safari). Exercises and source programs are unchanged by this rendering correction.

## Examples retained as reading code

- **4** — RangeError: Maximum call stack size exceeded. Examples: `1.3.2-14`, `1.3.3-9`, `3.1.2-2`, `3.1.2-3`.
- **1** — ReferenceError: scale_list is not defined. Examples: `2.2.1-38`.
- **44** — No final expression to use as a query. Examples: `2.2.3-6`, `2.5.1-2`, `3.1.3-5`, `3.2.3-1`, `3.3.1-2`, `3.3.1-22`, `3.3.3-3`, `3.3.3-4`, `3.3.3-7`, `3.3.3-8`, ….
- **9** — SyntaxError: 'import' and 'export' may appear only with 'sourceType: module' (1:0). Examples: `2.2.4-1`, `2.2.4-2`, `2.2.4-3`, `2.2.4-4`, `2.2.4-5`, `2.2.4-6`, `2.2.4-8`, `2.2.4-9`, `2.2.4-10`.
- **5** — ReferenceError: make_term is not defined. Examples: `2.5.3-1`, `2.5.3-2`, `2.5.3-3`, `2.5.3-4`, `2.5.3-5`.
- **1** — Error: contradiction [77,[212,null]]. Examples: `3.3.5-5`.
- **5** — ReferenceError: concurrent_execute is not defined. Examples: `3.4.2-1`, `3.4.2-2`, `3.4.2-3`, `3.4.2-9`, `3.4.2-12`.
- **1** — ReferenceError: test_and_set is not defined. Examples: `3.4.2-11`.
- **119** — ReferenceError: parse is not defined. Examples: `4.1.1-1`, `4.1.1-3`, `4.1.1-4`, `4.1.1-5`, `4.1.1-6`, `4.1.1-7`, `4.1.1-8`, `4.1.1-9`, `4.1.1-10`, `4.1.2-1`, ….
- **1** — ReferenceError: literal_value is not defined. Examples: `4.1.2-8`.
- **9** — ReferenceError: prompt is not defined. Examples: `4.1.4-5`, `4.1.4-8`, `4.1.4-9`, `4.1.4-10`, `4.2.2-6`, `4.2.2-7`, `4.3.3-13`, `5.5.7-1`, `5.5.7-5`.
- **3** — Error: head expects a pair. Examples: `4.2.1-1`, `4.2.1-2`, `4.2.1-3`.
- **7** — ReferenceError: an_element_of is not defined. Examples: `4.3-1`, `4.3-2`, `4.3.1-6`, `4.3.1-7`, `4.3.1-8`, `4.3.1-9`, `4.3.1-10`.
- **4** — ReferenceError: amb is not defined. Examples: `4.3.1-1`, `4.3.1-3`, `4.3.1-5`, `4.3.2-1`.
- **11** — ReferenceError: require is not defined. Examples: `4.3.1-4`, `4.3.2-5`, `4.3.2-6`, `4.3.2-7`, `4.3.2-9`, `4.3.2-10`, `4.3.2-12`, `4.3.2-13`, `4.3.2-14`, `4.3.2-15`, ….
- **2** — ReferenceError: job is not defined. Examples: `4.4.4-41`, `4.4.4-48`.
- **1** — SyntaxError: Unexpected token (1:0). Examples: `4.4.4-47`.
- **1** — ReferenceError: make_machine is not defined. Examples: `5.2.3-1`.

Source Academy-specific parsing, nondeterministic evaluation, concurrency and graphics need additional adaptation. Intentional teaching errors and incomplete programs are not changed into apparently successful examples. The 100 ms native preflight limit is a classification guard; it is not a statement that a slower program is incorrect.

## Index and references

0 index occurrences are not mapped; 1 cross-references require editorial resolution; 0 citations are unresolved.

- compiler for JavaScript → code generators: compile_....

## Reproducibility

Run `pnpm --filter @tp/book-sicp-js adapt`, `test` and `build`. Run `node scripts/verify-browser.mjs` with `BROWSER=chrome`, `firefox` or `safari` from the book directory (Safari WebDriver on port 4445). Reports are kept under reports/ and published here by TP Books Home.
