---
math: latexmath
---

Title
: Exercise

Prompt
:
    In the table implementations above, the keys are:tp-ref:{href="!sicp-index-994228acc9c607a5" silent id="index-occ-1793"}:tp-ref:{href="!sicp-index-86178b207e07e1c9" silent id="index-occ-1794"} tested for equality using `equal?` (called by `assoc`). This is not always the appropriate test. For instance, we might have a table with numeric keys in which we don't need an exact match to the number we're looking up, but only a number within some tolerance of it. Design a table constructor `make-table` that takes as an argument a `same-key?`procedure that will be used to test "equality" of keys. `Make-table` should return a `dispatch`procedure that can be used to access appropriate `lookup` and `insert!`procedures for a local table.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.24: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.24: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-24.test.scm

Solution
:
    **TP proposed solution**
    
    Let make-table accept same-key? and replace the internal assoc by a search that calls that predicate on the supplied and stored keys. Every lookup and insert/update must use the same predicate. Approximate numeric equality may not be transitive, so the resulting lookup policy needs careful specification.
    
    ```scheme
    ::include{exercise-3-24.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    near
    ```
