---
math: latexmath
---

Title
: Exercise

Prompt
:
    a. Implement the procedure`pseudoremainder-terms`, which is just like `remainder-terms` except that it multiplies the dividend by the integerizing factor described above before calling `div-terms`. Modify `gcd-terms` to use `pseudoremainder-terms`, and verify that `greatest-common-divisor` now produces an answer with integer coefficients on the example in exercise 2.95.
    b. The GCD now has integer coefficients, but they are larger than those of :latexmath:`P_1`. Modify `gcd-terms` so that it removes common factors from the coefficients of the answer by dividing all the coefficients by their (integer) greatest common divisor.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.96: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.96: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-96.test.scm

Solution
:
    **TP proposed solution**
    
    For dividend order m, divisor order n and divisor leading coefficient c, multiply the dividend by c^(m-n+1) before division. Use that pseudo-remainder in Euclid’s recurrence. At the base case divide all coefficients by their integer gcd (the content), fixing the leading sign if desired. This produces a primitive integer gcd without inexact arithmetic.
    
    ```scheme
    ::include{exercise-2-96.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
