---
math: latexmath
---

Title
: Exercise

Prompt
:
    A two-dimensional:tp-ref:{href="!sicp-index-7dd9ba7fb3a939d2" silent id="index-occ-1043"}:tp-ref:{href="!sicp-index-2e09e7cec4d52ec2" silent id="index-occ-1044"} vector :latexmath:`v` running from the origin to a point can be represented as a pair consisting of an :latexmath:`x`-coordinate and a :latexmath:`y`-coordinate. Implement a data abstraction for vectors by giving a constructor:tp-ref:{href="!sicp-index-506a0b9b9d600a08" silent id="index-occ-1045"} `make-vect` and corresponding selectors:tp-ref:{href="!sicp-index-8d25e5f9e299d0ef" silent id="index-occ-1046"} `xcor-vect` and:tp-ref:{href="!sicp-index-eac5f9f8538bc000" silent id="index-occ-1047"} `ycor-vect`. In terms of your selectors and constructor, implement procedures:tp-ref:{href="!sicp-index-7e5499900737ef25" silent id="index-occ-1048"}`add-vect`,:tp-ref:{href="!sicp-index-6faa3a74ba5383ea" silent id="index-occ-1049"}`sub-vect`, and:tp-ref:{href="!sicp-index-61cede827982e034" silent id="index-occ-1050"} `scale-vect` that perform the operations vector addition, vector subtraction, and multiplying a vector by a scalar:
    
    
    
    ```latexmath
    \begin{array}{lll}
    (x_1, y_1)+(x_2, y_2) &=& (x_1+x_2, y_1+y_2)\\
    (x_1, y_1)-(x_2, y_2) &=& (x_1-x_2, y_1-y_2)\\
    s\cdot(x, y)&= &(sx, sy)
    \end{array}
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.46: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.46: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-46.test.scm

Solution
:
    **TP proposed solution**
    
    Represent a vector by `(cons x y)`. Select with car/cdr; add or subtract corresponding coordinates; scale multiplies both coordinates by the scalar. All client procedures should use make-vect and selectors rather than accessing the representation directly.
    
    ```scheme
    ::include{exercise-2-46.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((4 . 6) (2 . 2) (3 . 6))
    ```
