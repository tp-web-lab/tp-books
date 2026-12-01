---
math: latexmath
---

Title
: Exercise

Prompt
:
    Extend the polynomial system to include:tp-ref:{href="!sicp-index-8daf3290eb273d0a" silent id="index-occ-1477"} subtraction of polynomials. (Hint: You may find it helpful to define a generic negation operation.)

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.88: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.88: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-88.test.scm

Solution
:
    **TP proposed solution**
    
    Implement generic negation for numbers and polynomials; for a polynomial negate each coefficient and retain its order and variable. Define subtraction as addition to the negated second operand. Generic coefficient negation supports nested polynomials.
    
    ```scheme
    ::include{exercise-2-88.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((2 2) (1 -4) (0 2))
    ```
