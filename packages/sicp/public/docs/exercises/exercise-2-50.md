---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define the transformation:tp-ref:{href="!sicp-index-04ce679eaa8c3594" silent id="index-occ-1066"} `flip-horiz`, which flips painters horizontally, and transformations that rotate painters counterclockwise by 180 degrees and 270 degrees.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.50: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.50: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-50.test.scm

Solution
:
    **TP proposed solution**
    
    For transform-painter(origin,corner1,corner2), flip-horiz uses (1,0),(0,0),(1,1). Rotation by 180° uses (1,1),(0,1),(1,0); rotation by 270° uses (0,1),(0,0),(1,1). These are counterclockwise transformations in the unit-square convention.
    
    ```scheme
    ::include{exercise-2-50.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
