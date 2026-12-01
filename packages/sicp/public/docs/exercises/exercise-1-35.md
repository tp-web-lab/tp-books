---
math: latexmath
---

Title
: Exercise

Prompt
:
    Show that the:tp-ref:{href="!sicp-index-0376eafc689c44de" silent id="index-occ-0609"}:tp-ref:{href="!sicp-index-5d0b55cd0043a5b6" silent id="index-occ-0610"} golden ratio :latexmath:`\phi` (section 1.2.2) is a fixed point of the transformation :latexmath:`x \mapsto 1 + 1/x`, and use this fact to compute :latexmath:`\phi` by means of the `fixed-point` procedure.

Context
: [Original page](../09-1-3-formulating-abstractions-with-higher-order-procedures.md)

Program
:
    ```scheme
    ; Exercise 1.35: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.35: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-35.test.scm

Solution
:
    **TP proposed solution**
    
    Solving x=1+1/x gives x²-x-1=0, with positive root (1+√5)/2. Evaluate the fixed point of `(lambda (x) (+ 1 (/ 1 x)))` from 1.0; successive values approach 1.6180339887.
    
    ```scheme
    ::include{exercise-1-35.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
