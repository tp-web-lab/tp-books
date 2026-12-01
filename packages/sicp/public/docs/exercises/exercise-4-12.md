---
math: latexmath
---

Title
: Exercise

Prompt
:
    The procedures`set-variable-value!`, `define-variable!`, and `lookup-variable-value` can be expressed in terms of more abstract procedures for traversing the environment structure. Define abstractions that capture the common patterns and redefine the three procedures in terms of these abstractions.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-12.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-12.test.scm

Solution
:
    **TP proposed solution**
    
    Factor traversal into an environment search receiving success and failure continuations. A frame search returns the binding cell or invokes the enclosing-frame search. lookup reads the binding, assignment mutates it, and definition searches only the first frame before inserting. Distinguish “not found” from a binding whose value is #f.
    
    ```scheme
    ::include{exercise-4-12.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    10
    ```
