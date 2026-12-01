---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a generic equality predicate:tp-ref:{href="!sicp-index-30576084bbd93d27" silent id="index-occ-1382"}:tp-ref:{href="!sicp-index-6f6445b1fac2d63d" silent id="index-occ-1383"} `equ?` that tests the equality of two numbers, and install it in the generic arithmetic package. This operation should work for ordinary numbers, rational numbers, and complex numbers.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.79: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.79: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-79.test.scm

Solution
:
    **TP proposed solution**
    
    Install equ? for every supported type. Compare host numbers with =, normalized rationals by cross products (or normalized fields), and complex numbers by equality of real and imaginary parts through generic selectors. Approximate inexact comparisons require a separately specified tolerance policy.
    
    ```scheme
    ::include{exercise-2-79.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
