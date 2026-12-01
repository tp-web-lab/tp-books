---
math: latexmath
---

Title
: Exercise

Prompt
:
    A directed line segment in the plane can be represented as a pair of:tp-ref:{href="!sicp-index-5708abf395c08d39" silent id="index-occ-1055"} vectors—the vector running from the origin to the start-point of the segment, and the vector running from the origin to the end-point of the segment. Use your vector representation from exercise 2.46 to define a representation for segments with a constructor:tp-ref:{href="!sicp-index-3103b09bef05bed7" silent id="index-occ-1056"} `make-segment` and selectors:tp-ref:{href="!sicp-index-92f2f12c1479ea13" silent id="index-occ-1057"} `start-segment` and:tp-ref:{href="!sicp-index-5c86ffbf433271f5" silent id="index-occ-1058"} `end-segment`.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.48: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.48: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-48.test.scm

Solution
:
    **TP proposed solution**
    
    Represent a segment by `(cons start end)`, where both endpoints are vectors. The constructor and selectors are make-segment, start-segment=car and end-segment=cdr; the vector abstraction handles coordinates.
    
    ```scheme
    ::include{exercise-2-48.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 . 2)
    ```
