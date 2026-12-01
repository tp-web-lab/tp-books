---
math: latexmath
---

Title
: Exercise

Prompt
:
    By imposing an ordering on variables, extend the polynomial package so that addition and multiplication of polynomials works for polynomials in different variables. (This is not easy!)

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.92: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.92: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-92.test.scm

Solution
:
    **TP proposed solution**
    
    Choose a total order on variables. Represent multivariate polynomials recursively: the outer variable is the earliest variable in that order and coefficients may be polynomials in later variables. Lift a polynomial in a later variable into an order-zero term of the earlier one before adding or multiplying. Normalize zero coefficients and constant polynomials consistently; arbitrary mixed-variable trees must first be canonicalized.
    
    ```scheme
    ::include{exercise-2-92.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t 5)
    ```
