---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the simulator so that it uses the controller sequence to determine what registers the machine has rather than requiring a list of registers as an argument to `make-machine`. Instead of preallocating the registers in `make-machine`, you can allocate them one at a time when they are first seen during assembly of the instructions.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-13.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-13.test.scm

Solution
:
    **TP proposed solution**
    
    Make the machine’s register lookup allocate a missing register on first request during assembly, or first scan the controller for all register uses. Include assignment targets, save/restore operands and registers inside operation operands. Keep pc and flag reserved, and reject invalid names rather than allocating them accidentally.
    
    ```scheme
    ::include{exercise-5-13.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    42
    ```
