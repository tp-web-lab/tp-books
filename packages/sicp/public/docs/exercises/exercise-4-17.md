---
math: latexmath
---

Title
: Exercise

Prompt
:
    In this exercise we implement the method just described for interpreting internal definitions. We assume that the evaluator supports `let` (see exercise 4.6).
    a. Change:tp-ref:{href="!sicp-index-1e559e7ad3c3cc99" silent id="index-occ-2459"} `lookup-variable-value` (section 4.1.3) to signal an error if the value it finds is the symbol `*unassigned*`.
    b. Write a procedure:tp-ref:{href="!sicp-index-916c85788607ea1c" silent id="index-occ-2460"} `scan-out-defines` that takes a procedure body and returns an equivalent one that has no internal definitions, by making the transformation described above.
    c. Install `scan-out-defines` in the interpreter, either in `make-procedure` or in `procedure-body` (see section 4.1.3). Which place is better? Why?

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-17.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-17.test.scm

Solution
:
    **TP proposed solution**
    
    Use a unique unassigned marker and make lookup reject it. scan-out-defines collects internal names, binds them all to the marker in one let, replaces their definitions by set! operations in original order, then evaluates the remaining body. Apply the transformation once when making a procedure, not on every invocation. This gives mutually recursive procedures a shared environment.
    
    ```scheme
    ::include{exercise-4-17.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
