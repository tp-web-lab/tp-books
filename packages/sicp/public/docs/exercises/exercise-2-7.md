---
math: latexmath
---

Title
: Exercise

Prompt
:
    Alyssa's program is incomplete because she has not specified the implementation of the interval abstraction. Here is a definition of the interval constructor::tp-ref:{href="!sicp-index-404572e2f30567ab" silent id="index-occ-0811"}
    
    ```scheme
    (define (make-interval a b) (cons a b))
    ```
    
    Define selectors:tp-ref:{href="!sicp-index-f76eabfe1f3d1523" silent id="index-occ-0812"} `upper-bound` and:tp-ref:{href="!sicp-index-f3c4a03a77a432be" silent id="index-occ-0813"} `lower-bound` to complete the implementation.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.7: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (make-interval a b) (cons a b))
    
    (define (run-exercise)
      (error "Exercise 2.7: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-7.test.scm

Solution
:
    **TP proposed solution**
    
    With `(make-interval a b)` defined as `(cons a b)` and ordered endpoints, lower-bound is car and upper-bound is cdr. Alternatively normalize endpoints in the constructor; every operation must use the same convention.
    
    ```scheme
    ::include{exercise-2-7.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (2 4)
    ```
