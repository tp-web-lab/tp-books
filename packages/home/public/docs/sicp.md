# Structure and Interpretation of Computer Programs

Harold Abelson and Gerald Jay Sussman, with Julie Sussman.

[Read the interactive book](./sicp/#/cover.md){target=_top}

## The book

SICP explores how programs express and organize ideas: procedural and data abstraction, state, interpreters and compilation. Its Scheme examples invite readers to reason about processes and then experiment with them.

This edition adapts an existing textbook; it is not a new work by TP Books. The original content remains the authors’ work. TP supplies the interactive presentation and explicitly identified proposed exercise solutions.

## How it was adapted

The book is divided into 33 reading pages at its first two heading levels and displayed with `tp-markdown-multi-pages`. The original section and exercise numbers are retained through automatic counters. Figures, notes, citations and index entries link to their occurrences; global lists provide another way to navigate the book.

119 examples with printed results use `tp-scheme` in simple mode. Related queries can share an interpreter. Their editable sources are separate Scheme files, including the dependencies needed to open a section directly. Nothing executes automatically.

Of the 357 exercises, 257 programming exercises have interactive questions and proposed solutions. Autonomous exercises use interpreter questions; projects requiring multiple files use playground questions. The original statements remain distinct from the TP proposed solutions.

## Adaptation difficulties

### Recovering the text

The initially supplied Markdown omitted Scheme-specific prose and programs. It was retained as evidence, but the reading edition was regenerated from the original XML sources and compared with the supplied Scheme Edition PDF. Corrections to defects in the PDF are documented rather than silently treated as identical transcription.

### Making programs independently executable

Later examples depend on earlier definitions, mutable state, evaluators, query engines and register-machine simulators. Editable support code makes those dependencies available without requiring readers to run every preceding page. Numerical printing, intentional errors and exercise answers require distinct comparison criteria; an apparent textual difference is not always a wrong calculation.

### Preserving navigation and references

Splitting the book must preserve its numbering, anchors, notes, bibliography, figures and index cross-references. The adaptation also restores missing bibliographic notices, with their provenance recorded in the audit.

### Verifying real browser execution

Long-running evaluator and compiler examples need checks in the actual components. Firefox verification exposed debugger overhead; Safari measurements were interrupted by host sleep. The browser audit records the diagnoses and corrected checks, preserving earlier evidence. A successful example does not prove all possible executions of an exercise solution.

## Audits

| Report | What it checks |
| --- | --- |
| [Adaptation and execution](sicp-audit.md) | Program changes, dependencies, results, references and remaining limits |
| [Text conformity](sicp-text-conformity.md) | All reading sections against the original PDF, with reviewed exceptions |
| [Browser compatibility](sicp-browser-compatibility.md) | Actual results, source identities and execution times in Chromium, Firefox and native Safari |
| [Automatic numbering](sicp-numbering-demo.md) | A separate demonstration of the counters used by the adaptation |

These reports are regenerated from the book’s recorded verification results. They identify stale or unverified records; building the site does not rerun every program or establish compatibility by itself.

## Sources and attribution

[Original Scheme Edition PDF](./sicp/original/sicp.pdf).

The text is by Harold Abelson and Gerald Jay Sussman, with Julie Sussman. The source archive is maintained by Source Academy; figures credit Andres Raba, Martin Henz and Tobias Wrigstad. The supplied PDF’s copyright page specifies CC BY-NC-SA 4.0 for the publication, CC BY-SA 4.0 for the underlying text and figures, and GPLv3 for Scheme programs. See the repository’s NOTICE.md for the full attribution and source links.
