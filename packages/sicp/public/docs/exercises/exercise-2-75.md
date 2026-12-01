---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement the constructor:tp-ref:{href="!sicp-index-c071c0e0c576f89d" silent id="index-occ-1346"} `make-from-mag-ang` in message-passing style. This procedure should be analogous to the `make-from-real-imag`procedure given above.

Context
: [Original page](../14-2-4-multiple-representations-for-abstract-data.md)

Program
:
    ```scheme
    ; Exercise 2.75: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.75: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-75.test.scm

Solution
:
    **TP proposed solution**
    
    Return a dispatch closure over r and a: real-part is r*cos(a), imag-part is r*sin(a), magnitude is r and angle is a. Unknown operations signal an error. The representation is encapsulated in the closure.
    
    ```scheme
    ::include{exercise-2-75.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (2.0 0.0 2)
    ```
