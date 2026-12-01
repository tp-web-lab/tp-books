---
math: latexmath
---

Title
: Exercise

Prompt
:
    When we introduced:tp-ref:{href="!sicp-index-2ee9e47387bc750a" silent id="index-occ-3153"} `save` and:tp-ref:{href="!sicp-index-1f20c013a1cdb7ee" silent id="index-occ-3154"} restore in section 5.1.4, we didn't specify what would happen if you tried to restore a register that was not the last one saved, as in the sequence
    
    ```scheme
    (save y)
    (save x)
    (restore y)
    ```
    
    There are several reasonable possibilities for the meaning of `restore`:
    a. `(restore y)` puts into `y` the last value saved on the stack, regardless of what register that value came from. This is the way our simulator behaves. Show how to take advantage of this behavior to eliminate one instruction from the Fibonacci machine of section 5.1.4 (figure 5.13).
    b. `(restore y)` puts into `y` the last value saved on the stack, but only if that value was saved from `y`; otherwise, it signals an error. Modify the simulator to behave this way. You will have to change `save` to put the register name on the stack along with the value.
    c. `(restore y)` puts into `y` the last value saved from `y` regardless of what other registers were saved after `y` and not restored. Modify the simulator to behave this way. You will have to associate a separate stack with each register. You should make the `initialize-stack` operation initialize all the register stacks.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-11.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-11.test.scm

Solution
:
    **TP proposed solution**
    
    For named stack entries, push `(register-name . value)` and verify the name on restore, reporting mismatches. For per-register stacks, allocate one stack per register and make save/restore choose that stack. The latter permits restoring registers in different cross-register orders; it changes the semantics of the original single stack, so test both valid and formerly invalid instruction sequences.
    
    ```scheme
    ::include{exercise-5-11.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 mismatch)
    ```
