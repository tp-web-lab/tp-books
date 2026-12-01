---
math: latexmath
---

Title
: Exercise

Prompt
:
    Using reasoning analogous to Alyssa's, describe how the difference of two intervals may be computed. Define a corresponding subtraction procedure, called:tp-ref:{href="!sicp-index-3fca7d7877abe946" silent id="index-occ-0814"} `sub-interval`.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.8: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.8: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-8.test.scm

Solution
:
    **TP proposed solution**
    
    For x=[a,b] and y=[c,d], subtraction gives [a-d,b-c]. Implement `(make-interval (- (lower-bound x) (upper-bound y)) (- (upper-bound x) (lower-bound y)))`.
    
    ```scheme
    ::include{exercise-2-8.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (-1 . 3)
    ```
