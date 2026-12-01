---
math: latexmath
---

Title
: Exercise

Prompt
:
    By using data abstraction, we were able to write an `eval` procedure that is independent of the particular syntax of the language to be evaluated. To illustrate this, design and implement a new:tp-ref:{href="!sicp-index-43aa93be5e933bf6" silent id="index-occ-2362"}:tp-ref:{href="!sicp-index-575cfc9cf0cc25b9" silent id="index-occ-2363"} syntax for Scheme by modifying the procedures in this section, without changing `eval` or `apply`.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-10.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-10.test.scm

Solution
:
    **TP proposed solution**
    
    Choose, for example, `(call f args...)` for application and `(function (parameters...) body...)` for lambda. Modify only the relevant syntax predicates, selectors and constructors, including constructors used by derived-form expansion. Evaluation and environment machinery can remain unchanged when the abstraction boundary is respected.
    
    ```scheme
    ::include{exercise-4-10.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    49
    ```
