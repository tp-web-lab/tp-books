---
math: latexmath
---

Title
: Exercise

Prompt
:
    Extend the evaluator in this section to support the special form:tp-ref:{href="!sicp-index-09b8f456fa9e22dd" silent id="index-occ-2488"} `let`. (See exercise 4.6.)

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-23.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-23.test.scm

Solution
:
    **TP proposed solution**
    
    Have analyze recognize let and analyze its let->combination expansion. Analysis produces an execution procedure once; executing that procedure evaluates initializers in the runtime environment and applies the analyzed lambda.
    
    ```scheme
    ::include{exercise-4-23.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    36
    ```
