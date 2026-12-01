---
math: latexmath
---

Title
: Exercise

Prompt
:
    Install:tp-ref:{href="!sicp-index-35a40bac424e3882" silent id="index-occ-1475"}:tp-ref:{href="!sicp-index-111edb0b0a87691d" silent id="index-occ-1476"} `=zero?` for polynomials in the generic arithmetic package. This will allow `adjoin-term` to work for polynomials with coefficients that are themselves polynomials.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.87: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.87: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-87.test.scm

Solution
:
    **TP proposed solution**
    
    A polynomial is zero iff every coefficient in its term list is generically zero (including the empty term list). Install a polynomial =zero? method that traverses its coefficients, so nested polynomial coefficients work too.
    
    ```scheme
    ::include{exercise-2-87.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
