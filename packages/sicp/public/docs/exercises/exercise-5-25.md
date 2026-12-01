---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the evaluator so that it uses:tp-ref:{href="!sicp-index-3e4c3a64be11e3cc" silent id="index-occ-3329"}:tp-ref:{href="!sicp-index-8e39bce06944a5dc" silent id="index-occ-3330"} normal-order evaluation, based on the lazy evaluator of section 4.2.

Context
: [Original page](../31-5-4-the-explicit-control-evaluator.md)

Source
: [Editable project](exercise-5-25.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-25.test.scm

Solution
:
    **TP proposed solution**
    
    Represent delayed arguments as tagged thunks carrying expression and environment. Compound application binds these thunks; primitive application forces its operands. Introduce an actual-value/force controller path for operator values and conditional predicates. Memoized forcing replaces the thunk with its computed value. Carefully save continuations and environments across a force, since forcing can itself evaluate another application.
    
    ```scheme
    ::include{exercise-5-25.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1
    ```
