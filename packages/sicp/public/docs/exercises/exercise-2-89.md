---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define procedures that implement the term-list representation described above as appropriate for dense polynomials.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.89: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.89: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-89.test.scm

Solution
:
    **TP proposed solution**
    
    Store coefficients from highest order through order zero. The order of the first term is length-1; its coefficient is car. Adjoining a term of order k pads the front with zeros until length=k, then conses the coefficient, provided the ordering invariant is met. Remove leading zero coefficients when normalizing the representation.
    
    ```scheme
    ::include{exercise-2-89.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (3 0 0 2 1)
    ```
