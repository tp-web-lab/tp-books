---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define an:tp-ref:{href="!sicp-index-75b84ed46355b970" silent id="index-occ-1834"} or-gate as a primitive function box. Your `or-gate` constructor should be similar to `and-gate`.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.28: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.28: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-28.test.scm

Solution
:
    **TP proposed solution**
    
    The action reads both input signals, computes their logical OR, and schedules setting the output after or-gate-delay. Attach the action to both wires so either change triggers it. Restrict signals to 0 and 1 and report invalid signals consistently with and-gate.
    
    ```scheme
    ::include{exercise-3-28.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (0 1)
    ```
