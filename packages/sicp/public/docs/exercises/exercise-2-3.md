---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement a representation for:tp-ref:{href="!sicp-index-6c05932a6fa36e7f" silent id="index-occ-0760"} rectangles in a plane. (Hint: You may want to make use of exercise 2.2.) In terms of your constructors and selectors, create procedures that compute the perimeter and the area of a given rectangle. Now implement a different representation for rectangles. Can you design your system with suitable abstraction barriers, so that the same perimeter and area procedures will work using either representation?

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.3: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.3: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-3.test.scm

Solution
:
    **TP proposed solution**
    
    One representation stores two perpendicular adjacent sides; width and height are their Euclidean lengths. Another stores an origin, width and height. In both, perimeter is 2(width+height) and area is width*height, using abstract selectors. Changing the representation changes constructors/selectors but not these two clients. Arbitrary opposite corners alone describe an axis-aligned rectangle unless orientation is also supplied.
    
    ```scheme
    ::include{exercise-2-3.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (12 14)
    ```
