---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the definition of the evaluator by changing `eval-sequence` as described in section 5.4.2 so that the evaluator is no longer:tp-ref:{href="!sicp-index-aed93cd952271440" silent id="index-occ-3358"}:tp-ref:{href="!sicp-index-95f66ac931ecabf8" silent id="index-occ-3359"} tail-recursive. Rerun your experiments from exercises 5.26 and 5.27 to demonstrate that both versions of the `factorial`procedure now require space that grows linearly with their input.

Context
: [Original page](../31-5-4-the-explicit-control-evaluator.md)

Source
: [Editable project](exercise-5-28.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-28.test.scm

Solution
:
    **TP proposed solution**
    
    Retain a saved continuation around the final expression in ev-sequence instead of tail-jumping directly into its evaluation. Every recursive procedure call now leaves an extra continuation on the stack, including calls that were formerly in tail position. Repeat the monitored factorial runs to observe linear rather than bounded depth in the iterative procedure.
    
    ```scheme
    ::include{exercise-5-28.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    120
    ```
