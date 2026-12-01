---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a:tp-ref:{href="!sicp-index-46253f4cf4ec0133" silent id="index-occ-2152"} procedure `stream-limit` that takes as arguments a stream and a number (the tolerance). It should examine the stream until it finds two successive elements that differ in absolute value by less than the tolerance, and return the second of the two elements. Using this, we could compute square roots up to a given tolerance by:tp-ref:{href="!sicp-index-389fcef1cb835ddf" silent id="index-occ-2153"}
    
    ```scheme
    (define (sqrt x tolerance)
      (stream-limit (sqrt-stream x) tolerance))
    ```

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.64: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (sqrt x tolerance)
    ;   (stream-limit (sqrt-stream x) tolerance))
    
    (define (run-exercise)
      (error "Exercise 3.64: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-64.test.scm

Solution
:
    **TP proposed solution**
    
    Compare the first two stream elements. If their absolute difference is below the positive tolerance return the second; otherwise recur on the tail. Signal a clear error if a finite stream ends before two values are available. sqrt uses stream-limit on sqrt-stream.
    
    ```scheme
    ::include{exercise-3-64.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
