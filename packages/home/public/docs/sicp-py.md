# SICPy — Python edition

[Read chapters 1–3](./sicp-py/#/cover.md){target=_top}

This book adapts the Python edition maintained by [Source Academy](https://github.com/source-academy/sicp), by Martin Henz, based on *Structure and Interpretation of Computer Programs* by Harold Abelson and Gerald Jay Sussman, with Julie Sussman. It is not an automatic translation of our Scheme book.

## Learning in Python

The 72 published chapter and section pages preserve the original explanations, exercises, illustrations and proposed solutions. Executable examples use `tp-python` in simple mode. Each example has an independent source file and an explicit query. Programming questions load separate Markdown files; their Feedback field names a Python `unittest` file, run against the edited answer.

Each example and exercise source contains the Python definitions it needs, including the linked pairs and streams used by the book. There is no implicit SICP import or runtime installer. The text and exercise statements are local Markdown files.

The [alphabetical index](./sicp-py/#/index.md){target=_top} preserves the hierarchy of concepts and links to their occurrences in the Python text, exercises and notes. Letter groups open independently. Python keywords and name binding replace language-specific terms from the other editions; book helpers are distinguished from Python built-ins and standard-library aliases.

## Adaptation and limitations

The main difficulties are Python call-stack limits, incomplete dependencies in some upstream snippets, graphical imports still written in JavaScript, and concurrency examples that assume native threads. Corrections and the distinction between intentional errors, unsupported examples and unverified exercises are recorded in the [audit](sicp-py-audit.md).

The first feedback suite checks executable demonstrations against reviewed reference-run observations. It is regression feedback, not proof that every possible answer implements the full specification. All 160 programming exercises have an executable proposed solution and a unittest feedback file. The 65 reading and reasoning exercises keep their original form.

## Sources and license

Source snapshot: `source-academy/sicp`, commit `fb2c363abda45e26e174e6a22c771efde20962f0`. Chapters 1–3 follow the upstream publication selection; the unfinished section 3.2.6 is excluded by the original generator.

Text: CC BY-SA 4.0. Python book programs: GPLv3. The preserved `sourceacademy-sicp` 0.3.0 source, from which the explicit prerequisites are selected, is Apache-2.0. The preserved source tree, original notices and adaptation records accompany the package.
