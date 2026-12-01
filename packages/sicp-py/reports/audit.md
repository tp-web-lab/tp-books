# SICPy — adaptation and verification

This report describes the current generated files, not merely successful builds. Results with an obsolete source or test hash count as **unverified**.

## Source and scope

Source Academy’s Python edition of *Structure and Interpretation of Computer Programs*, adapted by Martin Henz from Abelson, Sussman and Sussman. Snapshot: [fb2c363abda45e26e174e6a22c771efde20962f0](https://github.com/source-academy/sicp/tree/fb2c363abda45e26e174e6a22c771efde20962f0). The original XML, generator, generated upstream exports and notices remain unchanged under `source/`.

The publication contains **72 chapter/section pages**, **225 exercises**, **412 interactive examples**, and **160 programming questions with unittest feedback**. The other 65 exercises retain their reading/reasoning form. The upstream generator excludes unfinished section 3.2.6; chapters 4–5 are outside this edition’s current scope. References and original illustrations are retained.

## Adaptation method

- Structured upstream exports determine the text and section order. Paragraph anchors, cross-page references, figures and notes are preserved; executable results are never reused as source code.
- Each executable snippet has a standalone `.py` source, dependencies and an explicit query in `tp-python mode="simple"`.
- Each programming question has an external Markdown definition, a self-contained proposed solution, an explicit demonstration entry point `run_exercise()` and a local `.test.py` Feedback file. The starter exposes the demonstration contract; students supply the requested functions. Names ending in `.py` are quoted as inline code so Markdown does not turn them into web-domain links.
- 67 corrected or newly written solutions are labelled **TP proposed solution**; 93 executable upstream solutions retain **SICPy proposed solution**. The reference solutions are not loaded by the grader.
- Every displayed program contains its own required Python definitions. There is no wildcard import, runtime installer, bootstrap, or implicit SICP package. The generator selects only the required prerequisites from the preserved Apache-2.0 source; elementary pair accessors are written directly. Standard Python modules remain explicit imports when needed. The wheel is retained as source provenance only.
- HTML, CSS and interactive controls come from TP Components; technical adaptation information belongs here, not in the reading pages.

## Feedback scope

The initial unittest suite checks each demonstration’s returned value and printed output against a frozen CPython reference run, with tolerance for floating-point results. It also rejects an intentionally incorrect answer. The queens exercise also checks known counts for board sizes 0–5 and 8 (92 solutions for size 8). Timing measurements are excluded from exact output comparison.

These are **regression checks of demonstrations**, not exhaustive specification tests. They do not prove that an arbitrary implementation handles every input or has the required asymptotic complexity. Multi-case demonstrations cover intervals, transforms, arithmetic, circuits, streams and numerical integration; further independent property and boundary tests can strengthen this suite. Monte Carlo demonstrations use a fixed seed where necessary for repeatability.

[Reference observations](docs/sicp-py-test-oracles.json) · [Native execution details](docs/sicp-py-native.json)

## Execution results

| Verification | Passed/current total | Notes |
| --- | ---: | --- |
| CPython examples | 412/412 | 126 explicit book outputs; 3 intentional errors |
| CPython unittest | 160/160 | Correct solution accepted and wrong answer rejected |
| chrome 158.0.8127.38 — examples | 412/412 | 0 unverified; 7.7 s cumulative |
| chrome 158.0.8127.38 — unittest | 160/160 | 0 unverified; 3.3 s cumulative |
| firefox 153.0 — examples | 412/412 | 0 unverified; 30.1 s cumulative |
| firefox 153.0 — unittest | 160/160 | 0 unverified; 10.3 s cumulative |
| safari 26.6.2 — examples | 412/412 | 0 unverified; 9.1 s cumulative |
| safari 26.6.2 — unittest | 160/160 | 0 unverified; 3.2 s cumulative |

Browser times include component startup and execution and are not directly comparable to native Python times. Bulk checks in Chrome, Firefox and Safari reuse one `tp-python` engine via its public `run()` method and create a fresh Python namespace/module for each program; this avoids recompiling WebAssembly hundreds of times. Separate UI checks exercise loading and submission through `tp-python-interpreter-question`. Safari means installed Safari through Apple’s WebDriver, not Playwright WebKit.

[chrome example details](docs/sicp-py-chrome-example.json) · [chrome exercise details](docs/sicp-py-chrome-exercise.json) · [firefox example details](docs/sicp-py-firefox-example.json) · [firefox exercise details](docs/sicp-py-firefox-exercise.json) · [safari example details](docs/sicp-py-safari-example.json) · [safari exercise details](docs/sicp-py-safari-exercise.json)

## Reading pages

The complete pages are checked for their section title, loaded images, unavailable-page messages and MathJax error elements. This is a rendering smoke test, not a pixel-by-pixel comparison with the original. External exercise images and solution inclusions retain their own source-file context.

| Browser | Pages passed | Checked pages |
| --- | ---: | ---: |
| chrome | 72 | 72/72 |
| firefox | 72 | 72/72 |
| safari | 72 | 72/72 |

[chrome page details](docs/sicp-py-chrome-reading.json) · [firefox page details](docs/sicp-py-firefox-reading.json) · [safari page details](docs/sicp-py-safari-reading.json)

The question interface is additionally checked with exercises 1.2 and 3.73 in all three browsers: wrong answer rejected, solution accepted, and the included solution file expanded in the visible Solution panel. [Chrome](docs/sicp-py-chrome-includes-ui.json) · [Firefox](docs/sicp-py-firefox-includes-ui.json) · [Safari](docs/sicp-py-safari-includes-ui.json).

The collection integration check opens SICPy from home, executes an example inside the mounted book, follows TP Books and returns to the previous chapter, then checks audit downloads. [Integration evidence](docs/sicp-py-collection.json).

## Consecutive duplicate examples

15 consecutive examples with the same Python definitions and query, and no intervening explanation, have been merged. The first demonstration retains the expected output; the removed example IDs remain as anchors at the retained demonstration. Repetitions separated by explanatory text, or with different definitions, queries or expected outputs, remain distinct.

| Former example | Retained example |
| --- | --- |
| 1.1.2-10 | 1.1.2-9 |
| 1.1.4-10 | 1.1.4-9 |
| 2.1.1-3 | 2.1.1-2 |
| 2.1.1-6 | 2.1.1-5 |
| 2.2.1-3 | 2.2.1-2 |
| 2.2.1-12 | 2.2.1-11 |
| 2.2.1-14 | 2.2.1-13 |
| 2.2.1-38 | 2.2.1-37 |
| 2.2.1-40 | 2.2.1-39 |
| 2.2.2-38 | 2.2.2-37 |
| 2.2.3-11 | 2.2.3-10 |
| 2.2.3-13 | 2.2.3-12 |
| 2.2.3-19 | 2.2.3-18 |
| 3.1.3-2 | 3.1.3-1 |
| 3.5.3-5 | 3.5.3-4 |

## Code and mathematical notation audit

The publication-wide check covers **241 Markdown files**, **860 fenced blocks**, **3860 inline code spans** and **747 Python files**, including raw-included solutions and feedback files. Current findings: **0 unresolved issues**. [Detailed inventory](docs/sicp-py-notation-audit.json).

Corrections cover function/lambda/assignment templates, indexed identifiers, calls split by mathematical argument tags, logical expressions, stream comments, ellipses, and exercise placeholders. Missing expressions remain missing: they use Python ellipses, with an instruction to complete them. Descriptive omissions become comments. Intentional pseudo-Python (the declarative square-root definition), incomplete schematic patterns and numerical data sequences use text fences rather than misleading Python highlighting. The numerical and mathematical explanations outside code retain their mathematical rendering; a mathematical cost following a function name is separated by a space.

All Python-labelled fences are parsed, including their locally included source. This checks syntax, not executability of unfinished exercise templates. Python string literals are protected as data. The generator and regression checks distinguish mathematical notation from literal strings; the original source snapshots remain unchanged. Run the package test command or the verify:notation script to repeat this check.

## Conditional-expression notation

In section 1.1.6, schematic Python forms use ordinary identifiers (consequent_expression, p_1, e_1) instead of raw LaTeX inside code blocks or mathematical subscripts attached to separate code spans. The nested conditional is shown as a valid three-clause Python form, with placeholder names explained. Logical forms and their equivalents occupy single code spans with normal spacing. The mathematical definitions of absolute value retain their mathematical rendering.

## Reading instructions

Section 1.1.1 now describes entering a query, pressing Return and reading its value directly. The former explanation requiring print, the instructions for clicking dark code blocks and the explicit-print description of the REPL have been replaced. The duplicate 486 demonstration is combined into one; its former anchor remains available. The input/output note describes the actual query and output areas.

## Direct expression evaluation

Terminal single-argument print wrappers are replaced by their expression in the query field. For example, the arithmetic query is evaluated directly and displays 19, without an additional None from print. Prints inside functions, setup code and output sequences remain intact, as do calls that explicitly use formatting arguments. Verification identities include the query as well as the source file.

## Explicit lesson prerequisites

The earlier uniform `from sicp import *` / Pyodide bootstrap was removed from examples, starter programs and solutions. A simple naming example now contains only `size = 2`. Linked-pair examples include readable `pair`, `head` or `tail` definitions as needed; later chapters include their required list and stream definitions. Exercise statements remain in their local Markdown files. No prerequisite is installed secretly in the interpreter.

The original unittest expected values were retained and rerun; they were not regenerated from the new implementations. Native checks use Python without the SICP package. The regression suite also rejects the former bootstrap in any published example, starter or solution.

## Corrected upstream programs

- **1.3.1-14**: Iterative summation avoids an unbounded Python call stack; same integration interval and step.
- **2.2.4-1**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-2**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-3**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-4**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-5**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-6**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-8**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-9**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-10**: Replace upstream JavaScript Rune imports with local Python SVG painter combinators; verify SVG output in the browser.
- **2.2.4-21**: Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.2.4-26**: Continue a painter assignment across its newline. Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.2.4-27**: Continue a painter assignment across its newline. Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.2.4-28**: Continue a painter assignment across its newline. Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.2.4-29**: Continue a painter assignment across its newline. Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.2.4-30**: Continue a painter assignment across its newline. Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.2.4-31**: Continue the painter lambda expression across the newline (missing continuation in upstream Python source).
- **2.5.3-1**: Expose the term constructor used by the demonstration outside the polynomial package.
- **2.5.3-2**: Expose the term constructor used by the demonstration outside the polynomial package.
- **2.5.3-3**: Expose the term constructor used by the demonstration outside the polynomial package.
- **2.5.3-4**: Expose the term constructor used by the demonstration outside the polynomial package.
- **2.5.3-5**: Expose the term constructor used by the demonstration outside the polynomial package.
- **3.1.2-2**: Iterative Monte Carlo trial loop, preserving all 10000 trials.
- **3.1.2-3**: Iterative Monte Carlo trial loop, preserving all 10000 trials. Iterative state-passing Monte Carlo loop, retaining the original generator.
- **3.4.2-11**: Forward serializer arguments and provide the missing single-threaded test_and_set primitive; this example does not start concurrent tasks.
- **3.5.3-20**: Iterative stream traversal; delayed stream construction is unchanged.
- **3.5.4-3**: Iterative stream traversal; delayed stream construction is unchanged.
- **3.5.4-4**: Iterative stream traversal; delayed stream construction is unchanged.
- **3.5.4-5**: Iterative stream traversal; delayed stream construction is unchanged.
- **3.5.5-6**: The last stream tail is a thunk, as required by stream_tail.

Additional solution corrections provide missing prerequisites, retain delayed tails as thunks, and replace deep recursive traversals with iterative traversal where needed. Eight-queens construction proceeds iteratively by column, retaining linked-list positions: Firefox exceeded its WebAssembly call stack with the original nested recursive construction. Weighted-stream merges in exercises 3.71–3.72 use a priority queue to avoid deep lazy-call chains; exercise 3.82 discards consumed Monte Carlo stream prefixes. Their reference outputs remain unchanged. Polynomial reference solutions use exact rational arithmetic for Euclidean division. Newly proposed graphics solutions return transformed segments so their geometry can be tested independently of display.

## Intentional errors

- **1.3.2-14** expects `RecursionError`: the book uses this failure to explain eager evaluation, nonconvergence or inconsistent constraints.
- **1.3.3-9** expects `RecursionError`: the book uses this failure to explain eager evaluation, nonconvergence or inconsistent constraints.
- **3.3.5-5** expects `contradiction`: the book uses this failure to explain eager evaluation, nonconvergence or inconsistent constraints.

## Remaining limits and unverified cases

- **3.4.2-1**: The browser runtime has no native Python threads; this concurrency example remains source code.
- **3.4.2-2**: The browser runtime has no native Python threads; this concurrency example remains source code.
- **3.4.2-3**: The browser runtime has no native Python threads; this concurrency example remains source code.
- **3.4.2-9**: The browser runtime has no native Python threads; this concurrency example remains source code.
- **3.4.2-12**: The browser runtime has no native Python threads; this concurrency example remains source code.

The five native-thread examples above remain readable source, not misleading sequential substitutes. Exercises 3.47 and 3.48 use explicitly identified cooperative/ordered-lock simulations; they do not validate operating-system thread scheduling. The SVG painter adapter reproduces the planar composition operations with a local heart drawing; it is not the upstream JavaScript Rune renderer. It is checked for successful SVG creation, not pixel identity with Source Academy.

No current-hash browser failures are recorded.

## Reading apparatus aligned with SICP

- **197 notes**: `tp-ref`/`tp-note`, explicit original page-local numbers, local `tp-listof` and global lists grouped into initially closed section accordions.
- **106 bibliography entries**: `tp-biblio` definitions, local lists on citing pages, one merged global bibliography with occurrence links. **49 citations** in the chapter pages are linked using XML citation labels and the reviewed author-date phrases; program strings and historical dates are not interpreted as citations. Question prompts receive their own definitions where required. The source calls the RSA publication “1977”, whereas its bibliography dates the published article 1978: the original citation wording is retained and linked to that bibliography entry.
- **79 illustrations**: local lists and global previews grouped by section. Uncaptioned diagrams receive an accessible “Illustration — filename” label rather than an invented book figure number. Duplicate/empty figure IDs are disambiguated while retaining the first original anchor. Paragraph anchors are separated from figure fences to preserve their block structure.
- **225 exercises**: local/global lists with original numbers and links, including the 65 reasoning exercises. Their labels are ordinary bold text with anchors, not headings: they do not enter the section numbering or the table of contents.
- **412 interactive examples**: local lists and a global appendix grouped into closed accordions with query, book link and source link. Python syntax highlighting appears in scrollable, interactive source tooltips.
- **160/160 programming exercises** have explicit local unittest Feedback files. The generator now rejects a missing feedback instead of silently publishing an ungraded programming question. These tests retain the demonstration-regression scope described above; they are not exhaustive graders.

**Index:** Python-edition index: 2022 hierarchical entries, 2291 anchored occurrences, grouped by letter. See the index audit for adaptations and exclusions.

The presentation checks inspect a citing page, the non-heading exercise labels in section 1.1.6, and all five appendices, their counts, closed accordion states, local note numbers and the highlighted source preview. They do not rerun every program; the separate execution tables above remain hash-validated against unchanged Python sources. All 160 native correct-answer/wrong-answer feedback pairs were rerun for this update.

| Browser | Presentation checks | Total time |
| --- | ---: | ---: |
| chrome 158.0.8127.38 | 7/7 | 2816 ms |
| firefox 153.0 | 7/7 | 2510 ms |
| safari 26.6.2 | 7/7 | 2401 ms |

[Generation details](sicp-py-presentation.json), [Chrome checks](sicp-py-chrome-presentation.json), [Firefox checks](sicp-py-firefox-presentation.json), [Safari checks](sicp-py-safari-presentation.json).

Reproduce with `node scripts/verify-presentation.mjs` and `SICPY_BROWSER=firefox|safari` (Safari uses the existing WebDriver service).

## Python index adaptation

The [Index](../sicp-py/#/index.md) uses local `tp-index` definitions, silent `tp-ref href="!…"` occurrence anchors and `tp-global-listof selector="tp-index" merge group-by="letter"`. It contains **2022 hierarchical entries**, **2291 occurrences** and **138 resolved see/see-also links**. Letter accordions (A–Z plus Symbols) are closed initially.

The preserved XML is traversed in Python-edition order: Scheme-only branches and non-web material are excluded. Paragraph counters are checked against all upstream JSON paragraphs. Each marker is placed at its source paragraph, exercise or note; markers outside a paragraph retain their section/preceding-paragraph location. External question occurrences lead to the exercise in the book. Print index ranges retain their start/end occurrences rather than page-number ranges. Historical references to Scheme remain only where the Python text actually discusses Scheme.

Python terminology replaces declaration-assignment and JavaScript aliases. Functions such as pair, head and tail are labelled **book helpers**, math_log and random_random as **standard-library aliases**, and actual built-ins such as print and str retain their native classification. The stale math_random entry points to random_random. Global and nonlocal keyword entries are added at the paragraphs that explain their scope. All programs, queries, solutions and feedback files remain unchanged.

### Restored cross-references

10 formerly excluded links now lead to published Python explanations. Six refer to existing passages. Four more are supported by short TP-authored additions, without adding a chapter:

- §1.1.2: semicolons separate simple statements on one line; they are not required line terminators.
- §1.2.1: break exits the innermost loop; continue skips the remaining iteration and then resumes the loop's own progression. The note warns against bypassing a necessary while-loop state update.
- §2.2.1: Python lists offer array-like indexing but are distinct from the book's linked-list abstraction. The note also distinguishes the standard-library array.array type.

These explanatory additions live in the reading-text generator; the upstream source snapshot is unchanged. Their anchors are explicit and do not change section or paragraph numbering. The symbolic-expression entry does not claim to describe a Python parser or its AST.

| Original entry → target | Published entry → target | Existing passages |
| --- | --- | --- |
| ; → semicolon | ; → semicolon (Python statement separator) | 1.1.2#python-semicolon |
| array → vector (data structure) | array → indexed sequences (Python list) | 2.2.1#python-indexed-sequences |
| break (keyword) → while loop | break (keyword) → break (Python loop control) | 1.2.1#python-break |
| compilation → compiler | compilation → Python compilation (bytecode and JIT) | 1#p8, 1#p9 |
| continue (keyword) → while loop | continue (keyword) → continue (Python loop control) | 1.2.1#python-continue |
| interpreter → evaluator | interpreter → evaluation of Python expressions | 1.1.3#p1 |
| looping constructs → while loop | looping constructs → while loop (Python) | 1.2.1#p9 |
| read-evaluate-print loop → driver loop | read-evaluate-print loop → interpreter cycle (read, evaluate, display) | 1.1.1#p8 |
| syntax › abstract → abstract syntax | syntax › symbolic expression representation → representation of symbolic expressions | 2.3.2#p6 |
| while (keyword) → while loop | while (keyword) → while loop (Python) | 1.2.1#p9 |

**Coverage and limits:** 0 source occurrences lack an anchor; all published cross-references resolve. This is an adapted source index, not an automatically exhaustive index of every word or Python API. 40 source cross-references are deliberately excluded:

- 38: target belongs to the later evaluator/compiler material, outside published chapters 1–3.
- 2: JavaScript-specific terminology; Python uses name binding and UnboundLocalError instead.

The remaining 40 excluded source cross-references are listed individually below:

| Source entry | Unpublished target | Reason |
| --- | --- | --- |
| amb evaluator | nondeterministic evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| backtracking | nondeterministic computing | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| compiler for Python › code generators | compile_... | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| compiler for Python | code generator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| compiler for Python | compile-time environment | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| compiler for Python | instruction sequence | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| compiler for Python | linkage descriptor | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| compiler for Python | target register | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| continuation › in nondeterministic evaluator | failure continuation | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| continuation › in nondeterministic evaluator | success continuation | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| controller for register machine | register-machine language | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| data abstraction | metacircular evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| environment › compile-time | compile-time environment | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| evaluators | metacircular evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| evaluators | analyzing evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| evaluators | lazy evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| evaluators | nondeterministic evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| evaluators | query interpreter | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| evaluators | explicit-control evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| frame (query interpreter) | pattern matching | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| frame (query interpreter) | unification | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| language | parsing natural language | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| logic programming | query interpreter | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| logic programming | query language | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| modified registers | instruction sequence | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| natural language parsing | parsing natural language | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| needed registers | instruction sequence | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| normal-order evaluator | lazy evaluator | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| parse | parsing Python | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| primitive query | simple query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query | compound query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query | simple query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query language › simple query | simple query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query language › compound query | compound query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query language › rule | rule | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query interpreter › simple query | simple query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query interpreter › compound query | compound query | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| query interpreter › rule | rule | target belongs to the later evaluator/compiler material, outside published chapters 1–3 |
| temporal dead zone (TDZ) | — | JavaScript-specific terminology; Python uses name binding and UnboundLocalError instead |
| TDZ (temporal dead zone) | — | JavaScript-specific terminology; Python uses name binding and UnboundLocalError instead |

The catalog records the excluded source branches, root-label adaptations and excluded cross-references. No dead links or placeholder destinations are published. These exclusions are editorial limits, not successful tests of chapters 4–5.

Browser checks inspect every page containing occurrences, verify all occurrence IDs and local definitions, compare every global occurrence URL with the catalog, check the hierarchy's cross-reference targets, follow a cross-letter link, and follow paragraph/exercise/note links back to visible content before returning to the index. For each restored cross-reference, the browser also clicks the cross-reference, follows every new occurrence link, verifies that its paragraph is visible, and returns to the index. They also reject leaked index markup in code blocks. Python execution itself is covered by the unchanged-source results above, not rerun by this index check.

| Browser | Passed page/index checks | Catalog | Time |
| --- | ---: | --- | ---: |
| chrome 158.0.8127.38 | 72/72 | current | 28386 ms |
| firefox 153.0 | 72/72 | current | 109308 ms |
| safari 26.6.2 | 72/72 | current | 123925 ms |

[Complete index catalog and exclusions](sicp-py-index-catalog.json), [Chrome](sicp-py-chrome-index.json), [Firefox](sicp-py-firefox-index.json), [Safari](sicp-py-safari-index.json).

Reproduce with `pnpm adapt`, `pnpm test`, `pnpm build`, then `SICPY_BROWSER=chrome|firefox|safari pnpm verify:index`.

## Reproduction

From `packages/sicp-py`: `pnpm adapt`, `pnpm test`, `pnpm build`. Run `scripts/verify-native.py` and `scripts/verify-tests.py` with `SICP_PYTHON` pointing to a standard Python 3 installation (no SICP package required). Browser commands are documented in the package README; results contain source/test hashes and elapsed times. `pnpm run audit` regenerates this report, which is published by TP Books home.

Text license: CC BY-SA 4.0. Adapted book programs: GPLv3. Bundled runtime: Apache-2.0. Original notices are preserved with the snapshot.

## Python execution traces

Tracing is offered for a curated selection of 96 examples: nested calls, factorial and Fibonacci processes, exponentiation, GCD, linked lists and trees, reduce, symbolic differentiation, queues, closures, memoization, account state, shared mutable pairs, anonymous functions and numerical differentiation. Long computations and other examples outside this selection are not claimed to have been trace-verified. The original source and query remain unchanged. Example 1.1.1-15 additionally records constant-expression evaluation: 8, 8, 16, 48, 3, 9 and 57, with matching source highlights and intermediate values. Its saved JSON retains these values; old recordings cannot recover unrecorded calculations. Additional expression snapshots count toward the 1,000-event recording limit.

This extension adds the 11 previously probed examples (1.2.1-1/2, 1.2.2-1/2, 1.2.4-3, 1.2.5-1, 2.2.2-4, 2.2.3-7, 2.3.2-17, 3.3.2-5 and 3.5.1-15), plus two anonymous-function cases (1.3.2-8 and 1.3.4-2) and numerical differentiation (1.3.4-7). The first five examples of section 1.1.7 are also enabled: sqrt_iter(3, 25), improve(3, 25), average(3, 6), is_good_enough(1.41, 2), and sqrt(5). Their button opening, recorded result, navigation and JSON replay were checked in Chrome, Firefox and Safari. The final example, 1.1.7-9 (square(sqrt(1000))), is enabled as well: all nine examples in section 1.1.7 now offer tracing. Its recorded value, 1000.000369924366, matches the book and the independent CPython execution exactly in all three browsers, including after JSON replay. The 1,000-event limit is unchanged: the earlier probes of count_change(100), constraint propagation and the 51st prime stream element remain outside the enabled selection.

The generator enables `tracer` only when the Chrome verification passed for the current source hash and query. The checks open a real `tp-python` interpreter in simple mode, open its 75% drawer, record through `tp-python-tracer`, exercise first/next/last navigation, reload the saved JSON without changing any snapshot, reject exception/limit events and compare recorded return values (or final globals), including referenced lists, with the book. An expression need not write to standard output: function return values are visible in the recorded call frame, and instrumented operations display their intermediate value below Source. For example 1.1.1-15, the browser checks verify all seven values and their source highlights, then revisit the saved expression in light and dark themes. Finite floating-point values now retain full precision. Numeric results are checked for exact equality with the independently executed CPython result. Anonymous-function results are read from the highlighted active frame, not matched by its display name. When the book gives no explicit expected value, the current source-hashed CPython result supplies the comparison. Recorder regression tests also cover tiny values, integral floats, negative zero, infinities and NaN (run `pnpm test:python-tracer` in tp-components). Old saved traces retain their original rounded values; replay cannot reconstruct missing digits. Tests do not cover arbitrary student edits.

| Browser | Version | Passed / candidates | Opened with visible button | Time |
| --- | --- | ---: | ---: | ---: |
| chrome | 158.0.8127.38 | 96 / 96 | 96 | 126.0 s |
| firefox | 153.0 | 96 / 96 | 96 | 513.6 s |
| safari | 26.6.2 | 96 / 96 | 96 | 134.6 s |

[chrome trace results](sicp-py-chrome-tracer.json), [firefox trace results](sicp-py-firefox-tracer.json), [safari trace results](sicp-py-safari-tracer.json). Reproduce with `SICPY_BROWSER=chrome|firefox|safari pnpm verify:tracer`, then `pnpm adapt`.

## Arithmetic expression traces

Twelve additional Python examples enable tracer: 1.1.1-9–14, 1.1.2-3–5, 1.1.2-8–9 and 1.1.3-1. Together with the previously enabled 1.1.1-15, these form a thirteen-example arithmetic selection. At this arithmetic-check stage, the Python tracer selection contained 60 examples; this focused rerun does not claim fresh checks of all other examples.

The selection illustrates operator precedence, parentheses, named numeric quantities and arithmetic procedure composition. Literal-only queries and long numerical algorithms are outside this focused check. Program text, query text, book results and existing anchors are unchanged.

| Example | Checked arithmetic values |
| --- | --- |
| [1.1.1-9](./sicp-py/#/1.1.1.md#example-1.1.1-9){target=_top} | 15 → 4 → 19 |
| [1.1.1-10](./sicp-py/#/1.1.1.md#example-1.1.1-10){target=_top} | 15 → 5 → 20 |
| [1.1.1-11](./sicp-py/#/1.1.1.md#example-1.1.1-11){target=_top} | 15 → 5 → 20 |
| [1.1.1-12](./sicp-py/#/1.1.1.md#example-1.1.1-12){target=_top} | 2.5 → 10 → -9 → -6 |
| [1.1.1-13](./sicp-py/#/1.1.1.md#example-1.1.1-13){target=_top} | 2.5 → 10 → -9 → -6 |
| [1.1.1-14](./sicp-py/#/1.1.1.md#example-1.1.1-14){target=_top} | 8 → 8 → 16 → 48 → 3 → 9 → 57 |
| [1.1.1-15](./sicp-py/#/1.1.1.md#example-1.1.1-15){target=_top} | 8 → 8 → 16 → 48 → 3 → 9 → 57 |
| [1.1.2-3](./sicp-py/#/1.1.2.md#example-1.1.2-3){target=_top} | 10 |
| [1.1.2-4](./sicp-py/#/1.1.2.md#example-1.1.2-4){target=_top} | 10 |
| [1.1.2-5](./sicp-py/#/1.1.2.md#example-1.1.2-5){target=_top} | 10 |
| [1.1.2-8](./sicp-py/#/1.1.2.md#example-1.1.2-8){target=_top} | 31.4159 → 314.159 |
| [1.1.2-9](./sicp-py/#/1.1.2.md#example-1.1.2-9){target=_top} | 6.28318 → 62.8318 |
| [1.1.3-1](./sicp-py/#/1.1.3.md#example-1.1.3-1){target=_top} | 24 → 26 → 15 → 390 |

### Current browser verification

Each check requires the tracer attribute in the generated reading page, loads its actual source file into the interpreter in simple mode and opens the visible trace button into a 75%-wide drawer. It verifies the expected final result, the recorded arithmetic values, source highlights (first, middle and last numeric expression for the short-example selection), Previous/Next navigation and JSON replay with Worker creation forbidden, in light and dark themes. Python final values also match the existing source-hashed independent CPython results. N-ary Scheme primitives are observed as one application, not rewritten into synthetic binary operations.

| Browser | Version | Published examples passed | Time | Checked at |
| --- | --- | ---: | ---: | --- |
| chrome | 158.0.8127.38 | 13 / 13 | 15.52 s | 2026-11-26T13:35:13.044Z |
| firefox | 153.0 | 13 / 13 | 55.33 s | 2026-11-26T13:35:13.051Z |
| safari | 26.6.2 | 13 / 13 | 16.57 s | 2026-11-26T13:35:13.048Z |

[chrome details](sicp-py-arithmetic-tracer-chrome.json), [firefox details](sicp-py-arithmetic-tracer-firefox.json), [safari details](sicp-py-arithmetic-tracer-safari.json). Reports retain source hashes, queries, observed values, timings and any failures. These measurements are observations, not performance guarantees. Older full-suite reports elsewhere in this audit retain their own scope and dates.

Reproduce from tp-books with `BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs`. The checked selection is maintained in `packages/sicp-py/scripts/arithmetic-tracers.json`. Python activation remains conditional on a matching successful report; regenerating the pages preserves those checks. Edited programs can still exceed recording limits or use unsupported features.

## Short examples and fixed-point traces

Thirty-six additional short examples now enable tracing, bringing the Python selection to 96. They cover conditionals, lexical environments, exponentiation, divisibility, anonymous functions, rationals, intervals, lists, Huffman decoding, closures and finite streams. Source programs, queries and expected book results are unchanged. Printed results are checked separately from a function returning None.

This selection extends tracing to short functional and data-structure examples. Literal-only queries and long numerical algorithms are outside this focused check. Program text, query text, book results and existing anchors are unchanged.

| Example | Original query |
| --- | --- |
| [1.1.5-1](./sicp-py/#/1.1.5.md#example-1.1.5-1){target=_top} | `f(5)` |
| [1.1.6-1](./sicp-py/#/1.1.6.md#example-1.1.6-1){target=_top} | `abs(-5)` |
| [1.1.6-2](./sicp-py/#/1.1.6.md#example-1.1.6-2){target=_top} | `abs(-5)` |
| [1.1.6-4](./sicp-py/#/1.1.6.md#example-1.1.6-4){target=_top} | `greater_or_equal(7, 4)` |
| [1.1.6-5](./sicp-py/#/1.1.6.md#example-1.1.6-5){target=_top} | `greater_or_equal(7, 4)` |
| [1.1.8-6](./sicp-py/#/1.1.8.md#example-1.1.8-6){target=_top} | `sqrt(5)` |
| [1.1.8-7](./sicp-py/#/1.1.8.md#example-1.1.8-7){target=_top} | `sqrt(5)` |
| [1.1.8-8](./sicp-py/#/1.1.8.md#example-1.1.8-8){target=_top} | `sqrt(5)` |
| [1.2.4-1](./sicp-py/#/1.2.4.md#example-1.2.4-1){target=_top} | `expt(3, 4)` |
| [1.2.4-2](./sicp-py/#/1.2.4.md#example-1.2.4-2){target=_top} | `expt(3, 4)` |
| [1.2.6-1](./sicp-py/#/1.2.6.md#example-1.2.6-1){target=_top} | `smallest_divisor(42)` |
| [1.2.6-2](./sicp-py/#/1.2.6.md#example-1.2.6-2){target=_top} | `is_prime(42)` |
| [1.2.6-3](./sicp-py/#/1.2.6.md#example-1.2.6-3){target=_top} | `expmod(4, 3, 5)` |
| [1.3.2-9](./sicp-py/#/1.3.2.md#example-1.3.2-9){target=_top} | `f(3, 4)` |
| [1.3.2-10](./sicp-py/#/1.3.2.md#example-1.3.2-10){target=_top} | `f_2(3, 4)` |
| [1.3.2-11](./sicp-py/#/1.3.2.md#example-1.3.2-11){target=_top} | `f_3(3, 4)` |
| [1.3.4-1](./sicp-py/#/1.3.4.md#example-1.3.4-1){target=_top} | `average_damp(square)(10)` |
| [1.3.4-5](./sicp-py/#/1.3.4.md#example-1.3.4-5){target=_top} | `deriv(cube)(5)` |
| [2.1.1-12](./sicp-py/#/2.1.1.md#example-2.1.1-12){target=_top} | `print_rat(add_rat(one_half, one_third))` |
| [2.1.1-13](./sicp-py/#/2.1.1.md#example-2.1.1-13){target=_top} | `print_rat(mul_rat(one_half, one_third))` |
| [2.1.1-14](./sicp-py/#/2.1.1.md#example-2.1.1-14){target=_top} | `print_rat(add_rat(one_third, one_third))` |
| [2.1.1-15](./sicp-py/#/2.1.1.md#example-2.1.1-15){target=_top} | `make_rat(4, 6)` |
| [2.1.1-16](./sicp-py/#/2.1.1.md#example-2.1.1-16){target=_top} | `print_rat(add_rat(one_third, one_third))` |
| [2.1.4-1](./sicp-py/#/2.1.4.md#example-2.1.4-1){target=_top} | `print_interval(add_interval(make_interval(1, 2), make_interval(3, 5)))` |
| [2.1.4-2](./sicp-py/#/2.1.4.md#example-2.1.4-2){target=_top} | `print_interval(mul_interval(make_interval(1, 2), make_interval(3, 5)))` |
| [2.1.4-3](./sicp-py/#/2.1.4.md#example-2.1.4-3){target=_top} | `print_interval(div_interval(make_interval(1, 2), make_interval(3, 5)))` |
| [2.2.3-4](./sicp-py/#/2.2.3.md#example-2.2.3-4){target=_top} | `filter(is_odd, llist(1, 2, 3, 4, 5))` |
| [2.2.3-8](./sicp-py/#/2.2.3.md#example-2.2.3-8){target=_top} | `reduce(times, 1, llist(1, 2, 3, 4, 5))` |
| [2.2.3-9](./sicp-py/#/2.2.3.md#example-2.2.3-9){target=_top} | `print_llist(reduce(pair, None, llist(1, 2, 3, 4, 5)))` |
| [2.3.4-4](./sicp-py/#/2.3.4.md#example-2.3.4-4){target=_top} | `decode(llist(0, 1, 1, 0), my_tree)` |
| [3.1.3-9](./sicp-py/#/3.1.3.md#example-3.1.3-9){target=_top} | `make_decrementer(25)(20)` |
| [3.1.3-10](./sicp-py/#/3.1.3.md#example-3.1.3-10){target=_top} | `(lambda amount: 25 - amount)(20)` |
| [3.1.3-12](./sicp-py/#/3.1.3.md#example-3.1.3-12){target=_top} | `make_simplified_withdraw(25)(20)` |
| [3.3.3-9](./sicp-py/#/3.3.3.md#example-3.3.3-9){target=_top} | `get('a', 'b')` |
| [3.5.1-16](./sicp-py/#/3.5.1.md#example-3.5.1-16){target=_top} | `stream_ref(my_stream_2, 1)` |
| [3.5.1-17](./sicp-py/#/3.5.1.md#example-3.5.1-17){target=_top} | `stream_ref(my_stream_3, 1)` |

### Current browser verification

Each check requires the tracer attribute in the generated reading page, loads its actual source file into the interpreter in simple mode and opens the visible trace button into a 75%-wide drawer. It verifies the expected final result, the recorded arithmetic values, source highlights (first, middle and last numeric expression for the short-example selection), Previous/Next navigation and JSON replay with Worker creation forbidden, in light and dark themes. Python final values also match the existing source-hashed independent CPython results. N-ary Scheme primitives are observed as one application, not rewritten into synthetic binary operations.

| Browser | Version | Published examples passed | Time | Checked at |
| --- | --- | ---: | ---: | --- |
| chrome | 158.0.8127.38 | 36 / 36 | 37.03 s | 2026-11-26T13:50:55.613Z |
| firefox | 153.0 | 36 / 36 | 195.50 s | 2026-11-26T13:51:23.478Z |
| safari | 26.6.2 | 36 / 36 | 45.44 s | 2026-11-26T13:51:28.740Z |

[chrome details](sicp-py-short-tracer-chrome.json), [firefox details](sicp-py-short-tracer-firefox.json), [safari details](sicp-py-short-tracer-safari.json). Reports retain source hashes, queries, observed values, timings and any failures. These measurements are observations, not performance guarantees. Older full-suite reports elsewhere in this audit retain their own scope and dates.

Reproduce from tp-books with `SELECTION=scripts/short-tracers.json REPORT_PREFIX=short-tracer BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs`. The checked selection is maintained in `packages/sicp-py/scripts/short-tracers.json`. Python activation remains conditional on a matching successful report; regenerating the pages preserves those checks. Edited programs can still exceed recording limits or use unsupported features.
