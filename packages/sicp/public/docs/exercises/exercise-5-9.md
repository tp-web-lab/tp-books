---
math: latexmath
---

Title
: Exercise

Prompt
:
    The treatment of machine operations above permits them to operate on labels as well as on constants and the contents of registers. Modify the expression-processing procedures to enforce the condition that operations can be used only with registers and constants.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-9.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-9.test.scm

Solution
:
    **TP proposed solution**
    
    In make-operation-exp, examine each operand expression and accept only const and reg forms. Reject label operands with a clear assembly error. Keep labels valid for branch/goto and other contexts that explicitly permit them; do not globally remove label expressions.
    
    ```scheme
    ::include{exercise-5-9.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
