---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the register-machine language to describe the:tp-ref:{href="!sicp-index-c4226787db1f358e" silent id="index-occ-3007"} iterative factorial machine of exercise 5.1.

Context
: [Original page](../28-5-1-designing-register-machines.md)

Source
: [Editable project](exercise-5-2.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-2.test.scm

Solution
:
    **TP proposed solution**
    
    Initialize product to 1 and counter to 1. At the loop label test counter>n and branch to done; otherwise assign product=product*counter, increment counter and jump back. The three registers are n, product and counter. No stack is needed for this iterative controller.
    
    ```scheme
    ::include{exercise-5-2.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    120
    ```
