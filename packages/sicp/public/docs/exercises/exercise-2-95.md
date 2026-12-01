---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define :latexmath:`P_{1}`, :latexmath:`P_{2}`, and :latexmath:`P_{3}` to be the polynomials
    
    | :latexmath:`P_{1}`: | :latexmath:`x^2 - 2x + 1` |
    | --- | --- |
    | :latexmath:`P_{2}`: | :latexmath:`11x^2 + 7` |
    | :latexmath:`P_{3}`: | :latexmath:`13x + 5` |
    
    Now define :latexmath:`Q_1` to be the product of :latexmath:`P_1` and :latexmath:`P_2` and :latexmath:`Q_2` to be the product of :latexmath:`P_1` and :latexmath:`P_3`, and use `greatest-common-divisor` (exercise 2.94) to compute the GCD of :latexmath:`Q_1` and :latexmath:`Q_2`. Note that the answer is not the same as :latexmath:`P_1`. This example introduces noninteger operations into the computation, causing difficulties with the GCD algorithm.:tp-ref:{href="^2-61"} To understand what is happening, try tracing `gcd-terms` while computing the GCD or try performing the division by hand.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.95: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.95: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-95.test.scm

Solution
:
    **TP proposed solution**
    
    Build Q1=P1*P2 and Q2=P1*P3 using exact integer coefficients. Their mathematical gcd is P1 up to a nonzero scalar. Ordinary division introduces rational or inexact intermediate coefficients; inexact rounding can spoil the Euclidean cancellation. Exact rationals avoid rounding, while the pseudo-remainder method controls integer coefficient growth.
    
    ```scheme
    ::include{exercise-2-95.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
