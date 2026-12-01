---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define the procedure:tp-ref:{href="!sicp-index-6d518f75b947bae8" silent id="index-occ-1027"}`up-split` used by `corner-split`. It is similar to `right-split`, except that it switches the roles of `below` and `beside`.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.44: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.44: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-44.test.scm

Solution
:
    **TP proposed solution**
    
    The base case returns painter. Otherwise let smaller be up-split(painter,n-1), then return `(below painter (beside smaller smaller))`. This swaps the two combiners of right-split.
    
    ```scheme
    ::include{exercise-2-44.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    28
    ```
