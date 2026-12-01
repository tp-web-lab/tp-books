---
math: latexmath
---

Title
: Exercise

Prompt
:
    Augment the simulator to provide for:tp-ref:{href="!sicp-index-38f912acbc2fb555" silent id="index-occ-3164"}:tp-ref:{href="!sicp-index-222363c402c13e9f" silent id="index-occ-3165"} *instruction tracing*. That is, before each instruction is executed, the simulator should print the text of the instruction. Make the machine model accept `trace-on` and `trace-off` messages to turn tracing on and off.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-16.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-16.test.scm

Solution
:
    **TP proposed solution**
    
    Add a trace flag controlled by trace-on and trace-off messages. In execute, print the current instruction text when tracing is enabled, then invoke its execution procedure. Store the original text alongside the executable procedure so tracing does not reconstruct or alter instructions.
    
    ```scheme
    ::include{exercise-5-16.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    first
    second
    (assign x (const 1))
    (assign x (op +) (reg x) (const 2))
    3
    ```
