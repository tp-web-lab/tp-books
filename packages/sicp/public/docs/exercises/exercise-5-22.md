---
math: latexmath
---

Title
: Exercise

Prompt
:
    Exercise 3.12 of section 3.3.1 presented an `append`procedure that appends two lists to form a new list and an `append!` procedure that splices two lists together. Design a register machine to:tp-ref:{href="!sicp-index-351cd01363b18be2" silent id="index-occ-3223"}:tp-ref:{href="!sicp-index-e50341021b5668ef" silent id="index-occ-3224"} implement each of these procedures. Assume that the list-structure memory operations are available as primitive operations.

Context
: [Original page](../30-5-3-storage-allocation-and-garbage-collection.md)

Source
: [Editable project](exercise-5-22.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-22.test.scm

Solution
:
    **TP proposed solution**
    
    For append, traverse x recursively, saving its cars; at the end set the result to y, then restore cars and cons them onto the result. For append!, walk x to its final pair and set its cdr to y; when x is empty, return y directly. The destructive version requires no recursion stack but changes the original x.
    
    ```scheme
    ::include{exercise-5-22.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 2 3 4) (1 2 3 4))
    ```
