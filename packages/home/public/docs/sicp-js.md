# SICP JavaScript

[Read the book](./sicp-js/#/cover.md){target=_top}

This TP Books adaptation covers all five chapters of Source Academy’s JavaScript edition of *Structure and Interpretation of Computer Programs*. The original authors are Harold Abelson and Gerald Jay Sussman, with Julie Sussman; the JavaScript adapters are Martin Henz and Tobias Wrigstad.

## Adaptation

The original section structure, explanations, exercises, figures and notes are retained. Verified examples use `tp-javascript` in simple mode, with a separate query and an explicit local JavaScript source. Required list and stream definitions are included in that source rather than supplied by an invisible global library.

Verified examples also expose the JavaScript tracer when it provides useful evaluation steps. It shows intermediate arithmetic values, recursive calls, closures and mutations; saved traces can be replayed. The audit lists the examples enabled after checks in Chrome, Firefox and Safari, and explains those still excluded.

Programming questions with an executable supplied solution use external question documents and Mocha/Chai feedback files. Other exercises retain their original statement and any supplied explanation. A supplied solution scenario is a useful check, not a complete assessment of every possible implementation.

References and notes use TP reference components. Local lists and global appendices provide navigation to examples, exercises and figures. The index preserves the JavaScript terminology and groups entries by letter.

## Difficulties and verification

The Source Academy environment is not identical to native JavaScript. Some passages rely on its parser, nondeterministic evaluator, interactive input, concurrency primitives or graphical libraries. Those passages remain visible as source code; they are not advertised as verified interactive examples.

[Adaptation and verification audit](sicp-js-audit.md) records the actual coverage, unresolved cases and browser checks. These technical details are kept here rather than interleaved with the student’s reading.

## Sources and licenses

[Source Academy repository](https://github.com/source-academy/sicp), snapshot `fb2c363abda45e26e174e6a22c771efde20962f0`. The online book and figures are CC BY-SA 4.0; adapted book programs are GPLv3. Selected prerequisite definitions from `sicp` 1.1.4 are Apache-2.0. The separately licensed print edition is not the source of this adaptation.
