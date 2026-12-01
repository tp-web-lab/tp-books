---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the simulator to test the machines you designed in exercise 5.4.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-7.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-7.test.scm

Solution
:
    **TP proposed solution**
    
    Assemble both controllers from exercise 5.4, set their input registers to identical b,n and compare the result registers with expt for n=0,1 and several larger values. Verify that the recursive machine’s stack is balanced and that the iterative machine uses no pushes.
    
    ```scheme
    ::include{exercise-5-7.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((32 (10 10 0)) (32 (0 0 0)) (1 (0 0 0)))
    ```
