# Adaptation and execution audit

## Browser compatibility

[Firefox, Safari and Chromium: results and execution times for all examples and solutions](sicp-browser-compatibility.md). The report separates completed campaigns, unexpected failures and cases not yet executed.

## TP Books button and reading history

0/12 scenarios passed for the TP Books toolbar link followed by browser Back: Chromium, Firefox and native Safari, direct launch and embedded book, with and without an anchor. The checks compare the complete URL and the 1,400 px reading position. See [measured positions, corrections, scope and reproduction commands](sicp-browser-compatibility.md#tp-books-button-and-reading-history). The report also includes Safari’s native wheel-scroll and subsequent-layout checks after Back. These navigation results are separate from the program execution checks.

0/84 Back/Forward transitions passed in successive trips between SICP and TP Books, preserving the latest position on both sites. See [repeated Back and Forward results](sicp-browser-compatibility.md#repeated-back-and-forward-between-sicp-and-tp-books).

## Scope

The 33 source sections (headings # and ##) are preserved as individual pages. This edition currently identifies 201 adjacent input/result pairs and groups them into 119 interpreters. This count is **not** a claim that every code block in the book is executable or that automatic detection finds all examples. Ordinary definitions, derivation steps, syntax templates and unfinished exercise programs remain distinct from executable examples.

## Page navigation

Every book page has a tp-toc immediately below its title, with position="end" and expand-all. Reading pages end with local tp-listof lists for figures, interactive examples and exercises, only when corresponding objects are present. Lists retain the original figure/exercise numbers and the interactive edition’s example numbers, and link to their locations on the same page. Figures and examples inside external exercise prompts are included after those prompts load.

Browser verification: 33 reading pages, 95 figures, 119 examples and 357 exercises; list counts, nonempty labels and destination anchors checked on every page.

## Section numbering

The 130 numbered headings use sectionNumbering instead of numbers in their title text. Each numbered page declares start as an array (for example [2, 3]); deeper counters resume within that page. Original heading IDs are kept explicitly, and originally unnumbered headings and local-list headings remain unnumbered. section-headings.json records the original rendered numbers, text and IDs for verification. Original-text audits reconstruct the printed titles only for their comparisons. Browser verification in scripts/verify-section-numbering.mjs checks all 130 rendered titles and their TOC destinations across the 27 numbered pages; results are recorded in section-numbering-verification.json.

## Caption numbering

Figure captions are numbered by tp-markdown, rather than containing printed labels. Each generated document declares figureNumbering with its original chapter prefix and initial counter. A data-number override preserves a discontinuity when an exercise is loaded separately; figures containing programs remain in the figure sequence. Original IDs and textual references are unchanged. Text-only conformity checks reconstruct the original labels for comparison; browser verification checks the generated captions. The separate [Automatic numbering](sicp-numbering-demo.md) demonstration illustrates independent figure, table and code counters without changing the original book text.

## Notes

All 338 original note references use tp-ref and tp-note. Explicit note numbers retain the printed chapter-local numbering across the split pages. Each page containing notes provides a local tp-listof; [Notes](./sicp/#/notes.md){target=_top} collects them in tp-global-listof, grouped by section in initially closed accordions with links to their original pages. Note text remains unchanged; bibliography references inside notes are retained. Global bibliography citation links point to the visible local copy of a note rather than its hidden definition.

Browser verification: 25 pages, 338 notes, matching local and global numbers, a working tooltip on each page, initially closed section accordions, original-page links and browser Back. The bibliography verification separately checks all 123 citations, including those inside notes.

## List of figures

The [List of figures](./sicp/#/figures.md){target=_top} gathers all 95 original figure captions with their associated images, code or tables. Semantic figure and figcaption elements preserve the original content and numbering. The global list groups figures by section in initially closed accordions, shows image thumbnails and links back to stable figure anchors. Continued figures remain separate entries with distinct anchors.

Browser verification: 17 section groups, 95 captions, 85 loaded images, closed initial accordions, original-figure navigation and browser Back.

## List of exercises

The [List of exercises](./sicp/#/exercises.md){target=_top} lists all 357 original exercises by section in initially closed accordions. Each entry displays the original number and links to a stable anchor on the exercise label. Exercise instructions and programs remain unchanged; the list does not imply that every exercise has an interactive solution.

Browser verification: 22 section groups, 357 numbered links, all destination anchors checked, original-exercise navigation and browser Back.

## Interactive programming exercises

257 exercises are stored as individual Markdown definitions in exercises/: 160 interpreter questions and 97 playground questions. Each supplies Title, the original Prompt and a **TP proposed solution**, explicitly distinguished from the authors’ text. The 100 remaining reading, prediction, proof or non-Scheme exercises remain in the reading pages.

Browser check: 257 external definitions loaded successfully. Exercise 1.3 was edited and executed in tp-scheme; its query returned (13 5 8). Exercise 4.1 was edited and executed in its playground question; it returned ((1 2) (2 1)).

Playground projects separate reference.scm (the book evaluator, query engine or register-machine implementation) from exercise.scm (the learner’s work). Interpreter questions provide an editable starter and a separate query. Starters deliberately raise an explanatory error until completed. All 257 Solution fields include their exercise-X-Y.solution.scm file with mode=raw in a Scheme code fence rather than duplicating the program. Exercise 5.50 adds a TP execution-time notice to its prompt: compilation and execution can take several minutes. The notice is excluded from comparisons with the original book text. All 257 solutions supply a copyable Scheme program, a run-exercise query and an expected result, headed simply **TP proposed solution**.

| Verification | Passed | Failed | Not verified for the current source |
| --- | ---: | ---: | ---: |
| LIPS engine | 257 | 0 | 0 |
| Chromium: tp-scheme / tp-scheme-playground | 257 | 0 | 0 |

The browser check executes each program in its actual component: 160 interpreters and 97 playgrounds, including loading reference.scm through load-project. It compares the displayed result with the announced result. Source digests invalidate earlier results whenever code or queries change. Detailed records: solution-verification.json and solution-browser-verification.json. A passing demonstration is not an exhaustive proof for all possible inputs.


### Solution execution times

Fresh complete run: **257/257 solutions**, from 2026-11-23T09:52:25.522Z to 2026-11-23T10:09:45.335Z, in Chromium 151.0.7922.34. Passed: **257**; failed: **0**. Total elapsed time: **1039.847 s**.

This campaign executes the distributed .solution.scm files in isolated pages using the book’s compiled components: tp-scheme in simple mode or tp-scheme-playground with its reference.scm file. It verifies the loaded source and light DOM, waits for the complete playground execution queue (not merely the first printed output), and compares the final displayed output exactly with the announced demonstration result. It does not paste the solutions into every question wrapper; Solution-file inclusion is verified separately below. Existing worker-engine records are retained, not presented as a fresh engine-wide campaign.

Run time starts at the real component’s Run action. For a playground it includes preview creation, engine initialization and project loading through completion; for an interpreter it includes program loading when Run needs it. Cell-check time also includes component creation and source loading before Run. These observed durations are not benchmarks comparing the two component types. The compiled-metacircular exercise 5.50 retains its documented 15-minute verification budget; other solutions have a three-minute budget.

| Timed solutions | Sum of Run times | Median Run time | Longest Run time |
| ---: | ---: | ---: | ---: |
| 257 | 990.766 s | 0.456 s | 217.458 s |

Slowest solutions: 5.50 (217.458 s), 4.61 (46.770 s), 4.58 (39.625 s), 4.69 (24.305 s), 4.45 (22.867 s).

[Download expected and actual outputs, source digests and timings](docs/sicp-solution-browser-results.json).

| Exercise | Component | Result | Run (s) | Cell check (s) | Detail |
| --- | --- | --- | ---: | ---: | --- |
| [1.2](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-2){target=_top} | tp-scheme | passed | 0.292 | 0.500 | Matches the announced result |
| [1.3](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-3){target=_top} | tp-scheme | passed | 0.230 | 0.373 | Matches the announced result |
| [1.7](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-7){target=_top} | tp-scheme | passed | 0.250 | 0.385 | Matches the announced result |
| [1.8](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-8){target=_top} | tp-scheme | passed | 0.252 | 0.393 | Matches the announced result |
| [1.11](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-11){target=_top} | tp-scheme | passed | 0.277 | 0.425 | Matches the announced result |
| [1.12](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-12){target=_top} | tp-scheme | passed | 0.261 | 0.431 | Matches the announced result |
| [1.16](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-16){target=_top} | tp-scheme | passed | 0.248 | 0.396 | Matches the announced result |
| [1.17](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-17){target=_top} | tp-scheme | passed | 0.243 | 0.377 | Matches the announced result |
| [1.18](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-18){target=_top} | tp-scheme | passed | 0.255 | 0.395 | Matches the announced result |
| [1.19](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-19){target=_top} | tp-scheme | passed | 0.268 | 0.420 | Matches the announced result |
| [1.22](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-22){target=_top} | tp-scheme | passed | 0.334 | 0.480 | Matches the announced result |
| [1.23](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-23){target=_top} | tp-scheme | passed | 0.293 | 0.429 | Matches the announced result |
| [1.24](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-24){target=_top} | tp-scheme | passed | 0.876 | 1.003 | Matches the announced result |
| [1.27](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-27){target=_top} | tp-scheme | passed | 3.365 | 3.493 | Matches the announced result |
| [1.28](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-28){target=_top} | tp-scheme | passed | 0.348 | 0.486 | Matches the announced result |
| [1.29](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-29){target=_top} | tp-scheme | passed | 0.288 | 0.419 | Matches the announced result |
| [1.30](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-30){target=_top} | tp-scheme | passed | 0.240 | 0.374 | Matches the announced result |
| [1.31](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-31){target=_top} | tp-scheme | passed | 0.296 | 0.457 | Matches the announced result |
| [1.32](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-32){target=_top} | tp-scheme | passed | 0.253 | 0.395 | Matches the announced result |
| [1.33](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-33){target=_top} | tp-scheme | passed | 0.242 | 0.381 | Matches the announced result |
| [1.35](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-35){target=_top} | tp-scheme | passed | 0.269 | 0.411 | Matches the announced result |
| [1.36](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-36){target=_top} | tp-scheme | passed | 1.116 | 1.263 | Matches the announced result |
| [1.37](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-37){target=_top} | tp-scheme | passed | 0.259 | 0.407 | Matches the announced result |
| [1.38](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-38){target=_top} | tp-scheme | passed | 0.259 | 0.405 | Matches the announced result |
| [1.39](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-39){target=_top} | tp-scheme | passed | 0.266 | 0.401 | Matches the announced result |
| [1.40](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-40){target=_top} | tp-scheme | passed | 0.251 | 0.392 | Matches the announced result |
| [1.41](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-41){target=_top} | tp-scheme | passed | 0.237 | 0.383 | Matches the announced result |
| [1.42](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-42){target=_top} | tp-scheme | passed | 0.254 | 0.390 | Matches the announced result |
| [1.43](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-43){target=_top} | tp-scheme | passed | 0.248 | 0.391 | Matches the announced result |
| [1.44](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-44){target=_top} | tp-scheme | passed | 0.244 | 0.375 | Matches the announced result |
| [1.45](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-45){target=_top} | tp-scheme | passed | 0.369 | 0.503 | Matches the announced result |
| [1.46](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-46){target=_top} | tp-scheme | passed | 1.471 | 1.603 | Matches the announced result |
| [2.1](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-1){target=_top} | tp-scheme | passed | 0.250 | 0.383 | Matches the announced result |
| [2.2](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-2){target=_top} | tp-scheme | passed | 0.238 | 0.373 | Matches the announced result |
| [2.3](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-3){target=_top} | tp-scheme | passed | 0.245 | 0.382 | Matches the announced result |
| [2.4](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-4){target=_top} | tp-scheme | passed | 0.249 | 0.381 | Matches the announced result |
| [2.5](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-5){target=_top} | tp-scheme | passed | 0.237 | 0.368 | Matches the announced result |
| [2.6](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-6){target=_top} | tp-scheme | passed | 0.238 | 0.370 | Matches the announced result |
| [2.7](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-7){target=_top} | tp-scheme | passed | 0.258 | 0.392 | Matches the announced result |
| [2.8](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-8){target=_top} | tp-scheme | passed | 0.255 | 0.392 | Matches the announced result |
| [2.10](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-10){target=_top} | tp-scheme | passed | 0.239 | 0.382 | Matches the announced result |
| [2.11](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-11){target=_top} | tp-scheme | passed | 0.577 | 0.753 | Matches the announced result |
| [2.12](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-12){target=_top} | tp-scheme | passed | 0.253 | 0.399 | Matches the announced result |
| [2.14](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-14){target=_top} | tp-scheme | passed | 0.266 | 0.407 | Matches the announced result |
| [2.17](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-17){target=_top} | tp-scheme | passed | 0.236 | 0.370 | Matches the announced result |
| [2.18](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-18){target=_top} | tp-scheme | passed | 0.226 | 0.359 | Matches the announced result |
| [2.19](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-19){target=_top} | tp-scheme | passed | 0.375 | 0.515 | Matches the announced result |
| [2.20](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-20){target=_top} | tp-scheme | passed | 0.238 | 0.377 | Matches the announced result |
| [2.21](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-21){target=_top} | tp-scheme | passed | 0.243 | 0.379 | Matches the announced result |
| [2.23](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-23){target=_top} | tp-scheme | passed | 0.244 | 0.387 | Matches the announced result |
| [2.25](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-25){target=_top} | tp-scheme | passed | 0.233 | 0.368 | Matches the announced result |
| [2.27](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-27){target=_top} | tp-scheme | passed | 0.255 | 0.381 | Matches the announced result |
| [2.28](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-28){target=_top} | tp-scheme | passed | 0.251 | 0.386 | Matches the announced result |
| [2.29](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-29){target=_top} | tp-scheme | passed | 0.226 | 0.366 | Matches the announced result |
| [2.30](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-30){target=_top} | tp-scheme | passed | 0.244 | 0.382 | Matches the announced result |
| [2.31](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-31){target=_top} | tp-scheme | passed | 0.258 | 0.395 | Matches the announced result |
| [2.32](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-32){target=_top} | tp-scheme | passed | 0.226 | 0.379 | Matches the announced result |
| [2.33](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-33){target=_top} | tp-scheme | passed | 0.238 | 0.382 | Matches the announced result |
| [2.34](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-34){target=_top} | tp-scheme | passed | 0.256 | 0.388 | Matches the announced result |
| [2.35](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-35){target=_top} | tp-scheme | passed | 0.243 | 0.384 | Matches the announced result |
| [2.36](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-36){target=_top} | tp-scheme | passed | 0.258 | 0.391 | Matches the announced result |
| [2.37](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-37){target=_top} | tp-scheme | passed | 0.266 | 0.404 | Matches the announced result |
| [2.39](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-39){target=_top} | tp-scheme | passed | 0.232 | 0.371 | Matches the announced result |
| [2.40](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-40){target=_top} | tp-scheme | passed | 0.247 | 0.381 | Matches the announced result |
| [2.41](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-41){target=_top} | tp-scheme | passed | 0.276 | 0.409 | Matches the announced result |
| [2.42](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-42){target=_top} | tp-scheme | passed | 14.270 | 14.404 | Matches the announced result |
| [2.44](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-44){target=_top} | tp-scheme | passed | 0.306 | 0.453 | Matches the announced result |
| [2.45](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-45){target=_top} | tp-scheme | passed | 0.281 | 0.439 | Matches the announced result |
| [2.46](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-46){target=_top} | tp-scheme | passed | 0.244 | 0.377 | Matches the announced result |
| [2.47](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-47){target=_top} | tp-scheme | passed | 0.247 | 0.393 | Matches the announced result |
| [2.48](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-48){target=_top} | tp-scheme | passed | 0.244 | 0.385 | Matches the announced result |
| [2.49](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-49){target=_top} | tp-scheme | passed | 0.285 | 0.425 | Matches the announced result |
| [2.50](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-50){target=_top} | tp-scheme | passed | 0.534 | 0.684 | Matches the announced result |
| [2.51](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-51){target=_top} | tp-scheme | passed | 0.696 | 0.834 | Matches the announced result |
| [2.52](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-52){target=_top} | tp-scheme | passed | 0.471 | 0.610 | Matches the announced result |
| [2.54](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-54){target=_top} | tp-scheme | passed | 0.231 | 0.366 | Matches the announced result |
| [2.56](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-56){target=_top} | tp-scheme | passed | 0.317 | 0.454 | Matches the announced result |
| [2.57](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-57){target=_top} | tp-scheme | passed | 0.397 | 0.537 | Matches the announced result |
| [2.58](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-58){target=_top} | tp-scheme | passed | 0.473 | 0.606 | Matches the announced result |
| [2.59](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-59){target=_top} | tp-scheme | passed | 0.392 | 0.517 | Matches the announced result |
| [2.60](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-60){target=_top} | tp-scheme | passed | 0.309 | 0.439 | Matches the announced result |
| [2.61](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-61){target=_top} | tp-scheme | passed | 0.241 | 0.367 | Matches the announced result |
| [2.62](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-62){target=_top} | tp-scheme | passed | 0.243 | 0.378 | Matches the announced result |
| [2.65](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-65){target=_top} | tp-scheme | passed | 0.291 | 0.425 | Matches the announced result |
| [2.66](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-66){target=_top} | tp-scheme | passed | 0.222 | 0.351 | Matches the announced result |
| [2.68](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-68){target=_top} | tp-scheme | passed | 0.437 | 0.571 | Matches the announced result |
| [2.69](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-69){target=_top} | tp-scheme | passed | 0.446 | 0.592 | Matches the announced result |
| [2.73](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-73){target=_top} | tp-scheme | passed | 0.362 | 0.509 | Matches the announced result |
| [2.74](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-74){target=_top} | tp-scheme | passed | 0.234 | 0.364 | Matches the announced result |
| [2.75](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-75){target=_top} | tp-scheme | passed | 0.333 | 0.462 | Matches the announced result |
| [2.78](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-78){target=_top} | tp-scheme | passed | 0.232 | 0.363 | Matches the announced result |
| [2.79](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-79){target=_top} | tp-scheme | passed | 0.324 | 0.470 | Matches the announced result |
| [2.80](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-80){target=_top} | tp-scheme | passed | 0.499 | 0.639 | Matches the announced result |
| [2.81](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-81){target=_top} | tp-scheme | passed | 0.523 | 0.661 | Matches the announced result |
| [2.82](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-82){target=_top} | tp-scheme | passed | 1.177 | 1.341 | Matches the announced result |
| [2.83](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-83){target=_top} | tp-scheme | passed | 0.265 | 0.409 | Matches the announced result |
| [2.84](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-84){target=_top} | tp-scheme | passed | 0.310 | 0.452 | Matches the announced result |
| [2.85](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-85){target=_top} | tp-scheme | passed | 0.623 | 0.768 | Matches the announced result |
| [2.86](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-86){target=_top} | tp-scheme | passed | 0.423 | 0.616 | Matches the announced result |
| [2.87](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-87){target=_top} | tp-scheme | passed | 0.261 | 0.401 | Matches the announced result |
| [2.88](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-88){target=_top} | tp-scheme | passed | 0.534 | 0.671 | Matches the announced result |
| [2.89](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-89){target=_top} | tp-scheme | passed | 0.253 | 0.383 | Matches the announced result |
| [2.90](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-90){target=_top} | tp-scheme | passed | 0.540 | 0.677 | Matches the announced result |
| [2.91](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-91){target=_top} | tp-scheme | passed | 0.939 | 1.088 | Matches the announced result |
| [2.92](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-92){target=_top} | tp-scheme | passed | 0.569 | 0.707 | Matches the announced result |
| [2.93](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-93){target=_top} | tp-scheme | passed | 1.448 | 1.594 | Matches the announced result |
| [2.94](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-94){target=_top} | tp-scheme | passed | 2.483 | 2.704 | Matches the announced result |
| [2.95](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-95){target=_top} | tp-scheme | passed | 5.217 | 5.364 | Matches the announced result |
| [2.96](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-96){target=_top} | tp-scheme | passed | 5.673 | 5.812 | Matches the announced result |
| [2.97](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-97){target=_top} | tp-scheme | passed | 8.264 | 8.406 | Matches the announced result |
| [3.1](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-1){target=_top} | tp-scheme | passed | 0.253 | 0.384 | Matches the announced result |
| [3.2](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-2){target=_top} | tp-scheme | passed | 0.252 | 0.382 | Matches the announced result |
| [3.3](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-3){target=_top} | tp-scheme | passed | 0.241 | 0.373 | Matches the announced result |
| [3.4](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-4){target=_top} | tp-scheme | passed | 0.261 | 0.388 | Matches the announced result |
| [3.5](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-5){target=_top} | tp-scheme | passed | 10.096 | 10.228 | Matches the announced result |
| [3.6](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-6){target=_top} | tp-scheme | passed | 0.275 | 0.404 | Matches the announced result |
| [3.7](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-7){target=_top} | tp-scheme | passed | 0.258 | 0.390 | Matches the announced result |
| [3.8](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-8){target=_top} | tp-scheme | passed | 0.231 | 0.359 | Matches the announced result |
| [3.17](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-17){target=_top} | tp-scheme | passed | 0.245 | 0.376 | Matches the announced result |
| [3.18](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-18){target=_top} | tp-scheme | passed | 0.236 | 0.362 | Matches the announced result |
| [3.19](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-19){target=_top} | tp-scheme | passed | 0.230 | 0.354 | Matches the announced result |
| [3.21](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-21){target=_top} | tp-scheme | passed | 0.312 | 0.441 | Matches the announced result |
| [3.22](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-22){target=_top} | tp-scheme | passed | 0.305 | 0.434 | Matches the announced result |
| [3.23](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-23){target=_top} | tp-scheme | passed | 0.411 | 0.543 | Matches the announced result |
| [3.24](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-24){target=_top} | tp-scheme | passed | 0.261 | 0.389 | Matches the announced result |
| [3.25](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-25){target=_top} | tp-scheme | passed | 0.255 | 0.387 | Matches the announced result |
| [3.26](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-26){target=_top} | tp-scheme | passed | 0.267 | 0.397 | Matches the announced result |
| [3.28](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-28){target=_top} | tp-scheme | passed | 0.334 | 0.467 | Matches the announced result |
| [3.29](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-29){target=_top} | tp-scheme | passed | 0.442 | 0.579 | Matches the announced result |
| [3.30](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-30){target=_top} | tp-scheme | passed | 1.684 | 1.817 | Matches the announced result |
| [3.33](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-33){target=_top} | tp-scheme | passed | 0.497 | 0.632 | Matches the announced result |
| [3.35](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-35){target=_top} | tp-scheme | passed | 0.325 | 0.460 | Matches the announced result |
| [3.37](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-37){target=_top} | tp-scheme | passed | 0.642 | 0.776 | Matches the announced result |
| [3.47](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-47){target=_top} | tp-scheme | passed | 0.253 | 0.382 | Matches the announced result |
| [3.48](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-48){target=_top} | tp-scheme | passed | 0.326 | 0.457 | Matches the announced result |
| [3.50](./sicp/#/21-3-5-streams.md#sicp-exercise-3-50){target=_top} | tp-scheme | passed | 0.480 | 0.627 | Matches the announced result |
| [3.54](./sicp/#/21-3-5-streams.md#sicp-exercise-3-54){target=_top} | tp-scheme | passed | 0.448 | 0.581 | Matches the announced result |
| [3.55](./sicp/#/21-3-5-streams.md#sicp-exercise-3-55){target=_top} | tp-scheme | passed | 0.398 | 0.530 | Matches the announced result |
| [3.56](./sicp/#/21-3-5-streams.md#sicp-exercise-3-56){target=_top} | tp-scheme | passed | 0.806 | 0.958 | Matches the announced result |
| [3.59](./sicp/#/21-3-5-streams.md#sicp-exercise-3-59){target=_top} | tp-scheme | passed | 0.602 | 0.741 | Matches the announced result |
| [3.60](./sicp/#/21-3-5-streams.md#sicp-exercise-3-60){target=_top} | tp-scheme | passed | 2.302 | 2.458 | Matches the announced result |
| [3.61](./sicp/#/21-3-5-streams.md#sicp-exercise-3-61){target=_top} | tp-scheme | passed | 1.261 | 1.404 | Matches the announced result |
| [3.62](./sicp/#/21-3-5-streams.md#sicp-exercise-3-62){target=_top} | tp-scheme | passed | 2.173 | 2.308 | Matches the announced result |
| [3.64](./sicp/#/21-3-5-streams.md#sicp-exercise-3-64){target=_top} | tp-scheme | passed | 0.365 | 0.497 | Matches the announced result |
| [3.65](./sicp/#/21-3-5-streams.md#sicp-exercise-3-65){target=_top} | tp-scheme | passed | 1.069 | 1.202 | Matches the announced result |
| [3.67](./sicp/#/21-3-5-streams.md#sicp-exercise-3-67){target=_top} | tp-scheme | passed | 1.015 | 1.154 | Matches the announced result |
| [3.69](./sicp/#/21-3-5-streams.md#sicp-exercise-3-69){target=_top} | tp-scheme | passed | 2.165 | 2.301 | Matches the announced result |
| [3.70](./sicp/#/21-3-5-streams.md#sicp-exercise-3-70){target=_top} | tp-scheme | passed | 0.394 | 0.532 | Matches the announced result |
| [3.71](./sicp/#/21-3-5-streams.md#sicp-exercise-3-71){target=_top} | tp-scheme | passed | 2.796 | 2.961 | Matches the announced result |
| [3.72](./sicp/#/21-3-5-streams.md#sicp-exercise-3-72){target=_top} | tp-scheme | passed | 5.951 | 6.085 | Matches the announced result |
| [3.73](./sicp/#/21-3-5-streams.md#sicp-exercise-3-73){target=_top} | tp-scheme | passed | 0.468 | 0.603 | Matches the announced result |
| [3.74](./sicp/#/21-3-5-streams.md#sicp-exercise-3-74){target=_top} | tp-scheme | passed | 0.442 | 0.577 | Matches the announced result |
| [3.75](./sicp/#/21-3-5-streams.md#sicp-exercise-3-75){target=_top} | tp-scheme | passed | 0.324 | 0.458 | Matches the announced result |
| [3.76](./sicp/#/21-3-5-streams.md#sicp-exercise-3-76){target=_top} | tp-scheme | passed | 0.581 | 0.717 | Matches the announced result |
| [3.77](./sicp/#/21-3-5-streams.md#sicp-exercise-3-77){target=_top} | tp-scheme | passed | 0.366 | 0.502 | Matches the announced result |
| [3.78](./sicp/#/21-3-5-streams.md#sicp-exercise-3-78){target=_top} | tp-scheme | passed | 0.459 | 0.593 | Matches the announced result |
| [3.79](./sicp/#/21-3-5-streams.md#sicp-exercise-3-79){target=_top} | tp-scheme | passed | 0.397 | 0.532 | Matches the announced result |
| [3.80](./sicp/#/21-3-5-streams.md#sicp-exercise-3-80){target=_top} | tp-scheme | passed | 0.476 | 0.611 | Matches the announced result |
| [3.81](./sicp/#/21-3-5-streams.md#sicp-exercise-3-81){target=_top} | tp-scheme | passed | 0.301 | 0.436 | Matches the announced result |
| [3.82](./sicp/#/21-3-5-streams.md#sicp-exercise-3-82){target=_top} | tp-scheme | passed | 14.502 | 14.639 | Matches the announced result |
| [4.1](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-1){target=_top} | tp-scheme-playground | passed | 0.602 | 0.778 | Matches the announced result |
| [4.2](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-2){target=_top} | tp-scheme-playground | passed | 0.411 | 0.575 | Matches the announced result |
| [4.3](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-3){target=_top} | tp-scheme-playground | passed | 0.456 | 0.636 | Matches the announced result |
| [4.4](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-4){target=_top} | tp-scheme-playground | passed | 0.386 | 0.552 | Matches the announced result |
| [4.5](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-5){target=_top} | tp-scheme-playground | passed | 0.487 | 0.650 | Matches the announced result |
| [4.6](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-6){target=_top} | tp-scheme-playground | passed | 0.443 | 0.608 | Matches the announced result |
| [4.7](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-7){target=_top} | tp-scheme-playground | passed | 0.530 | 0.694 | Matches the announced result |
| [4.8](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-8){target=_top} | tp-scheme-playground | passed | 0.909 | 1.073 | Matches the announced result |
| [4.9](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-9){target=_top} | tp-scheme-playground | passed | 0.872 | 1.036 | Matches the announced result |
| [4.10](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-10){target=_top} | tp-scheme-playground | passed | 0.422 | 0.586 | Matches the announced result |
| [4.11](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-11){target=_top} | tp-scheme-playground | passed | 0.494 | 0.659 | Matches the announced result |
| [4.12](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-12){target=_top} | tp-scheme-playground | passed | 0.440 | 0.603 | Matches the announced result |
| [4.13](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-13){target=_top} | tp-scheme-playground | passed | 0.474 | 0.638 | Matches the announced result |
| [4.17](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-17){target=_top} | tp-scheme-playground | passed | 1.183 | 1.350 | Matches the announced result |
| [4.21](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-21){target=_top} | tp-scheme-playground | passed | 0.901 | 1.068 | Matches the announced result |
| [4.22](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-22){target=_top} | tp-scheme-playground | passed | 0.365 | 0.542 | Matches the announced result |
| [4.23](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-23){target=_top} | tp-scheme-playground | passed | 0.435 | 0.594 | Matches the announced result |
| [4.25](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-25){target=_top} | tp-scheme-playground | passed | 2.289 | 2.452 | Matches the announced result |
| [4.27](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-27){target=_top} | tp-scheme-playground | passed | 0.387 | 0.547 | Matches the announced result |
| [4.29](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-29){target=_top} | tp-scheme-playground | passed | 0.548 | 0.714 | Matches the announced result |
| [4.30](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-30){target=_top} | tp-scheme-playground | passed | 0.586 | 0.744 | Matches the announced result |
| [4.32](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-32){target=_top} | tp-scheme-playground | passed | 0.466 | 0.626 | Matches the announced result |
| [4.33](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-33){target=_top} | tp-scheme-playground | passed | 0.399 | 0.558 | Matches the announced result |
| [4.34](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-34){target=_top} | tp-scheme-playground | passed | 0.399 | 0.564 | Matches the announced result |
| [4.35](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-35){target=_top} | tp-scheme-playground | passed | 0.424 | 0.593 | Matches the announced result |
| [4.36](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-36){target=_top} | tp-scheme-playground | passed | 14.225 | 14.384 | Matches the announced result |
| [4.37](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-37){target=_top} | tp-scheme-playground | passed | 12.039 | 12.201 | Matches the announced result |
| [4.39](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-39){target=_top} | tp-scheme-playground | passed | 12.981 | 13.148 | Matches the announced result |
| [4.40](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-40){target=_top} | tp-scheme-playground | passed | 0.503 | 0.666 | Matches the announced result |
| [4.41](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-41){target=_top} | tp-scheme-playground | passed | 0.495 | 0.663 | Matches the announced result |
| [4.42](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-42){target=_top} | tp-scheme-playground | passed | 11.705 | 11.864 | Matches the announced result |
| [4.43](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-43){target=_top} | tp-scheme-playground | passed | 11.807 | 11.971 | Matches the announced result |
| [4.44](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-44){target=_top} | tp-scheme-playground | passed | 4.203 | 4.371 | Matches the announced result |
| [4.45](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-45){target=_top} | tp-scheme-playground | passed | 22.867 | 23.032 | Matches the announced result |
| [4.49](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-49){target=_top} | tp-scheme-playground | passed | 3.523 | 3.688 | Matches the announced result |
| [4.50](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-50){target=_top} | tp-scheme-playground | passed | 2.962 | 3.127 | Matches the announced result |
| [4.51](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-51){target=_top} | tp-scheme-playground | passed | 0.627 | 0.792 | Matches the announced result |
| [4.52](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-52){target=_top} | tp-scheme-playground | passed | 0.896 | 1.061 | Matches the announced result |
| [4.53](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-53){target=_top} | tp-scheme-playground | passed | 0.532 | 0.728 | Matches the announced result |
| [4.55](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-55){target=_top} | tp-scheme-playground | passed | 0.694 | 0.861 | Matches the announced result |
| [4.56](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-56){target=_top} | tp-scheme-playground | passed | 4.364 | 4.535 | Matches the announced result |
| [4.57](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-57){target=_top} | tp-scheme-playground | passed | 18.610 | 18.779 | Matches the announced result |
| [4.58](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-58){target=_top} | tp-scheme-playground | passed | 39.625 | 39.813 | Matches the announced result |
| [4.59](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-59){target=_top} | tp-scheme-playground | passed | 18.584 | 18.749 | Matches the announced result |
| [4.60](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-60){target=_top} | tp-scheme-playground | passed | 6.010 | 6.174 | Matches the announced result |
| [4.61](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-61){target=_top} | tp-scheme-playground | passed | 46.770 | 46.948 | Matches the announced result |
| [4.63](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-63){target=_top} | tp-scheme-playground | passed | 5.796 | 5.964 | Matches the announced result |
| [4.64](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-64){target=_top} | tp-scheme-playground | passed | 8.206 | 8.378 | Matches the announced result |
| [4.67](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-67){target=_top} | tp-scheme-playground | passed | 3.467 | 3.631 | Matches the announced result |
| [4.68](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-68){target=_top} | tp-scheme-playground | passed | 2.971 | 3.135 | Matches the announced result |
| [4.69](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-69){target=_top} | tp-scheme-playground | passed | 24.305 | 24.469 | Matches the announced result |
| [4.70](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-70){target=_top} | tp-scheme-playground | passed | 21.154 | 21.316 | Matches the announced result |
| [4.75](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-75){target=_top} | tp-scheme-playground | passed | 3.468 | 3.635 | Matches the announced result |
| [4.76](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-76){target=_top} | tp-scheme-playground | passed | 3.412 | 3.577 | Matches the announced result |
| [4.77](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-77){target=_top} | tp-scheme-playground | passed | 5.535 | 5.696 | Matches the announced result |
| [4.78](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-78){target=_top} | tp-scheme-playground | passed | 4.431 | 4.596 | Matches the announced result |
| [4.79](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-79){target=_top} | tp-scheme-playground | passed | 16.122 | 16.284 | Matches the announced result |
| [4.80](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-80){target=_top} | tp-scheme-playground | passed | 8.349 | 8.512 | Matches the announced result |
| [5.2](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-2){target=_top} | tp-scheme-playground | passed | 6.082 | 6.250 | Matches the announced result |
| [5.3](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-3){target=_top} | tp-scheme-playground | passed | 6.487 | 6.653 | Matches the announced result |
| [5.4](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-4){target=_top} | tp-scheme-playground | passed | 7.288 | 7.454 | Matches the announced result |
| [5.6](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-6){target=_top} | tp-scheme-playground | passed | 17.779 | 17.946 | Matches the announced result |
| [5.7](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-7){target=_top} | tp-scheme-playground | passed | 7.256 | 7.428 | Matches the announced result |
| [5.8](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-8){target=_top} | tp-scheme-playground | passed | 5.491 | 5.658 | Matches the announced result |
| [5.9](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-9){target=_top} | tp-scheme-playground | passed | 5.544 | 5.711 | Matches the announced result |
| [5.10](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-10){target=_top} | tp-scheme-playground | passed | 5.649 | 5.817 | Matches the announced result |
| [5.11](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-11){target=_top} | tp-scheme-playground | passed | 5.667 | 5.835 | Matches the announced result |
| [5.12](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-12){target=_top} | tp-scheme-playground | passed | 5.637 | 5.903 | Matches the announced result |
| [5.13](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-13){target=_top} | tp-scheme-playground | passed | 5.516 | 5.687 | Matches the announced result |
| [5.14](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-14){target=_top} | tp-scheme-playground | passed | 7.018 | 7.185 | Matches the announced result |
| [5.15](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-15){target=_top} | tp-scheme-playground | passed | 5.922 | 6.087 | Matches the announced result |
| [5.16](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-16){target=_top} | tp-scheme-playground | passed | 5.599 | 5.762 | Matches the announced result |
| [5.17](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-17){target=_top} | tp-scheme-playground | passed | 5.606 | 5.770 | Matches the announced result |
| [5.18](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-18){target=_top} | tp-scheme-playground | passed | 5.556 | 5.719 | Matches the announced result |
| [5.19](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-19){target=_top} | tp-scheme-playground | passed | 5.635 | 5.799 | Matches the announced result |
| [5.21](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-21){target=_top} | tp-scheme-playground | passed | 8.444 | 8.607 | Matches the announced result |
| [5.22](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-22){target=_top} | tp-scheme-playground | passed | 6.250 | 6.446 | Matches the announced result |
| [5.23](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-23){target=_top} | tp-scheme-playground | passed | 8.843 | 9.007 | Matches the announced result |
| [5.24](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-24){target=_top} | tp-scheme-playground | passed | 9.585 | 9.773 | Matches the announced result |
| [5.25](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-25){target=_top} | tp-scheme-playground | passed | 9.681 | 9.847 | Matches the announced result |
| [5.28](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-28){target=_top} | tp-scheme-playground | passed | 11.719 | 11.884 | Matches the announced result |
| [5.30](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-30){target=_top} | tp-scheme-playground | passed | 8.552 | 8.738 | Matches the announced result |
| [5.32](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-32){target=_top} | tp-scheme-playground | passed | 8.292 | 8.458 | Matches the announced result |
| [5.36](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-36){target=_top} | tp-scheme-playground | passed | 6.915 | 7.075 | Matches the announced result |
| [5.37](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-37){target=_top} | tp-scheme-playground | passed | 6.613 | 6.777 | Matches the announced result |
| [5.38](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-38){target=_top} | tp-scheme-playground | passed | 5.812 | 5.976 | Matches the announced result |
| [5.39](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-39){target=_top} | tp-scheme-playground | passed | 5.474 | 5.640 | Matches the announced result |
| [5.40](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-40){target=_top} | tp-scheme-playground | passed | 6.797 | 6.969 | Matches the announced result |
| [5.41](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-41){target=_top} | tp-scheme-playground | passed | 5.515 | 5.676 | Matches the announced result |
| [5.42](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-42){target=_top} | tp-scheme-playground | passed | 7.047 | 7.209 | Matches the announced result |
| [5.43](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-43){target=_top} | tp-scheme-playground | passed | 11.253 | 11.418 | Matches the announced result |
| [5.44](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-44){target=_top} | tp-scheme-playground | passed | 6.943 | 7.125 | Matches the announced result |
| [5.47](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-47){target=_top} | tp-scheme-playground | passed | 12.848 | 13.013 | Matches the announced result |
| [5.48](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-48){target=_top} | tp-scheme-playground | passed | 6.471 | 6.633 | Matches the announced result |
| [5.49](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-49){target=_top} | tp-scheme-playground | passed | 6.807 | 6.973 | Matches the announced result |
| [5.50](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-50){target=_top} | tp-scheme-playground | passed | 217.458 | 217.626 | Matches the announced result |
| [5.52](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-52){target=_top} | tp-scheme-playground | passed | 7.743 | 7.910 | Matches the announced result |


All current demonstration queries pass in both verification layers.

Math rendering: 257 external exercise definitions checked in the built book, with 479 formulas rendered as MathJax SVG and no missing formulas or MathJax error nodes. External Prompt and Solution fields are typeset before the question copies them; this includes the fraction in Exercise 1.2. See exercise-math-verification.json and scripts/verify-exercise-math.mjs.

Built-book verification: 257 Solution blocks match their included Scheme files, including line breaks. This check uses the distributed components copied into the built book, not the component development server.

### Advanced implementation choices and limits

- Picture-language checks compare geometric segments; they do not validate a graphical canvas rendering. Concurrency exercises check state transitions and lock ordering, not actual parallel browser threads.
- Pair-identity checks in exercises 3.17 and 3.18 use LIPS interoperability with WeakSet to handle cyclic pairs without passing them through its structural inspection. Monte Carlo demonstrations use a repeatable seed and a numerical tolerance.
- Nondeterministic and relational searches retain their search-order limitations. Tests use finite searches. Delayed filters require their variables to become bound; they are not constructive negation. The scoped-query solution illustrates local variable cells and temporary hypotheses.
- The compiled metacircular evaluator uses numeric frame identifiers to avoid exposing cyclic objects to LIPS. Definitions are compiled and loaded separately; they share the same global environment. Its tests cover recursion and mutation, not every Scheme dialect feature.
- Exercise 5.52 runs a Scheme compiler in the playground. Executing its emitted C is verified separately with a C compiler. The generated evaluator returned (120 7) and passed an interactive read/evaluate/print session. Its C runtime uses double-precision numbers, process-lifetime allocation without garbage collection, and the native C stack without proper tail-call optimization. See solution-c-verification.json.
- Open-coded arithmetic assumes the compiler’s usual fixed global primitive bindings. The examples check lexical shadowing; arbitrary redefinitions of those global primitives are outside that optimization’s contract.

The original prompts are compared by digest after restoring the original image URL spelling. Relative image URLs are adjusted for the external definition; the Context field preserves the original page base for nested components. Global lists read only the Prompt, never the program or solution.

## External Scheme sources

The 119 interactive examples load their programs through the interpreter src attribute from individual .scm files in examples/. These files are generated from the same verified programs, including support definitions. Queries and expected printed results remain in the reading pages. Source extraction does not change execution or the original book text. The [List of examples](./sicp/#/examples.md){target=_top} groups all 119 interpreters by reading section in initially closed accordions, with a link to each interpreter and its Scheme source file.

## Book index

The [Index](./sicp/#/index.md){target=_top} uses tp-index definitions, silent tp-ref occurrences and tp-global-listof. It preserves the XML index's original terms, parent/child hierarchy and all see/see-also wording. The merged index is grouped by letter in initially closed tp-accordion panels, with a Symbols group. Cross-references display their original labels as links and open the destination letter. Structured see/see-also attributes use native Markdown quoting, keeping JSON quotation marks intact instead of displaying HTML entities. Source links are grouped by reading section and point to the authors' indexed locations, including footnotes and code listings; they are not a search for every repetition of a word.

The source inventory contains **3015 entries and subentries**, **3551 occurrences** and **186 cross-references**. All selected Scheme/PDF INDEX nodes are collected, including snippet, figure and epigraph metadata. Literal code is not modified: its index markers are placed next to the corresponding listing or interactive interpreter. Range endpoints are retained as two occurrence links, rather than PDF page ranges. Declaration italics and printed page numbers are not reproduced as web location labels.

The independent PDF check searches both columns of index pages 583–618. It finds 2568 of 2569 distinct labels after normalizing whitespace, punctuation and ligatures. This is a label-presence check, not a pixel-level comparison or proof of identical printed typography. The sole reviewed exception, **naming (with define)**, is intermixed with a broken font declaration in the PDF; the readable XML wording is retained. Original JavaScript terminology still present in the supplied Scheme PDF is preserved.

Browser verification: 3015 entries, 3551 occurrence links, 168 resolved cross-references and 27 letter/symbol panels. All occurrence markers and their local definitions were checked on 29 reading pages; source navigation, a footnote destination and browser Back were tested.

### Explicit cross-reference resolutions

The following targets use an unambiguous qualified name or the corresponding Scheme terminology. The displayed cross-reference wording remains unchanged.

| Source entry | Original cross-reference | Resolved target |
| --- | --- | --- |
| abstraction | higher-order functions | higher-order procedures |
| empty list | null | null (keyword) |
| differential equation | solve | solve differential equation |
| continuation > in nondeterministic evaluator | failure continuation | failure continuation (nondeterministic evaluator) |
| continuation > in nondeterministic evaluator | success continuation | success continuation (nondeterministic evaluator) |
| π | pi | π (pi) |
| compound function | function | function (Scheme) |
| equation, solving | solve | solve differential equation |
| evaluation > substitution model of | substitution model of function application | substitution model of procedure application |
| evaluators | explicit-control evaluator | explicit-control evaluator for Scheme |
| expression > algebraic | algebraic expressions | algebraic expression |
| Fibonacci numbers > infinite stream of | fibs | fibs (infinite stream) |
| function (Scheme) > higher-order | higher-order function | higher-order procedures |
| function application > substitution model of | substitution model of function application | substitution model of procedure application |
| infinite stream(s) > of integers | integers | integers (infinite stream) |
| infinite stream(s) > of Fibonacci numbers | fibs | fibs (infinite stream) |
| infinite stream(s) > of prime numbers | primes | primes (infinite stream) |
| prime number(s) > infinite stream of | primes | primes (infinite stream) |
| query language > rule | rule | rule (query language) |
| query interpreter > rule | rule | rule (query language) |
| solving equation | solve | solve differential equation |
| stream(s) > infinite | infinite streams | infinite stream(s) |
| string(s) > quotation marks for | quotation marks | quotation mark, single vs. double |

### Unresolved original cross-references

These 18 references name targets that cannot be identified unambiguously in the supplied Scheme index. Their original wording remains visible as plain text; no destination or occurrence is invented.

| Source entry | Relation | Original target |
| --- | --- | --- |
| name | see | constant |
| looping constructs | see also | while loop |
| break (keyword) | see also | while loop |
| compiler for JavaScript > code generators | see | compile_... |
| conjunction | see also | && (logical conjunction) |
| const (keyword) | see also | constant declaration |
| continue (keyword) | see also | while loop |
| disjunction | see also | \|\| (logical disjunction) |
| environment > program | see | program environment |
| generic types | see | polymorphic types |
| let (keyword) | see also | variable, declaration |
| logical conjunction | see also | && (logical conjunction) |
| logical disjunction | see also | \|\| (logical disjunction) |
| operator precedence | see | precedence |
| statement sequence | see | sequence of statements |
| temporal dead zone (TDZ) | see also | declaration, use of name before |
| TDZ (temporal dead zone) | see also | declaration, use of name before |
| while (keyword) | see also | while loop |

## Measured results

The worker table retains the existing source-signed verification records; it is separate from the fresh browser campaign reported below. Worker tests use LIPS 1.0.0-beta.23.1, the same version as tp-scheme. Each example runs in an isolated worker. The test records the actual output; the original expected result is never substituted for it.

| Matches (whitespace ignored) | Equivalent values / printing | Exercise answers | Intentional error | Different output | Unexpected error / timeout | Not verified after editing |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 108 | 7 | 3 | 1 | 0 | 0 | 0 |

Scheme whitespace and equivalent quote spellings are normalized. Numeric comparisons allow the book’s printed precision plus floating-point roundoff; all other tokens are preserved. A contradiction deliberately raised by the book is an expected error. Where the book prints a placeholder answer, the test checks an independently specified exercise result. These categories are not exact textual matches.

## Execution adaptations

Original prose, exercise instructions and printed results remain unchanged. Editable support code is supplied separately in each interpreter:

- Missing exercise procedures receive explicitly identified TP reference implementations; students may edit or replace them.
- Constructors and mutable state use the versions and preceding operations from the corresponding passage, rather than unrelated later definitions with the same name.
- Infinite streams display only the finite prefix printed in the book. The coin-count recurrence caches repeated subproblems for browser performance.
- Chapters 4 and 5 use the original metacircular, lazy, nondeterministic and query evaluators, register-machine simulator and compiler. Finite drivers replace blocking input loops and replay the state needed by transcript continuations.
- Closure environments and memoized thunks use message-passing storage in the embedded evaluators to avoid LIPS traversing cyclic value representations. Evaluation, lexical scoping and memoization remain explicit in Scheme.
- The 1,000-step lazy integral uses the equivalent explicit delay/force solver from section 3.5.4 to avoid the cost of a second interpretation layer. Its recurrence and result are computed, not substituted.
- Pure Scheme support programs can disable LIPS promise/cycle instrumentation after their cyclic environments have been hidden behind message-passing objects. This is a runtime adaptation, not portable Scheme syntax.
- The compiler's stack statistics come from the instrumented stack during execution; expected numbers are never injected into the output.

Only the 119 detected interactive cells are covered. Other listings and exercises are not claimed to be executable. Remaining failures, timeouts and browser checks are reported separately below.

## Verification in tp-scheme

The browser check opens the actual generated reading pages in Chromium and runs each light-DOM tp-scheme cell. It checks that the editor source and query equal the verified manifest, then compares the transcript after the query prompt. Program-loading output is retained separately in the recorded transcript. The pinned LIPS runtime is loaded by tp-scheme itself, not replaced by a test mock.

Current source verified in the browser: **119/119 cells**. Results: 107 matching, 8 equivalent, 3 exercise answers, 1 expected-error cases, 0 differences, 0 unexpected errors. Missing or stale: **0**.




### Browser execution times

The available timing records do not all belong to one complete current-source run.

Run time measures the awaited tp-scheme Run action, including program reloading when necessary. Cell-check time additionally includes readiness checks and transcript collection, but excludes page navigation. These are observed wall-clock durations on this machine, not speed guarantees. Examples execute sequentially through their real components; no worker-only results are substituted. Firefox and Safari were not checked in this run.

| Timed examples | Total Run time | Median Run time | Longest Run time |
| ---: | ---: | ---: | ---: |
| 119 | 185.618 s | 0.304 s | 16.388 s |

Slowest examples: [example-098](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-098){target=_top} (16.388 s), [example-099](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-099){target=_top} (16.272 s), [example-092](./sicp/#/21-3-5-streams.md#example-092){target=_top} (16.242 s), [example-110](./sicp/#/26-4-4-logic-programming.md#example-110){target=_top} (12.448 s), [example-012](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#example-012){target=_top} (9.024 s).

[Download actual results, book results, comparison criteria and timings](docs/sicp-scheme-browser-results.json).

| Example | Comparison result | Run (s) | Cell check (s) | Comparison detail |
| --- | --- | ---: | ---: | --- |
| [example-001](./sicp/#/07-1-1-the-elements-of-programming.md#example-001){target=_top} | passed | 0.403 | 5.972 | Matches the book after whitespace normalization |
| [example-002](./sicp/#/07-1-1-the-elements-of-programming.md#example-002){target=_top} | passed | 0.223 | 0.395 | Matches the book after whitespace normalization |
| [example-003](./sicp/#/07-1-1-the-elements-of-programming.md#example-003){target=_top} | passed | 0.209 | 0.364 | Matches the book after whitespace normalization |
| [example-004](./sicp/#/07-1-1-the-elements-of-programming.md#example-004){target=_top} | passed | 0.218 | 0.374 | Matches the book after whitespace normalization |
| [example-005](./sicp/#/07-1-1-the-elements-of-programming.md#example-005){target=_top} | passed | 0.210 | 0.366 | Matches the book after whitespace normalization |
| [example-006](./sicp/#/07-1-1-the-elements-of-programming.md#example-006){target=_top} | passed | 0.209 | 0.365 | Matches the book after whitespace normalization |
| [example-007](./sicp/#/07-1-1-the-elements-of-programming.md#example-007){target=_top} | passed | 0.223 | 0.378 | Matches the book after whitespace normalization |
| [example-008](./sicp/#/07-1-1-the-elements-of-programming.md#example-008){target=_top} | passed | 0.209 | 0.364 | Matches the book after whitespace normalization |
| [example-009](./sicp/#/07-1-1-the-elements-of-programming.md#example-009){target=_top} | passed | 0.208 | 0.364 | Matches the book after whitespace normalization |
| [example-010](./sicp/#/07-1-1-the-elements-of-programming.md#example-010){target=_top} | passed | 0.235 | 0.390 | Matches the book after whitespace normalization |
| [example-011](./sicp/#/07-1-1-the-elements-of-programming.md#example-011){target=_top} | passed | 0.231 | 0.389 | Matches the book after whitespace normalization |
| [example-012](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#example-012){target=_top} | passed | 9.024 | 11.828 | Matches the book after whitespace normalization |
| [example-013](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-013){target=_top} | passed | 0.239 | 5.283 | Matches the book after whitespace normalization |
| [example-014](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-014){target=_top} | passed | 0.297 | 0.514 | Matches the book after whitespace normalization |
| [example-015](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-015){target=_top} | passed | 0.201 | 0.461 | Matches the book after whitespace normalization |
| [example-016](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-016){target=_top} | equivalent | 0.646 | 0.934 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-017](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-017){target=_top} | passed | 0.196 | 0.418 | Matches the book after whitespace normalization |
| [example-018](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-018){target=_top} | passed | 0.308 | 0.464 | Matches the book after whitespace normalization |
| [example-019](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-019){target=_top} | equivalent | 0.699 | 1.245 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-020](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-020){target=_top} | passed | 1.065 | 1.221 | Matches the book after whitespace normalization |
| [example-021](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-021){target=_top} | passed | 0.207 | 0.363 | Matches the book after whitespace normalization |
| [example-022](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-022){target=_top} | passed | 0.212 | 0.369 | Matches the book after whitespace normalization |
| [example-023](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-023){target=_top} | passed | 0.189 | 0.383 | Matches the book after whitespace normalization |
| [example-024](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-024){target=_top} | passed | 0.199 | 0.354 | Matches the book after whitespace normalization |
| [example-025](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-025){target=_top} | passed | 0.323 | 1.283 | Matches the book after whitespace normalization |
| [example-026](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-026){target=_top} | passed | 0.152 | 0.406 | Matches the book after whitespace normalization |
| [example-027](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-027){target=_top} | passed | 0.160 | 0.314 | Matches the book after whitespace normalization |
| [example-028](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-028){target=_top} | passed | 0.167 | 0.322 | Matches the book after whitespace normalization |
| [example-029](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-029){target=_top} | passed | 0.177 | 0.332 | Matches the book after whitespace normalization |
| [example-030](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-030){target=_top} | passed | 7.358 | 19.819 | Matches the book after whitespace normalization |
| [example-031](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-031){target=_top} | passed | 0.418 | 2.882 | Matches the book after whitespace normalization |
| [example-032](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-032){target=_top} | passed | 0.311 | 0.569 | Matches the book after whitespace normalization |
| [example-033](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-033){target=_top} | passed | 0.471 | 0.859 | Matches the book after whitespace normalization |
| [example-034](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-034){target=_top} | passed | 0.263 | 0.837 | Matches the book after whitespace normalization |
| [example-035](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-035){target=_top} | passed | 0.262 | 0.424 | Matches the book after whitespace normalization |
| [example-036](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-036){target=_top} | passed | 0.418 | 0.576 | Matches the book after whitespace normalization |
| [example-037](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-037){target=_top} | passed | 0.309 | 0.466 | Matches the book after whitespace normalization |
| [example-038](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-038){target=_top} | passed | 0.287 | 0.445 | Matches the book after whitespace normalization |
| [example-039](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-039){target=_top} | passed | 0.312 | 0.470 | Matches the book after whitespace normalization |
| [example-040](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-040){target=_top} | passed | 0.264 | 0.443 | Matches the book after whitespace normalization |
| [example-041](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-041){target=_top} | passed | 0.305 | 0.463 | Matches the book after whitespace normalization |
| [example-042](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-042){target=_top} | passed | 0.316 | 0.473 | Matches the book after whitespace normalization |
| [example-043](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-043){target=_top} | passed | 0.337 | 0.498 | Matches the book after whitespace normalization |
| [example-044](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-044){target=_top} | passed | 0.312 | 0.473 | Matches the book after whitespace normalization |
| [example-045](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-045){target=_top} | passed | 0.277 | 0.434 | Matches the book after whitespace normalization |
| [example-046](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-046){target=_top} | passed | 0.288 | 0.445 | Matches the book after whitespace normalization |
| [example-047](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-047){target=_top} | passed | 0.290 | 0.448 | Matches the book after whitespace normalization |
| [example-048](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-048){target=_top} | passed | 0.291 | 0.449 | Matches the book after whitespace normalization |
| [example-049](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-049){target=_top} | passed | 0.325 | 0.483 | Matches the book after whitespace normalization |
| [example-050](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-050){target=_top} | passed | 0.287 | 0.444 | Matches the book after whitespace normalization |
| [example-051](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-051){target=_top} | passed | 0.293 | 0.451 | Matches the book after whitespace normalization |
| [example-052](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-052){target=_top} | passed | 0.447 | 0.605 | Matches the book after whitespace normalization |
| [example-053](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-053){target=_top} | passed | 0.279 | 0.439 | Matches the book after whitespace normalization |
| [example-054](./sicp/#/13-2-3-symbolic-data.md#example-054){target=_top} | passed | 0.532 | 2.298 | Matches the book after whitespace normalization |
| [example-055](./sicp/#/13-2-3-symbolic-data.md#example-055){target=_top} | passed | 0.161 | 0.445 | Matches the book after whitespace normalization |
| [example-056](./sicp/#/13-2-3-symbolic-data.md#example-056){target=_top} | passed | 0.180 | 0.335 | Matches the book after whitespace normalization |
| [example-057](./sicp/#/13-2-3-symbolic-data.md#example-057){target=_top} | passed | 0.197 | 0.351 | Matches the book after whitespace normalization |
| [example-058](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#example-058){target=_top} | passed | 0.169 | 0.326 | Matches the book after whitespace normalization |
| [example-059](./sicp/#/17-3-1-assignment-and-local-state.md#example-059){target=_top} | passed | 0.400 | 1.991 | Matches the book after whitespace normalization |
| [example-060](./sicp/#/17-3-1-assignment-and-local-state.md#example-060){target=_top} | passed | 0.163 | 0.361 | Matches the book after whitespace normalization |
| [example-061](./sicp/#/17-3-1-assignment-and-local-state.md#example-061){target=_top} | passed | 0.183 | 0.338 | Matches the book after whitespace normalization |
| [example-062](./sicp/#/17-3-1-assignment-and-local-state.md#example-062){target=_top} | passed | 0.184 | 0.338 | Matches the book after whitespace normalization |
| [example-063](./sicp/#/17-3-1-assignment-and-local-state.md#example-063){target=_top} | passed | 0.177 | 0.333 | Matches the book after whitespace normalization |
| [example-064](./sicp/#/17-3-1-assignment-and-local-state.md#example-064){target=_top} | passed | 0.185 | 0.340 | Matches the book after whitespace normalization |
| [example-065](./sicp/#/17-3-1-assignment-and-local-state.md#example-065){target=_top} | passed | 0.174 | 0.329 | Matches the book after whitespace normalization |
| [example-066](./sicp/#/17-3-1-assignment-and-local-state.md#example-066){target=_top} | passed | 0.178 | 0.332 | Matches the book after whitespace normalization |
| [example-067](./sicp/#/17-3-1-assignment-and-local-state.md#example-067){target=_top} | passed | 0.175 | 0.330 | Matches the book after whitespace normalization |
| [example-068](./sicp/#/18-3-2-the-environment-model-of-evaluation.md#example-068){target=_top} | passed | 0.142 | 0.489 | Matches the book after whitespace normalization |
| [example-069](./sicp/#/18-3-2-the-environment-model-of-evaluation.md#example-069){target=_top} | passed | 0.147 | 0.329 | Matches the book after whitespace normalization |
| [example-070](./sicp/#/18-3-2-the-environment-model-of-evaluation.md#example-070){target=_top} | passed | 0.153 | 0.306 | Matches the book after whitespace normalization |
| [example-071](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-071){target=_top} | exercise-result | 2.152 | 10.113 | Matches the independently specified exercise answer; the book prints a placeholder |
| [example-072](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-072){target=_top} | exercise-result | 0.217 | 0.847 | Matches the independently specified exercise answer; the book prints a placeholder |
| [example-073](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-073){target=_top} | passed | 0.219 | 0.417 | Matches the book after whitespace normalization |
| [example-074](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-074){target=_top} | passed | 0.222 | 0.377 | Matches the book after whitespace normalization |
| [example-075](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-075){target=_top} | passed | 0.233 | 0.389 | Matches the book after whitespace normalization |
| [example-076](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-076){target=_top} | passed | 0.270 | 0.426 | Matches the book after whitespace normalization |
| [example-077](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-077){target=_top} | passed | 0.245 | 0.402 | Matches the book after whitespace normalization |
| [example-078](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-078){target=_top} | passed | 0.313 | 0.469 | Matches the book after whitespace normalization |
| [example-079](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-079){target=_top} | passed | 0.333 | 0.490 | Matches the book after whitespace normalization |
| [example-080](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-080){target=_top} | passed | 0.264 | 0.421 | Matches the book after whitespace normalization |
| [example-081](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-081){target=_top} | passed | 0.285 | 0.441 | Matches the book after whitespace normalization |
| [example-082](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-082){target=_top} | expected-error | 0.304 | 0.461 | Error: Contradiction |
| [example-083](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-083){target=_top} | passed | 0.341 | 0.499 | Matches the book after whitespace normalization |
| [example-084](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-084){target=_top} | passed | 0.362 | 0.518 | Matches the book after whitespace normalization |
| [example-085](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#example-085){target=_top} | passed | 0.155 | 0.820 | Matches the book after whitespace normalization |
| [example-086](./sicp/#/21-3-5-streams.md#example-086){target=_top} | passed | 1.436 | 6.603 | Matches the book after whitespace normalization |
| [example-087](./sicp/#/21-3-5-streams.md#example-087){target=_top} | passed | 8.917 | 9.142 | Matches the book after whitespace normalization |
| [example-088](./sicp/#/21-3-5-streams.md#example-088){target=_top} | equivalent | 0.286 | 0.724 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-089](./sicp/#/21-3-5-streams.md#example-089){target=_top} | equivalent | 0.640 | 0.855 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-090](./sicp/#/21-3-5-streams.md#example-090){target=_top} | passed | 0.707 | 0.946 | Matches the book after whitespace normalization |
| [example-091](./sicp/#/21-3-5-streams.md#example-091){target=_top} | equivalent | 1.574 | 1.735 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-092](./sicp/#/21-3-5-streams.md#example-092){target=_top} | equivalent | 16.242 | 16.650 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-093](./sicp/#/23-4-1-the-metacircular-evaluator.md#example-093){target=_top} | passed | 0.329 | 3.143 | Matches the book after whitespace normalization |
| [example-094](./sicp/#/23-4-1-the-metacircular-evaluator.md#example-094){target=_top} | passed | 0.673 | 2.422 | Matches the book after whitespace normalization |
| [example-095](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-095){target=_top} | passed | 0.421 | 1.474 | Matches the book after whitespace normalization |
| [example-096](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-096){target=_top} | exercise-result | 0.428 | 0.583 | Matches the independently specified exercise answer; the book prints a placeholder |
| [example-097](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-097){target=_top} | passed | 0.834 | 0.988 | Matches the book after whitespace normalization |
| [example-098](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-098){target=_top} | passed | 16.388 | 16.575 | Matches the book after whitespace normalization |
| [example-099](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-099){target=_top} | equivalent | 16.272 | 16.426 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-100](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-100){target=_top} | passed | 2.943 | 5.818 | Matches the book after whitespace normalization |
| [example-101](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-101){target=_top} | passed | 2.277 | 2.504 | Matches the book after whitespace normalization |
| [example-102](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-102){target=_top} | passed | 3.499 | 3.672 | Matches the book after whitespace normalization |
| [example-103](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-103){target=_top} | passed | 6.401 | 6.561 | Matches the book after whitespace normalization |
| [example-104](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-104){target=_top} | passed | 4.101 | 4.258 | Matches the book after whitespace normalization |
| [example-105](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-105){target=_top} | passed | 1.747 | 1.904 | Matches the book after whitespace normalization |
| [example-106](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-106){target=_top} | passed | 1.292 | 1.448 | Matches the book after whitespace normalization |
| [example-107](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-107){target=_top} | passed | 1.843 | 2.044 | Matches the book after whitespace normalization |
| [example-108](./sicp/#/26-4-4-logic-programming.md#example-108){target=_top} | passed | 4.386 | 12.526 | Matches the book after whitespace normalization |
| [example-109](./sicp/#/26-4-4-logic-programming.md#example-109){target=_top} | passed | 2.449 | 2.940 | Matches the book after whitespace normalization |
| [example-110](./sicp/#/26-4-4-logic-programming.md#example-110){target=_top} | passed | 12.448 | 12.616 | Matches the book after whitespace normalization |
| [example-111](./sicp/#/29-5-2-a-register-machine-simulator.md#example-111){target=_top} | passed | 0.395 | 0.813 | Matches the book after whitespace normalization |
| [example-112](./sicp/#/31-5-4-the-explicit-control-evaluator.md#example-112){target=_top} | equivalent | 4.825 | 5.782 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-113](./sicp/#/32-5-5-compilation.md#example-113){target=_top} | passed | 0.234 | 1.751 | Matches the book after whitespace normalization |
| [example-114](./sicp/#/32-5-5-compilation.md#example-114){target=_top} | passed | 6.656 | 10.168 | Matches the book after whitespace normalization |
| [example-115](./sicp/#/32-5-5-compilation.md#example-115){target=_top} | passed | 4.957 | 5.004 | Matches the book after whitespace normalization |
| [example-116](./sicp/#/32-5-5-compilation.md#example-116){target=_top} | passed | 4.441 | 4.477 | Matches the book after whitespace normalization |
| [example-117](./sicp/#/32-5-5-compilation.md#example-117){target=_top} | passed | 5.026 | 5.057 | Matches the book after whitespace normalization |
| [example-118](./sicp/#/32-5-5-compilation.md#example-118){target=_top} | passed | 4.387 | 4.422 | Matches the book after whitespace normalization |
| [example-119](./sicp/#/32-5-5-compilation.md#example-119){target=_top} | passed | 4.990 | 5.039 | Matches the book after whitespace normalization |


## Bibliography and citations

The reading edition uses tp-ref with the original author-date wording, tp-biblio definitions and one tp-listof on each page containing citations. References uses one merged tp-global-listof, retaining uncited notices and combining identical local definitions. Its links lead back to every citation, grouped by page; local reference scopes remain independent.

There are **123 citation occurrences** and **117 distinct notices**. Citations explicitly tagged in the XML are converted structurally. Additional plain-text author-date citations are linked using a reviewed mapping; historical dates and Scheme source are not heuristically rewritten. The canonical text used for PDF comparison is unchanged.

Eight notices cited in the PDF are absent from its bibliography. The linked edition restores the exact notices below, preserving the citation wording and keeping every original bibliography entry. These are disclosed editorial additions, not changes to the supplied PDF.

| Notice | Provenance |
| --- | --- |
| Knuth 1997b | Exact notice from the original XML, omitted by its Scheme bibliography branch but cited in the supplied PDF. |
| Cormen 2022 | Exact notice from the original XML, omitted by its Scheme bibliography branch but cited in the supplied PDF. |
| Edwards 2019 | Exact notice from the original XML, omitted by its Scheme bibliography branch but cited in the supplied PDF. |
| Knuth 1997a | Exact notice from the original XML, omitted by its Scheme bibliography branch but cited in the supplied PDF. |
| Pitman 1983 | [Original SICP bibliography](https://sarabander.github.io/sicp/html/References.xhtml) |
| Teitelman 1974 | [Original SICP bibliography](https://sarabander.github.io/sicp/html/References.xhtml) |
| Steele 1982 | [Original SICP bibliography](https://sarabander.github.io/sicp/html/References.xhtml) |
| Steele 1990 | [Original SICP bibliography](https://sarabander.github.io/sicp/html/References.xhtml) |

Browser checks in scripts/verify-bibliography.mjs verify local labels, tooltip content, local lists, global merging, citation links and browser Back navigation. Results are recorded in bibliography-verification.json. Latest successful run: **21 citing pages, 123 citation links, one merged list of 117 notices**, with tooltips and browser Back checked.

## Text conformity

All 33 reading sections have been compared with the supplied PDF. See the [section-by-section text conformity audit](sicp-text-conformity.md) for the method, corrections, authorized exceptions and limits. Execution failures above remain independent of that check.

## Source recovery

The initially supplied Markdown is preserved unchanged for provenance, but is not used as the reading text: its exporter omitted Scheme-specific passages. The reading text is regenerated from the original XML at the revision recorded in source/upstream.json, selecting Scheme and PDF-only content. It includes 357 exercises, 338 notes and 95 figure captions. The 620-page original PDF is included, identified by SHA-256 in source/reference.json, and linked from every section. Its title pages and printed index remain available in that PDF.

Text recovery and interpreter compatibility are separate checks. Original prose and printed results are retained; added dependency programs are editorial additions documented here rather than by technical notices in the reading pages. The detailed text conformity report records comparisons against the PDF itself, not only the XML revision. Formula layout, page breaks and typography can differ in the web presentation. Global names can denote different procedures in different sections; adaptations select the appropriate version for each tested cell.

## Interactive examples

| Example | Context | Result | Detail |
| --- | --- | --- | --- |
| [example-001](./sicp/#/07-1-1-the-elements-of-programming.md#example-001){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-002](./sicp/#/07-1-1-the-elements-of-programming.md#example-002){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-003](./sicp/#/07-1-1-the-elements-of-programming.md#example-003){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-004](./sicp/#/07-1-1-the-elements-of-programming.md#example-004){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-005](./sicp/#/07-1-1-the-elements-of-programming.md#example-005){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-006](./sicp/#/07-1-1-the-elements-of-programming.md#example-006){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-007](./sicp/#/07-1-1-the-elements-of-programming.md#example-007){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-008](./sicp/#/07-1-1-the-elements-of-programming.md#example-008){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-009](./sicp/#/07-1-1-the-elements-of-programming.md#example-009){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-010](./sicp/#/07-1-1-the-elements-of-programming.md#example-010){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-011](./sicp/#/07-1-1-the-elements-of-programming.md#example-011){target=_top} | Exercise 1.6 | passed | Matches the supplied result |
| [example-012](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#example-012){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-013](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-013){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-014](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-014){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-015](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-015){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-016](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-016){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| [example-017](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-017){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-018](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-018){target=_top} | Exercise 1.34 | passed | Matches the supplied result |
| [example-019](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-019){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-020](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-020){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-021](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-021){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-022](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-022){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-023](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-023){target=_top} | Exercise 1.42 | passed | Matches the supplied result |
| [example-024](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-024){target=_top} | Exercise 1.43 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-025](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-025){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-026](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-026){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-027](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-027){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-028](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-028){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-029](./sicp/#/11-2-1-introduction-to-data-abstraction.md#example-029){target=_top} | Demonstration / transcript | passed | Use the reduced-fraction constructor introduced immediately before this example. |
| [example-030](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-030){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-031](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-031){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-032](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-032){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-033](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-033){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-034](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-034){target=_top} | Exercise 2.17 | passed | Matches the supplied result |
| [example-035](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-035){target=_top} | Exercise 2.18 | passed | Matches the supplied result |
| [example-036](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-036){target=_top} | Exercise 2.19 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-037](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-037){target=_top} | Exercise 2.20 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-038](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-038){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-039](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-039){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-040](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-040){target=_top} | Exercise 2.21 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-041](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-041){target=_top} | Exercise 2.23 | passed | Matches the supplied result |
| [example-042](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-042){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-043](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-043){target=_top} | Exercise 2.27 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-044](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-044){target=_top} | Exercise 2.28 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-045](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-045){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-046](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-046){target=_top} | Exercise 2.30 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-047](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-047){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-048](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-048){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-049](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-049){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-050](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-050){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-051](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-051){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-052](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-052){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-053](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#example-053){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-054](./sicp/#/13-2-3-symbolic-data.md#example-054){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-055](./sicp/#/13-2-3-symbolic-data.md#example-055){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-056](./sicp/#/13-2-3-symbolic-data.md#example-056){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-057](./sicp/#/13-2-3-symbolic-data.md#example-057){target=_top} | Demonstration / transcript | passed | Use the simplified constructors, not the earlier unsimplified versions. |
| [example-058](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#example-058){target=_top} | Exercise 2.73 | passed | Matches the supplied result |
| [example-059](./sicp/#/17-3-1-assignment-and-local-state.md#example-059){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-060](./sicp/#/17-3-1-assignment-and-local-state.md#example-060){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-061](./sicp/#/17-3-1-assignment-and-local-state.md#example-061){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-062](./sicp/#/17-3-1-assignment-and-local-state.md#example-062){target=_top} | Exercise 3.1 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-063](./sicp/#/17-3-1-assignment-and-local-state.md#example-063){target=_top} | Exercise 3.2 | passed | TP reference implementation of make-monitored; use the Scheme numeric square root, not the symbolic derivative example. |
| [example-064](./sicp/#/17-3-1-assignment-and-local-state.md#example-064){target=_top} | Exercise 3.3 | passed | TP reference implementation of the password-protected account exercise. |
| [example-065](./sicp/#/17-3-1-assignment-and-local-state.md#example-065){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-066](./sicp/#/17-3-1-assignment-and-local-state.md#example-066){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-067](./sicp/#/17-3-1-assignment-and-local-state.md#example-067){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-068](./sicp/#/18-3-2-the-environment-model-of-evaluation.md#example-068){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-069](./sicp/#/18-3-2-the-environment-model-of-evaluation.md#example-069){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-070](./sicp/#/18-3-2-the-environment-model-of-evaluation.md#example-070){target=_top} | Exercise 3.11 | passed | Matches the supplied result |
| [example-071](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-071){target=_top} | Exercise 3.12 | exercise-result | Matches the supplied result |
| [example-072](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-072){target=_top} | Exercise 3.12 | exercise-result | Matches the supplied result |
| [example-073](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-073){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-074](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-074){target=_top} | Exercise 3.20 | passed | Replay the mutation preceding this query in the book. |
| [example-075](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-075){target=_top} | Exercise 3.21 | passed | Matches the supplied result |
| [example-076](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-076){target=_top} | Demonstration / transcript | passed | Supply the or-gate exercise used by the book’s half-adder; preserve agenda and propagation times. |
| [example-077](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-077){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-078](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-078){target=_top} | Demonstration / transcript | passed | Keep the returned status on a separate line from probe output. |
| [example-079](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-079){target=_top} | Demonstration / transcript | passed | Keep the returned status on a separate line from probe output. |
| [example-080](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-080){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-081](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-081){target=_top} | Demonstration / transcript | passed | Keep the returned status on a separate line from probe output. |
| [example-082](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-082){target=_top} | Demonstration / transcript | expected-error | Contradiction — The book intentionally raises this contradiction. — This example intentionally demonstrates a contradiction; the error is the expected result. |
| [example-083](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-083){target=_top} | Demonstration / transcript | passed | Keep the returned status on a separate line from probe output. |
| [example-084](./sicp/#/19-3-3-modeling-with-mutable-data.md#example-084){target=_top} | Demonstration / transcript | passed | Keep the returned status on a separate line from probe output. |
| [example-085](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#example-085){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-086](./sicp/#/21-3-5-streams.md#example-086){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-087](./sicp/#/21-3-5-streams.md#example-087){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-088](./sicp/#/21-3-5-streams.md#example-088){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. — Variadic stream-map and partial-sums; print only the finite prefix shown in the book, not an infinite stream. |
| [example-089](./sicp/#/21-3-5-streams.md#example-089){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. — Initialize the pi stream after installing partial-sums. |
| [example-090](./sicp/#/21-3-5-streams.md#example-090){target=_top} | Demonstration / transcript | passed | Initialize the pi stream after installing partial-sums. |
| [example-091](./sicp/#/21-3-5-streams.md#example-091){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. — Initialize the pi stream after installing partial-sums. |
| [example-092](./sicp/#/21-3-5-streams.md#example-092){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. — Variadic stream-map and partial-sums; print only the finite prefix shown in the book, not an infinite stream. |
| [example-093](./sicp/#/23-4-1-the-metacircular-evaluator.md#example-093){target=_top} | Demonstration / transcript | passed | Run the original metacircular evaluator with a finite, editable input sequence instead of entering a blocking read loop. |
| [example-094](./sicp/#/23-4-1-the-metacircular-evaluator.md#example-094){target=_top} | Demonstration / transcript | passed | Run the original metacircular evaluator with a finite, editable input sequence instead of entering a blocking read loop. |
| [example-095](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-095){target=_top} | Demonstration / transcript | passed | Run the original lazy evaluator with a finite, editable input sequence instead of entering a blocking read loop. |
| [example-096](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-096){target=_top} | Exercise 4.30 | exercise-result | Run the original lazy evaluator with a finite, editable input sequence instead of entering a blocking read loop. |
| [example-097](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-097){target=_top} | Exercise 4.31 | passed | Run the original lazy evaluator with a finite, editable input sequence instead of entering a blocking read loop. |
| [example-098](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-098){target=_top} | Demonstration / transcript | passed | Run the original lazy evaluator with a finite, editable input sequence instead of entering a blocking read loop. |
| [example-099](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#example-099){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. — For this 1,000-step calculation, express lazy pairs with explicit delay/force using the equivalent integral and solve definitions from section 3.5.4. This avoids evaluating every numeric step twice; the recurrence, step size and computed result are unchanged. The preceding cell demonstrates the complete lazy evaluator. |
| [example-100](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-100){target=_top} | Demonstration / transcript | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-101](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-101){target=_top} | Demonstration / transcript | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-102](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-102){target=_top} | Demonstration / transcript | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-103](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-103){target=_top} | Demonstration / transcript | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-104](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-104){target=_top} | Demonstration / transcript | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-105](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-105){target=_top} | Demonstration / transcript | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-106](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-106){target=_top} | Exercise 4.52 | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-107](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#example-107){target=_top} | Exercise 4.53 | passed | Use the book’s nondeterministic evaluator with saved failure continuations; TP supplies the let, permanent-set! and if-fail exercise extensions. |
| [example-108](./sicp/#/26-4-4-logic-programming.md#example-108){target=_top} | Demonstration / transcript | passed | Execute the original stream-based query evaluator and append-to-form rules, with a finite driver. |
| [example-109](./sicp/#/26-4-4-logic-programming.md#example-109){target=_top} | Demonstration / transcript | passed | Execute the original stream-based query evaluator and append-to-form rules, with a finite driver. |
| [example-110](./sicp/#/26-4-4-logic-programming.md#example-110){target=_top} | Demonstration / transcript | passed | Execute the original stream-based query evaluator and append-to-form rules, with a finite driver. |
| [example-111](./sicp/#/29-5-2-a-register-machine-simulator.md#example-111){target=_top} | Demonstration / transcript | passed | Matches the supplied result |
| [example-112](./sicp/#/31-5-4-the-explicit-control-evaluator.md#example-112){target=_top} | Demonstration / transcript | equivalent | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. — Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |
| [example-113](./sicp/#/32-5-5-compilation.md#example-113){target=_top} | Exercise 5.41 | passed | Editable reference implementation supplied by TP for this exercise; not original book text. |
| [example-114](./sicp/#/32-5-5-compilation.md#example-114){target=_top} | Demonstration / transcript | passed | Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |
| [example-115](./sicp/#/32-5-5-compilation.md#example-115){target=_top} | Demonstration / transcript | passed | Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |
| [example-116](./sicp/#/32-5-5-compilation.md#example-116){target=_top} | Demonstration / transcript | passed | Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |
| [example-117](./sicp/#/32-5-5-compilation.md#example-117){target=_top} | Demonstration / transcript | passed | Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |
| [example-118](./sicp/#/32-5-5-compilation.md#example-118){target=_top} | Exercise 5.48 | passed | Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |
| [example-119](./sicp/#/32-5-5-compilation.md#example-119){target=_top} | Exercise 5.48 | passed | Assemble the book’s register machine and compiler; a finite driver replaces read-eval-print-loop. Stack statistics are measured by the original instrumented stack. |

## Reproduce

Run pnpm adapt, then node packages/sicp/scripts/verify.mjs. With pnpm dev:sicp running, run node packages/sicp/scripts/verify-browser.mjs (BOOK_URL defaults to http://127.0.0.1:4340/), then node packages/sicp/scripts/audit.mjs from the repository root. verification.json contains the complete actual and expected outputs. No browser execution is triggered when a page opens.

## Example 110: execution-time regression

Verified on 2026-11-23. The earlier timeout did not reproduce in isolation: the unchanged Scheme program returned all five book results in 17.95 seconds. The historical timeout's immediate cause is not established by that successful rerun.

The regression test previously imposed 100 seconds despite this example declaring a 120-second budget. Regression tests and verification now share the per-example timeout policy. The outer test allows an additional five seconds for worker cleanup, workers and timers are cleaned up even after test failure, and the complete suite runs at most two test files concurrently to avoid unbounded competing Scheme workers. The example 110 assertion requires the exact expected output. The Scheme source and query are unchanged.

| Check | Result | Time |
| --- | --- | --- |
| Worker execution | Five exact book results | 18.71 s |
| Real tp-scheme in the compiled book | Five exact book results; source and query match; light DOM | 15.49 s |
| Complete book test suite | 52/52 tests passed; 0 failures | 29.24 s |

The report is recorded in execution-regression-verification.json, alongside the refreshed worker and browser records for example-110. Timings are observations on this test run, not execution-speed guarantees. That targeted regression run retained the other example records. The Verification in tp-scheme section above separately reports the latest complete browser run and its timings.

## Optional Scheme execution traces

Checked 2026-11-26T16:38:12.700Z: all 119 source/query pairs were recorded independently using the same pinned LIPS recorder as tp-scheme-tracer. **87 examples enable tracer**: recording completes and the final output matches the book under the existing comparison rules (including printed rounding). The remaining 32 examples retain the ordinary interpreter without a trace button. Recorder successes awaiting browser activation are distinguished from actual recording failures in the table below. The five output differences have been corrected. No Scheme source, query or book result was changed to make a trace pass.

In simple mode the Trace execution icon is next to the query. It opens a 75%-wide drawer in a separate Worker. First/previous/next/last controls inspect the recorded execution; closing the drawer stops recording. Nothing is recorded until the icon is clicked.

Eligibility is recorded with a SHA-256 of the program and query. Regenerating the book preserves tracer only while that signature matches. Re-run scripts/verify-tracer.mjs before regenerating changed examples.

### Earlier browser checks (before the current budget update)

chrome 158.0.8127.38: 74 complete traces passed and 14 expected operation limits were verified (88/88 checks) on 2026-11-24T18:03:22.668Z. Checks cover source loading, a visible button in simple mode, current source plus query, a 75%-wide drawer, complete output compared with the book for enabled examples, the expected internal-operation diagnostic for the 14 excluded reader-table examples, first/last step navigation and closing the drawer. The 74 enabled cases use their actual book buttons and drawers. The 14 excluded reader-table cases use isolated tp-scheme-tracer components with their exact program and query; the book keeps them disabled. Total measured example-check time: 335.36 s. [Detailed results](docs/sicp-tracer-chrome.json).

firefox 153.0: 74 complete traces passed and 14 expected operation limits were verified (88/88 checks) on 2026-11-24T18:04:05.035Z. Checks cover source loading, a visible button in simple mode, current source plus query, a 75%-wide drawer, complete output compared with the book for enabled examples, the expected internal-operation diagnostic for the 14 excluded reader-table examples, first/last step navigation and closing the drawer. The 74 enabled cases use their actual book buttons and drawers. The 14 excluded reader-table cases use isolated tp-scheme-tracer components with their exact program and query; the book keeps them disabled. Total measured example-check time: 483.16 s. [Detailed results](docs/sicp-tracer-firefox.json).

Firefox verification initially exceeded the 45-second deadline when temporarily enabling excluded examples 097 and 098 inside book exercises. The [first-attempt report](docs/sicp-tracer-firefox-first-attempt.json) and [retry report](docs/sicp-tracer-firefox-retry-attempt.json) retain those failures. The revised check opens containing exercises before waiting for their editors and tests the 14 excluded sources directly in isolated tp-scheme-tracer components. This avoids temporarily changing the book's disabled-example markup. The cause of the temporary in-book activation timeouts is not established; these attempts are not counted as successful book traces. Final results combine retained successful book checks and resumed component checks, rather than one uninterrupted run.

These historical full-suite reports do not include Safari; the arithmetic selection below has separate current Chrome, Firefox and Safari coverage. Editing an enabled example can still introduce unsupported code or exceed recording limits. Exercises and their proposed solutions are not part of this 119-example trace audit.


### Expression-level stepping

The 119 examples were rechecked after adding expression positions and grouping unchanged consecutive states. All 87 previously complete traces still match their expected results. No consecutive duplicate visible states remain in those recordings. Their 57532 raw events become 57489 displayed steps (43 redundant transitions removed). Most formerly indistinguishable same-line steps remain useful: their different sub-expressions are now highlighted.

Source positions come from the pinned LIPS parser and lexer, including query offsets, multiline expressions and Unicode text. Call/return highlights point to the original call site. Synthetic expressions without original positions and older JSON files fall back to whole-line highlighting. Calls, locals, captured environments, mutation, output and error changes remain visible; event labels alone do not force a click. Reader-protection helpers are hidden from Globals, but reader references stored by the student's program remain visible.

The limits still count raw events and internal operations before grouping. This presentation change does not enable the remaining 32 excluded examples. Compact JSON retains source ranges and grouped_steps counts. Replaying older files also groups unchanged consecutive states without inventing missing source positions.

chrome 158.0.8127.38, 2026-11-24T18:31:33.042Z: **7/7 examples**, **626 rendered-state checks**, using the real SICP trace buttons. Next/Previous and first/last navigation, call/return states, exact highlighted text, output, reduced step counts and JSON replay were checked. Cases: example-003, example-005, example-008, example-013, example-069, example-074, example-081. [Detailed stepping results](docs/sicp-tracer-steps-chrome.json).

firefox 153.0, 2026-11-24T18:31:56.459Z: **7/7 examples**, **626 rendered-state checks**, using the real SICP trace buttons. Next/Previous and first/last navigation, call/return states, exact highlighted text, output, reduced step counts and JSON replay were checked. Cases: example-003, example-005, example-008, example-013, example-069, example-074, example-081. [Detailed stepping results](docs/sicp-tracer-steps-firefox.json).

These browser checks cover representative arithmetic, function calls, recursion, closure state, pair mutation and printed output. They do not constitute browser checks of every step of all 119 examples. Safari was not checked in that earlier stepping report; the current arithmetic selection has separate Safari results below.


### Excluded examples and remaining limits

The trace recorder deliberately excludes user macros, actual interactive input/eval and oversized sources, and bounds events and interpreter operations. A limited recording is not counted as a successful complete trace. Examples **008, 009, 070, 072 and 081** now pass and enable tracer. The recorder receives the program and query separately: returned setup values are not echoed, but explicit display/write/newline output remains visible. Query results are echoed normally. Saved JSON preserves source/query metadata, and replay does not start Scheme.

Examples **093–098 and 100–107** no longer reject the read primitive merely because it is stored in a procedure table. Actual calls remain rejected, including aliases, apply and callbacks. The earlier report stopped these examples at 100,000 internal operations. The current recorder uses 20,000,000 internal operations and 12,000 raw events; the refreshed per-example table below supersedes those earlier diagnoses. The diagnostic now distinguishes internal operations from the separate event-count limit.

All 119 examples were rechecked with the current recorder. A successful recorder probe alone does not activate a new book button; browser validation is also required.

| Example | Reason | Steps | Recording time (ms) |
| --- | --- | ---: | ---: |
| example-012 | Trace limit: 12,000 recorded events (before grouping). at line 43 and column 0 in tp-scheme-tracer.scm | 12001 | 4066 |
| example-015 | Recording passed; browser activation pending | 6524 | 3848 |
| example-016 | Trace limit: 12,000 recorded events (before grouping). at line 22 and column 0 in tp-scheme-tracer.scm | 12001 | 14299 |
| example-052 | Recording passed; browser activation pending | 2193 | 564 |
| example-086 | define-syntax is outside synchronous Scheme tracing (line 14). | 16 | 211 |
| example-087 | define-syntax is outside synchronous Scheme tracing (line 10). | 10 | 223 |
| example-088 | define-syntax is outside synchronous Scheme tracing (line 38). | 32 | 247 |
| example-089 | define-syntax is outside synchronous Scheme tracing (line 40). | 35 | 249 |
| example-090 | define-syntax is outside synchronous Scheme tracing (line 43). | 35 | 253 |
| example-091 | define-syntax is outside synchronous Scheme tracing (line 40). | 35 | 254 |
| example-092 | define-syntax is outside synchronous Scheme tracing (line 28). | 23 | 242 |
| example-098 | Trace limit: 12,000 recorded events (before grouping). at line 444 and column 0 in tp-scheme-tracer.scm | 11985 | 4771 |
| example-099 | define-syntax is outside synchronous Scheme tracing (line 5). | 2 | 240 |
| example-100 | Trace limit: 12,000 recorded events (before grouping). at line 519 and column 0 in tp-scheme-tracer.scm | 11998 | 4665 |
| example-101 | Trace limit: 12,000 recorded events (before grouping). at line 519 and column 0 in tp-scheme-tracer.scm | 11998 | 4669 |
| example-102 | Trace limit: 12,000 recorded events (before grouping). at line 519 and column 0 in tp-scheme-tracer.scm | 11998 | 6098 |
| example-103 | Trace limit: 12,000 recorded events (before grouping). at line 519 and column 0 in tp-scheme-tracer.scm | 11998 | 6344 |
| example-104 | Trace limit: 12,000 recorded events (before grouping). at line 519 and column 0 in tp-scheme-tracer.scm | 11998 | 3668 |
| example-105 | Trace limit: 12,000 recorded events (before grouping). at line 521 and column 0 in tp-scheme-tracer.scm | 11999 | 4497 |
| example-106 | Trace limit: 12,000 recorded events (before grouping). at line 520 and column 0 in tp-scheme-tracer.scm | 11999 | 4316 |
| example-107 | Trace limit: 12,000 recorded events (before grouping). at line 520 and column 0 in tp-scheme-tracer.scm | 11998 | 4350 |
| example-108 | define-syntax is outside synchronous Scheme tracing (line 9). | 11 | 307 |
| example-109 | define-syntax is outside synchronous Scheme tracing (line 9). | 11 | 315 |
| example-110 | define-syntax is outside synchronous Scheme tracing (line 9). | 11 | 307 |
| example-111 | Recording passed; browser activation pending | 4016 | 1588 |
| example-112 | Source limit: 20,000 characters. | 0 | 238 |
| example-114 | Source limit: 20,000 characters. | 0 | 219 |
| example-115 | Source limit: 20,000 characters. | 0 | 208 |
| example-116 | Source limit: 20,000 characters. | 0 | 204 |
| example-117 | Source limit: 20,000 characters. | 0 | 206 |
| example-118 | Source limit: 20,000 characters. | 0 | 208 |
| example-119 | Source limit: 20,000 characters. | 0 | 219 |

[All 119 recorder results, outputs, source signatures and timings](docs/sicp-tracer-results.json). The measured times are observations, not performance guarantees.

## Arithmetic expression traces

The nine selected Scheme examples already had their trace buttons. They are retained and rechecked with intermediate-value recording; no additional Scheme interpreter was enabled in this selection.

The selection illustrates operator precedence, parentheses, named numeric quantities and arithmetic procedure composition. Literal-only queries and long numerical algorithms are outside this focused check. Program text, query text, book results and existing anchors are unchanged.

| Example | Checked arithmetic values |
| --- | --- |
| [example-001](./sicp/#/07-1-1-the-elements-of-programming.md#example-001){target=_top} | `(+ 137 349)` → 486, `(- 1000 334)` → 666, `(* 5 99)` → 495, `(/ 10 5)` → 2, `(+ 2.7 10)` → 12.7 |
| [example-002](./sicp/#/07-1-1-the-elements-of-programming.md#example-002){target=_top} | `(+ 21 35 12 7)` → 75, `(* 25 4 12)` → 1200 |
| [example-003](./sicp/#/07-1-1-the-elements-of-programming.md#example-003){target=_top} | `(* 3 5)` → 15, `(- 10 6)` → 4, `(+ (* 3 5) (- 10 6))` → 19 |
| [example-004](./sicp/#/07-1-1-the-elements-of-programming.md#example-004){target=_top} | `(* 5 size)` → 10 |
| [example-005](./sicp/#/07-1-1-the-elements-of-programming.md#example-005){target=_top} | `(* radius radius)` → 100, `(* pi (* radius radius))` → 314.159 |
| [example-006](./sicp/#/07-1-1-the-elements-of-programming.md#example-006){target=_top} | `(* 2 pi radius)` → 62.8318 |
| [example-007](./sicp/#/07-1-1-the-elements-of-programming.md#example-007){target=_top} | `(+ 2 5)` → 7, `(* x x)` → 441, `(* x x)` → 49, `(* x x)` → 9, `(* x x)` → 81 |
| [example-008](./sicp/#/07-1-1-the-elements-of-programming.md#example-008){target=_top} | `(* x x)` → 9, `(* x x)` → 16, `(+ (square x) (square y))` → 25 |
| [example-009](./sicp/#/07-1-1-the-elements-of-programming.md#example-009){target=_top} | `(+ a 1)` → 6, `(* a 2)` → 10, `(+ (square x) (square y))` → 136 |

### Current browser verification

Each check requires the tracer attribute in the generated reading page, loads its actual source file into the interpreter in simple mode and opens the visible trace button into a 75%-wide drawer. It verifies the expected final result, the recorded arithmetic values, source highlights (first, middle and last numeric expression for the short-example selection), Previous/Next navigation and JSON replay with Worker creation forbidden, in light and dark themes. Python final values also match the existing source-hashed independent CPython results. N-ary Scheme primitives are observed as one application, not rewritten into synthetic binary operations.

| Browser | Version | Published examples passed | Time | Checked at |
| --- | --- | ---: | ---: | --- |
| chrome | 158.0.8127.38 | 9 / 9 | 3.96 s | 2026-11-26T13:35:13.044Z |
| firefox | 153.0 | 9 / 9 | 12.20 s | 2026-11-26T13:35:13.051Z |
| safari | 26.6.2 | 9 / 9 | 6.00 s | 2026-11-26T13:35:13.048Z |

[chrome details](sicp-arithmetic-tracer-chrome.json), [firefox details](sicp-arithmetic-tracer-firefox.json), [safari details](sicp-arithmetic-tracer-safari.json). Reports retain source hashes, queries, observed values, timings and any failures. These measurements are observations, not performance guarantees. Older full-suite reports elsewhere in this audit retain their own scope and dates.

Reproduce from tp-books with `BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs`. The checked selection is maintained in `packages/sicp-py/scripts/arithmetic-tracers.json`. Python activation remains conditional on a matching successful report; regenerating the pages preserves those checks. Edited programs can still exceed recording limits or use unsupported features.

## Short examples and fixed-point traces

Examples 019 and 020 now enable tracing of cosine and sine/cosine fixed points. Their results match the book. At this stage, the internal operation budget was 2,000,000 and the raw-event budget 2,000, with a 10-second Worker deadline. Later budget and storage changes are documented below. The complete 119-example recorder audit was refreshed: all 74 previously enabled examples still complete. Examples 010, 076 and 081 need the expanded event budget after intermediate-value instrumentation. At this stage, four further recorder successes (036, 082, 093, 095) were awaiting browser validation, with 76 enabled trace buttons. Their subsequent activation is documented below.

This selection extends tracing to short functional and data-structure examples. Literal-only queries and long numerical algorithms are outside this focused check. Program text, query text, book results and existing anchors are unchanged.

| Example | Original query |
| --- | --- |
| [example-019](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-019){target=_top} | `(fixed-point cos 1.0)` |
| [example-020](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#example-020){target=_top} | `(run-example)` |

### Current browser verification

Each check requires the tracer attribute in the generated reading page, loads its actual source file into the interpreter in simple mode and opens the visible trace button into a 75%-wide drawer. It verifies the expected final result, the recorded arithmetic values, source highlights (first, middle and last numeric expression for the short-example selection), Previous/Next navigation and JSON replay with Worker creation forbidden, in light and dark themes. Python final values also match the existing source-hashed independent CPython results. N-ary Scheme primitives are observed as one application, not rewritten into synthetic binary operations.

| Browser | Version | Published examples passed | Time | Checked at |
| --- | --- | ---: | ---: | --- |
| chrome | 158.0.8127.38 | 2 / 2 | 2.26 s | 2026-11-26T13:50:55.613Z |
| firefox | 153.0 | 2 / 2 | 5.40 s | 2026-11-26T13:51:23.478Z |
| safari | 26.6.2 | 2 / 2 | 3.73 s | 2026-11-26T13:51:28.740Z |

[chrome details](sicp-short-tracer-chrome.json), [firefox details](sicp-short-tracer-firefox.json), [safari details](sicp-short-tracer-safari.json). Reports retain source hashes, queries, observed values, timings and any failures. These measurements are observations, not performance guarantees. Older full-suite reports elsewhere in this audit retain their own scope and dates.

Reproduce from tp-books with `SELECTION=scripts/short-tracers.json REPORT_PREFIX=short-tracer BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs`. The checked selection is maintained in `packages/sicp-py/scripts/short-tracers.json`. Python activation remains conditional on a matching successful report; regenerating the pages preserves those checks. Edited programs can still exceed recording limits or use unsupported features.

## Four additional Scheme traces

Examples 036, 082, 093 and 095 are now enabled after checks in Chrome, Firefox and native Safari. At that stage SICP had 80 enabled traces out of 119 examples. No source, query, expected book result or recorder budget was changed for this activation.

| Example | Demonstration | Expected outcome |
| --- | --- | --- |
| 036 | Counting change | 292 |
| 082 | Conflicting connector values | Intentional Contradiction error, retaining 77 and 212 |
| 093 | Metacircular evaluator: define append | M-Eval value: ok |
| 095 | Lazy evaluator: define try | L-Eval value: ok |

The exception in 082 is part of the lesson, not a tracer failure. Verification requires exactly the final Contradiction exception and the two conflicting values; other exceptions and recording limits fail the check.

Checks load each unchanged source into a simple interpreter, open its visible trace button in a 75%-wide drawer, compare the result with the book, inspect representative intermediate values and source highlights, navigate Previous/Next, and replay the complete saved JSON with Worker creation forbidden. The checks cover light and dark themes. The final campaign also requires tracer in the generated book markup.

| Browser | Version | Published examples passed | Time | Checked at |
| --- | --- | ---: | ---: | --- |
| chrome | 158.0.8127.38 | 4 / 4 | 6.50 s | 2026-11-26T16:13:23.093Z |
| firefox | 153.0 | 4 / 4 | 8.67 s | 2026-11-26T16:13:30.401Z |
| safari | 26.6.2 | 4 / 4 | 8.22 s | 2026-11-26T16:13:40.463Z |

[chrome results](sicp-additional-tracer-chrome.json), [firefox results](sicp-additional-tracer-firefox.json), [safari results](sicp-additional-tracer-safari.json). Reports preserve source hashes, queries, expected-error status and measured durations. These are observations, not performance guarantees. At that stage, 39 examples remained disabled; later campaigns are documented separately.

Reproduce from tp-books: `SELECTION=scripts/additional-scheme-tracers.json REPORT_PREFIX=additional-tracer BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs`.

## Longer Scheme traces and query-output verification

Examples 078, 079, 083, 084, 094, 096 and 097 are enabled after verification in Chrome, Firefox and native Safari. SICP now has 87 enabled traces out of 119. Source programs, queries, expected book results and reading anchors are unchanged. The other 32 examples remain disabled; the refreshed full-recorder table above distinguishes recording failures from successes awaiting browser validation.

### Correct query comparison

Example 083 already completed. Its full output also contains the initial Celsius/Fahrenheit values (25/77), while the book shows the subsequent forgotten values (?/?). The recorder now records an explicit output boundary between preparation and the query: setup_stdout and query_stdout. Comparisons use query_stdout when present, never an arbitrary matching suffix. All preparation messages remain visible and saved. The same boundary applies to circuits 078/079 and connector example 084.

### Lossless storage and bounded execution

The Scheme budget is 12,000 raw events and 20,000,000 internal operations, with a 30-second Worker deadline. The source cap stays 20,000 characters and the imported-file cap stays 10 MB. These limits do not change the programs or discard intermediate steps. Recordings over 1,000 displayed steps use compact JSON version 2, encoding tp-trace-pool-v1. Identical arrays and objects are interned once, including across snapshots; every mutation and intermediate value is retained. Short version-1 recordings remain readable. Worker transfer uses the same compact representation.

The seven uncompressed trial recordings ranged from roughly 17 to 230 MB; their compact versions fit within 10 MB. The tests reject malformed or forward references and excessive expansion. The JSON panel still displays a complete, ordinary snapshot.

| Example | Recorded steps (Chrome) | Saved JSON (MB) | Query result |
| --- | ---: | ---: | --- |
| example-078 | 4454 | 2.75 | ok / done / sum 8  New-value = 1 / done |
| example-079 | 6007 | 3.65 | done / carry 11  New-value = 1 / sum 16  New-value = 0 / done |
| example-083 | 1963 | 1.09 | Probe: Celsius temp = ? / Probe: Fahrenheit temp = ? / done |
| example-084 | 2359 | 1.35 | Probe: Fahrenheit temp = 212 / Probe: Celsius temp = 100 / done |
| example-094 | 7619 | 3.33 | ;;; M-Eval value: / (a b c d e f) |
| example-096 | 3955 | 2.19 | ;;; L-Eval input: / (square (id 10)) / ;;; L-Eval value: / 100 / ;;; L-Eval input: / count / ;;; L-Eval value: / 1 |
| example-097 | 11523 | 4.83 | 57 / 321 / 88 / ;;; L-Eval value: / done |

### Browser verification

Each check requires tracer in the generated book markup, loads the unchanged source into a simple interpreter, and opens its visible trace button in a 75%-wide drawer. It compares the query result with the book and checks representative expression values, source highlights and Previous/Next in light and dark themes. Saved JSON is loaded into a **new, empty tracer** while Worker construction is forbidden; its complete exported recording must match byte for byte. This avoids a false success caused by retaining an old recording after an invalid import. The earlier same-instance replay reports do not establish this stronger guarantee.

| Browser | Version | Published examples passed | Time | Checked at |
| --- | --- | ---: | ---: | --- |
| chrome | 158.0.8127.38 | 7 / 7 | 25.75 s | 2026-11-26T16:38:52.610Z |
| firefox | 153.0 | 7 / 7 | 46.47 s | 2026-11-26T16:39:19.548Z |
| safari | 26.6.2 | 7 / 7 | 34.48 s | 2026-11-26T16:40:07.438Z |

[chrome results](sicp-extended-tracer-chrome.json), [firefox results](sicp-extended-tracer-firefox.json), [safari results](sicp-extended-tracer-safari.json). Reports preserve source hashes, queries, full and query-only output, file sizes, timings and replay checks. Timings are observations, not performance guarantees.

Reproduce: `SELECTION=scripts/extended-scheme-tracers.json REPORT_PREFIX=extended-tracer BROWSER=chrome|firefox|safari node packages/sicp-py/scripts/verify-arithmetic-tracers.mjs`.

## Programming exercise test files

All **257 programming exercises** have a separate `.test.scm` file, named directly in **Feedback**. The 100 reading exercises remain unchanged. The suites contain **626 assertions**, including extra boundary cases for 184 exercises. Generate them with `pnpm --filter @tp/book-sicp tests:sync`; the normal adaptation also preserves these fields and files.

The initial contract is the announced demonstration result, independently stored in each test file. Interpreter tests call the learner's `run-exercise`; playground tests check the initial program output captured before the tests. This avoids a second execution of stateful projects and the compiled metacircular evaluator. Extra checks call the procedures explicitly named in the file. No test imports the proposed solution. The test framework is isolated from submitted definitions of `eval` and `apply`; native evaluation still resolves the learner’s definitions. Alternate procedure names need an adapter.

These are behavioral regression checks, not exhaustive grading: they do not prove asymptotic complexity, establish all mathematical properties, evaluate explanations or guarantee every valid alternate representation is accepted.

All 147 programming exercises in chapters 3–5 now have at least two additional checks: empty and singleton structures, state reset and reuse, errors, stream prefixes, scope, short-circuiting, laziness and memoization, nondeterministic failure/backtracking, query joins and filters, machine stack/register behavior, lexical addresses and compiled/interpreted calls. The compiled metacircular evaluator is reused after its initial setup for further factorial inputs and a conditional; it is not compiled again for each test.

Finite stream prefixes do not prove productivity for every stream, and the semaphore/serialization checks do not simulate true parallel threads. The 5.52 suite checks the generated C source but does not compile C; the separate C audit remains relevant. Its initial entry-point check incorrectly used a string-search helper; this test was corrected to scan with standard substring operations, then reverified in all three browsers.

For these 147 exercises the false answer reproduces only the demonstration result: the original scenario must pass and the added checks must reject it. Successful verification also requires every expected assertion to have run on the proposed solution. The other 110 exercises retain their wrong-result control. This rejects demonstration-only answers but is not exhaustive mutation testing.

### Additional advanced checks

| Chapter | Programming exercises | Additional assertions | Main contracts |
| --- | ---: | ---: | --- |
| 3 | 50 | 101 | Empty structures, state reuse, errors, circuit and constraint boundaries, finite stream prefixes |
| 4 | 58 | 119 | Scope, short-circuiting, memoization, failure/backtracking, multiple query inputs |
| 5 | 39 | 82 | Base cases, stack/register invariants, lexical addresses, compiler calls, compiled evaluator inputs |

### Browser verification

Each campaign loads the actual Markdown question, edits its answer field, submits the false answer described above, then the distributed proposed solution. Both outcomes are read from the question’s test iframe. A campaign passes an exercise only when its corrected answer passes **and** its wrong answer fails. Changed source or test hashes invalidate previous results. An invalid starter that cannot load is distinct from a failed assertion.

Safari means the installed Safari application, driven by Apple’s WebDriver, **not Playwright WebKit**. Safari uses the built components distributed with the book; Chromium and Firefox use the same component sources through the development server. Browser versions are recorded where available. The previous solution-only audits remain separate.

| Browser | Version | Corrected answers passed | Wrong answers rejected | Demonstration-only rejected | Complete checks passed | Failed | Not verified |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Chromium | 151.0.7922.34 | 257 | 257 | 147 | 257 | 0 | 0 |
| Firefox | 153.0 | 257 | 257 | 147 | 257 | 0 | 0 |
| Safari | 26.6.2 | 257 | 257 | 147 | 257 | 0 | 0 |

Timings below measure submission through test completion, including component/runtime startup. Only completed submissions contribute to these timing summaries; interrupted attempts retain their elapsed times in the JSON and the retry table. Totals sum individual submissions, not wall-clock campaign duration: the Playwright page concurrency is configurable (this campaign uses two Chromium pages and one Firefox page), and Safari runs sequentially, so these values are **not a controlled browser benchmark**. The JSON also retains each exercise's total elapsed time, timestamps and, for Safari, WebDriver command timings and sleep/interruption detection.

| Browser | Corrected answers total (s) | Wrong answers total (s) | Corrected answer median (s) | Corrected answer maximum (s) |
| --- | ---: | ---: | ---: | ---: |
| Chromium | 1846.17 | 512.27 | 1.03 | 370.04 |
| Firefox | 3049.66 | 884.52 | 3.35 | 573.98 |
| Safari | 4174.14 | 452.30 | 1.74 | 1597.74 |

Run `pnpm --filter @tp/book-sicp verify:tests` with the tp-components source server at `COMPONENTS_URL` (default `http://127.0.0.1:4198/`). Select Firefox with `SICP_BROWSER=firefox`. For native Safari, build SICP and start `safaridriver -p 4445`, then run `pnpm --filter @tp/book-sicp verify:tests:safari`. Remote automation must be enabled in Safari. Optional `SICP_IDS=1.3,4.1` restricts either runner; `SICP_WORKERS` controls Playwright page concurrency. The limit for exercise 5.50 is 15 minutes in Chromium/Firefox and 30 minutes in Safari. Safari’s limit was increased after the initial 15-minute host deadline was exceeded; `SICP_LONG_TEST_TIMEOUT` can override it in milliseconds. A timed-out WebDriver session must be released before retrying; retained attempts below distinguish this from assertion failures. [Download results, source hashes and timings](docs/sicp-exercise-tests-results.json).

### Retried attempts

These attempts did not complete successfully and remain recorded even after a retry. A host deadline reports an incomplete verification, not a failed Scheme assertion. The Safari 5.50 retry used a fresh Safari process after its automation session stopped responding.

| Browser | Exercise | Checked at (UTC) | Elapsed (s) | Outcome |
| --- | --- | --- | ---: | --- |
| Safari | 5.50 | 2026-11-25T23:31:33.512Z | 917.35 | WebDriver /session/824A38A1-C2E1-4B14-92AC-626C35C9038E/execute/async exceeded 910000 ms (host deadline) |


### Chromium: exercise results

| Exercise | Test file | Assertions | Corrected answer | Wrong answer | Corrected answer (s) | Wrong answer (s) | Limit or error |
| --- | --- | ---: | --- | --- | ---: | ---: | --- |
| [1.2](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-2){target=_top} | [exercise-1-2.test.scm](./sicp/docs/exercises/exercise-1-2.test.scm) | 1 | passed | rejected | 0.46 | 0.56 |  |
| [1.3](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-3){target=_top} | [exercise-1-3.test.scm](./sicp/docs/exercises/exercise-1-3.test.scm) | 5 | passed | rejected | 0.66 | 0.71 |  |
| [1.7](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-7){target=_top} | [exercise-1-7.test.scm](./sicp/docs/exercises/exercise-1-7.test.scm) | 3 | passed | rejected | 0.55 | 0.64 |  |
| [1.8](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-8){target=_top} | [exercise-1-8.test.scm](./sicp/docs/exercises/exercise-1-8.test.scm) | 3 | passed | rejected | 0.51 | 0.73 |  |
| [1.11](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-11){target=_top} | [exercise-1-11.test.scm](./sicp/docs/exercises/exercise-1-11.test.scm) | 3 | passed | rejected | 0.68 | 0.55 |  |
| [1.12](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-12){target=_top} | [exercise-1-12.test.scm](./sicp/docs/exercises/exercise-1-12.test.scm) | 4 | passed | rejected | 0.69 | 0.60 |  |
| [1.16](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-16){target=_top} | [exercise-1-16.test.scm](./sicp/docs/exercises/exercise-1-16.test.scm) | 4 | passed | rejected | 0.64 | 0.64 |  |
| [1.17](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-17){target=_top} | [exercise-1-17.test.scm](./sicp/docs/exercises/exercise-1-17.test.scm) | 3 | passed | rejected | 0.62 | 0.64 |  |
| [1.18](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-18){target=_top} | [exercise-1-18.test.scm](./sicp/docs/exercises/exercise-1-18.test.scm) | 3 | passed | rejected | 0.55 | 0.62 |  |
| [1.19](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-19){target=_top} | [exercise-1-19.test.scm](./sicp/docs/exercises/exercise-1-19.test.scm) | 2 | passed | rejected | 0.65 | 0.56 |  |
| [1.22](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-22){target=_top} | [exercise-1-22.test.scm](./sicp/docs/exercises/exercise-1-22.test.scm) | 1 | passed | rejected | 0.63 | 0.58 |  |
| [1.23](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-23){target=_top} | [exercise-1-23.test.scm](./sicp/docs/exercises/exercise-1-23.test.scm) | 1 | passed | rejected | 0.58 | 0.59 |  |
| [1.24](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-24){target=_top} | [exercise-1-24.test.scm](./sicp/docs/exercises/exercise-1-24.test.scm) | 1 | passed | rejected | 1.25 | 0.52 |  |
| [1.27](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-27){target=_top} | [exercise-1-27.test.scm](./sicp/docs/exercises/exercise-1-27.test.scm) | 1 | passed | rejected | 4.37 | 0.53 |  |
| [1.28](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-28){target=_top} | [exercise-1-28.test.scm](./sicp/docs/exercises/exercise-1-28.test.scm) | 1 | passed | rejected | 0.63 | 0.54 |  |
| [1.29](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-29){target=_top} | [exercise-1-29.test.scm](./sicp/docs/exercises/exercise-1-29.test.scm) | 3 | passed | rejected | 0.60 | 0.63 |  |
| [1.30](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-30){target=_top} | [exercise-1-30.test.scm](./sicp/docs/exercises/exercise-1-30.test.scm) | 3 | passed | rejected | 0.53 | 0.65 |  |
| [1.31](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-31){target=_top} | [exercise-1-31.test.scm](./sicp/docs/exercises/exercise-1-31.test.scm) | 3 | passed | rejected | 0.64 | 0.65 |  |
| [1.32](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-32){target=_top} | [exercise-1-32.test.scm](./sicp/docs/exercises/exercise-1-32.test.scm) | 3 | passed | rejected | 0.58 | 0.68 |  |
| [1.33](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-33){target=_top} | [exercise-1-33.test.scm](./sicp/docs/exercises/exercise-1-33.test.scm) | 1 | passed | rejected | 0.61 | 0.74 |  |
| [1.35](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-35){target=_top} | [exercise-1-35.test.scm](./sicp/docs/exercises/exercise-1-35.test.scm) | 1 | passed | rejected | 0.45 | 0.66 |  |
| [1.36](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-36){target=_top} | [exercise-1-36.test.scm](./sicp/docs/exercises/exercise-1-36.test.scm) | 1 | passed | rejected | 1.50 | 0.53 |  |
| [1.37](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-37){target=_top} | [exercise-1-37.test.scm](./sicp/docs/exercises/exercise-1-37.test.scm) | 1 | passed | rejected | 0.49 | 0.55 |  |
| [1.38](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-38){target=_top} | [exercise-1-38.test.scm](./sicp/docs/exercises/exercise-1-38.test.scm) | 1 | passed | rejected | 0.46 | 0.55 |  |
| [1.39](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-39){target=_top} | [exercise-1-39.test.scm](./sicp/docs/exercises/exercise-1-39.test.scm) | 1 | passed | rejected | 0.46 | 0.55 |  |
| [1.40](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-40){target=_top} | [exercise-1-40.test.scm](./sicp/docs/exercises/exercise-1-40.test.scm) | 1 | passed | rejected | 0.47 | 0.57 |  |
| [1.41](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-41){target=_top} | [exercise-1-41.test.scm](./sicp/docs/exercises/exercise-1-41.test.scm) | 1 | passed | rejected | 0.46 | 0.57 |  |
| [1.42](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-42){target=_top} | [exercise-1-42.test.scm](./sicp/docs/exercises/exercise-1-42.test.scm) | 2 | passed | rejected | 0.51 | 0.60 |  |
| [1.43](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-43){target=_top} | [exercise-1-43.test.scm](./sicp/docs/exercises/exercise-1-43.test.scm) | 3 | passed | rejected | 0.51 | 0.66 |  |
| [1.44](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-44){target=_top} | [exercise-1-44.test.scm](./sicp/docs/exercises/exercise-1-44.test.scm) | 1 | passed | rejected | 0.47 | 0.54 |  |
| [1.45](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-45){target=_top} | [exercise-1-45.test.scm](./sicp/docs/exercises/exercise-1-45.test.scm) | 1 | passed | rejected | 0.65 | 0.54 |  |
| [1.46](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-46){target=_top} | [exercise-1-46.test.scm](./sicp/docs/exercises/exercise-1-46.test.scm) | 1 | passed | rejected | 2.03 | 0.56 |  |
| [2.1](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-1){target=_top} | [exercise-2-1.test.scm](./sicp/docs/exercises/exercise-2-1.test.scm) | 3 | passed | rejected | 0.69 | 0.62 |  |
| [2.2](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-2){target=_top} | [exercise-2-2.test.scm](./sicp/docs/exercises/exercise-2-2.test.scm) | 2 | passed | rejected | 0.52 | 0.54 |  |
| [2.3](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-3){target=_top} | [exercise-2-3.test.scm](./sicp/docs/exercises/exercise-2-3.test.scm) | 1 | passed | rejected | 0.49 | 0.56 |  |
| [2.4](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-4){target=_top} | [exercise-2-4.test.scm](./sicp/docs/exercises/exercise-2-4.test.scm) | 1 | passed | rejected | 0.44 | 0.55 |  |
| [2.5](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-5){target=_top} | [exercise-2-5.test.scm](./sicp/docs/exercises/exercise-2-5.test.scm) | 2 | passed | rejected | 0.54 | 0.56 |  |
| [2.6](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-6){target=_top} | [exercise-2-6.test.scm](./sicp/docs/exercises/exercise-2-6.test.scm) | 1 | passed | rejected | 0.46 | 0.56 |  |
| [2.7](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-7){target=_top} | [exercise-2-7.test.scm](./sicp/docs/exercises/exercise-2-7.test.scm) | 1 | passed | rejected | 0.49 | 0.57 |  |
| [2.8](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-8){target=_top} | [exercise-2-8.test.scm](./sicp/docs/exercises/exercise-2-8.test.scm) | 1 | passed | rejected | 0.47 | 0.57 |  |
| [2.10](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-10){target=_top} | [exercise-2-10.test.scm](./sicp/docs/exercises/exercise-2-10.test.scm) | 1 | passed | rejected | 0.47 | 0.58 |  |
| [2.11](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-11){target=_top} | [exercise-2-11.test.scm](./sicp/docs/exercises/exercise-2-11.test.scm) | 1 | passed | rejected | 0.87 | 0.58 |  |
| [2.12](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-12){target=_top} | [exercise-2-12.test.scm](./sicp/docs/exercises/exercise-2-12.test.scm) | 1 | passed | rejected | 0.56 | 0.57 |  |
| [2.14](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-14){target=_top} | [exercise-2-14.test.scm](./sicp/docs/exercises/exercise-2-14.test.scm) | 1 | passed | rejected | 0.45 | 0.56 |  |
| [2.17](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-17){target=_top} | [exercise-2-17.test.scm](./sicp/docs/exercises/exercise-2-17.test.scm) | 2 | passed | rejected | 0.51 | 0.61 |  |
| [2.18](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-18){target=_top} | [exercise-2-18.test.scm](./sicp/docs/exercises/exercise-2-18.test.scm) | 3 | passed | rejected | 0.62 | 0.64 |  |
| [2.19](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-19){target=_top} | [exercise-2-19.test.scm](./sicp/docs/exercises/exercise-2-19.test.scm) | 3 | passed | rejected | 0.70 | 0.66 |  |
| [2.20](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-20){target=_top} | [exercise-2-20.test.scm](./sicp/docs/exercises/exercise-2-20.test.scm) | 3 | passed | rejected | 0.77 | 0.64 |  |
| [2.21](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-21){target=_top} | [exercise-2-21.test.scm](./sicp/docs/exercises/exercise-2-21.test.scm) | 3 | passed | rejected | 0.74 | 0.64 |  |
| [2.23](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-23){target=_top} | [exercise-2-23.test.scm](./sicp/docs/exercises/exercise-2-23.test.scm) | 2 | passed | rejected | 0.49 | 0.65 |  |
| [2.25](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-25){target=_top} | [exercise-2-25.test.scm](./sicp/docs/exercises/exercise-2-25.test.scm) | 1 | passed | rejected | 0.52 | 0.56 |  |
| [2.27](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-27){target=_top} | [exercise-2-27.test.scm](./sicp/docs/exercises/exercise-2-27.test.scm) | 3 | passed | rejected | 0.68 | 0.65 |  |
| [2.28](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-28){target=_top} | [exercise-2-28.test.scm](./sicp/docs/exercises/exercise-2-28.test.scm) | 3 | passed | rejected | 0.66 | 0.67 |  |
| [2.29](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-29){target=_top} | [exercise-2-29.test.scm](./sicp/docs/exercises/exercise-2-29.test.scm) | 1 | passed | rejected | 0.49 | 0.58 |  |
| [2.30](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-30){target=_top} | [exercise-2-30.test.scm](./sicp/docs/exercises/exercise-2-30.test.scm) | 2 | passed | rejected | 0.69 | 0.62 |  |
| [2.31](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-31){target=_top} | [exercise-2-31.test.scm](./sicp/docs/exercises/exercise-2-31.test.scm) | 2 | passed | rejected | 0.69 | 0.61 |  |
| [2.32](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-32){target=_top} | [exercise-2-32.test.scm](./sicp/docs/exercises/exercise-2-32.test.scm) | 3 | passed | rejected | 0.94 | 0.60 |  |
| [2.33](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-33){target=_top} | [exercise-2-33.test.scm](./sicp/docs/exercises/exercise-2-33.test.scm) | 1 | passed | rejected | 0.57 | 0.56 |  |
| [2.34](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-34){target=_top} | [exercise-2-34.test.scm](./sicp/docs/exercises/exercise-2-34.test.scm) | 3 | passed | rejected | 0.55 | 0.71 |  |
| [2.35](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-35){target=_top} | [exercise-2-35.test.scm](./sicp/docs/exercises/exercise-2-35.test.scm) | 2 | passed | rejected | 0.54 | 0.68 |  |
| [2.36](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-36){target=_top} | [exercise-2-36.test.scm](./sicp/docs/exercises/exercise-2-36.test.scm) | 1 | passed | rejected | 0.54 | 0.59 |  |
| [2.37](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-37){target=_top} | [exercise-2-37.test.scm](./sicp/docs/exercises/exercise-2-37.test.scm) | 1 | passed | rejected | 0.62 | 0.59 |  |
| [2.39](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-39){target=_top} | [exercise-2-39.test.scm](./sicp/docs/exercises/exercise-2-39.test.scm) | 2 | passed | rejected | 0.66 | 0.64 |  |
| [2.40](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-40){target=_top} | [exercise-2-40.test.scm](./sicp/docs/exercises/exercise-2-40.test.scm) | 1 | passed | rejected | 0.81 | 0.57 |  |
| [2.41](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-41){target=_top} | [exercise-2-41.test.scm](./sicp/docs/exercises/exercise-2-41.test.scm) | 1 | passed | rejected | 0.71 | 0.60 |  |
| [2.42](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-42){target=_top} | [exercise-2-42.test.scm](./sicp/docs/exercises/exercise-2-42.test.scm) | 4 | passed | rejected | 19.11 | 0.67 |  |
| [2.44](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-44){target=_top} | [exercise-2-44.test.scm](./sicp/docs/exercises/exercise-2-44.test.scm) | 1 | passed | rejected | 0.53 | 0.59 |  |
| [2.45](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-45){target=_top} | [exercise-2-45.test.scm](./sicp/docs/exercises/exercise-2-45.test.scm) | 1 | passed | rejected | 0.54 | 0.60 |  |
| [2.46](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-46){target=_top} | [exercise-2-46.test.scm](./sicp/docs/exercises/exercise-2-46.test.scm) | 1 | passed | rejected | 0.60 | 0.58 |  |
| [2.47](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-47){target=_top} | [exercise-2-47.test.scm](./sicp/docs/exercises/exercise-2-47.test.scm) | 1 | passed | rejected | 0.55 | 0.60 |  |
| [2.48](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-48){target=_top} | [exercise-2-48.test.scm](./sicp/docs/exercises/exercise-2-48.test.scm) | 1 | passed | rejected | 0.50 | 0.58 |  |
| [2.49](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-49){target=_top} | [exercise-2-49.test.scm](./sicp/docs/exercises/exercise-2-49.test.scm) | 1 | passed | rejected | 0.57 | 0.59 |  |
| [2.50](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-50){target=_top} | [exercise-2-50.test.scm](./sicp/docs/exercises/exercise-2-50.test.scm) | 1 | passed | rejected | 0.87 | 0.60 |  |
| [2.51](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-51){target=_top} | [exercise-2-51.test.scm](./sicp/docs/exercises/exercise-2-51.test.scm) | 1 | passed | rejected | 1.06 | 0.60 |  |
| [2.52](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-52){target=_top} | [exercise-2-52.test.scm](./sicp/docs/exercises/exercise-2-52.test.scm) | 1 | passed | rejected | 0.78 | 0.61 |  |
| [2.54](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-54){target=_top} | [exercise-2-54.test.scm](./sicp/docs/exercises/exercise-2-54.test.scm) | 3 | passed | rejected | 0.60 | 0.69 |  |
| [2.56](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-56){target=_top} | [exercise-2-56.test.scm](./sicp/docs/exercises/exercise-2-56.test.scm) | 1 | passed | rejected | 0.67 | 0.57 |  |
| [2.57](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-57){target=_top} | [exercise-2-57.test.scm](./sicp/docs/exercises/exercise-2-57.test.scm) | 1 | passed | rejected | 0.74 | 0.59 |  |
| [2.58](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-58){target=_top} | [exercise-2-58.test.scm](./sicp/docs/exercises/exercise-2-58.test.scm) | 1 | passed | rejected | 0.77 | 0.65 |  |
| [2.59](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-59){target=_top} | [exercise-2-59.test.scm](./sicp/docs/exercises/exercise-2-59.test.scm) | 2 | passed | rejected | 0.88 | 0.66 |  |
| [2.60](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-60){target=_top} | [exercise-2-60.test.scm](./sicp/docs/exercises/exercise-2-60.test.scm) | 1 | passed | rejected | 0.82 | 0.61 |  |
| [2.61](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-61){target=_top} | [exercise-2-61.test.scm](./sicp/docs/exercises/exercise-2-61.test.scm) | 3 | passed | rejected | 0.76 | 0.65 |  |
| [2.62](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-62){target=_top} | [exercise-2-62.test.scm](./sicp/docs/exercises/exercise-2-62.test.scm) | 2 | passed | rejected | 0.64 | 0.69 |  |
| [2.65](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-65){target=_top} | [exercise-2-65.test.scm](./sicp/docs/exercises/exercise-2-65.test.scm) | 1 | passed | rejected | 0.64 | 0.69 |  |
| [2.66](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-66){target=_top} | [exercise-2-66.test.scm](./sicp/docs/exercises/exercise-2-66.test.scm) | 1 | passed | rejected | 0.52 | 0.61 |  |
| [2.68](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-68){target=_top} | [exercise-2-68.test.scm](./sicp/docs/exercises/exercise-2-68.test.scm) | 1 | passed | rejected | 0.78 | 0.83 |  |
| [2.69](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-69){target=_top} | [exercise-2-69.test.scm](./sicp/docs/exercises/exercise-2-69.test.scm) | 1 | passed | rejected | 0.75 | 0.66 |  |
| [2.73](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-73){target=_top} | [exercise-2-73.test.scm](./sicp/docs/exercises/exercise-2-73.test.scm) | 1 | passed | rejected | 0.73 | 0.68 |  |
| [2.74](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-74){target=_top} | [exercise-2-74.test.scm](./sicp/docs/exercises/exercise-2-74.test.scm) | 1 | passed | rejected | 0.48 | 0.62 |  |
| [2.75](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-75){target=_top} | [exercise-2-75.test.scm](./sicp/docs/exercises/exercise-2-75.test.scm) | 1 | passed | rejected | 0.73 | 0.58 |  |
| [2.78](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-78){target=_top} | [exercise-2-78.test.scm](./sicp/docs/exercises/exercise-2-78.test.scm) | 1 | passed | rejected | 0.52 | 0.64 |  |
| [2.79](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-79){target=_top} | [exercise-2-79.test.scm](./sicp/docs/exercises/exercise-2-79.test.scm) | 1 | passed | rejected | 0.58 | 0.62 |  |
| [2.80](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-80){target=_top} | [exercise-2-80.test.scm](./sicp/docs/exercises/exercise-2-80.test.scm) | 1 | passed | rejected | 0.84 | 0.62 |  |
| [2.81](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-81){target=_top} | [exercise-2-81.test.scm](./sicp/docs/exercises/exercise-2-81.test.scm) | 1 | passed | rejected | 0.85 | 0.59 |  |
| [2.82](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-82){target=_top} | [exercise-2-82.test.scm](./sicp/docs/exercises/exercise-2-82.test.scm) | 1 | passed | rejected | 1.71 | 0.63 |  |
| [2.83](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-83){target=_top} | [exercise-2-83.test.scm](./sicp/docs/exercises/exercise-2-83.test.scm) | 1 | passed | rejected | 0.69 | 0.68 |  |
| [2.84](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-84){target=_top} | [exercise-2-84.test.scm](./sicp/docs/exercises/exercise-2-84.test.scm) | 1 | passed | rejected | 0.59 | 0.65 |  |
| [2.85](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-85){target=_top} | [exercise-2-85.test.scm](./sicp/docs/exercises/exercise-2-85.test.scm) | 1 | passed | rejected | 1.06 | 0.59 |  |
| [2.86](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-86){target=_top} | [exercise-2-86.test.scm](./sicp/docs/exercises/exercise-2-86.test.scm) | 1 | passed | rejected | 0.70 | 0.61 |  |
| [2.87](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-87){target=_top} | [exercise-2-87.test.scm](./sicp/docs/exercises/exercise-2-87.test.scm) | 1 | passed | rejected | 0.55 | 0.65 |  |
| [2.88](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-88){target=_top} | [exercise-2-88.test.scm](./sicp/docs/exercises/exercise-2-88.test.scm) | 1 | passed | rejected | 1.11 | 0.70 |  |
| [2.89](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-89){target=_top} | [exercise-2-89.test.scm](./sicp/docs/exercises/exercise-2-89.test.scm) | 1 | passed | rejected | 0.58 | 0.61 |  |
| [2.90](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-90){target=_top} | [exercise-2-90.test.scm](./sicp/docs/exercises/exercise-2-90.test.scm) | 1 | passed | rejected | 1.11 | 0.64 |  |
| [2.91](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-91){target=_top} | [exercise-2-91.test.scm](./sicp/docs/exercises/exercise-2-91.test.scm) | 1 | passed | rejected | 1.77 | 0.61 |  |
| [2.92](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-92){target=_top} | [exercise-2-92.test.scm](./sicp/docs/exercises/exercise-2-92.test.scm) | 1 | passed | rejected | 0.98 | 0.66 |  |
| [2.93](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-93){target=_top} | [exercise-2-93.test.scm](./sicp/docs/exercises/exercise-2-93.test.scm) | 1 | passed | rejected | 2.09 | 0.62 |  |
| [2.94](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-94){target=_top} | [exercise-2-94.test.scm](./sicp/docs/exercises/exercise-2-94.test.scm) | 1 | passed | rejected | 3.59 | 0.63 |  |
| [2.95](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-95){target=_top} | [exercise-2-95.test.scm](./sicp/docs/exercises/exercise-2-95.test.scm) | 1 | passed | rejected | 7.41 | 0.59 |  |
| [2.96](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-96){target=_top} | [exercise-2-96.test.scm](./sicp/docs/exercises/exercise-2-96.test.scm) | 1 | passed | rejected | 8.29 | 0.62 |  |
| [2.97](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-97){target=_top} | [exercise-2-97.test.scm](./sicp/docs/exercises/exercise-2-97.test.scm) | 1 | passed | rejected | 11.37 | 0.60 |  |
| [3.1](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-1){target=_top} | [exercise-3-1.test.scm](./sicp/docs/exercises/exercise-3-1.test.scm) | 3 | passed | rejected | 0.66 | 0.74 |  |
| [3.2](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-2){target=_top} | [exercise-3-2.test.scm](./sicp/docs/exercises/exercise-3-2.test.scm) | 3 | passed | rejected | 0.60 | 0.72 |  |
| [3.3](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-3){target=_top} | [exercise-3-3.test.scm](./sicp/docs/exercises/exercise-3-3.test.scm) | 3 | passed | rejected | 0.65 | 0.75 |  |
| [3.4](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-4){target=_top} | [exercise-3-4.test.scm](./sicp/docs/exercises/exercise-3-4.test.scm) | 3 | passed | rejected | 0.59 | 0.66 |  |
| [3.5](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-5){target=_top} | [exercise-3-5.test.scm](./sicp/docs/exercises/exercise-3-5.test.scm) | 3 | passed | rejected | 14.44 | 0.66 |  |
| [3.6](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-6){target=_top} | [exercise-3-6.test.scm](./sicp/docs/exercises/exercise-3-6.test.scm) | 3 | passed | rejected | 0.61 | 0.65 |  |
| [3.7](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-7){target=_top} | [exercise-3-7.test.scm](./sicp/docs/exercises/exercise-3-7.test.scm) | 3 | passed | rejected | 0.66 | 0.73 |  |
| [3.8](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-8){target=_top} | [exercise-3-8.test.scm](./sicp/docs/exercises/exercise-3-8.test.scm) | 3 | passed | rejected | 0.66 | 0.71 |  |
| [3.17](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-17){target=_top} | [exercise-3-17.test.scm](./sicp/docs/exercises/exercise-3-17.test.scm) | 3 | passed | rejected | 0.60 | 0.71 |  |
| [3.18](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-18){target=_top} | [exercise-3-18.test.scm](./sicp/docs/exercises/exercise-3-18.test.scm) | 3 | passed | rejected | 0.61 | 0.70 |  |
| [3.19](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-19){target=_top} | [exercise-3-19.test.scm](./sicp/docs/exercises/exercise-3-19.test.scm) | 3 | passed | rejected | 0.61 | 0.71 |  |
| [3.21](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-21){target=_top} | [exercise-3-21.test.scm](./sicp/docs/exercises/exercise-3-21.test.scm) | 3 | passed | rejected | 0.77 | 0.73 |  |
| [3.22](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-22){target=_top} | [exercise-3-22.test.scm](./sicp/docs/exercises/exercise-3-22.test.scm) | 3 | passed | rejected | 0.74 | 0.67 |  |
| [3.23](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-23){target=_top} | [exercise-3-23.test.scm](./sicp/docs/exercises/exercise-3-23.test.scm) | 3 | passed | rejected | 1.00 | 0.69 |  |
| [3.24](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-24){target=_top} | [exercise-3-24.test.scm](./sicp/docs/exercises/exercise-3-24.test.scm) | 3 | passed | rejected | 0.58 | 0.67 |  |
| [3.25](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-25){target=_top} | [exercise-3-25.test.scm](./sicp/docs/exercises/exercise-3-25.test.scm) | 3 | passed | rejected | 0.77 | 0.74 |  |
| [3.26](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-26){target=_top} | [exercise-3-26.test.scm](./sicp/docs/exercises/exercise-3-26.test.scm) | 3 | passed | rejected | 0.69 | 0.69 |  |
| [3.28](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-28){target=_top} | [exercise-3-28.test.scm](./sicp/docs/exercises/exercise-3-28.test.scm) | 3 | passed | rejected | 1.33 | 0.74 |  |
| [3.29](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-29){target=_top} | [exercise-3-29.test.scm](./sicp/docs/exercises/exercise-3-29.test.scm) | 3 | passed | rejected | 2.36 | 0.67 |  |
| [3.30](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-30){target=_top} | [exercise-3-30.test.scm](./sicp/docs/exercises/exercise-3-30.test.scm) | 3 | passed | rejected | 4.39 | 0.73 |  |
| [3.33](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-33){target=_top} | [exercise-3-33.test.scm](./sicp/docs/exercises/exercise-3-33.test.scm) | 3 | passed | rejected | 1.69 | 0.73 |  |
| [3.35](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-35){target=_top} | [exercise-3-35.test.scm](./sicp/docs/exercises/exercise-3-35.test.scm) | 3 | passed | rejected | 0.83 | 0.70 |  |
| [3.37](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-37){target=_top} | [exercise-3-37.test.scm](./sicp/docs/exercises/exercise-3-37.test.scm) | 3 | passed | rejected | 2.19 | 0.67 |  |
| [3.47](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-47){target=_top} | [exercise-3-47.test.scm](./sicp/docs/exercises/exercise-3-47.test.scm) | 4 | passed | rejected | 0.71 | 0.74 |  |
| [3.48](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-48){target=_top} | [exercise-3-48.test.scm](./sicp/docs/exercises/exercise-3-48.test.scm) | 3 | passed | rejected | 0.98 | 0.80 |  |
| [3.50](./sicp/#/21-3-5-streams.md#sicp-exercise-3-50){target=_top} | [exercise-3-50.test.scm](./sicp/docs/exercises/exercise-3-50.test.scm) | 3 | passed | rejected | 1.11 | 0.85 |  |
| [3.54](./sicp/#/21-3-5-streams.md#sicp-exercise-3-54){target=_top} | [exercise-3-54.test.scm](./sicp/docs/exercises/exercise-3-54.test.scm) | 3 | passed | rejected | 0.99 | 0.80 |  |
| [3.55](./sicp/#/21-3-5-streams.md#sicp-exercise-3-55){target=_top} | [exercise-3-55.test.scm](./sicp/docs/exercises/exercise-3-55.test.scm) | 3 | passed | rejected | 1.13 | 0.78 |  |
| [3.56](./sicp/#/21-3-5-streams.md#sicp-exercise-3-56){target=_top} | [exercise-3-56.test.scm](./sicp/docs/exercises/exercise-3-56.test.scm) | 3 | passed | rejected | 1.71 | 1.04 |  |
| [3.59](./sicp/#/21-3-5-streams.md#sicp-exercise-3-59){target=_top} | [exercise-3-59.test.scm](./sicp/docs/exercises/exercise-3-59.test.scm) | 3 | passed | rejected | 1.70 | 0.93 |  |
| [3.60](./sicp/#/21-3-5-streams.md#sicp-exercise-3-60){target=_top} | [exercise-3-60.test.scm](./sicp/docs/exercises/exercise-3-60.test.scm) | 3 | passed | rejected | 3.99 | 0.80 |  |
| [3.61](./sicp/#/21-3-5-streams.md#sicp-exercise-3-61){target=_top} | [exercise-3-61.test.scm](./sicp/docs/exercises/exercise-3-61.test.scm) | 3 | passed | rejected | 2.46 | 0.77 |  |
| [3.62](./sicp/#/21-3-5-streams.md#sicp-exercise-3-62){target=_top} | [exercise-3-62.test.scm](./sicp/docs/exercises/exercise-3-62.test.scm) | 3 | passed | rejected | 4.38 | 0.82 |  |
| [3.64](./sicp/#/21-3-5-streams.md#sicp-exercise-3-64){target=_top} | [exercise-3-64.test.scm](./sicp/docs/exercises/exercise-3-64.test.scm) | 3 | passed | rejected | 0.87 | 0.69 |  |
| [3.65](./sicp/#/21-3-5-streams.md#sicp-exercise-3-65){target=_top} | [exercise-3-65.test.scm](./sicp/docs/exercises/exercise-3-65.test.scm) | 3 | passed | rejected | 1.96 | 0.65 |  |
| [3.67](./sicp/#/21-3-5-streams.md#sicp-exercise-3-67){target=_top} | [exercise-3-67.test.scm](./sicp/docs/exercises/exercise-3-67.test.scm) | 3 | passed | rejected | 1.76 | 0.67 |  |
| [3.69](./sicp/#/21-3-5-streams.md#sicp-exercise-3-69){target=_top} | [exercise-3-69.test.scm](./sicp/docs/exercises/exercise-3-69.test.scm) | 3 | passed | rejected | 3.41 | 0.74 |  |
| [3.70](./sicp/#/21-3-5-streams.md#sicp-exercise-3-70){target=_top} | [exercise-3-70.test.scm](./sicp/docs/exercises/exercise-3-70.test.scm) | 3 | passed | rejected | 1.10 | 0.85 |  |
| [3.71](./sicp/#/21-3-5-streams.md#sicp-exercise-3-71){target=_top} | [exercise-3-71.test.scm](./sicp/docs/exercises/exercise-3-71.test.scm) | 3 | passed | rejected | 4.19 | 0.65 |  |
| [3.72](./sicp/#/21-3-5-streams.md#sicp-exercise-3-72){target=_top} | [exercise-3-72.test.scm](./sicp/docs/exercises/exercise-3-72.test.scm) | 3 | passed | rejected | 8.70 | 0.68 |  |
| [3.73](./sicp/#/21-3-5-streams.md#sicp-exercise-3-73){target=_top} | [exercise-3-73.test.scm](./sicp/docs/exercises/exercise-3-73.test.scm) | 3 | passed | rejected | 1.72 | 0.71 |  |
| [3.74](./sicp/#/21-3-5-streams.md#sicp-exercise-3-74){target=_top} | [exercise-3-74.test.scm](./sicp/docs/exercises/exercise-3-74.test.scm) | 3 | passed | rejected | 1.17 | 0.82 |  |
| [3.75](./sicp/#/21-3-5-streams.md#sicp-exercise-3-75){target=_top} | [exercise-3-75.test.scm](./sicp/docs/exercises/exercise-3-75.test.scm) | 3 | passed | rejected | 0.89 | 0.82 |  |
| [3.76](./sicp/#/21-3-5-streams.md#sicp-exercise-3-76){target=_top} | [exercise-3-76.test.scm](./sicp/docs/exercises/exercise-3-76.test.scm) | 3 | passed | rejected | 1.36 | 0.79 |  |
| [3.77](./sicp/#/21-3-5-streams.md#sicp-exercise-3-77){target=_top} | [exercise-3-77.test.scm](./sicp/docs/exercises/exercise-3-77.test.scm) | 3 | passed | rejected | 1.14 | 0.82 |  |
| [3.78](./sicp/#/21-3-5-streams.md#sicp-exercise-3-78){target=_top} | [exercise-3-78.test.scm](./sicp/docs/exercises/exercise-3-78.test.scm) | 3 | passed | rejected | 1.40 | 0.76 |  |
| [3.79](./sicp/#/21-3-5-streams.md#sicp-exercise-3-79){target=_top} | [exercise-3-79.test.scm](./sicp/docs/exercises/exercise-3-79.test.scm) | 3 | passed | rejected | 1.18 | 0.76 |  |
| [3.80](./sicp/#/21-3-5-streams.md#sicp-exercise-3-80){target=_top} | [exercise-3-80.test.scm](./sicp/docs/exercises/exercise-3-80.test.scm) | 3 | passed | rejected | 1.72 | 0.89 |  |
| [3.81](./sicp/#/21-3-5-streams.md#sicp-exercise-3-81){target=_top} | [exercise-3-81.test.scm](./sicp/docs/exercises/exercise-3-81.test.scm) | 3 | passed | rejected | 0.79 | 0.70 |  |
| [3.82](./sicp/#/21-3-5-streams.md#sicp-exercise-3-82){target=_top} | [exercise-3-82.test.scm](./sicp/docs/exercises/exercise-3-82.test.scm) | 3 | passed | rejected | 20.99 | 0.69 |  |
| [4.1](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-1){target=_top} | [exercise-4-1.test.scm](./sicp/docs/exercises/exercise-4-1.test.scm) | 3 | passed | rejected | 1.40 | 0.90 |  |
| [4.2](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-2){target=_top} | [exercise-4-2.test.scm](./sicp/docs/exercises/exercise-4-2.test.scm) | 3 | passed | rejected | 0.96 | 0.93 |  |
| [4.3](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-3){target=_top} | [exercise-4-3.test.scm](./sicp/docs/exercises/exercise-4-3.test.scm) | 3 | passed | rejected | 1.09 | 0.94 |  |
| [4.4](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-4){target=_top} | [exercise-4-4.test.scm](./sicp/docs/exercises/exercise-4-4.test.scm) | 3 | passed | rejected | 0.91 | 0.97 |  |
| [4.5](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-5){target=_top} | [exercise-4-5.test.scm](./sicp/docs/exercises/exercise-4-5.test.scm) | 3 | passed | rejected | 1.27 | 0.93 |  |
| [4.6](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-6){target=_top} | [exercise-4-6.test.scm](./sicp/docs/exercises/exercise-4-6.test.scm) | 3 | passed | rejected | 1.10 | 0.93 |  |
| [4.7](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-7){target=_top} | [exercise-4-7.test.scm](./sicp/docs/exercises/exercise-4-7.test.scm) | 3 | passed | rejected | 1.29 | 0.93 |  |
| [4.8](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-8){target=_top} | [exercise-4-8.test.scm](./sicp/docs/exercises/exercise-4-8.test.scm) | 3 | passed | rejected | 2.21 | 0.94 |  |
| [4.9](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-9){target=_top} | [exercise-4-9.test.scm](./sicp/docs/exercises/exercise-4-9.test.scm) | 3 | passed | rejected | 2.25 | 0.92 |  |
| [4.10](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-10){target=_top} | [exercise-4-10.test.scm](./sicp/docs/exercises/exercise-4-10.test.scm) | 3 | passed | rejected | 1.11 | 0.92 |  |
| [4.11](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-11){target=_top} | [exercise-4-11.test.scm](./sicp/docs/exercises/exercise-4-11.test.scm) | 3 | passed | rejected | 1.03 | 0.92 |  |
| [4.12](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-12){target=_top} | [exercise-4-12.test.scm](./sicp/docs/exercises/exercise-4-12.test.scm) | 3 | passed | rejected | 0.98 | 0.92 |  |
| [4.13](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-13){target=_top} | [exercise-4-13.test.scm](./sicp/docs/exercises/exercise-4-13.test.scm) | 3 | passed | rejected | 1.05 | 0.87 |  |
| [4.17](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-17){target=_top} | [exercise-4-17.test.scm](./sicp/docs/exercises/exercise-4-17.test.scm) | 3 | passed | rejected | 2.19 | 0.92 |  |
| [4.21](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-21){target=_top} | [exercise-4-21.test.scm](./sicp/docs/exercises/exercise-4-21.test.scm) | 3 | passed | rejected | 2.22 | 0.91 |  |
| [4.22](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-22){target=_top} | [exercise-4-22.test.scm](./sicp/docs/exercises/exercise-4-22.test.scm) | 3 | passed | rejected | 0.71 | 0.90 |  |
| [4.23](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-23){target=_top} | [exercise-4-23.test.scm](./sicp/docs/exercises/exercise-4-23.test.scm) | 3 | passed | rejected | 1.13 | 0.94 |  |
| [4.25](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-25){target=_top} | [exercise-4-25.test.scm](./sicp/docs/exercises/exercise-4-25.test.scm) | 3 | passed | rejected | 3.54 | 0.90 |  |
| [4.27](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-27){target=_top} | [exercise-4-27.test.scm](./sicp/docs/exercises/exercise-4-27.test.scm) | 3 | passed | rejected | 0.87 | 0.93 |  |
| [4.29](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-29){target=_top} | [exercise-4-29.test.scm](./sicp/docs/exercises/exercise-4-29.test.scm) | 3 | passed | rejected | 1.41 | 0.93 |  |
| [4.30](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-30){target=_top} | [exercise-4-30.test.scm](./sicp/docs/exercises/exercise-4-30.test.scm) | 3 | passed | rejected | 1.52 | 0.96 |  |
| [4.32](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-32){target=_top} | [exercise-4-32.test.scm](./sicp/docs/exercises/exercise-4-32.test.scm) | 3 | passed | rejected | 1.28 | 0.92 |  |
| [4.33](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-33){target=_top} | [exercise-4-33.test.scm](./sicp/docs/exercises/exercise-4-33.test.scm) | 3 | passed | rejected | 0.76 | 0.92 |  |
| [4.34](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-34){target=_top} | [exercise-4-34.test.scm](./sicp/docs/exercises/exercise-4-34.test.scm) | 3 | passed | rejected | 0.73 | 0.92 |  |
| [4.35](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-35){target=_top} | [exercise-4-35.test.scm](./sicp/docs/exercises/exercise-4-35.test.scm) | 3 | passed | rejected | 0.84 | 0.92 |  |
| [4.36](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-36){target=_top} | [exercise-4-36.test.scm](./sicp/docs/exercises/exercise-4-36.test.scm) | 3 | passed | rejected | 24.22 | 0.93 |  |
| [4.37](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-37){target=_top} | [exercise-4-37.test.scm](./sicp/docs/exercises/exercise-4-37.test.scm) | 3 | passed | rejected | 17.51 | 0.92 |  |
| [4.39](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-39){target=_top} | [exercise-4-39.test.scm](./sicp/docs/exercises/exercise-4-39.test.scm) | 3 | passed | rejected | 17.99 | 0.99 |  |
| [4.40](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-40){target=_top} | [exercise-4-40.test.scm](./sicp/docs/exercises/exercise-4-40.test.scm) | 3 | passed | rejected | 0.85 | 0.95 |  |
| [4.41](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-41){target=_top} | [exercise-4-41.test.scm](./sicp/docs/exercises/exercise-4-41.test.scm) | 3 | passed | rejected | 0.93 | 0.95 |  |
| [4.42](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-42){target=_top} | [exercise-4-42.test.scm](./sicp/docs/exercises/exercise-4-42.test.scm) | 3 | passed | rejected | 16.65 | 0.95 |  |
| [4.43](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-43){target=_top} | [exercise-4-43.test.scm](./sicp/docs/exercises/exercise-4-43.test.scm) | 3 | passed | rejected | 33.99 | 0.95 |  |
| [4.44](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-44){target=_top} | [exercise-4-44.test.scm](./sicp/docs/exercises/exercise-4-44.test.scm) | 3 | passed | rejected | 9.91 | 0.94 |  |
| [4.45](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-45){target=_top} | [exercise-4-45.test.scm](./sicp/docs/exercises/exercise-4-45.test.scm) | 4 | passed | rejected | 36.16 | 0.95 |  |
| [4.49](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-49){target=_top} | [exercise-4-49.test.scm](./sicp/docs/exercises/exercise-4-49.test.scm) | 4 | passed | rejected | 10.90 | 1.06 |  |
| [4.50](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-50){target=_top} | [exercise-4-50.test.scm](./sicp/docs/exercises/exercise-4-50.test.scm) | 3 | passed | rejected | 7.54 | 0.94 |  |
| [4.51](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-51){target=_top} | [exercise-4-51.test.scm](./sicp/docs/exercises/exercise-4-51.test.scm) | 3 | passed | rejected | 1.11 | 0.94 |  |
| [4.52](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-52){target=_top} | [exercise-4-52.test.scm](./sicp/docs/exercises/exercise-4-52.test.scm) | 3 | passed | rejected | 1.48 | 0.96 |  |
| [4.53](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-53){target=_top} | [exercise-4-53.test.scm](./sicp/docs/exercises/exercise-4-53.test.scm) | 3 | passed | rejected | 0.99 | 0.94 |  |
| [4.55](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-55){target=_top} | [exercise-4-55.test.scm](./sicp/docs/exercises/exercise-4-55.test.scm) | 3 | passed | rejected | 1.32 | 0.97 |  |
| [4.56](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-56){target=_top} | [exercise-4-56.test.scm](./sicp/docs/exercises/exercise-4-56.test.scm) | 3 | passed | rejected | 8.58 | 0.86 |  |
| [4.57](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-57){target=_top} | [exercise-4-57.test.scm](./sicp/docs/exercises/exercise-4-57.test.scm) | 3 | passed | rejected | 33.75 | 0.85 |  |
| [4.58](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-58){target=_top} | [exercise-4-58.test.scm](./sicp/docs/exercises/exercise-4-58.test.scm) | 3 | passed | rejected | 74.55 | 1.23 |  |
| [4.59](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-59){target=_top} | [exercise-4-59.test.scm](./sicp/docs/exercises/exercise-4-59.test.scm) | 3 | passed | rejected | 38.84 | 1.16 |  |
| [4.60](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-60){target=_top} | [exercise-4-60.test.scm](./sicp/docs/exercises/exercise-4-60.test.scm) | 3 | passed | rejected | 11.85 | 1.04 |  |
| [4.61](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-61){target=_top} | [exercise-4-61.test.scm](./sicp/docs/exercises/exercise-4-61.test.scm) | 3 | passed | rejected | 82.68 | 1.00 |  |
| [4.63](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-63){target=_top} | [exercise-4-63.test.scm](./sicp/docs/exercises/exercise-4-63.test.scm) | 3 | passed | rejected | 11.19 | 1.19 |  |
| [4.64](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-64){target=_top} | [exercise-4-64.test.scm](./sicp/docs/exercises/exercise-4-64.test.scm) | 3 | passed | rejected | 24.27 | 1.10 |  |
| [4.67](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-67){target=_top} | [exercise-4-67.test.scm](./sicp/docs/exercises/exercise-4-67.test.scm) | 3 | passed | rejected | 7.28 | 0.99 |  |
| [4.68](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-68){target=_top} | [exercise-4-68.test.scm](./sicp/docs/exercises/exercise-4-68.test.scm) | 3 | passed | rejected | 6.69 | 1.04 |  |
| [4.69](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-69){target=_top} | [exercise-4-69.test.scm](./sicp/docs/exercises/exercise-4-69.test.scm) | 3 | passed | rejected | 40.80 | 1.03 |  |
| [4.70](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-70){target=_top} | [exercise-4-70.test.scm](./sicp/docs/exercises/exercise-4-70.test.scm) | 3 | passed | rejected | 46.83 | 1.21 |  |
| [4.75](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-75){target=_top} | [exercise-4-75.test.scm](./sicp/docs/exercises/exercise-4-75.test.scm) | 3 | passed | rejected | 8.63 | 1.01 |  |
| [4.76](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-76){target=_top} | [exercise-4-76.test.scm](./sicp/docs/exercises/exercise-4-76.test.scm) | 3 | passed | rejected | 6.76 | 1.03 |  |
| [4.77](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-77){target=_top} | [exercise-4-77.test.scm](./sicp/docs/exercises/exercise-4-77.test.scm) | 3 | passed | rejected | 10.74 | 1.02 |  |
| [4.78](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-78){target=_top} | [exercise-4-78.test.scm](./sicp/docs/exercises/exercise-4-78.test.scm) | 3 | passed | rejected | 14.05 | 1.14 |  |
| [4.79](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-79){target=_top} | [exercise-4-79.test.scm](./sicp/docs/exercises/exercise-4-79.test.scm) | 3 | passed | rejected | 63.41 | 1.00 |  |
| [4.80](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-80){target=_top} | [exercise-4-80.test.scm](./sicp/docs/exercises/exercise-4-80.test.scm) | 4 | passed | rejected | 12.70 | 1.07 |  |
| [5.2](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-2){target=_top} | [exercise-5-2.test.scm](./sicp/docs/exercises/exercise-5-2.test.scm) | 3 | passed | rejected | 9.65 | 8.68 |  |
| [5.3](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-3){target=_top} | [exercise-5-3.test.scm](./sicp/docs/exercises/exercise-5-3.test.scm) | 3 | passed | rejected | 11.41 | 9.05 |  |
| [5.4](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-4){target=_top} | [exercise-5-4.test.scm](./sicp/docs/exercises/exercise-5-4.test.scm) | 3 | passed | rejected | 11.89 | 8.39 |  |
| [5.6](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-6){target=_top} | [exercise-5-6.test.scm](./sicp/docs/exercises/exercise-5-6.test.scm) | 4 | passed | rejected | 28.43 | 8.49 |  |
| [5.7](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-7){target=_top} | [exercise-5-7.test.scm](./sicp/docs/exercises/exercise-5-7.test.scm) | 3 | passed | rejected | 11.83 | 8.27 |  |
| [5.8](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-8){target=_top} | [exercise-5-8.test.scm](./sicp/docs/exercises/exercise-5-8.test.scm) | 3 | passed | rejected | 8.46 | 8.43 |  |
| [5.9](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-9){target=_top} | [exercise-5-9.test.scm](./sicp/docs/exercises/exercise-5-9.test.scm) | 3 | passed | rejected | 8.18 | 8.68 |  |
| [5.10](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-10){target=_top} | [exercise-5-10.test.scm](./sicp/docs/exercises/exercise-5-10.test.scm) | 3 | passed | rejected | 8.63 | 8.27 |  |
| [5.11](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-11){target=_top} | [exercise-5-11.test.scm](./sicp/docs/exercises/exercise-5-11.test.scm) | 3 | passed | rejected | 8.47 | 8.48 |  |
| [5.12](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-12){target=_top} | [exercise-5-12.test.scm](./sicp/docs/exercises/exercise-5-12.test.scm) | 3 | passed | rejected | 8.48 | 8.46 |  |
| [5.13](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-13){target=_top} | [exercise-5-13.test.scm](./sicp/docs/exercises/exercise-5-13.test.scm) | 3 | passed | rejected | 8.08 | 8.35 |  |
| [5.14](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-14){target=_top} | [exercise-5-14.test.scm](./sicp/docs/exercises/exercise-5-14.test.scm) | 3 | passed | rejected | 12.14 | 8.48 |  |
| [5.15](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-15){target=_top} | [exercise-5-15.test.scm](./sicp/docs/exercises/exercise-5-15.test.scm) | 3 | passed | rejected | 8.87 | 8.55 |  |
| [5.16](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-16){target=_top} | [exercise-5-16.test.scm](./sicp/docs/exercises/exercise-5-16.test.scm) | 3 | passed | rejected | 8.56 | 8.34 |  |
| [5.17](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-17){target=_top} | [exercise-5-17.test.scm](./sicp/docs/exercises/exercise-5-17.test.scm) | 3 | passed | rejected | 8.72 | 8.35 |  |
| [5.18](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-18){target=_top} | [exercise-5-18.test.scm](./sicp/docs/exercises/exercise-5-18.test.scm) | 3 | passed | rejected | 8.53 | 8.69 |  |
| [5.19](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-19){target=_top} | [exercise-5-19.test.scm](./sicp/docs/exercises/exercise-5-19.test.scm) | 3 | passed | rejected | 8.53 | 8.71 |  |
| [5.21](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-21){target=_top} | [exercise-5-21.test.scm](./sicp/docs/exercises/exercise-5-21.test.scm) | 4 | passed | rejected | 16.91 | 8.49 |  |
| [5.22](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-22){target=_top} | [exercise-5-22.test.scm](./sicp/docs/exercises/exercise-5-22.test.scm) | 4 | passed | rejected | 10.68 | 8.63 |  |
| [5.23](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-23){target=_top} | [exercise-5-23.test.scm](./sicp/docs/exercises/exercise-5-23.test.scm) | 3 | passed | rejected | 14.13 | 9.18 |  |
| [5.24](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-24){target=_top} | [exercise-5-24.test.scm](./sicp/docs/exercises/exercise-5-24.test.scm) | 3 | passed | rejected | 15.76 | 8.63 |  |
| [5.25](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-25){target=_top} | [exercise-5-25.test.scm](./sicp/docs/exercises/exercise-5-25.test.scm) | 3 | passed | rejected | 19.68 | 10.59 |  |
| [5.28](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-28){target=_top} | [exercise-5-28.test.scm](./sicp/docs/exercises/exercise-5-28.test.scm) | 3 | passed | rejected | 20.99 | 10.87 |  |
| [5.30](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-30){target=_top} | [exercise-5-30.test.scm](./sicp/docs/exercises/exercise-5-30.test.scm) | 3 | passed | rejected | 15.20 | 10.18 |  |
| [5.32](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-32){target=_top} | [exercise-5-32.test.scm](./sicp/docs/exercises/exercise-5-32.test.scm) | 3 | passed | rejected | 15.36 | 9.98 |  |
| [5.36](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-36){target=_top} | [exercise-5-36.test.scm](./sicp/docs/exercises/exercise-5-36.test.scm) | 3 | passed | rejected | 16.31 | 10.17 |  |
| [5.37](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-37){target=_top} | [exercise-5-37.test.scm](./sicp/docs/exercises/exercise-5-37.test.scm) | 3 | passed | rejected | 14.46 | 9.81 |  |
| [5.38](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-38){target=_top} | [exercise-5-38.test.scm](./sicp/docs/exercises/exercise-5-38.test.scm) | 3 | passed | rejected | 11.07 | 9.91 |  |
| [5.39](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-39){target=_top} | [exercise-5-39.test.scm](./sicp/docs/exercises/exercise-5-39.test.scm) | 3 | passed | rejected | 9.74 | 9.86 |  |
| [5.40](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-40){target=_top} | [exercise-5-40.test.scm](./sicp/docs/exercises/exercise-5-40.test.scm) | 3 | passed | rejected | 12.80 | 10.26 |  |
| [5.41](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-41){target=_top} | [exercise-5-41.test.scm](./sicp/docs/exercises/exercise-5-41.test.scm) | 3 | passed | rejected | 9.21 | 10.03 |  |
| [5.42](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-42){target=_top} | [exercise-5-42.test.scm](./sicp/docs/exercises/exercise-5-42.test.scm) | 3 | passed | rejected | 14.41 | 9.81 |  |
| [5.43](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-43){target=_top} | [exercise-5-43.test.scm](./sicp/docs/exercises/exercise-5-43.test.scm) | 3 | passed | rejected | 28.21 | 9.65 |  |
| [5.44](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-44){target=_top} | [exercise-5-44.test.scm](./sicp/docs/exercises/exercise-5-44.test.scm) | 3 | passed | rejected | 12.14 | 8.95 |  |
| [5.47](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-47){target=_top} | [exercise-5-47.test.scm](./sicp/docs/exercises/exercise-5-47.test.scm) | 3 | passed | rejected | 21.12 | 8.35 |  |
| [5.48](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-48){target=_top} | [exercise-5-48.test.scm](./sicp/docs/exercises/exercise-5-48.test.scm) | 3 | passed | rejected | 11.00 | 8.28 |  |
| [5.49](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-49){target=_top} | [exercise-5-49.test.scm](./sicp/docs/exercises/exercise-5-49.test.scm) | 3 | passed | rejected | 11.20 | 8.44 |  |
| [5.50](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-50){target=_top} | [exercise-5-50.test.scm](./sicp/docs/exercises/exercise-5-50.test.scm) | 4 | passed | rejected | 370.04 | 8.45 |  |
| [5.52](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-52){target=_top} | [exercise-5-52.test.scm](./sicp/docs/exercises/exercise-5-52.test.scm) | 3 | passed | rejected | 39.49 | 7.97 |  |

### Firefox: exercise results

| Exercise | Test file | Assertions | Corrected answer | Wrong answer | Corrected answer (s) | Wrong answer (s) | Limit or error |
| --- | --- | ---: | --- | --- | ---: | ---: | --- |
| [1.2](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-2){target=_top} | [exercise-1-2.test.scm](./sicp/docs/exercises/exercise-1-2.test.scm) | 1 | passed | rejected | 1.50 | 1.95 |  |
| [1.3](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-3){target=_top} | [exercise-1-3.test.scm](./sicp/docs/exercises/exercise-1-3.test.scm) | 5 | passed | rejected | 2.13 | 2.03 |  |
| [1.7](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-7){target=_top} | [exercise-1-7.test.scm](./sicp/docs/exercises/exercise-1-7.test.scm) | 3 | passed | rejected | 1.73 | 1.75 |  |
| [1.8](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-8){target=_top} | [exercise-1-8.test.scm](./sicp/docs/exercises/exercise-1-8.test.scm) | 3 | passed | rejected | 2.00 | 1.88 |  |
| [1.11](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-11){target=_top} | [exercise-1-11.test.scm](./sicp/docs/exercises/exercise-1-11.test.scm) | 3 | passed | rejected | 5.11 | 2.90 |  |
| [1.12](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-12){target=_top} | [exercise-1-12.test.scm](./sicp/docs/exercises/exercise-1-12.test.scm) | 4 | passed | rejected | 3.80 | 3.65 |  |
| [1.16](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-16){target=_top} | [exercise-1-16.test.scm](./sicp/docs/exercises/exercise-1-16.test.scm) | 4 | passed | rejected | 4.04 | 3.14 |  |
| [1.17](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-17){target=_top} | [exercise-1-17.test.scm](./sicp/docs/exercises/exercise-1-17.test.scm) | 3 | passed | rejected | 1.96 | 2.01 |  |
| [1.18](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-18){target=_top} | [exercise-1-18.test.scm](./sicp/docs/exercises/exercise-1-18.test.scm) | 3 | passed | rejected | 1.66 | 1.64 |  |
| [1.19](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-19){target=_top} | [exercise-1-19.test.scm](./sicp/docs/exercises/exercise-1-19.test.scm) | 2 | passed | rejected | 2.22 | 1.78 |  |
| [1.22](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-22){target=_top} | [exercise-1-22.test.scm](./sicp/docs/exercises/exercise-1-22.test.scm) | 1 | passed | rejected | 2.14 | 1.73 |  |
| [1.23](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-23){target=_top} | [exercise-1-23.test.scm](./sicp/docs/exercises/exercise-1-23.test.scm) | 1 | passed | rejected | 2.04 | 1.70 |  |
| [1.24](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-24){target=_top} | [exercise-1-24.test.scm](./sicp/docs/exercises/exercise-1-24.test.scm) | 1 | passed | rejected | 5.02 | 1.67 |  |
| [1.27](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-27){target=_top} | [exercise-1-27.test.scm](./sicp/docs/exercises/exercise-1-27.test.scm) | 1 | passed | rejected | 19.02 | 1.77 |  |
| [1.28](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-28){target=_top} | [exercise-1-28.test.scm](./sicp/docs/exercises/exercise-1-28.test.scm) | 1 | passed | rejected | 3.31 | 1.86 |  |
| [1.29](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-29){target=_top} | [exercise-1-29.test.scm](./sicp/docs/exercises/exercise-1-29.test.scm) | 3 | passed | rejected | 2.12 | 2.35 |  |
| [1.30](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-30){target=_top} | [exercise-1-30.test.scm](./sicp/docs/exercises/exercise-1-30.test.scm) | 3 | passed | rejected | 1.76 | 2.57 |  |
| [1.31](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-31){target=_top} | [exercise-1-31.test.scm](./sicp/docs/exercises/exercise-1-31.test.scm) | 3 | passed | rejected | 1.82 | 2.13 |  |
| [1.32](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-32){target=_top} | [exercise-1-32.test.scm](./sicp/docs/exercises/exercise-1-32.test.scm) | 3 | passed | rejected | 1.70 | 1.75 |  |
| [1.33](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-33){target=_top} | [exercise-1-33.test.scm](./sicp/docs/exercises/exercise-1-33.test.scm) | 1 | passed | rejected | 2.63 | 2.19 |  |
| [1.35](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-35){target=_top} | [exercise-1-35.test.scm](./sicp/docs/exercises/exercise-1-35.test.scm) | 1 | passed | rejected | 2.58 | 2.96 |  |
| [1.36](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-36){target=_top} | [exercise-1-36.test.scm](./sicp/docs/exercises/exercise-1-36.test.scm) | 1 | passed | rejected | 7.48 | 2.75 |  |
| [1.37](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-37){target=_top} | [exercise-1-37.test.scm](./sicp/docs/exercises/exercise-1-37.test.scm) | 1 | passed | rejected | 1.90 | 1.50 |  |
| [1.38](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-38){target=_top} | [exercise-1-38.test.scm](./sicp/docs/exercises/exercise-1-38.test.scm) | 1 | passed | rejected | 1.98 | 1.96 |  |
| [1.39](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-39){target=_top} | [exercise-1-39.test.scm](./sicp/docs/exercises/exercise-1-39.test.scm) | 1 | passed | rejected | 1.88 | 1.91 |  |
| [1.40](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-40){target=_top} | [exercise-1-40.test.scm](./sicp/docs/exercises/exercise-1-40.test.scm) | 1 | passed | rejected | 1.75 | 2.09 |  |
| [1.41](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-41){target=_top} | [exercise-1-41.test.scm](./sicp/docs/exercises/exercise-1-41.test.scm) | 1 | passed | rejected | 2.01 | 2.08 |  |
| [1.42](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-42){target=_top} | [exercise-1-42.test.scm](./sicp/docs/exercises/exercise-1-42.test.scm) | 2 | passed | rejected | 2.02 | 2.24 |  |
| [1.43](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-43){target=_top} | [exercise-1-43.test.scm](./sicp/docs/exercises/exercise-1-43.test.scm) | 3 | passed | rejected | 2.48 | 2.45 |  |
| [1.44](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-44){target=_top} | [exercise-1-44.test.scm](./sicp/docs/exercises/exercise-1-44.test.scm) | 1 | passed | rejected | 1.83 | 2.28 |  |
| [1.45](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-45){target=_top} | [exercise-1-45.test.scm](./sicp/docs/exercises/exercise-1-45.test.scm) | 1 | passed | rejected | 2.44 | 2.23 |  |
| [1.46](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-46){target=_top} | [exercise-1-46.test.scm](./sicp/docs/exercises/exercise-1-46.test.scm) | 1 | passed | rejected | 8.77 | 1.64 |  |
| [2.1](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-1){target=_top} | [exercise-2-1.test.scm](./sicp/docs/exercises/exercise-2-1.test.scm) | 3 | passed | rejected | 4.11 | 2.66 |  |
| [2.2](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-2){target=_top} | [exercise-2-2.test.scm](./sicp/docs/exercises/exercise-2-2.test.scm) | 2 | passed | rejected | 2.38 | 2.29 |  |
| [2.3](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-3){target=_top} | [exercise-2-3.test.scm](./sicp/docs/exercises/exercise-2-3.test.scm) | 1 | passed | rejected | 2.01 | 1.97 |  |
| [2.4](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-4){target=_top} | [exercise-2-4.test.scm](./sicp/docs/exercises/exercise-2-4.test.scm) | 1 | passed | rejected | 1.92 | 2.06 |  |
| [2.5](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-5){target=_top} | [exercise-2-5.test.scm](./sicp/docs/exercises/exercise-2-5.test.scm) | 2 | passed | rejected | 2.73 | 1.92 |  |
| [2.6](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-6){target=_top} | [exercise-2-6.test.scm](./sicp/docs/exercises/exercise-2-6.test.scm) | 1 | passed | rejected | 2.66 | 1.94 |  |
| [2.7](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-7){target=_top} | [exercise-2-7.test.scm](./sicp/docs/exercises/exercise-2-7.test.scm) | 1 | passed | rejected | 2.20 | 2.48 |  |
| [2.8](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-8){target=_top} | [exercise-2-8.test.scm](./sicp/docs/exercises/exercise-2-8.test.scm) | 1 | passed | rejected | 2.77 | 1.90 |  |
| [2.10](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-10){target=_top} | [exercise-2-10.test.scm](./sicp/docs/exercises/exercise-2-10.test.scm) | 1 | passed | rejected | 1.51 | 1.47 |  |
| [2.11](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-11){target=_top} | [exercise-2-11.test.scm](./sicp/docs/exercises/exercise-2-11.test.scm) | 1 | passed | rejected | 4.12 | 1.55 |  |
| [2.12](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-12){target=_top} | [exercise-2-12.test.scm](./sicp/docs/exercises/exercise-2-12.test.scm) | 1 | passed | rejected | 3.35 | 2.42 |  |
| [2.14](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-14){target=_top} | [exercise-2-14.test.scm](./sicp/docs/exercises/exercise-2-14.test.scm) | 1 | passed | rejected | 6.76 | 2.49 |  |
| [2.17](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-17){target=_top} | [exercise-2-17.test.scm](./sicp/docs/exercises/exercise-2-17.test.scm) | 2 | passed | rejected | 7.94 | 7.12 |  |
| [2.18](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-18){target=_top} | [exercise-2-18.test.scm](./sicp/docs/exercises/exercise-2-18.test.scm) | 3 | passed | rejected | 3.09 | 4.19 |  |
| [2.19](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-19){target=_top} | [exercise-2-19.test.scm](./sicp/docs/exercises/exercise-2-19.test.scm) | 3 | passed | rejected | 18.88 | 12.19 |  |
| [2.20](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-20){target=_top} | [exercise-2-20.test.scm](./sicp/docs/exercises/exercise-2-20.test.scm) | 3 | passed | rejected | 5.15 | 2.48 |  |
| [2.21](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-21){target=_top} | [exercise-2-21.test.scm](./sicp/docs/exercises/exercise-2-21.test.scm) | 3 | passed | rejected | 10.95 | 7.53 |  |
| [2.23](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-23){target=_top} | [exercise-2-23.test.scm](./sicp/docs/exercises/exercise-2-23.test.scm) | 2 | passed | rejected | 9.05 | 8.61 |  |
| [2.25](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-25){target=_top} | [exercise-2-25.test.scm](./sicp/docs/exercises/exercise-2-25.test.scm) | 1 | passed | rejected | 6.58 | 10.34 |  |
| [2.27](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-27){target=_top} | [exercise-2-27.test.scm](./sicp/docs/exercises/exercise-2-27.test.scm) | 3 | passed | rejected | 7.19 | 5.31 |  |
| [2.28](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-28){target=_top} | [exercise-2-28.test.scm](./sicp/docs/exercises/exercise-2-28.test.scm) | 3 | passed | rejected | 4.80 | 4.65 |  |
| [2.29](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-29){target=_top} | [exercise-2-29.test.scm](./sicp/docs/exercises/exercise-2-29.test.scm) | 1 | passed | rejected | 4.43 | 5.02 |  |
| [2.30](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-30){target=_top} | [exercise-2-30.test.scm](./sicp/docs/exercises/exercise-2-30.test.scm) | 2 | passed | rejected | 8.70 | 4.57 |  |
| [2.31](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-31){target=_top} | [exercise-2-31.test.scm](./sicp/docs/exercises/exercise-2-31.test.scm) | 2 | passed | rejected | 4.82 | 2.81 |  |
| [2.32](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-32){target=_top} | [exercise-2-32.test.scm](./sicp/docs/exercises/exercise-2-32.test.scm) | 3 | passed | rejected | 10.71 | 5.42 |  |
| [2.33](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-33){target=_top} | [exercise-2-33.test.scm](./sicp/docs/exercises/exercise-2-33.test.scm) | 1 | passed | rejected | 7.84 | 5.76 |  |
| [2.34](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-34){target=_top} | [exercise-2-34.test.scm](./sicp/docs/exercises/exercise-2-34.test.scm) | 3 | passed | rejected | 3.92 | 5.40 |  |
| [2.35](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-35){target=_top} | [exercise-2-35.test.scm](./sicp/docs/exercises/exercise-2-35.test.scm) | 2 | passed | rejected | 3.83 | 6.05 |  |
| [2.36](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-36){target=_top} | [exercise-2-36.test.scm](./sicp/docs/exercises/exercise-2-36.test.scm) | 1 | passed | rejected | 3.76 | 2.94 |  |
| [2.37](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-37){target=_top} | [exercise-2-37.test.scm](./sicp/docs/exercises/exercise-2-37.test.scm) | 1 | passed | rejected | 3.41 | 2.80 |  |
| [2.39](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-39){target=_top} | [exercise-2-39.test.scm](./sicp/docs/exercises/exercise-2-39.test.scm) | 2 | passed | rejected | 3.78 | 2.73 |  |
| [2.40](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-40){target=_top} | [exercise-2-40.test.scm](./sicp/docs/exercises/exercise-2-40.test.scm) | 1 | passed | rejected | 4.13 | 2.94 |  |
| [2.41](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-41){target=_top} | [exercise-2-41.test.scm](./sicp/docs/exercises/exercise-2-41.test.scm) | 1 | passed | rejected | 4.44 | 3.94 |  |
| [2.42](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-42){target=_top} | [exercise-2-42.test.scm](./sicp/docs/exercises/exercise-2-42.test.scm) | 4 | passed | rejected | 123.30 | 3.23 |  |
| [2.44](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-44){target=_top} | [exercise-2-44.test.scm](./sicp/docs/exercises/exercise-2-44.test.scm) | 1 | passed | rejected | 7.70 | 4.71 |  |
| [2.45](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-45){target=_top} | [exercise-2-45.test.scm](./sicp/docs/exercises/exercise-2-45.test.scm) | 1 | passed | rejected | 2.57 | 3.00 |  |
| [2.46](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-46){target=_top} | [exercise-2-46.test.scm](./sicp/docs/exercises/exercise-2-46.test.scm) | 1 | passed | rejected | 2.60 | 2.79 |  |
| [2.47](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-47){target=_top} | [exercise-2-47.test.scm](./sicp/docs/exercises/exercise-2-47.test.scm) | 1 | passed | rejected | 2.60 | 2.02 |  |
| [2.48](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-48){target=_top} | [exercise-2-48.test.scm](./sicp/docs/exercises/exercise-2-48.test.scm) | 1 | passed | rejected | 2.25 | 1.87 |  |
| [2.49](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-49){target=_top} | [exercise-2-49.test.scm](./sicp/docs/exercises/exercise-2-49.test.scm) | 1 | passed | rejected | 2.18 | 2.48 |  |
| [2.50](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-50){target=_top} | [exercise-2-50.test.scm](./sicp/docs/exercises/exercise-2-50.test.scm) | 1 | passed | rejected | 3.40 | 1.97 |  |
| [2.51](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-51){target=_top} | [exercise-2-51.test.scm](./sicp/docs/exercises/exercise-2-51.test.scm) | 1 | passed | rejected | 5.68 | 2.10 |  |
| [2.52](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-52){target=_top} | [exercise-2-52.test.scm](./sicp/docs/exercises/exercise-2-52.test.scm) | 1 | passed | rejected | 3.72 | 1.92 |  |
| [2.54](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-54){target=_top} | [exercise-2-54.test.scm](./sicp/docs/exercises/exercise-2-54.test.scm) | 3 | passed | rejected | 2.12 | 2.22 |  |
| [2.56](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-56){target=_top} | [exercise-2-56.test.scm](./sicp/docs/exercises/exercise-2-56.test.scm) | 1 | passed | rejected | 2.50 | 1.91 |  |
| [2.57](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-57){target=_top} | [exercise-2-57.test.scm](./sicp/docs/exercises/exercise-2-57.test.scm) | 1 | passed | rejected | 3.36 | 3.07 |  |
| [2.58](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-58){target=_top} | [exercise-2-58.test.scm](./sicp/docs/exercises/exercise-2-58.test.scm) | 1 | passed | rejected | 3.19 | 2.21 |  |
| [2.59](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-59){target=_top} | [exercise-2-59.test.scm](./sicp/docs/exercises/exercise-2-59.test.scm) | 2 | passed | rejected | 3.42 | 2.06 |  |
| [2.60](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-60){target=_top} | [exercise-2-60.test.scm](./sicp/docs/exercises/exercise-2-60.test.scm) | 1 | passed | rejected | 5.57 | 1.99 |  |
| [2.61](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-61){target=_top} | [exercise-2-61.test.scm](./sicp/docs/exercises/exercise-2-61.test.scm) | 3 | passed | rejected | 3.19 | 3.36 |  |
| [2.62](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-62){target=_top} | [exercise-2-62.test.scm](./sicp/docs/exercises/exercise-2-62.test.scm) | 2 | passed | rejected | 2.53 | 2.13 |  |
| [2.65](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-65){target=_top} | [exercise-2-65.test.scm](./sicp/docs/exercises/exercise-2-65.test.scm) | 1 | passed | rejected | 2.70 | 2.71 |  |
| [2.66](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-66){target=_top} | [exercise-2-66.test.scm](./sicp/docs/exercises/exercise-2-66.test.scm) | 1 | passed | rejected | 1.87 | 2.56 |  |
| [2.68](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-68){target=_top} | [exercise-2-68.test.scm](./sicp/docs/exercises/exercise-2-68.test.scm) | 1 | passed | rejected | 2.54 | 1.81 |  |
| [2.69](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-69){target=_top} | [exercise-2-69.test.scm](./sicp/docs/exercises/exercise-2-69.test.scm) | 1 | passed | rejected | 2.45 | 1.75 |  |
| [2.73](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-73){target=_top} | [exercise-2-73.test.scm](./sicp/docs/exercises/exercise-2-73.test.scm) | 1 | passed | rejected | 2.78 | 1.77 |  |
| [2.74](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-74){target=_top} | [exercise-2-74.test.scm](./sicp/docs/exercises/exercise-2-74.test.scm) | 1 | passed | rejected | 1.66 | 1.68 |  |
| [2.75](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-75){target=_top} | [exercise-2-75.test.scm](./sicp/docs/exercises/exercise-2-75.test.scm) | 1 | passed | rejected | 2.23 | 1.51 |  |
| [2.78](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-78){target=_top} | [exercise-2-78.test.scm](./sicp/docs/exercises/exercise-2-78.test.scm) | 1 | passed | rejected | 1.61 | 1.55 |  |
| [2.79](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-79){target=_top} | [exercise-2-79.test.scm](./sicp/docs/exercises/exercise-2-79.test.scm) | 1 | passed | rejected | 2.31 | 1.56 |  |
| [2.80](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-80){target=_top} | [exercise-2-80.test.scm](./sicp/docs/exercises/exercise-2-80.test.scm) | 1 | passed | rejected | 2.60 | 2.03 |  |
| [2.81](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-81){target=_top} | [exercise-2-81.test.scm](./sicp/docs/exercises/exercise-2-81.test.scm) | 1 | passed | rejected | 3.11 | 1.52 |  |
| [2.82](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-82){target=_top} | [exercise-2-82.test.scm](./sicp/docs/exercises/exercise-2-82.test.scm) | 1 | passed | rejected | 5.86 | 1.64 |  |
| [2.83](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-83){target=_top} | [exercise-2-83.test.scm](./sicp/docs/exercises/exercise-2-83.test.scm) | 1 | passed | rejected | 2.31 | 1.57 |  |
| [2.84](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-84){target=_top} | [exercise-2-84.test.scm](./sicp/docs/exercises/exercise-2-84.test.scm) | 1 | passed | rejected | 1.90 | 1.64 |  |
| [2.85](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-85){target=_top} | [exercise-2-85.test.scm](./sicp/docs/exercises/exercise-2-85.test.scm) | 1 | passed | rejected | 3.29 | 1.77 |  |
| [2.86](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-86){target=_top} | [exercise-2-86.test.scm](./sicp/docs/exercises/exercise-2-86.test.scm) | 1 | passed | rejected | 2.53 | 1.57 |  |
| [2.87](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-87){target=_top} | [exercise-2-87.test.scm](./sicp/docs/exercises/exercise-2-87.test.scm) | 1 | passed | rejected | 1.68 | 1.71 |  |
| [2.88](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-88){target=_top} | [exercise-2-88.test.scm](./sicp/docs/exercises/exercise-2-88.test.scm) | 1 | passed | rejected | 3.90 | 2.08 |  |
| [2.89](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-89){target=_top} | [exercise-2-89.test.scm](./sicp/docs/exercises/exercise-2-89.test.scm) | 1 | passed | rejected | 2.10 | 1.76 |  |
| [2.90](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-90){target=_top} | [exercise-2-90.test.scm](./sicp/docs/exercises/exercise-2-90.test.scm) | 1 | passed | rejected | 2.67 | 1.47 |  |
| [2.91](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-91){target=_top} | [exercise-2-91.test.scm](./sicp/docs/exercises/exercise-2-91.test.scm) | 1 | passed | rejected | 4.25 | 1.10 |  |
| [2.92](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-92){target=_top} | [exercise-2-92.test.scm](./sicp/docs/exercises/exercise-2-92.test.scm) | 1 | passed | rejected | 2.81 | 1.54 |  |
| [2.93](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-93){target=_top} | [exercise-2-93.test.scm](./sicp/docs/exercises/exercise-2-93.test.scm) | 1 | passed | rejected | 6.14 | 1.54 |  |
| [2.94](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-94){target=_top} | [exercise-2-94.test.scm](./sicp/docs/exercises/exercise-2-94.test.scm) | 1 | passed | rejected | 10.59 | 1.20 |  |
| [2.95](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-95){target=_top} | [exercise-2-95.test.scm](./sicp/docs/exercises/exercise-2-95.test.scm) | 1 | passed | rejected | 18.25 | 1.74 |  |
| [2.96](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-96){target=_top} | [exercise-2-96.test.scm](./sicp/docs/exercises/exercise-2-96.test.scm) | 1 | passed | rejected | 19.33 | 1.25 |  |
| [2.97](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-97){target=_top} | [exercise-2-97.test.scm](./sicp/docs/exercises/exercise-2-97.test.scm) | 1 | passed | rejected | 22.80 | 1.00 |  |
| [3.1](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-1){target=_top} | [exercise-3-1.test.scm](./sicp/docs/exercises/exercise-3-1.test.scm) | 3 | passed | rejected | 1.19 | 1.22 |  |
| [3.2](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-2){target=_top} | [exercise-3-2.test.scm](./sicp/docs/exercises/exercise-3-2.test.scm) | 3 | passed | rejected | 1.15 | 1.32 |  |
| [3.3](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-3){target=_top} | [exercise-3-3.test.scm](./sicp/docs/exercises/exercise-3-3.test.scm) | 3 | passed | rejected | 1.20 | 1.18 |  |
| [3.4](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-4){target=_top} | [exercise-3-4.test.scm](./sicp/docs/exercises/exercise-3-4.test.scm) | 3 | passed | rejected | 1.60 | 1.88 |  |
| [3.5](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-5){target=_top} | [exercise-3-5.test.scm](./sicp/docs/exercises/exercise-3-5.test.scm) | 3 | passed | rejected | 37.12 | 1.54 |  |
| [3.6](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-6){target=_top} | [exercise-3-6.test.scm](./sicp/docs/exercises/exercise-3-6.test.scm) | 3 | passed | rejected | 1.34 | 1.18 |  |
| [3.7](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-7){target=_top} | [exercise-3-7.test.scm](./sicp/docs/exercises/exercise-3-7.test.scm) | 3 | passed | rejected | 1.13 | 1.51 |  |
| [3.8](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-8){target=_top} | [exercise-3-8.test.scm](./sicp/docs/exercises/exercise-3-8.test.scm) | 3 | passed | rejected | 1.07 | 1.04 |  |
| [3.17](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-17){target=_top} | [exercise-3-17.test.scm](./sicp/docs/exercises/exercise-3-17.test.scm) | 3 | passed | rejected | 1.24 | 1.00 |  |
| [3.18](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-18){target=_top} | [exercise-3-18.test.scm](./sicp/docs/exercises/exercise-3-18.test.scm) | 3 | passed | rejected | 1.08 | 1.04 |  |
| [3.19](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-19){target=_top} | [exercise-3-19.test.scm](./sicp/docs/exercises/exercise-3-19.test.scm) | 3 | passed | rejected | 0.98 | 0.98 |  |
| [3.21](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-21){target=_top} | [exercise-3-21.test.scm](./sicp/docs/exercises/exercise-3-21.test.scm) | 3 | passed | rejected | 1.32 | 1.01 |  |
| [3.22](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-22){target=_top} | [exercise-3-22.test.scm](./sicp/docs/exercises/exercise-3-22.test.scm) | 3 | passed | rejected | 1.94 | 1.00 |  |
| [3.23](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-23){target=_top} | [exercise-3-23.test.scm](./sicp/docs/exercises/exercise-3-23.test.scm) | 3 | passed | rejected | 1.69 | 1.02 |  |
| [3.24](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-24){target=_top} | [exercise-3-24.test.scm](./sicp/docs/exercises/exercise-3-24.test.scm) | 3 | passed | rejected | 0.94 | 0.95 |  |
| [3.25](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-25){target=_top} | [exercise-3-25.test.scm](./sicp/docs/exercises/exercise-3-25.test.scm) | 3 | passed | rejected | 1.25 | 1.03 |  |
| [3.26](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-26){target=_top} | [exercise-3-26.test.scm](./sicp/docs/exercises/exercise-3-26.test.scm) | 3 | passed | rejected | 1.16 | 0.95 |  |
| [3.28](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-28){target=_top} | [exercise-3-28.test.scm](./sicp/docs/exercises/exercise-3-28.test.scm) | 3 | passed | rejected | 2.34 | 1.05 |  |
| [3.29](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-29){target=_top} | [exercise-3-29.test.scm](./sicp/docs/exercises/exercise-3-29.test.scm) | 3 | passed | rejected | 3.94 | 1.01 |  |
| [3.30](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-30){target=_top} | [exercise-3-30.test.scm](./sicp/docs/exercises/exercise-3-30.test.scm) | 3 | passed | rejected | 7.37 | 1.04 |  |
| [3.33](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-33){target=_top} | [exercise-3-33.test.scm](./sicp/docs/exercises/exercise-3-33.test.scm) | 3 | passed | rejected | 2.75 | 0.97 |  |
| [3.35](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-35){target=_top} | [exercise-3-35.test.scm](./sicp/docs/exercises/exercise-3-35.test.scm) | 3 | passed | rejected | 1.64 | 0.95 |  |
| [3.37](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-37){target=_top} | [exercise-3-37.test.scm](./sicp/docs/exercises/exercise-3-37.test.scm) | 3 | passed | rejected | 3.58 | 0.97 |  |
| [3.47](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-47){target=_top} | [exercise-3-47.test.scm](./sicp/docs/exercises/exercise-3-47.test.scm) | 4 | passed | rejected | 1.17 | 1.08 |  |
| [3.48](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-48){target=_top} | [exercise-3-48.test.scm](./sicp/docs/exercises/exercise-3-48.test.scm) | 3 | passed | rejected | 1.53 | 1.02 |  |
| [3.50](./sicp/#/21-3-5-streams.md#sicp-exercise-3-50){target=_top} | [exercise-3-50.test.scm](./sicp/docs/exercises/exercise-3-50.test.scm) | 3 | passed | rejected | 1.79 | 1.12 |  |
| [3.54](./sicp/#/21-3-5-streams.md#sicp-exercise-3-54){target=_top} | [exercise-3-54.test.scm](./sicp/docs/exercises/exercise-3-54.test.scm) | 3 | passed | rejected | 1.72 | 1.15 |  |
| [3.55](./sicp/#/21-3-5-streams.md#sicp-exercise-3-55){target=_top} | [exercise-3-55.test.scm](./sicp/docs/exercises/exercise-3-55.test.scm) | 3 | passed | rejected | 1.79 | 1.08 |  |
| [3.56](./sicp/#/21-3-5-streams.md#sicp-exercise-3-56){target=_top} | [exercise-3-56.test.scm](./sicp/docs/exercises/exercise-3-56.test.scm) | 3 | passed | rejected | 2.76 | 1.47 |  |
| [3.59](./sicp/#/21-3-5-streams.md#sicp-exercise-3-59){target=_top} | [exercise-3-59.test.scm](./sicp/docs/exercises/exercise-3-59.test.scm) | 3 | passed | rejected | 2.93 | 1.63 |  |
| [3.60](./sicp/#/21-3-5-streams.md#sicp-exercise-3-60){target=_top} | [exercise-3-60.test.scm](./sicp/docs/exercises/exercise-3-60.test.scm) | 3 | passed | rejected | 7.33 | 1.14 |  |
| [3.61](./sicp/#/21-3-5-streams.md#sicp-exercise-3-61){target=_top} | [exercise-3-61.test.scm](./sicp/docs/exercises/exercise-3-61.test.scm) | 3 | passed | rejected | 4.24 | 1.21 |  |
| [3.62](./sicp/#/21-3-5-streams.md#sicp-exercise-3-62){target=_top} | [exercise-3-62.test.scm](./sicp/docs/exercises/exercise-3-62.test.scm) | 3 | passed | rejected | 7.18 | 1.23 |  |
| [3.64](./sicp/#/21-3-5-streams.md#sicp-exercise-3-64){target=_top} | [exercise-3-64.test.scm](./sicp/docs/exercises/exercise-3-64.test.scm) | 3 | passed | rejected | 1.40 | 1.34 |  |
| [3.65](./sicp/#/21-3-5-streams.md#sicp-exercise-3-65){target=_top} | [exercise-3-65.test.scm](./sicp/docs/exercises/exercise-3-65.test.scm) | 3 | passed | rejected | 3.72 | 0.90 |  |
| [3.67](./sicp/#/21-3-5-streams.md#sicp-exercise-3-67){target=_top} | [exercise-3-67.test.scm](./sicp/docs/exercises/exercise-3-67.test.scm) | 3 | passed | rejected | 3.02 | 0.93 |  |
| [3.69](./sicp/#/21-3-5-streams.md#sicp-exercise-3-69){target=_top} | [exercise-3-69.test.scm](./sicp/docs/exercises/exercise-3-69.test.scm) | 3 | passed | rejected | 5.62 | 1.05 |  |
| [3.70](./sicp/#/21-3-5-streams.md#sicp-exercise-3-70){target=_top} | [exercise-3-70.test.scm](./sicp/docs/exercises/exercise-3-70.test.scm) | 3 | passed | rejected | 1.83 | 1.23 |  |
| [3.71](./sicp/#/21-3-5-streams.md#sicp-exercise-3-71){target=_top} | [exercise-3-71.test.scm](./sicp/docs/exercises/exercise-3-71.test.scm) | 3 | passed | rejected | 6.91 | 0.93 |  |
| [3.72](./sicp/#/21-3-5-streams.md#sicp-exercise-3-72){target=_top} | [exercise-3-72.test.scm](./sicp/docs/exercises/exercise-3-72.test.scm) | 3 | passed | rejected | 14.85 | 0.94 |  |
| [3.73](./sicp/#/21-3-5-streams.md#sicp-exercise-3-73){target=_top} | [exercise-3-73.test.scm](./sicp/docs/exercises/exercise-3-73.test.scm) | 3 | passed | rejected | 2.79 | 1.01 |  |
| [3.74](./sicp/#/21-3-5-streams.md#sicp-exercise-3-74){target=_top} | [exercise-3-74.test.scm](./sicp/docs/exercises/exercise-3-74.test.scm) | 3 | passed | rejected | 1.97 | 1.28 |  |
| [3.75](./sicp/#/21-3-5-streams.md#sicp-exercise-3-75){target=_top} | [exercise-3-75.test.scm](./sicp/docs/exercises/exercise-3-75.test.scm) | 3 | passed | rejected | 1.25 | 1.03 |  |
| [3.76](./sicp/#/21-3-5-streams.md#sicp-exercise-3-76){target=_top} | [exercise-3-76.test.scm](./sicp/docs/exercises/exercise-3-76.test.scm) | 3 | passed | rejected | 2.01 | 1.03 |  |
| [3.77](./sicp/#/21-3-5-streams.md#sicp-exercise-3-77){target=_top} | [exercise-3-77.test.scm](./sicp/docs/exercises/exercise-3-77.test.scm) | 3 | passed | rejected | 1.80 | 1.02 |  |
| [3.78](./sicp/#/21-3-5-streams.md#sicp-exercise-3-78){target=_top} | [exercise-3-78.test.scm](./sicp/docs/exercises/exercise-3-78.test.scm) | 3 | passed | rejected | 2.36 | 1.06 |  |
| [3.79](./sicp/#/21-3-5-streams.md#sicp-exercise-3-79){target=_top} | [exercise-3-79.test.scm](./sicp/docs/exercises/exercise-3-79.test.scm) | 3 | passed | rejected | 2.00 | 0.97 |  |
| [3.80](./sicp/#/21-3-5-streams.md#sicp-exercise-3-80){target=_top} | [exercise-3-80.test.scm](./sicp/docs/exercises/exercise-3-80.test.scm) | 3 | passed | rejected | 3.94 | 1.26 |  |
| [3.81](./sicp/#/21-3-5-streams.md#sicp-exercise-3-81){target=_top} | [exercise-3-81.test.scm](./sicp/docs/exercises/exercise-3-81.test.scm) | 3 | passed | rejected | 1.98 | 2.13 |  |
| [3.82](./sicp/#/21-3-5-streams.md#sicp-exercise-3-82){target=_top} | [exercise-3-82.test.scm](./sicp/docs/exercises/exercise-3-82.test.scm) | 3 | passed | rejected | 42.98 | 1.35 |  |
| [4.1](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-1){target=_top} | [exercise-4-1.test.scm](./sicp/docs/exercises/exercise-4-1.test.scm) | 3 | passed | rejected | 2.49 | 1.48 |  |
| [4.2](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-2){target=_top} | [exercise-4-2.test.scm](./sicp/docs/exercises/exercise-4-2.test.scm) | 3 | passed | rejected | 1.65 | 1.48 |  |
| [4.3](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-3){target=_top} | [exercise-4-3.test.scm](./sicp/docs/exercises/exercise-4-3.test.scm) | 3 | passed | rejected | 1.87 | 1.48 |  |
| [4.4](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-4){target=_top} | [exercise-4-4.test.scm](./sicp/docs/exercises/exercise-4-4.test.scm) | 3 | passed | rejected | 1.49 | 1.52 |  |
| [4.5](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-5){target=_top} | [exercise-4-5.test.scm](./sicp/docs/exercises/exercise-4-5.test.scm) | 3 | passed | rejected | 2.27 | 1.59 |  |
| [4.6](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-6){target=_top} | [exercise-4-6.test.scm](./sicp/docs/exercises/exercise-4-6.test.scm) | 3 | passed | rejected | 1.90 | 1.50 |  |
| [4.7](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-7){target=_top} | [exercise-4-7.test.scm](./sicp/docs/exercises/exercise-4-7.test.scm) | 3 | passed | rejected | 2.30 | 1.51 |  |
| [4.8](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-8){target=_top} | [exercise-4-8.test.scm](./sicp/docs/exercises/exercise-4-8.test.scm) | 3 | passed | rejected | 3.84 | 1.63 |  |
| [4.9](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-9){target=_top} | [exercise-4-9.test.scm](./sicp/docs/exercises/exercise-4-9.test.scm) | 3 | passed | rejected | 4.25 | 1.69 |  |
| [4.10](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-10){target=_top} | [exercise-4-10.test.scm](./sicp/docs/exercises/exercise-4-10.test.scm) | 3 | passed | rejected | 2.04 | 1.39 |  |
| [4.11](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-11){target=_top} | [exercise-4-11.test.scm](./sicp/docs/exercises/exercise-4-11.test.scm) | 3 | passed | rejected | 1.82 | 1.55 |  |
| [4.12](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-12){target=_top} | [exercise-4-12.test.scm](./sicp/docs/exercises/exercise-4-12.test.scm) | 3 | passed | rejected | 1.54 | 1.37 |  |
| [4.13](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-13){target=_top} | [exercise-4-13.test.scm](./sicp/docs/exercises/exercise-4-13.test.scm) | 3 | passed | rejected | 1.64 | 1.24 |  |
| [4.17](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-17){target=_top} | [exercise-4-17.test.scm](./sicp/docs/exercises/exercise-4-17.test.scm) | 3 | passed | rejected | 3.11 | 1.19 |  |
| [4.21](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-21){target=_top} | [exercise-4-21.test.scm](./sicp/docs/exercises/exercise-4-21.test.scm) | 3 | passed | rejected | 3.15 | 1.15 |  |
| [4.22](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-22){target=_top} | [exercise-4-22.test.scm](./sicp/docs/exercises/exercise-4-22.test.scm) | 3 | passed | rejected | 1.06 | 1.24 |  |
| [4.23](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-23){target=_top} | [exercise-4-23.test.scm](./sicp/docs/exercises/exercise-4-23.test.scm) | 3 | passed | rejected | 1.75 | 1.21 |  |
| [4.25](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-25){target=_top} | [exercise-4-25.test.scm](./sicp/docs/exercises/exercise-4-25.test.scm) | 3 | passed | rejected | 5.18 | 1.22 |  |
| [4.27](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-27){target=_top} | [exercise-4-27.test.scm](./sicp/docs/exercises/exercise-4-27.test.scm) | 3 | passed | rejected | 1.23 | 1.20 |  |
| [4.29](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-29){target=_top} | [exercise-4-29.test.scm](./sicp/docs/exercises/exercise-4-29.test.scm) | 3 | passed | rejected | 1.91 | 1.22 |  |
| [4.30](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-30){target=_top} | [exercise-4-30.test.scm](./sicp/docs/exercises/exercise-4-30.test.scm) | 3 | passed | rejected | 2.14 | 1.18 |  |
| [4.32](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-32){target=_top} | [exercise-4-32.test.scm](./sicp/docs/exercises/exercise-4-32.test.scm) | 3 | passed | rejected | 1.81 | 1.19 |  |
| [4.33](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-33){target=_top} | [exercise-4-33.test.scm](./sicp/docs/exercises/exercise-4-33.test.scm) | 3 | passed | rejected | 1.05 | 1.19 |  |
| [4.34](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-34){target=_top} | [exercise-4-34.test.scm](./sicp/docs/exercises/exercise-4-34.test.scm) | 3 | passed | rejected | 1.01 | 1.16 |  |
| [4.35](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-35){target=_top} | [exercise-4-35.test.scm](./sicp/docs/exercises/exercise-4-35.test.scm) | 3 | passed | rejected | 1.14 | 1.17 |  |
| [4.36](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-36){target=_top} | [exercise-4-36.test.scm](./sicp/docs/exercises/exercise-4-36.test.scm) | 3 | passed | rejected | 34.39 | 1.19 |  |
| [4.37](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-37){target=_top} | [exercise-4-37.test.scm](./sicp/docs/exercises/exercise-4-37.test.scm) | 3 | passed | rejected | 24.29 | 1.22 |  |
| [4.39](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-39){target=_top} | [exercise-4-39.test.scm](./sicp/docs/exercises/exercise-4-39.test.scm) | 3 | passed | rejected | 24.59 | 1.20 |  |
| [4.40](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-40){target=_top} | [exercise-4-40.test.scm](./sicp/docs/exercises/exercise-4-40.test.scm) | 3 | passed | rejected | 1.17 | 1.20 |  |
| [4.41](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-41){target=_top} | [exercise-4-41.test.scm](./sicp/docs/exercises/exercise-4-41.test.scm) | 3 | passed | rejected | 1.19 | 1.19 |  |
| [4.42](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-42){target=_top} | [exercise-4-42.test.scm](./sicp/docs/exercises/exercise-4-42.test.scm) | 3 | passed | rejected | 23.02 | 1.20 |  |
| [4.43](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-43){target=_top} | [exercise-4-43.test.scm](./sicp/docs/exercises/exercise-4-43.test.scm) | 3 | passed | rejected | 45.29 | 1.17 |  |
| [4.44](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-44){target=_top} | [exercise-4-44.test.scm](./sicp/docs/exercises/exercise-4-44.test.scm) | 3 | passed | rejected | 13.87 | 1.20 |  |
| [4.45](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-45){target=_top} | [exercise-4-45.test.scm](./sicp/docs/exercises/exercise-4-45.test.scm) | 4 | passed | rejected | 51.56 | 1.28 |  |
| [4.49](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-49){target=_top} | [exercise-4-49.test.scm](./sicp/docs/exercises/exercise-4-49.test.scm) | 4 | passed | rejected | 15.47 | 1.29 |  |
| [4.50](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-50){target=_top} | [exercise-4-50.test.scm](./sicp/docs/exercises/exercise-4-50.test.scm) | 3 | passed | rejected | 10.38 | 1.22 |  |
| [4.51](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-51){target=_top} | [exercise-4-51.test.scm](./sicp/docs/exercises/exercise-4-51.test.scm) | 3 | passed | rejected | 1.79 | 1.27 |  |
| [4.52](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-52){target=_top} | [exercise-4-52.test.scm](./sicp/docs/exercises/exercise-4-52.test.scm) | 3 | passed | rejected | 2.08 | 1.23 |  |
| [4.53](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-53){target=_top} | [exercise-4-53.test.scm](./sicp/docs/exercises/exercise-4-53.test.scm) | 3 | passed | rejected | 1.36 | 1.17 |  |
| [4.55](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-55){target=_top} | [exercise-4-55.test.scm](./sicp/docs/exercises/exercise-4-55.test.scm) | 3 | passed | rejected | 1.61 | 1.19 |  |
| [4.56](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-56){target=_top} | [exercise-4-56.test.scm](./sicp/docs/exercises/exercise-4-56.test.scm) | 3 | passed | rejected | 10.97 | 1.06 |  |
| [4.57](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-57){target=_top} | [exercise-4-57.test.scm](./sicp/docs/exercises/exercise-4-57.test.scm) | 3 | passed | rejected | 42.73 | 1.13 |  |
| [4.58](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-58){target=_top} | [exercise-4-58.test.scm](./sicp/docs/exercises/exercise-4-58.test.scm) | 3 | passed | rejected | 97.92 | 1.07 |  |
| [4.59](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-59){target=_top} | [exercise-4-59.test.scm](./sicp/docs/exercises/exercise-4-59.test.scm) | 3 | passed | rejected | 51.44 | 1.07 |  |
| [4.60](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-60){target=_top} | [exercise-4-60.test.scm](./sicp/docs/exercises/exercise-4-60.test.scm) | 3 | passed | rejected | 17.19 | 1.08 |  |
| [4.61](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-61){target=_top} | [exercise-4-61.test.scm](./sicp/docs/exercises/exercise-4-61.test.scm) | 3 | passed | rejected | 109.54 | 1.09 |  |
| [4.63](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-63){target=_top} | [exercise-4-63.test.scm](./sicp/docs/exercises/exercise-4-63.test.scm) | 3 | passed | rejected | 14.55 | 1.04 |  |
| [4.64](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-64){target=_top} | [exercise-4-64.test.scm](./sicp/docs/exercises/exercise-4-64.test.scm) | 3 | passed | rejected | 33.24 | 1.04 |  |
| [4.67](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-67){target=_top} | [exercise-4-67.test.scm](./sicp/docs/exercises/exercise-4-67.test.scm) | 3 | passed | rejected | 9.01 | 1.05 |  |
| [4.68](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-68){target=_top} | [exercise-4-68.test.scm](./sicp/docs/exercises/exercise-4-68.test.scm) | 3 | passed | rejected | 8.48 | 1.07 |  |
| [4.69](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-69){target=_top} | [exercise-4-69.test.scm](./sicp/docs/exercises/exercise-4-69.test.scm) | 3 | passed | rejected | 53.77 | 1.21 |  |
| [4.70](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-70){target=_top} | [exercise-4-70.test.scm](./sicp/docs/exercises/exercise-4-70.test.scm) | 3 | passed | rejected | 62.59 | 1.04 |  |
| [4.75](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-75){target=_top} | [exercise-4-75.test.scm](./sicp/docs/exercises/exercise-4-75.test.scm) | 3 | passed | rejected | 11.51 | 1.10 |  |
| [4.76](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-76){target=_top} | [exercise-4-76.test.scm](./sicp/docs/exercises/exercise-4-76.test.scm) | 3 | passed | rejected | 10.13 | 1.06 |  |
| [4.77](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-77){target=_top} | [exercise-4-77.test.scm](./sicp/docs/exercises/exercise-4-77.test.scm) | 3 | passed | rejected | 15.32 | 1.37 |  |
| [4.78](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-78){target=_top} | [exercise-4-78.test.scm](./sicp/docs/exercises/exercise-4-78.test.scm) | 3 | passed | rejected | 19.49 | 1.16 |  |
| [4.79](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-79){target=_top} | [exercise-4-79.test.scm](./sicp/docs/exercises/exercise-4-79.test.scm) | 3 | passed | rejected | 84.95 | 1.13 |  |
| [4.80](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-80){target=_top} | [exercise-4-80.test.scm](./sicp/docs/exercises/exercise-4-80.test.scm) | 4 | passed | rejected | 16.29 | 1.08 |  |
| [5.2](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-2){target=_top} | [exercise-5-2.test.scm](./sicp/docs/exercises/exercise-5-2.test.scm) | 3 | passed | rejected | 13.77 | 11.67 |  |
| [5.3](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-3){target=_top} | [exercise-5-3.test.scm](./sicp/docs/exercises/exercise-5-3.test.scm) | 3 | passed | rejected | 15.47 | 11.75 |  |
| [5.4](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-4){target=_top} | [exercise-5-4.test.scm](./sicp/docs/exercises/exercise-5-4.test.scm) | 3 | passed | rejected | 16.76 | 12.19 |  |
| [5.6](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-6){target=_top} | [exercise-5-6.test.scm](./sicp/docs/exercises/exercise-5-6.test.scm) | 4 | passed | rejected | 39.48 | 12.15 |  |
| [5.7](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-7){target=_top} | [exercise-5-7.test.scm](./sicp/docs/exercises/exercise-5-7.test.scm) | 3 | passed | rejected | 16.59 | 11.80 |  |
| [5.8](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-8){target=_top} | [exercise-5-8.test.scm](./sicp/docs/exercises/exercise-5-8.test.scm) | 3 | passed | rejected | 11.66 | 12.02 |  |
| [5.9](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-9){target=_top} | [exercise-5-9.test.scm](./sicp/docs/exercises/exercise-5-9.test.scm) | 3 | passed | rejected | 11.79 | 11.87 |  |
| [5.10](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-10){target=_top} | [exercise-5-10.test.scm](./sicp/docs/exercises/exercise-5-10.test.scm) | 3 | passed | rejected | 12.30 | 11.75 |  |
| [5.11](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-11){target=_top} | [exercise-5-11.test.scm](./sicp/docs/exercises/exercise-5-11.test.scm) | 3 | passed | rejected | 12.13 | 11.86 |  |
| [5.12](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-12){target=_top} | [exercise-5-12.test.scm](./sicp/docs/exercises/exercise-5-12.test.scm) | 3 | passed | rejected | 12.04 | 11.72 |  |
| [5.13](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-13){target=_top} | [exercise-5-13.test.scm](./sicp/docs/exercises/exercise-5-13.test.scm) | 3 | passed | rejected | 11.72 | 11.75 |  |
| [5.14](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-14){target=_top} | [exercise-5-14.test.scm](./sicp/docs/exercises/exercise-5-14.test.scm) | 3 | passed | rejected | 16.87 | 11.67 |  |
| [5.15](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-15){target=_top} | [exercise-5-15.test.scm](./sicp/docs/exercises/exercise-5-15.test.scm) | 3 | passed | rejected | 12.83 | 11.91 |  |
| [5.16](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-16){target=_top} | [exercise-5-16.test.scm](./sicp/docs/exercises/exercise-5-16.test.scm) | 3 | passed | rejected | 12.01 | 11.68 |  |
| [5.17](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-17){target=_top} | [exercise-5-17.test.scm](./sicp/docs/exercises/exercise-5-17.test.scm) | 3 | passed | rejected | 12.15 | 11.86 |  |
| [5.18](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-18){target=_top} | [exercise-5-18.test.scm](./sicp/docs/exercises/exercise-5-18.test.scm) | 3 | passed | rejected | 12.03 | 11.82 |  |
| [5.19](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-19){target=_top} | [exercise-5-19.test.scm](./sicp/docs/exercises/exercise-5-19.test.scm) | 3 | passed | rejected | 12.07 | 11.79 |  |
| [5.21](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-21){target=_top} | [exercise-5-21.test.scm](./sicp/docs/exercises/exercise-5-21.test.scm) | 4 | passed | rejected | 22.39 | 11.79 |  |
| [5.22](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-22){target=_top} | [exercise-5-22.test.scm](./sicp/docs/exercises/exercise-5-22.test.scm) | 4 | passed | rejected | 14.36 | 11.69 |  |
| [5.23](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-23){target=_top} | [exercise-5-23.test.scm](./sicp/docs/exercises/exercise-5-23.test.scm) | 3 | passed | rejected | 19.04 | 11.61 |  |
| [5.24](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-24){target=_top} | [exercise-5-24.test.scm](./sicp/docs/exercises/exercise-5-24.test.scm) | 3 | passed | rejected | 19.99 | 12.00 |  |
| [5.25](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-25){target=_top} | [exercise-5-25.test.scm](./sicp/docs/exercises/exercise-5-25.test.scm) | 3 | passed | rejected | 21.95 | 11.66 |  |
| [5.28](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-28){target=_top} | [exercise-5-28.test.scm](./sicp/docs/exercises/exercise-5-28.test.scm) | 3 | passed | rejected | 24.45 | 11.61 |  |
| [5.30](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-30){target=_top} | [exercise-5-30.test.scm](./sicp/docs/exercises/exercise-5-30.test.scm) | 3 | passed | rejected | 18.15 | 11.77 |  |
| [5.32](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-32){target=_top} | [exercise-5-32.test.scm](./sicp/docs/exercises/exercise-5-32.test.scm) | 3 | passed | rejected | 17.99 | 11.75 |  |
| [5.36](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-36){target=_top} | [exercise-5-36.test.scm](./sicp/docs/exercises/exercise-5-36.test.scm) | 3 | passed | rejected | 19.18 | 11.62 |  |
| [5.37](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-37){target=_top} | [exercise-5-37.test.scm](./sicp/docs/exercises/exercise-5-37.test.scm) | 3 | passed | rejected | 16.95 | 11.68 |  |
| [5.38](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-38){target=_top} | [exercise-5-38.test.scm](./sicp/docs/exercises/exercise-5-38.test.scm) | 3 | passed | rejected | 13.32 | 11.69 |  |
| [5.39](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-39){target=_top} | [exercise-5-39.test.scm](./sicp/docs/exercises/exercise-5-39.test.scm) | 3 | passed | rejected | 11.46 | 11.70 |  |
| [5.40](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-40){target=_top} | [exercise-5-40.test.scm](./sicp/docs/exercises/exercise-5-40.test.scm) | 3 | passed | rejected | 15.97 | 11.66 |  |
| [5.41](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-41){target=_top} | [exercise-5-41.test.scm](./sicp/docs/exercises/exercise-5-41.test.scm) | 3 | passed | rejected | 11.62 | 11.68 |  |
| [5.42](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-42){target=_top} | [exercise-5-42.test.scm](./sicp/docs/exercises/exercise-5-42.test.scm) | 3 | passed | rejected | 19.07 | 11.69 |  |
| [5.43](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-43){target=_top} | [exercise-5-43.test.scm](./sicp/docs/exercises/exercise-5-43.test.scm) | 3 | passed | rejected | 38.16 | 11.72 |  |
| [5.44](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-44){target=_top} | [exercise-5-44.test.scm](./sicp/docs/exercises/exercise-5-44.test.scm) | 3 | passed | rejected | 17.31 | 11.77 |  |
| [5.47](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-47){target=_top} | [exercise-5-47.test.scm](./sicp/docs/exercises/exercise-5-47.test.scm) | 3 | passed | rejected | 30.11 | 11.66 |  |
| [5.48](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-48){target=_top} | [exercise-5-48.test.scm](./sicp/docs/exercises/exercise-5-48.test.scm) | 3 | passed | rejected | 15.67 | 11.71 |  |
| [5.49](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-49){target=_top} | [exercise-5-49.test.scm](./sicp/docs/exercises/exercise-5-49.test.scm) | 3 | passed | rejected | 16.11 | 11.61 |  |
| [5.50](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-50){target=_top} | [exercise-5-50.test.scm](./sicp/docs/exercises/exercise-5-50.test.scm) | 4 | passed | rejected | 573.98 | 11.68 |  |
| [5.52](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-52){target=_top} | [exercise-5-52.test.scm](./sicp/docs/exercises/exercise-5-52.test.scm) | 3 | passed | rejected | 57.05 | 11.71 |  |

### Safari: exercise results

| Exercise | Test file | Assertions | Corrected answer | Wrong answer | Corrected answer (s) | Wrong answer (s) | Limit or error |
| --- | --- | ---: | --- | --- | ---: | ---: | --- |
| [1.2](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-2){target=_top} | [exercise-1-2.test.scm](./sicp/docs/exercises/exercise-1-2.test.scm) | 1 | passed | rejected | 3.67 | 2.98 |  |
| [1.3](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-3){target=_top} | [exercise-1-3.test.scm](./sicp/docs/exercises/exercise-1-3.test.scm) | 5 | passed | rejected | 2.23 | 0.64 |  |
| [1.7](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-7){target=_top} | [exercise-1-7.test.scm](./sicp/docs/exercises/exercise-1-7.test.scm) | 3 | passed | rejected | 1.58 | 0.60 |  |
| [1.8](./sicp/#/07-1-1-the-elements-of-programming.md#sicp-exercise-1-8){target=_top} | [exercise-1-8.test.scm](./sicp/docs/exercises/exercise-1-8.test.scm) | 3 | passed | rejected | 2.54 | 0.62 |  |
| [1.11](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-11){target=_top} | [exercise-1-11.test.scm](./sicp/docs/exercises/exercise-1-11.test.scm) | 3 | passed | rejected | 3.78 | 0.57 |  |
| [1.12](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-12){target=_top} | [exercise-1-12.test.scm](./sicp/docs/exercises/exercise-1-12.test.scm) | 4 | passed | rejected | 3.86 | 0.71 |  |
| [1.16](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-16){target=_top} | [exercise-1-16.test.scm](./sicp/docs/exercises/exercise-1-16.test.scm) | 4 | passed | rejected | 1.98 | 0.65 |  |
| [1.17](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-17){target=_top} | [exercise-1-17.test.scm](./sicp/docs/exercises/exercise-1-17.test.scm) | 3 | passed | rejected | 0.71 | 0.59 |  |
| [1.18](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-18){target=_top} | [exercise-1-18.test.scm](./sicp/docs/exercises/exercise-1-18.test.scm) | 3 | passed | rejected | 2.04 | 0.60 |  |
| [1.19](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-19){target=_top} | [exercise-1-19.test.scm](./sicp/docs/exercises/exercise-1-19.test.scm) | 2 | passed | rejected | 2.74 | 3.72 |  |
| [1.22](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-22){target=_top} | [exercise-1-22.test.scm](./sicp/docs/exercises/exercise-1-22.test.scm) | 1 | passed | rejected | 5.85 | 0.56 |  |
| [1.23](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-23){target=_top} | [exercise-1-23.test.scm](./sicp/docs/exercises/exercise-1-23.test.scm) | 1 | passed | rejected | 1.74 | 0.57 |  |
| [1.24](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-24){target=_top} | [exercise-1-24.test.scm](./sicp/docs/exercises/exercise-1-24.test.scm) | 1 | passed | rejected | 6.41 | 0.58 |  |
| [1.27](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-27){target=_top} | [exercise-1-27.test.scm](./sicp/docs/exercises/exercise-1-27.test.scm) | 1 | passed | rejected | 14.62 | 0.54 |  |
| [1.28](./sicp/#/08-1-2-procedures-and-the-processes-they-generate.md#sicp-exercise-1-28){target=_top} | [exercise-1-28.test.scm](./sicp/docs/exercises/exercise-1-28.test.scm) | 1 | passed | rejected | 2.95 | 0.55 |  |
| [1.29](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-29){target=_top} | [exercise-1-29.test.scm](./sicp/docs/exercises/exercise-1-29.test.scm) | 3 | passed | rejected | 3.79 | 0.68 |  |
| [1.30](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-30){target=_top} | [exercise-1-30.test.scm](./sicp/docs/exercises/exercise-1-30.test.scm) | 3 | passed | rejected | 2.00 | 0.67 |  |
| [1.31](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-31){target=_top} | [exercise-1-31.test.scm](./sicp/docs/exercises/exercise-1-31.test.scm) | 3 | passed | rejected | 2.01 | 0.63 |  |
| [1.32](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-32){target=_top} | [exercise-1-32.test.scm](./sicp/docs/exercises/exercise-1-32.test.scm) | 3 | passed | rejected | 1.15 | 0.65 |  |
| [1.33](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-33){target=_top} | [exercise-1-33.test.scm](./sicp/docs/exercises/exercise-1-33.test.scm) | 1 | passed | rejected | 1.30 | 0.53 |  |
| [1.35](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-35){target=_top} | [exercise-1-35.test.scm](./sicp/docs/exercises/exercise-1-35.test.scm) | 1 | passed | rejected | 1.77 | 0.60 |  |
| [1.36](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-36){target=_top} | [exercise-1-36.test.scm](./sicp/docs/exercises/exercise-1-36.test.scm) | 1 | passed | rejected | 36.11 | 0.57 |  |
| [1.37](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-37){target=_top} | [exercise-1-37.test.scm](./sicp/docs/exercises/exercise-1-37.test.scm) | 1 | passed | rejected | 1.63 | 0.55 |  |
| [1.38](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-38){target=_top} | [exercise-1-38.test.scm](./sicp/docs/exercises/exercise-1-38.test.scm) | 1 | passed | rejected | 0.79 | 0.53 |  |
| [1.39](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-39){target=_top} | [exercise-1-39.test.scm](./sicp/docs/exercises/exercise-1-39.test.scm) | 1 | passed | rejected | 0.98 | 0.55 |  |
| [1.40](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-40){target=_top} | [exercise-1-40.test.scm](./sicp/docs/exercises/exercise-1-40.test.scm) | 1 | passed | rejected | 1.19 | 0.54 |  |
| [1.41](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-41){target=_top} | [exercise-1-41.test.scm](./sicp/docs/exercises/exercise-1-41.test.scm) | 1 | passed | rejected | 0.56 | 0.57 |  |
| [1.42](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-42){target=_top} | [exercise-1-42.test.scm](./sicp/docs/exercises/exercise-1-42.test.scm) | 2 | passed | rejected | 1.01 | 0.60 |  |
| [1.43](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-43){target=_top} | [exercise-1-43.test.scm](./sicp/docs/exercises/exercise-1-43.test.scm) | 3 | passed | rejected | 0.98 | 0.62 |  |
| [1.44](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-44){target=_top} | [exercise-1-44.test.scm](./sicp/docs/exercises/exercise-1-44.test.scm) | 1 | passed | rejected | 1.47 | 0.55 |  |
| [1.45](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-45){target=_top} | [exercise-1-45.test.scm](./sicp/docs/exercises/exercise-1-45.test.scm) | 1 | passed | rejected | 1.36 | 0.52 |  |
| [1.46](./sicp/#/09-1-3-formulating-abstractions-with-higher-order-procedures.md#sicp-exercise-1-46){target=_top} | [exercise-1-46.test.scm](./sicp/docs/exercises/exercise-1-46.test.scm) | 1 | passed | rejected | 6.72 | 0.52 |  |
| [2.1](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-1){target=_top} | [exercise-2-1.test.scm](./sicp/docs/exercises/exercise-2-1.test.scm) | 3 | passed | rejected | 1.34 | 0.58 |  |
| [2.2](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-2){target=_top} | [exercise-2-2.test.scm](./sicp/docs/exercises/exercise-2-2.test.scm) | 2 | passed | rejected | 1.30 | 0.55 |  |
| [2.3](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-3){target=_top} | [exercise-2-3.test.scm](./sicp/docs/exercises/exercise-2-3.test.scm) | 1 | passed | rejected | 0.59 | 0.51 |  |
| [2.4](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-4){target=_top} | [exercise-2-4.test.scm](./sicp/docs/exercises/exercise-2-4.test.scm) | 1 | passed | rejected | 0.55 | 0.53 |  |
| [2.5](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-5){target=_top} | [exercise-2-5.test.scm](./sicp/docs/exercises/exercise-2-5.test.scm) | 2 | passed | rejected | 1.21 | 0.61 |  |
| [2.6](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-6){target=_top} | [exercise-2-6.test.scm](./sicp/docs/exercises/exercise-2-6.test.scm) | 1 | passed | rejected | 0.78 | 0.54 |  |
| [2.7](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-7){target=_top} | [exercise-2-7.test.scm](./sicp/docs/exercises/exercise-2-7.test.scm) | 1 | passed | rejected | 0.61 | 0.56 |  |
| [2.8](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-8){target=_top} | [exercise-2-8.test.scm](./sicp/docs/exercises/exercise-2-8.test.scm) | 1 | passed | rejected | 0.97 | 0.54 |  |
| [2.10](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-10){target=_top} | [exercise-2-10.test.scm](./sicp/docs/exercises/exercise-2-10.test.scm) | 1 | passed | rejected | 0.85 | 0.49 |  |
| [2.11](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-11){target=_top} | [exercise-2-11.test.scm](./sicp/docs/exercises/exercise-2-11.test.scm) | 1 | passed | rejected | 2.27 | 0.53 |  |
| [2.12](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-12){target=_top} | [exercise-2-12.test.scm](./sicp/docs/exercises/exercise-2-12.test.scm) | 1 | passed | rejected | 1.48 | 0.55 |  |
| [2.14](./sicp/#/11-2-1-introduction-to-data-abstraction.md#sicp-exercise-2-14){target=_top} | [exercise-2-14.test.scm](./sicp/docs/exercises/exercise-2-14.test.scm) | 1 | passed | rejected | 0.89 | 0.52 |  |
| [2.17](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-17){target=_top} | [exercise-2-17.test.scm](./sicp/docs/exercises/exercise-2-17.test.scm) | 2 | passed | rejected | 1.74 | 0.55 |  |
| [2.18](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-18){target=_top} | [exercise-2-18.test.scm](./sicp/docs/exercises/exercise-2-18.test.scm) | 3 | passed | rejected | 0.86 | 0.63 |  |
| [2.19](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-19){target=_top} | [exercise-2-19.test.scm](./sicp/docs/exercises/exercise-2-19.test.scm) | 3 | passed | rejected | 2.29 | 0.62 |  |
| [2.20](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-20){target=_top} | [exercise-2-20.test.scm](./sicp/docs/exercises/exercise-2-20.test.scm) | 3 | passed | rejected | 1.88 | 0.59 |  |
| [2.21](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-21){target=_top} | [exercise-2-21.test.scm](./sicp/docs/exercises/exercise-2-21.test.scm) | 3 | passed | rejected | 2.02 | 0.64 |  |
| [2.23](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-23){target=_top} | [exercise-2-23.test.scm](./sicp/docs/exercises/exercise-2-23.test.scm) | 2 | passed | rejected | 1.34 | 0.65 |  |
| [2.25](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-25){target=_top} | [exercise-2-25.test.scm](./sicp/docs/exercises/exercise-2-25.test.scm) | 1 | passed | rejected | 0.62 | 0.52 |  |
| [2.27](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-27){target=_top} | [exercise-2-27.test.scm](./sicp/docs/exercises/exercise-2-27.test.scm) | 3 | passed | rejected | 1.38 | 0.61 |  |
| [2.28](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-28){target=_top} | [exercise-2-28.test.scm](./sicp/docs/exercises/exercise-2-28.test.scm) | 3 | passed | rejected | 2.32 | 0.68 |  |
| [2.29](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-29){target=_top} | [exercise-2-29.test.scm](./sicp/docs/exercises/exercise-2-29.test.scm) | 1 | passed | rejected | 0.58 | 0.53 |  |
| [2.30](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-30){target=_top} | [exercise-2-30.test.scm](./sicp/docs/exercises/exercise-2-30.test.scm) | 2 | passed | rejected | 3.02 | 0.62 |  |
| [2.31](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-31){target=_top} | [exercise-2-31.test.scm](./sicp/docs/exercises/exercise-2-31.test.scm) | 2 | passed | rejected | 17.92 | 0.61 |  |
| [2.32](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-32){target=_top} | [exercise-2-32.test.scm](./sicp/docs/exercises/exercise-2-32.test.scm) | 3 | passed | rejected | 7.95 | 0.73 |  |
| [2.33](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-33){target=_top} | [exercise-2-33.test.scm](./sicp/docs/exercises/exercise-2-33.test.scm) | 1 | passed | rejected | 1.03 | 0.86 |  |
| [2.34](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-34){target=_top} | [exercise-2-34.test.scm](./sicp/docs/exercises/exercise-2-34.test.scm) | 3 | passed | rejected | 0.94 | 0.91 |  |
| [2.35](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-35){target=_top} | [exercise-2-35.test.scm](./sicp/docs/exercises/exercise-2-35.test.scm) | 2 | passed | rejected | 0.81 | 0.79 |  |
| [2.36](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-36){target=_top} | [exercise-2-36.test.scm](./sicp/docs/exercises/exercise-2-36.test.scm) | 1 | passed | rejected | 0.78 | 0.67 |  |
| [2.37](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-37){target=_top} | [exercise-2-37.test.scm](./sicp/docs/exercises/exercise-2-37.test.scm) | 1 | passed | rejected | 0.83 | 0.60 |  |
| [2.39](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-39){target=_top} | [exercise-2-39.test.scm](./sicp/docs/exercises/exercise-2-39.test.scm) | 2 | passed | rejected | 1.21 | 0.67 |  |
| [2.40](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-40){target=_top} | [exercise-2-40.test.scm](./sicp/docs/exercises/exercise-2-40.test.scm) | 1 | passed | rejected | 1.04 | 0.67 |  |
| [2.41](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-41){target=_top} | [exercise-2-41.test.scm](./sicp/docs/exercises/exercise-2-41.test.scm) | 1 | passed | rejected | 1.21 | 0.63 |  |
| [2.42](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-42){target=_top} | [exercise-2-42.test.scm](./sicp/docs/exercises/exercise-2-42.test.scm) | 4 | passed | rejected | 24.55 | 0.82 |  |
| [2.44](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-44){target=_top} | [exercise-2-44.test.scm](./sicp/docs/exercises/exercise-2-44.test.scm) | 1 | passed | rejected | 0.80 | 0.68 |  |
| [2.45](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-45){target=_top} | [exercise-2-45.test.scm](./sicp/docs/exercises/exercise-2-45.test.scm) | 1 | passed | rejected | 0.87 | 0.68 |  |
| [2.46](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-46){target=_top} | [exercise-2-46.test.scm](./sicp/docs/exercises/exercise-2-46.test.scm) | 1 | passed | rejected | 0.88 | 0.72 |  |
| [2.47](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-47){target=_top} | [exercise-2-47.test.scm](./sicp/docs/exercises/exercise-2-47.test.scm) | 1 | passed | rejected | 0.89 | 0.78 |  |
| [2.48](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-48){target=_top} | [exercise-2-48.test.scm](./sicp/docs/exercises/exercise-2-48.test.scm) | 1 | passed | rejected | 0.78 | 0.67 |  |
| [2.49](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-49){target=_top} | [exercise-2-49.test.scm](./sicp/docs/exercises/exercise-2-49.test.scm) | 1 | passed | rejected | 0.78 | 0.65 |  |
| [2.50](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-50){target=_top} | [exercise-2-50.test.scm](./sicp/docs/exercises/exercise-2-50.test.scm) | 1 | passed | rejected | 1.26 | 0.69 |  |
| [2.51](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-51){target=_top} | [exercise-2-51.test.scm](./sicp/docs/exercises/exercise-2-51.test.scm) | 1 | passed | rejected | 1.44 | 0.73 |  |
| [2.52](./sicp/#/12-2-2-hierarchical-data-and-the-closure-property.md#sicp-exercise-2-52){target=_top} | [exercise-2-52.test.scm](./sicp/docs/exercises/exercise-2-52.test.scm) | 1 | passed | rejected | 1.09 | 0.68 |  |
| [2.54](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-54){target=_top} | [exercise-2-54.test.scm](./sicp/docs/exercises/exercise-2-54.test.scm) | 3 | passed | rejected | 0.82 | 0.79 |  |
| [2.56](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-56){target=_top} | [exercise-2-56.test.scm](./sicp/docs/exercises/exercise-2-56.test.scm) | 1 | passed | rejected | 0.87 | 0.62 |  |
| [2.57](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-57){target=_top} | [exercise-2-57.test.scm](./sicp/docs/exercises/exercise-2-57.test.scm) | 1 | passed | rejected | 0.98 | 0.76 |  |
| [2.58](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-58){target=_top} | [exercise-2-58.test.scm](./sicp/docs/exercises/exercise-2-58.test.scm) | 1 | passed | rejected | 1.26 | 1.01 |  |
| [2.59](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-59){target=_top} | [exercise-2-59.test.scm](./sicp/docs/exercises/exercise-2-59.test.scm) | 2 | passed | rejected | 1.25 | 0.63 |  |
| [2.60](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-60){target=_top} | [exercise-2-60.test.scm](./sicp/docs/exercises/exercise-2-60.test.scm) | 1 | passed | rejected | 1.04 | 0.75 |  |
| [2.61](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-61){target=_top} | [exercise-2-61.test.scm](./sicp/docs/exercises/exercise-2-61.test.scm) | 3 | passed | rejected | 1.39 | 0.71 |  |
| [2.62](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-62){target=_top} | [exercise-2-62.test.scm](./sicp/docs/exercises/exercise-2-62.test.scm) | 2 | passed | rejected | 0.91 | 0.70 |  |
| [2.65](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-65){target=_top} | [exercise-2-65.test.scm](./sicp/docs/exercises/exercise-2-65.test.scm) | 1 | passed | rejected | 0.89 | 0.67 |  |
| [2.66](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-66){target=_top} | [exercise-2-66.test.scm](./sicp/docs/exercises/exercise-2-66.test.scm) | 1 | passed | rejected | 0.70 | 0.64 |  |
| [2.68](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-68){target=_top} | [exercise-2-68.test.scm](./sicp/docs/exercises/exercise-2-68.test.scm) | 1 | passed | rejected | 1.01 | 0.70 |  |
| [2.69](./sicp/#/13-2-3-symbolic-data.md#sicp-exercise-2-69){target=_top} | [exercise-2-69.test.scm](./sicp/docs/exercises/exercise-2-69.test.scm) | 1 | passed | rejected | 1.05 | 0.65 |  |
| [2.73](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-73){target=_top} | [exercise-2-73.test.scm](./sicp/docs/exercises/exercise-2-73.test.scm) | 1 | passed | rejected | 0.96 | 0.73 |  |
| [2.74](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-74){target=_top} | [exercise-2-74.test.scm](./sicp/docs/exercises/exercise-2-74.test.scm) | 1 | passed | rejected | 0.67 | 0.66 |  |
| [2.75](./sicp/#/14-2-4-multiple-representations-for-abstract-data.md#sicp-exercise-2-75){target=_top} | [exercise-2-75.test.scm](./sicp/docs/exercises/exercise-2-75.test.scm) | 1 | passed | rejected | 1.02 | 0.68 |  |
| [2.78](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-78){target=_top} | [exercise-2-78.test.scm](./sicp/docs/exercises/exercise-2-78.test.scm) | 1 | passed | rejected | 0.75 | 0.59 |  |
| [2.79](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-79){target=_top} | [exercise-2-79.test.scm](./sicp/docs/exercises/exercise-2-79.test.scm) | 1 | passed | rejected | 0.94 | 0.73 |  |
| [2.80](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-80){target=_top} | [exercise-2-80.test.scm](./sicp/docs/exercises/exercise-2-80.test.scm) | 1 | passed | rejected | 1.16 | 0.73 |  |
| [2.81](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-81){target=_top} | [exercise-2-81.test.scm](./sicp/docs/exercises/exercise-2-81.test.scm) | 1 | passed | rejected | 1.25 | 0.58 |  |
| [2.82](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-82){target=_top} | [exercise-2-82.test.scm](./sicp/docs/exercises/exercise-2-82.test.scm) | 1 | passed | rejected | 2.52 | 0.73 |  |
| [2.83](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-83){target=_top} | [exercise-2-83.test.scm](./sicp/docs/exercises/exercise-2-83.test.scm) | 1 | passed | rejected | 0.93 | 1.01 |  |
| [2.84](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-84){target=_top} | [exercise-2-84.test.scm](./sicp/docs/exercises/exercise-2-84.test.scm) | 1 | passed | rejected | 0.98 | 0.85 |  |
| [2.85](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-85){target=_top} | [exercise-2-85.test.scm](./sicp/docs/exercises/exercise-2-85.test.scm) | 1 | passed | rejected | 1.43 | 0.64 |  |
| [2.86](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-86){target=_top} | [exercise-2-86.test.scm](./sicp/docs/exercises/exercise-2-86.test.scm) | 1 | passed | rejected | 1.27 | 0.71 |  |
| [2.87](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-87){target=_top} | [exercise-2-87.test.scm](./sicp/docs/exercises/exercise-2-87.test.scm) | 1 | passed | rejected | 1.00 | 0.83 |  |
| [2.88](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-88){target=_top} | [exercise-2-88.test.scm](./sicp/docs/exercises/exercise-2-88.test.scm) | 1 | passed | rejected | 1.35 | 0.60 |  |
| [2.89](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-89){target=_top} | [exercise-2-89.test.scm](./sicp/docs/exercises/exercise-2-89.test.scm) | 1 | passed | rejected | 0.85 | 0.64 |  |
| [2.90](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-90){target=_top} | [exercise-2-90.test.scm](./sicp/docs/exercises/exercise-2-90.test.scm) | 1 | passed | rejected | 1.46 | 0.81 |  |
| [2.91](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-91){target=_top} | [exercise-2-91.test.scm](./sicp/docs/exercises/exercise-2-91.test.scm) | 1 | passed | rejected | 2.19 | 0.61 |  |
| [2.92](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-92){target=_top} | [exercise-2-92.test.scm](./sicp/docs/exercises/exercise-2-92.test.scm) | 1 | passed | rejected | 1.22 | 0.62 |  |
| [2.93](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-93){target=_top} | [exercise-2-93.test.scm](./sicp/docs/exercises/exercise-2-93.test.scm) | 1 | passed | rejected | 2.62 | 0.72 |  |
| [2.94](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-94){target=_top} | [exercise-2-94.test.scm](./sicp/docs/exercises/exercise-2-94.test.scm) | 1 | passed | rejected | 4.47 | 0.59 |  |
| [2.95](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-95){target=_top} | [exercise-2-95.test.scm](./sicp/docs/exercises/exercise-2-95.test.scm) | 1 | passed | rejected | 8.53 | 0.69 |  |
| [2.96](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-96){target=_top} | [exercise-2-96.test.scm](./sicp/docs/exercises/exercise-2-96.test.scm) | 1 | passed | rejected | 9.45 | 0.76 |  |
| [2.97](./sicp/#/15-2-5-systems-with-generic-operations.md#sicp-exercise-2-97){target=_top} | [exercise-2-97.test.scm](./sicp/docs/exercises/exercise-2-97.test.scm) | 1 | passed | rejected | 13.44 | 0.65 |  |
| [3.1](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-1){target=_top} | [exercise-3-1.test.scm](./sicp/docs/exercises/exercise-3-1.test.scm) | 3 | passed | rejected | 0.83 | 0.89 |  |
| [3.2](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-2){target=_top} | [exercise-3-2.test.scm](./sicp/docs/exercises/exercise-3-2.test.scm) | 3 | passed | rejected | 0.74 | 0.81 |  |
| [3.3](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-3){target=_top} | [exercise-3-3.test.scm](./sicp/docs/exercises/exercise-3-3.test.scm) | 3 | passed | rejected | 0.88 | 0.82 |  |
| [3.4](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-4){target=_top} | [exercise-3-4.test.scm](./sicp/docs/exercises/exercise-3-4.test.scm) | 3 | passed | rejected | 0.79 | 0.69 |  |
| [3.5](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-5){target=_top} | [exercise-3-5.test.scm](./sicp/docs/exercises/exercise-3-5.test.scm) | 3 | passed | rejected | 17.01 | 0.85 |  |
| [3.6](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-6){target=_top} | [exercise-3-6.test.scm](./sicp/docs/exercises/exercise-3-6.test.scm) | 3 | passed | rejected | 0.87 | 0.83 |  |
| [3.7](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-7){target=_top} | [exercise-3-7.test.scm](./sicp/docs/exercises/exercise-3-7.test.scm) | 3 | passed | rejected | 0.83 | 0.79 |  |
| [3.8](./sicp/#/17-3-1-assignment-and-local-state.md#sicp-exercise-3-8){target=_top} | [exercise-3-8.test.scm](./sicp/docs/exercises/exercise-3-8.test.scm) | 3 | passed | rejected | 0.93 | 0.76 |  |
| [3.17](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-17){target=_top} | [exercise-3-17.test.scm](./sicp/docs/exercises/exercise-3-17.test.scm) | 3 | passed | rejected | 0.72 | 0.75 |  |
| [3.18](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-18){target=_top} | [exercise-3-18.test.scm](./sicp/docs/exercises/exercise-3-18.test.scm) | 3 | passed | rejected | 0.80 | 0.71 |  |
| [3.19](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-19){target=_top} | [exercise-3-19.test.scm](./sicp/docs/exercises/exercise-3-19.test.scm) | 3 | passed | rejected | 0.94 | 0.75 |  |
| [3.21](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-21){target=_top} | [exercise-3-21.test.scm](./sicp/docs/exercises/exercise-3-21.test.scm) | 3 | passed | rejected | 1.13 | 1.10 |  |
| [3.22](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-22){target=_top} | [exercise-3-22.test.scm](./sicp/docs/exercises/exercise-3-22.test.scm) | 3 | passed | rejected | 1.07 | 0.75 |  |
| [3.23](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-23){target=_top} | [exercise-3-23.test.scm](./sicp/docs/exercises/exercise-3-23.test.scm) | 3 | passed | rejected | 1.46 | 0.84 |  |
| [3.24](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-24){target=_top} | [exercise-3-24.test.scm](./sicp/docs/exercises/exercise-3-24.test.scm) | 3 | passed | rejected | 0.81 | 0.75 |  |
| [3.25](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-25){target=_top} | [exercise-3-25.test.scm](./sicp/docs/exercises/exercise-3-25.test.scm) | 3 | passed | rejected | 1.09 | 0.89 |  |
| [3.26](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-26){target=_top} | [exercise-3-26.test.scm](./sicp/docs/exercises/exercise-3-26.test.scm) | 3 | passed | rejected | 0.93 | 0.73 |  |
| [3.28](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-28){target=_top} | [exercise-3-28.test.scm](./sicp/docs/exercises/exercise-3-28.test.scm) | 3 | passed | rejected | 1.66 | 0.77 |  |
| [3.29](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-29){target=_top} | [exercise-3-29.test.scm](./sicp/docs/exercises/exercise-3-29.test.scm) | 3 | passed | rejected | 2.92 | 0.74 |  |
| [3.30](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-30){target=_top} | [exercise-3-30.test.scm](./sicp/docs/exercises/exercise-3-30.test.scm) | 3 | passed | rejected | 5.62 | 1.02 |  |
| [3.33](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-33){target=_top} | [exercise-3-33.test.scm](./sicp/docs/exercises/exercise-3-33.test.scm) | 3 | passed | rejected | 2.13 | 0.82 |  |
| [3.35](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-35){target=_top} | [exercise-3-35.test.scm](./sicp/docs/exercises/exercise-3-35.test.scm) | 3 | passed | rejected | 1.09 | 0.71 |  |
| [3.37](./sicp/#/19-3-3-modeling-with-mutable-data.md#sicp-exercise-3-37){target=_top} | [exercise-3-37.test.scm](./sicp/docs/exercises/exercise-3-37.test.scm) | 3 | passed | rejected | 2.80 | 0.67 |  |
| [3.47](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-47){target=_top} | [exercise-3-47.test.scm](./sicp/docs/exercises/exercise-3-47.test.scm) | 4 | passed | rejected | 0.97 | 0.89 |  |
| [3.48](./sicp/#/20-3-4-concurrency-time-is-of-the-essence.md#sicp-exercise-3-48){target=_top} | [exercise-3-48.test.scm](./sicp/docs/exercises/exercise-3-48.test.scm) | 3 | passed | rejected | 1.23 | 0.71 |  |
| [3.50](./sicp/#/21-3-5-streams.md#sicp-exercise-3-50){target=_top} | [exercise-3-50.test.scm](./sicp/docs/exercises/exercise-3-50.test.scm) | 3 | passed | rejected | 1.39 | 0.81 |  |
| [3.54](./sicp/#/21-3-5-streams.md#sicp-exercise-3-54){target=_top} | [exercise-3-54.test.scm](./sicp/docs/exercises/exercise-3-54.test.scm) | 3 | passed | rejected | 1.24 | 0.86 |  |
| [3.55](./sicp/#/21-3-5-streams.md#sicp-exercise-3-55){target=_top} | [exercise-3-55.test.scm](./sicp/docs/exercises/exercise-3-55.test.scm) | 3 | passed | rejected | 1.42 | 0.89 |  |
| [3.56](./sicp/#/21-3-5-streams.md#sicp-exercise-3-56){target=_top} | [exercise-3-56.test.scm](./sicp/docs/exercises/exercise-3-56.test.scm) | 3 | passed | rejected | 2.05 | 1.10 |  |
| [3.59](./sicp/#/21-3-5-streams.md#sicp-exercise-3-59){target=_top} | [exercise-3-59.test.scm](./sicp/docs/exercises/exercise-3-59.test.scm) | 3 | passed | rejected | 2.14 | 1.05 |  |
| [3.60](./sicp/#/21-3-5-streams.md#sicp-exercise-3-60){target=_top} | [exercise-3-60.test.scm](./sicp/docs/exercises/exercise-3-60.test.scm) | 3 | passed | rejected | 4.49 | 0.98 |  |
| [3.61](./sicp/#/21-3-5-streams.md#sicp-exercise-3-61){target=_top} | [exercise-3-61.test.scm](./sicp/docs/exercises/exercise-3-61.test.scm) | 3 | passed | rejected | 2.95 | 0.85 |  |
| [3.62](./sicp/#/21-3-5-streams.md#sicp-exercise-3-62){target=_top} | [exercise-3-62.test.scm](./sicp/docs/exercises/exercise-3-62.test.scm) | 3 | passed | rejected | 4.92 | 0.90 |  |
| [3.64](./sicp/#/21-3-5-streams.md#sicp-exercise-3-64){target=_top} | [exercise-3-64.test.scm](./sicp/docs/exercises/exercise-3-64.test.scm) | 3 | passed | rejected | 1.05 | 0.70 |  |
| [3.65](./sicp/#/21-3-5-streams.md#sicp-exercise-3-65){target=_top} | [exercise-3-65.test.scm](./sicp/docs/exercises/exercise-3-65.test.scm) | 3 | passed | rejected | 2.44 | 0.71 |  |
| [3.67](./sicp/#/21-3-5-streams.md#sicp-exercise-3-67){target=_top} | [exercise-3-67.test.scm](./sicp/docs/exercises/exercise-3-67.test.scm) | 3 | passed | rejected | 2.02 | 0.84 |  |
| [3.69](./sicp/#/21-3-5-streams.md#sicp-exercise-3-69){target=_top} | [exercise-3-69.test.scm](./sicp/docs/exercises/exercise-3-69.test.scm) | 3 | passed | rejected | 3.96 | 0.91 |  |
| [3.70](./sicp/#/21-3-5-streams.md#sicp-exercise-3-70){target=_top} | [exercise-3-70.test.scm](./sicp/docs/exercises/exercise-3-70.test.scm) | 3 | passed | rejected | 1.39 | 0.89 |  |
| [3.71](./sicp/#/21-3-5-streams.md#sicp-exercise-3-71){target=_top} | [exercise-3-71.test.scm](./sicp/docs/exercises/exercise-3-71.test.scm) | 3 | passed | rejected | 4.70 | 0.73 |  |
| [3.72](./sicp/#/21-3-5-streams.md#sicp-exercise-3-72){target=_top} | [exercise-3-72.test.scm](./sicp/docs/exercises/exercise-3-72.test.scm) | 3 | passed | rejected | 9.58 | 0.72 |  |
| [3.73](./sicp/#/21-3-5-streams.md#sicp-exercise-3-73){target=_top} | [exercise-3-73.test.scm](./sicp/docs/exercises/exercise-3-73.test.scm) | 3 | passed | rejected | 2.15 | 0.83 |  |
| [3.74](./sicp/#/21-3-5-streams.md#sicp-exercise-3-74){target=_top} | [exercise-3-74.test.scm](./sicp/docs/exercises/exercise-3-74.test.scm) | 3 | passed | rejected | 1.54 | 0.86 |  |
| [3.75](./sicp/#/21-3-5-streams.md#sicp-exercise-3-75){target=_top} | [exercise-3-75.test.scm](./sicp/docs/exercises/exercise-3-75.test.scm) | 3 | passed | rejected | 1.10 | 0.80 |  |
| [3.76](./sicp/#/21-3-5-streams.md#sicp-exercise-3-76){target=_top} | [exercise-3-76.test.scm](./sicp/docs/exercises/exercise-3-76.test.scm) | 3 | passed | rejected | 1.74 | 0.79 |  |
| [3.77](./sicp/#/21-3-5-streams.md#sicp-exercise-3-77){target=_top} | [exercise-3-77.test.scm](./sicp/docs/exercises/exercise-3-77.test.scm) | 3 | passed | rejected | 1.47 | 0.78 |  |
| [3.78](./sicp/#/21-3-5-streams.md#sicp-exercise-3-78){target=_top} | [exercise-3-78.test.scm](./sicp/docs/exercises/exercise-3-78.test.scm) | 3 | passed | rejected | 1.64 | 0.81 |  |
| [3.79](./sicp/#/21-3-5-streams.md#sicp-exercise-3-79){target=_top} | [exercise-3-79.test.scm](./sicp/docs/exercises/exercise-3-79.test.scm) | 3 | passed | rejected | 1.51 | 0.81 |  |
| [3.80](./sicp/#/21-3-5-streams.md#sicp-exercise-3-80){target=_top} | [exercise-3-80.test.scm](./sicp/docs/exercises/exercise-3-80.test.scm) | 3 | passed | rejected | 2.06 | 0.91 |  |
| [3.81](./sicp/#/21-3-5-streams.md#sicp-exercise-3-81){target=_top} | [exercise-3-81.test.scm](./sicp/docs/exercises/exercise-3-81.test.scm) | 3 | passed | rejected | 0.89 | 0.67 |  |
| [3.82](./sicp/#/21-3-5-streams.md#sicp-exercise-3-82){target=_top} | [exercise-3-82.test.scm](./sicp/docs/exercises/exercise-3-82.test.scm) | 3 | passed | rejected | 22.97 | 0.66 |  |
| [4.1](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-1){target=_top} | [exercise-4-1.test.scm](./sicp/docs/exercises/exercise-4-1.test.scm) | 3 | passed | rejected | 1.82 | 1.25 |  |
| [4.2](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-2){target=_top} | [exercise-4-2.test.scm](./sicp/docs/exercises/exercise-4-2.test.scm) | 3 | passed | rejected | 1.19 | 1.21 |  |
| [4.3](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-3){target=_top} | [exercise-4-3.test.scm](./sicp/docs/exercises/exercise-4-3.test.scm) | 3 | passed | rejected | 1.41 | 1.13 |  |
| [4.4](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-4){target=_top} | [exercise-4-4.test.scm](./sicp/docs/exercises/exercise-4-4.test.scm) | 3 | passed | rejected | 1.17 | 1.20 |  |
| [4.5](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-5){target=_top} | [exercise-4-5.test.scm](./sicp/docs/exercises/exercise-4-5.test.scm) | 3 | passed | rejected | 1.64 | 1.42 |  |
| [4.6](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-6){target=_top} | [exercise-4-6.test.scm](./sicp/docs/exercises/exercise-4-6.test.scm) | 3 | passed | rejected | 1.42 | 1.25 |  |
| [4.7](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-7){target=_top} | [exercise-4-7.test.scm](./sicp/docs/exercises/exercise-4-7.test.scm) | 3 | passed | rejected | 1.62 | 1.12 |  |
| [4.8](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-8){target=_top} | [exercise-4-8.test.scm](./sicp/docs/exercises/exercise-4-8.test.scm) | 3 | passed | rejected | 2.68 | 1.11 |  |
| [4.9](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-9){target=_top} | [exercise-4-9.test.scm](./sicp/docs/exercises/exercise-4-9.test.scm) | 3 | passed | rejected | 2.71 | 1.24 |  |
| [4.10](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-10){target=_top} | [exercise-4-10.test.scm](./sicp/docs/exercises/exercise-4-10.test.scm) | 3 | passed | rejected | 1.54 | 1.20 |  |
| [4.11](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-11){target=_top} | [exercise-4-11.test.scm](./sicp/docs/exercises/exercise-4-11.test.scm) | 3 | passed | rejected | 1.43 | 1.24 |  |
| [4.12](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-12){target=_top} | [exercise-4-12.test.scm](./sicp/docs/exercises/exercise-4-12.test.scm) | 3 | passed | rejected | 1.34 | 1.22 |  |
| [4.13](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-13){target=_top} | [exercise-4-13.test.scm](./sicp/docs/exercises/exercise-4-13.test.scm) | 3 | passed | rejected | 1.39 | 1.15 |  |
| [4.17](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-17){target=_top} | [exercise-4-17.test.scm](./sicp/docs/exercises/exercise-4-17.test.scm) | 3 | passed | rejected | 2.77 | 1.47 |  |
| [4.21](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-21){target=_top} | [exercise-4-21.test.scm](./sicp/docs/exercises/exercise-4-21.test.scm) | 3 | passed | rejected | 3.17 | 1.34 |  |
| [4.22](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-22){target=_top} | [exercise-4-22.test.scm](./sicp/docs/exercises/exercise-4-22.test.scm) | 3 | passed | rejected | 0.93 | 1.16 |  |
| [4.23](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-23){target=_top} | [exercise-4-23.test.scm](./sicp/docs/exercises/exercise-4-23.test.scm) | 3 | passed | rejected | 1.49 | 1.26 |  |
| [4.25](./sicp/#/23-4-1-the-metacircular-evaluator.md#sicp-exercise-4-25){target=_top} | [exercise-4-25.test.scm](./sicp/docs/exercises/exercise-4-25.test.scm) | 3 | passed | rejected | 4.00 | 1.14 |  |
| [4.27](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-27){target=_top} | [exercise-4-27.test.scm](./sicp/docs/exercises/exercise-4-27.test.scm) | 3 | passed | rejected | 1.12 | 1.21 |  |
| [4.29](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-29){target=_top} | [exercise-4-29.test.scm](./sicp/docs/exercises/exercise-4-29.test.scm) | 3 | passed | rejected | 1.92 | 1.77 |  |
| [4.30](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-30){target=_top} | [exercise-4-30.test.scm](./sicp/docs/exercises/exercise-4-30.test.scm) | 3 | passed | rejected | 2.39 | 1.28 |  |
| [4.32](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-32){target=_top} | [exercise-4-32.test.scm](./sicp/docs/exercises/exercise-4-32.test.scm) | 3 | passed | rejected | 2.21 | 1.55 |  |
| [4.33](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-33){target=_top} | [exercise-4-33.test.scm](./sicp/docs/exercises/exercise-4-33.test.scm) | 3 | passed | rejected | 1.29 | 1.60 |  |
| [4.34](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-34){target=_top} | [exercise-4-34.test.scm](./sicp/docs/exercises/exercise-4-34.test.scm) | 3 | passed | rejected | 1.10 | 1.59 |  |
| [4.35](./sicp/#/24-4-2-variations-on-a-scheme-lazy-evaluation.md#sicp-exercise-4-35){target=_top} | [exercise-4-35.test.scm](./sicp/docs/exercises/exercise-4-35.test.scm) | 3 | passed | rejected | 1.29 | 1.62 |  |
| [4.36](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-36){target=_top} | [exercise-4-36.test.scm](./sicp/docs/exercises/exercise-4-36.test.scm) | 3 | passed | rejected | 32.93 | 1.60 |  |
| [4.37](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-37){target=_top} | [exercise-4-37.test.scm](./sicp/docs/exercises/exercise-4-37.test.scm) | 3 | passed | rejected | 22.77 | 1.70 |  |
| [4.39](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-39){target=_top} | [exercise-4-39.test.scm](./sicp/docs/exercises/exercise-4-39.test.scm) | 3 | passed | rejected | 22.96 | 1.56 |  |
| [4.40](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-40){target=_top} | [exercise-4-40.test.scm](./sicp/docs/exercises/exercise-4-40.test.scm) | 3 | passed | rejected | 1.19 | 1.42 |  |
| [4.41](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-41){target=_top} | [exercise-4-41.test.scm](./sicp/docs/exercises/exercise-4-41.test.scm) | 3 | passed | rejected | 1.48 | 1.37 |  |
| [4.42](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-42){target=_top} | [exercise-4-42.test.scm](./sicp/docs/exercises/exercise-4-42.test.scm) | 3 | passed | rejected | 20.36 | 1.42 |  |
| [4.43](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-43){target=_top} | [exercise-4-43.test.scm](./sicp/docs/exercises/exercise-4-43.test.scm) | 3 | passed | rejected | 36.24 | 1.35 |  |
| [4.44](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-44){target=_top} | [exercise-4-44.test.scm](./sicp/docs/exercises/exercise-4-44.test.scm) | 3 | passed | rejected | 10.77 | 0.93 |  |
| [4.45](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-45){target=_top} | [exercise-4-45.test.scm](./sicp/docs/exercises/exercise-4-45.test.scm) | 4 | passed | rejected | 38.21 | 1.11 |  |
| [4.49](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-49){target=_top} | [exercise-4-49.test.scm](./sicp/docs/exercises/exercise-4-49.test.scm) | 4 | passed | rejected | 11.33 | 1.25 |  |
| [4.50](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-50){target=_top} | [exercise-4-50.test.scm](./sicp/docs/exercises/exercise-4-50.test.scm) | 3 | passed | rejected | 7.45 | 1.12 |  |
| [4.51](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-51){target=_top} | [exercise-4-51.test.scm](./sicp/docs/exercises/exercise-4-51.test.scm) | 3 | passed | rejected | 1.21 | 1.02 |  |
| [4.52](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-52){target=_top} | [exercise-4-52.test.scm](./sicp/docs/exercises/exercise-4-52.test.scm) | 3 | passed | rejected | 1.64 | 1.06 |  |
| [4.53](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-53){target=_top} | [exercise-4-53.test.scm](./sicp/docs/exercises/exercise-4-53.test.scm) | 3 | passed | rejected | 1.12 | 1.02 |  |
| [4.55](./sicp/#/25-4-3-variations-on-a-scheme-nondeterministic-computing.md#sicp-exercise-4-55){target=_top} | [exercise-4-55.test.scm](./sicp/docs/exercises/exercise-4-55.test.scm) | 3 | passed | rejected | 1.20 | 0.96 |  |
| [4.56](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-56){target=_top} | [exercise-4-56.test.scm](./sicp/docs/exercises/exercise-4-56.test.scm) | 3 | passed | rejected | 8.11 | 0.94 |  |
| [4.57](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-57){target=_top} | [exercise-4-57.test.scm](./sicp/docs/exercises/exercise-4-57.test.scm) | 3 | passed | rejected | 31.55 | 1.06 |  |
| [4.58](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-58){target=_top} | [exercise-4-58.test.scm](./sicp/docs/exercises/exercise-4-58.test.scm) | 3 | passed | rejected | 69.23 | 0.93 |  |
| [4.59](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-59){target=_top} | [exercise-4-59.test.scm](./sicp/docs/exercises/exercise-4-59.test.scm) | 3 | passed | rejected | 34.99 | 0.96 |  |
| [4.60](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-60){target=_top} | [exercise-4-60.test.scm](./sicp/docs/exercises/exercise-4-60.test.scm) | 3 | passed | rejected | 10.39 | 0.82 |  |
| [4.61](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-61){target=_top} | [exercise-4-61.test.scm](./sicp/docs/exercises/exercise-4-61.test.scm) | 3 | passed | rejected | 67.31 | 0.80 |  |
| [4.63](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-63){target=_top} | [exercise-4-63.test.scm](./sicp/docs/exercises/exercise-4-63.test.scm) | 3 | passed | rejected | 8.82 | 0.81 |  |
| [4.64](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-64){target=_top} | [exercise-4-64.test.scm](./sicp/docs/exercises/exercise-4-64.test.scm) | 3 | passed | rejected | 19.69 | 0.79 |  |
| [4.67](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-67){target=_top} | [exercise-4-67.test.scm](./sicp/docs/exercises/exercise-4-67.test.scm) | 3 | passed | rejected | 5.48 | 0.80 |  |
| [4.68](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-68){target=_top} | [exercise-4-68.test.scm](./sicp/docs/exercises/exercise-4-68.test.scm) | 3 | passed | rejected | 5.17 | 0.75 |  |
| [4.69](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-69){target=_top} | [exercise-4-69.test.scm](./sicp/docs/exercises/exercise-4-69.test.scm) | 3 | passed | rejected | 32.05 | 0.78 |  |
| [4.70](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-70){target=_top} | [exercise-4-70.test.scm](./sicp/docs/exercises/exercise-4-70.test.scm) | 3 | passed | rejected | 36.99 | 0.84 |  |
| [4.75](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-75){target=_top} | [exercise-4-75.test.scm](./sicp/docs/exercises/exercise-4-75.test.scm) | 3 | passed | rejected | 7.27 | 0.86 |  |
| [4.76](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-76){target=_top} | [exercise-4-76.test.scm](./sicp/docs/exercises/exercise-4-76.test.scm) | 3 | passed | rejected | 5.79 | 0.84 |  |
| [4.77](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-77){target=_top} | [exercise-4-77.test.scm](./sicp/docs/exercises/exercise-4-77.test.scm) | 3 | passed | rejected | 8.15 | 0.78 |  |
| [4.78](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-78){target=_top} | [exercise-4-78.test.scm](./sicp/docs/exercises/exercise-4-78.test.scm) | 3 | passed | rejected | 10.77 | 0.77 |  |
| [4.79](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-79){target=_top} | [exercise-4-79.test.scm](./sicp/docs/exercises/exercise-4-79.test.scm) | 3 | passed | rejected | 50.12 | 0.81 |  |
| [4.80](./sicp/#/26-4-4-logic-programming.md#sicp-exercise-4-80){target=_top} | [exercise-4-80.test.scm](./sicp/docs/exercises/exercise-4-80.test.scm) | 4 | passed | rejected | 9.60 | 0.77 |  |
| [5.2](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-2){target=_top} | [exercise-5-2.test.scm](./sicp/docs/exercises/exercise-5-2.test.scm) | 3 | passed | rejected | 16.14 | 7.66 |  |
| [5.3](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-3){target=_top} | [exercise-5-3.test.scm](./sicp/docs/exercises/exercise-5-3.test.scm) | 3 | passed | rejected | 27.59 | 6.57 |  |
| [5.4](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-4){target=_top} | [exercise-5-4.test.scm](./sicp/docs/exercises/exercise-5-4.test.scm) | 3 | passed | rejected | 24.76 | 6.72 |  |
| [5.6](./sicp/#/28-5-1-designing-register-machines.md#sicp-exercise-5-6){target=_top} | [exercise-5-6.test.scm](./sicp/docs/exercises/exercise-5-6.test.scm) | 4 | passed | rejected | 97.73 | 7.20 |  |
| [5.7](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-7){target=_top} | [exercise-5-7.test.scm](./sicp/docs/exercises/exercise-5-7.test.scm) | 3 | passed | rejected | 34.34 | 6.16 |  |
| [5.8](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-8){target=_top} | [exercise-5-8.test.scm](./sicp/docs/exercises/exercise-5-8.test.scm) | 3 | passed | rejected | 23.07 | 6.39 |  |
| [5.9](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-9){target=_top} | [exercise-5-9.test.scm](./sicp/docs/exercises/exercise-5-9.test.scm) | 3 | passed | rejected | 14.38 | 6.28 |  |
| [5.10](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-10){target=_top} | [exercise-5-10.test.scm](./sicp/docs/exercises/exercise-5-10.test.scm) | 3 | passed | rejected | 21.51 | 6.84 |  |
| [5.11](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-11){target=_top} | [exercise-5-11.test.scm](./sicp/docs/exercises/exercise-5-11.test.scm) | 3 | passed | rejected | 23.80 | 6.42 |  |
| [5.12](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-12){target=_top} | [exercise-5-12.test.scm](./sicp/docs/exercises/exercise-5-12.test.scm) | 3 | passed | rejected | 24.59 | 6.60 |  |
| [5.13](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-13){target=_top} | [exercise-5-13.test.scm](./sicp/docs/exercises/exercise-5-13.test.scm) | 3 | passed | rejected | 23.63 | 6.29 |  |
| [5.14](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-14){target=_top} | [exercise-5-14.test.scm](./sicp/docs/exercises/exercise-5-14.test.scm) | 3 | passed | rejected | 36.35 | 7.04 |  |
| [5.15](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-15){target=_top} | [exercise-5-15.test.scm](./sicp/docs/exercises/exercise-5-15.test.scm) | 3 | passed | rejected | 33.51 | 7.08 |  |
| [5.16](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-16){target=_top} | [exercise-5-16.test.scm](./sicp/docs/exercises/exercise-5-16.test.scm) | 3 | passed | rejected | 13.57 | 6.98 |  |
| [5.17](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-17){target=_top} | [exercise-5-17.test.scm](./sicp/docs/exercises/exercise-5-17.test.scm) | 3 | passed | rejected | 27.93 | 7.01 |  |
| [5.18](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-18){target=_top} | [exercise-5-18.test.scm](./sicp/docs/exercises/exercise-5-18.test.scm) | 3 | passed | rejected | 21.41 | 6.49 |  |
| [5.19](./sicp/#/29-5-2-a-register-machine-simulator.md#sicp-exercise-5-19){target=_top} | [exercise-5-19.test.scm](./sicp/docs/exercises/exercise-5-19.test.scm) | 3 | passed | rejected | 15.80 | 6.37 |  |
| [5.21](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-21){target=_top} | [exercise-5-21.test.scm](./sicp/docs/exercises/exercise-5-21.test.scm) | 4 | passed | rejected | 51.98 | 7.42 |  |
| [5.22](./sicp/#/30-5-3-storage-allocation-and-garbage-collection.md#sicp-exercise-5-22){target=_top} | [exercise-5-22.test.scm](./sicp/docs/exercises/exercise-5-22.test.scm) | 4 | passed | rejected | 30.34 | 6.38 |  |
| [5.23](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-23){target=_top} | [exercise-5-23.test.scm](./sicp/docs/exercises/exercise-5-23.test.scm) | 3 | passed | rejected | 42.81 | 6.12 |  |
| [5.24](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-24){target=_top} | [exercise-5-24.test.scm](./sicp/docs/exercises/exercise-5-24.test.scm) | 3 | passed | rejected | 51.85 | 7.16 |  |
| [5.25](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-25){target=_top} | [exercise-5-25.test.scm](./sicp/docs/exercises/exercise-5-25.test.scm) | 3 | passed | rejected | 45.12 | 7.05 |  |
| [5.28](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-28){target=_top} | [exercise-5-28.test.scm](./sicp/docs/exercises/exercise-5-28.test.scm) | 3 | passed | rejected | 45.36 | 6.39 |  |
| [5.30](./sicp/#/31-5-4-the-explicit-control-evaluator.md#sicp-exercise-5-30){target=_top} | [exercise-5-30.test.scm](./sicp/docs/exercises/exercise-5-30.test.scm) | 3 | passed | rejected | 36.30 | 6.94 |  |
| [5.32](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-32){target=_top} | [exercise-5-32.test.scm](./sicp/docs/exercises/exercise-5-32.test.scm) | 3 | passed | rejected | 30.42 | 7.06 |  |
| [5.36](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-36){target=_top} | [exercise-5-36.test.scm](./sicp/docs/exercises/exercise-5-36.test.scm) | 3 | passed | rejected | 50.07 | 6.99 |  |
| [5.37](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-37){target=_top} | [exercise-5-37.test.scm](./sicp/docs/exercises/exercise-5-37.test.scm) | 3 | passed | rejected | 38.43 | 6.56 |  |
| [5.38](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-38){target=_top} | [exercise-5-38.test.scm](./sicp/docs/exercises/exercise-5-38.test.scm) | 3 | passed | rejected | 22.56 | 6.17 |  |
| [5.39](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-39){target=_top} | [exercise-5-39.test.scm](./sicp/docs/exercises/exercise-5-39.test.scm) | 3 | passed | rejected | 21.38 | 6.38 |  |
| [5.40](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-40){target=_top} | [exercise-5-40.test.scm](./sicp/docs/exercises/exercise-5-40.test.scm) | 3 | passed | rejected | 38.86 | 6.65 |  |
| [5.41](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-41){target=_top} | [exercise-5-41.test.scm](./sicp/docs/exercises/exercise-5-41.test.scm) | 3 | passed | rejected | 16.68 | 6.79 |  |
| [5.42](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-42){target=_top} | [exercise-5-42.test.scm](./sicp/docs/exercises/exercise-5-42.test.scm) | 3 | passed | rejected | 42.57 | 7.19 |  |
| [5.43](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-43){target=_top} | [exercise-5-43.test.scm](./sicp/docs/exercises/exercise-5-43.test.scm) | 3 | passed | rejected | 103.41 | 7.00 |  |
| [5.44](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-44){target=_top} | [exercise-5-44.test.scm](./sicp/docs/exercises/exercise-5-44.test.scm) | 3 | passed | rejected | 41.27 | 6.46 |  |
| [5.47](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-47){target=_top} | [exercise-5-47.test.scm](./sicp/docs/exercises/exercise-5-47.test.scm) | 3 | passed | rejected | 75.95 | 6.38 |  |
| [5.48](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-48){target=_top} | [exercise-5-48.test.scm](./sicp/docs/exercises/exercise-5-48.test.scm) | 3 | passed | rejected | 26.10 | 7.06 |  |
| [5.49](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-49){target=_top} | [exercise-5-49.test.scm](./sicp/docs/exercises/exercise-5-49.test.scm) | 3 | passed | rejected | 41.04 | 7.24 |  |
| [5.50](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-50){target=_top} | [exercise-5-50.test.scm](./sicp/docs/exercises/exercise-5-50.test.scm) | 4 | passed | rejected | 1597.74 | 17.99 |  |
| [5.52](./sicp/#/32-5-5-compilation.md#sicp-exercise-5-52){target=_top} | [exercise-5-52.test.scm](./sicp/docs/exercises/exercise-5-52.test.scm) | 3 | passed | rejected | 141.35 | 0.72 |  |

## Automatic exercise numbering

The 357 exercises use `exerciseNumbering` with a chapter prefix and a page-specific start. Printed numbers have been removed from reading-page labels and question titles; original IDs, source filenames and links are retained. `scripts/exercise-numbering.mjs` applies the migration reproducibly and reconstructs printed labels for text-conformity audits. The compiled-browser report `exercise-numbering-verification.json` verifies the original numbers, loaded question summaries and 357 global-list links. Examples intentionally do not enable `exampleNumbering`.
