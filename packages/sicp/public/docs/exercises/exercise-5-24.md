---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement `cond` as a new basic:tp-ref:{href="!sicp-index-85d689070acc2cde" silent id="index-occ-3328"} special form without reducing it to `if`. You will have to construct a loop that tests the predicates of successive `cond` clauses until you find one that is true, and then use `ev-sequence` to evaluate the actions of the clause.

Context
: [Original page](../31-5-4-the-explicit-control-evaluator.md)

Source
: [Editable project](exercise-5-24.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-24.test.scm

Solution
:
    **TP proposed solution**
    
    Loop through the cond clauses in an unev register. Evaluate each test with the necessary environment/continuation saves; on a true result restore them and evaluate the clause actions via ev-sequence. A last else clause runs without a predicate; no clauses return the language’s specified fallback value. Recipient clauses require preserving the test value if they are supported.
    
    ```scheme
    ::include{exercise-5-24.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    42
    ```
