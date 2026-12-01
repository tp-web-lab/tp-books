---
math: latexmath
---

Title
: Exercise

Prompt
:
    Extend the differentiation program to handle sums and products of arbitrary numbers of (two or more) terms. Then the last example above could be expressed as
    
    ```scheme
    (deriv '(* x y (+ x 3)) 'x)
    ```
    
    Try to do this by changing only the representation for sums and products, without changing the `deriv`procedure at all. For example, the `addend` of a sum would be the first term, and the `augend` would be the sum of the rest of the terms.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.57: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (deriv '(* x y (+ x 3)) 'x)
    
    (define (run-exercise)
      (error "Exercise 2.57: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-57.test.scm

Solution
:
    **TP proposed solution**
    
    Keep addend/multiplier as the first operand. For augend/multiplicand, return the single remaining operand if only one remains, otherwise rebuild a sum/product from the rest. The existing binary differentiation rules then recurse through an arbitrary number of operands without changing deriv.
    
    ```scheme
    ::include{exercise-2-57.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (+ (* x y) (* y (+ x 3)))
    ```
