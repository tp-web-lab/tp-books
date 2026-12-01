---
math: latexmath
---

Title
: Exercise

Prompt
:
    The simulator can be used to help determine the data paths required for implementing a machine with a given controller. Extend the assembler to store the following information in the machine model:
    - a list of all instructions, with duplicates removed, sorted by instruction type (`assign`, `goto`, and so on);
    - a list (without duplicates) of the registers used to hold entry points (these are the registers referenced by `goto` instructions);
    - a list (without duplicates) of the registers that are `save`d or `restore`d;
    - for each register, a list (without duplicates) of the sources from which it is assigned (for example, the sources for register `val` in the factorial machine of figure 5.11 are `(const 1)` and `((op *) (reg n) (reg val))`).
    Extend the message-passing interface to the machine to provide access to this new information. To test your analyzer, define the Fibonacci machine from figure 5.13 and examine the lists you constructed.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-12.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-12.test.scm

Solution
:
    **TP proposed solution**
    
    During assembly collect distinct instruction texts, registers used as indirect goto targets, registers saved/restored, and the assignment-source expressions associated with each register. Store deduplicated data in the machine closure and expose messages to query it. Analyze syntax without executing instructions.
    
    ```scheme
    ::include{exercise-5-12.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((continue) (x))
    ```
