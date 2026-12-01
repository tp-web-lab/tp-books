---
math: latexmath
---

Title
: Exercise

Prompt
:
    Instead of representing a frame as a pair of lists, we can represent a frame as a list of bindings, where each binding is a symbol-value pair. Rewrite the environment operations to use this alternative representation.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-11.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-11.test.scm

Solution
:
    **TP proposed solution**
    
    A frame becomes a list of `(variable . value)` cells. lookup scans for the variable and returns cdr; assignment mutates that binding’s cdr. Definition updates an existing binding in the first frame or inserts a new one. A frame wrapper, rather than an unmodifiable list value, allows insertion into an empty frame without losing the environment’s reference to it.
    
    ```scheme
    ::include{exercise-4-11.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    12
    ```
