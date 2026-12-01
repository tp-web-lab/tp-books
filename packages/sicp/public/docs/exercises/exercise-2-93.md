---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the rational-arithmetic package to use generic operations, but change `make-rat` so that it does not attempt to reduce fractions to lowest terms. Test your system by calling `make-rational` on two polynomials to produce a rational function
    
    ```scheme
    (define p1 (make-polynomial 'x '((2 1)(0 1))))
                (define p2 (make-polynomial 'x '((3 1)(0 1))))
                (define rf (make-rational p2 p1))
    ```
    
    Now add `rf` to itself, using `add`. You will observe that this addition procedure does not reduce fractions to lowest terms.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.93: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define p1 (make-polynomial 'x '((2 1)(0 1))))
    ;             (define p2 (make-polynomial 'x '((3 1)(0 1))))
    ;             (define rf (make-rational p2 p1))
    
    (define (run-exercise)
      (error "Exercise 2.93: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-93.test.scm

Solution
:
    **TP proposed solution**
    
    Use generic arithmetic in rational addition, multiplication and equality, and let make-rat simply pair numerator and denominator without gcd reduction. This allows polynomial numerator/denominator objects. Use a generic zero test to reject a zero denominator; adding the example rational functions then produces polynomial arithmetic rather than host-number errors.
    
    ```scheme
    ::include{exercise-2-93.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    10/3
    ```
