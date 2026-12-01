---
math: latexmath
---

Title
: Exercise

Prompt
:
    `Right-split` and `up-split` can be expressed as instances of a general splitting operation. Define a procedure:tp-ref:{href="!sicp-index-290773b840ed8ce8" silent id="index-occ-1033"}`split` with the property that evaluating
    
    ```scheme
    (define right-split (split beside below))
    (define up-split (split below beside))
    ```
    
    produces procedures`right-split` and `up-split` with the same behaviors as the ones already defined.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.45: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define right-split (split beside below))
    ; (define up-split (split below beside))
    
    (define (run-exercise)
      (error "Exercise 2.45: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-45.test.scm

Solution
:
    **TP proposed solution**
    
    Return a recursive procedure that returns painter at n=0, otherwise applies the first combiner to painter and the second combiner applied to two copies of the smaller split. Then right-split is `(split beside below)` and up-split is `(split below beside)`.
    
    ```scheme
    ::include{exercise-2-45.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    28
    ```
