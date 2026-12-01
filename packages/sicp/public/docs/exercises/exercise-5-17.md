---
math: latexmath
---

Title
: Exercise

Prompt
:
    Extend the instruction tracing of exercise 5.16 so that before printing an instruction, the simulator prints any labels that immediately precede that instruction in the controller sequence. Be careful to do this in a way that does not interfere with instruction counting (exercise 5.15). You will have to make the simulator retain the necessary label information.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-17.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-17.test.scm

Solution
:
    **TP proposed solution**
    
    Associate each instruction with the ordered list of immediately preceding labels during assembly. Before executing a traced instruction, print those labels and then its text. Multiple consecutive labels belong to the same instruction; labels at the end identify the empty instruction tail and do not create an executable step.
    
    ```scheme
    ::include{exercise-5-17.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    first
    second
    (assign x (const 1))
    (assign x (op +) (reg x) (const 2))
    3
    ```
