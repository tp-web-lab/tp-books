---
math: latexmath
---

Title
: Exercise

Prompt
:
    Design a new syntax for register-machine instructions and modify the simulator to use your new syntax. Can you implement your new syntax without changing any part of the simulator except the syntax procedures in this section?

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-10.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-10.test.scm

Solution
:
    **TP proposed solution**
    
    Choose new instruction forms and update their predicates and selectors, plus any constructors that generate them. Keep the execution-procedure builders operating only through those abstractions. A syntax-only change is possible where the simulator has respected that boundary; direct list-position accesses must be replaced first.
    
    ```scheme
    ::include{exercise-5-10.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    3
    ```
