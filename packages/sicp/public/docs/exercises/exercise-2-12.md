---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a constructor:tp-ref:{href="!sicp-index-e9e8feaf2bffd8cb" silent id="index-occ-0821"} `make-center-percent` that takes a center and a percentage tolerance and produces the desired interval. You must also define a selector `percent` that produces the percentage tolerance for a given interval. The `center` selector is the same as the one shown above.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.12: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.12: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-12.test.scm

Solution
:
    **TP proposed solution**
    
    Set width=abs(center)*percent/100 and construct [center-width,center+width]. Recover percent as 100*width/abs(center), where width=(upper-lower)/2. For center=0 a relative percentage is undefined unless the interval is exactly [0,0], for which an explicit convention is needed.
    
    ```scheme
    ::include{exercise-2-12.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((95 . 105) 100 5)
    ```
