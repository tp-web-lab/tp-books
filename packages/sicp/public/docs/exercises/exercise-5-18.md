---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the `make-register`procedure of section 5.2.1 so that registers can be:tp-ref:{href="!sicp-index-50970c931022564d" silent id="index-occ-3166"}:tp-ref:{href="!sicp-index-f8dbfcbdee3c8adc" silent id="index-occ-3167"} traced. Registers should accept messages that turn tracing on and off. When a register is traced, assigning a value to the register should print the name of the register, the old contents of the register, and the new contents being assigned. Extend the interface to the machine model to permit you to turn tracing on and off for designated machine registers.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-18.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-18.test.scm

Solution
:
    **TP proposed solution**
    
    Close over a trace flag and the register’s name. On set, print the name, old value and new value before updating contents when tracing is enabled. Add register trace messages and machine-level forwarding operations. Unassigned values need a printable representation.
    
    ```scheme
    ::include{exercise-5-18.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (x *unassigned* -> 1)
    (x 1 -> 3)
    3
    ```
