---
math: latexmath
---

Title
: Exercise

Prompt
:
    Suppose we want to handle complex numbers whose real parts, imaginary parts, magnitudes, and angles can be either ordinary numbers, rational numbers, or other numbers we might wish to add to the system. Describe and implement the changes to the system needed to accommodate this. You will have to define operations such as `sine` and `cosine` that are generic over ordinary numbers and rational numbers.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.86: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.86: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-86.test.scm

Solution
:
    **TP proposed solution**
    
    Replace primitive arithmetic in the complex representation packages by generic add, sub, mul, div, square-root, sine, cosine and arctangent operations. Install the latter for the component types that support them. Magnitude computes a generic square root of x²+y²; arithmetic and equality of components must remain generic throughout.
    
    ```scheme
    ::include{exercise-2-86.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
