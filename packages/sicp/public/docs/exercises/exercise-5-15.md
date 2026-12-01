---
math: latexmath
---

Title
: Exercise

Prompt
:
    Add:tp-ref:{href="!sicp-index-c99d659840530c56" silent id="index-occ-3163"} *instruction counting* to the register machine simulation. That is, have the machine model keep track of the number of instructions executed. Extend the machine model's interface to accept a new message that prints the value of the instruction count and resets the count to zero.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-15.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-15.test.scm

Solution
:
    **TP proposed solution**
    
    Maintain an instruction count in the machine closure and increment it exactly once immediately before each instruction executes. Expose print-count and reset-count messages independently of start. Counting executed instructions, rather than controller lines, includes loop repetitions and excludes bare labels.
    
    ```scheme
    ::include{exercise-5-15.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (19 0)
    ```
