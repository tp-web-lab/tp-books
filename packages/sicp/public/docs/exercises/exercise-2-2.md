---
math: latexmath
---

Title
: Exercise

Prompt
:
    Consider the problem of representing:tp-ref:{href="!sicp-index-2b8ed50bf34e802d" silent id="index-occ-0752"} line segments in a plane. Each segment is represented as a pair of points: a starting point and an ending point. Define a constructor:tp-ref:{href="!sicp-index-3103b09bef05bed7" silent id="index-occ-0753"} `make-segment` and selectors:tp-ref:{href="!sicp-index-92f2f12c1479ea13" silent id="index-occ-0754"} `start-segment` and:tp-ref:{href="!sicp-index-5c86ffbf433271f5" silent id="index-occ-0755"} `end-segment` that define the representation of segments in terms of points. Furthermore, a point:tp-ref:{href="!sicp-index-28de21042a4fa362" silent id="index-occ-0756"} can be represented as a pair of numbers: the :latexmath:`x` coordinate and the :latexmath:`y` coordinate. Accordingly, specify a constructor:tp-ref:{href="!sicp-index-e401b62baa8f2a92" silent id="index-occ-0757"} `make-point` and selectors `x-point` and `y-point` that define this representation. Finally, using your selectors and constructors, define a procedure:tp-ref:{href="!sicp-index-5e4b17a96354712d" silent id="index-occ-0758"}`midpoint-segment` that takes a line segment as argument and returns its midpoint (the point whose coordinates are the average of the coordinates of the endpoints). To try your procedures, you'll need a way to print points::tp-ref:{href="!sicp-index-44daf75bc76ba9b4" silent id="index-occ-0759"}
    
    ```scheme
    (define (print-point p)
      (newline)
      (display "(")
      (display (x-point p))
      (display ",")
      (display (y-point p))
      (display ")"))
    ```

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.2: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (print-point p)
    ;   (newline)
    ;   (display "(")
    ;   (display (x-point p))
    ;   (display ",")
    ;   (display (y-point p))
    ;   (display ")"))
    
    (define (run-exercise)
      (error "Exercise 2.2: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-2.test.scm

Solution
:
    **TP proposed solution**
    
    Represent a point by `(cons x y)` and a segment by `(cons start end)`. The selectors are car and cdr. The midpoint is the point whose two coordinates are the averages of the corresponding endpoint coordinates. Keep midpoint-segment expressed through selectors, not through nested car/cdr calls.
    
    ```scheme
    ::include{exercise-2-2.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (2 . 4)
    ```
