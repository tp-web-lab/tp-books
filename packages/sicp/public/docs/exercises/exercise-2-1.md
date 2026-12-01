---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a better version of `make-rat` that handles both positive and negative arguments. `Make-rat` should normalize the sign so that if the rational number is positive, both the numerator and denominator are positive, and if the rational number is negative, only the numerator is negative.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.1: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.1: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-1.test.scm

Solution
:
    **TP proposed solution**
    
    Reject denominator zero. Divide numerator and denominator by gcd(abs(n),abs(d)); multiply both by -1 if the resulting denominator is negative. Zero is thereby represented as 0/1. The sign is carried only by the numerator.
    
    ```scheme
    ::include{exercise-2-1.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((-1 . 2) (1 . 2) (0 . 1))
    ```
