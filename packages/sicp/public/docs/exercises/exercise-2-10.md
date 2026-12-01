---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle, an expert systems programmer, looks over Alyssa's shoulder and comments that it is not clear what it means to:tp-ref:{href="!sicp-index-2dcdbdcdde576255" silent id="index-occ-0816"} divide by an interval that spans zero. Modify Alyssa's program to check for this condition and to signal an error if it occurs.

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.10: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.10: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-10.test.scm

Solution
:
    **TP proposed solution**
    
    Before reciprocal multiplication, reject y when lower(y)≤0≤upper(y), including zero endpoints. For an interval wholly on one side of zero, its reciprocal is [1/upper(y),1/lower(y)].
    
    ```scheme
    ::include{exercise-2-10.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 . 4)
    ```
