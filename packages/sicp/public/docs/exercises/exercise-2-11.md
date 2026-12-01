---
math: latexmath
---

Title
: Exercise

Prompt
:
    In passing, Ben also cryptically comments: "By testing the signs of the endpoints of the intervals, it is possible to break:tp-ref:{href="!sicp-index-b9b33bdef716474f" silent id="index-occ-0817"} `mul-interval` into nine cases, only one of which requires more than two multiplications." Rewrite this procedure using Ben's suggestion.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.11: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.11: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-11.test.scm

Solution
:
    **TP proposed solution**
    
    Classify each interval as nonnegative, nonpositive or crossing zero. For x=[a,b],y=[c,d]: ++ gives [ac,bd], +− gives [bc,ad], +mixed gives [bc,bd]; −+ gives [ad,bc], −− gives [bd,ac], −mixed gives [ad,ac]; mixed+ gives [ad,bd], mixed− gives [bc,ac]. Only mixed/mixed needs four products: [min(ad,bc),max(ac,bd)]. Boundary zeros fit the nonnegative/nonpositive classes.
    
    ```scheme
    ::include{exercise-2-11.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
