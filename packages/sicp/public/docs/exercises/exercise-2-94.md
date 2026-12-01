---
math: latexmath
---

Title
: Exercise

Prompt
:
    Using `div-terms`, implement the procedure:tp-ref:{href="!sicp-index-3b123a419c7fff39" silent id="index-occ-1501"}`remainder-terms` and use this to define `gcd-terms` as above. Now write a procedure:tp-ref:{href="!sicp-index-5d4a9a9b20dfb9dd" silent id="index-occ-1502"}`gcd-poly` that computes the polynomial GCD of two polys. (The procedure should signal an error if the two polys are not in the same variable.) Install in the system a generic operation `greatest-common-divisor` that reduces to `gcd-poly` for polynomials and to ordinary `gcd` for ordinary numbers. As a test, try
    
    ```scheme
    (define p1 (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2))))
                (define p2 (make-polynomial 'x '((3 1) (1 -1))))
                (greatest-common-divisor p1 p2)
    ```
    
    and check your result by hand.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.94: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define p1 (make-polynomial 'x '((4 1) (3 -1) (2 -2) (1 2))))
    ;             (define p2 (make-polynomial 'x '((3 1) (1 -1))))
    ;             (greatest-common-divisor p1 p2)
    
    (define (run-exercise)
      (error "Exercise 2.94: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-94.test.scm

Solution
:
    **TP proposed solution**
    
    remainder-terms selects the remainder returned by div-terms. Recur with (b,remainder(a,b)) until b is empty; return a, optionally normalized to a monic polynomial over a field. gcd-poly checks equal variables and delegates to gcd-terms. Floating-point coefficient cancellation can prevent exact degree reduction.
    
    ```scheme
    ::include{exercise-2-94.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((2 1) (1 -1))
    ```
