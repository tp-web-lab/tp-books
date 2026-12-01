---
math: latexmath
---

Title
: Exercise

Prompt
:
    Alyssa P. Hacker wants a:tp-ref:{href="!sicp-index-23e6c98400ebcd27" silent id="index-occ-3168"} *breakpoint* feature in the simulator to help her debug her machine designs. You have been hired to install this feature for her. She wants to be able to specify a place in the controller sequence where the simulator will stop and allow her to examine the state of the machine. You are to implement a procedure
    
    (set-breakpoint :latexmath:`machine` :latexmath:`label` :latexmath:`n`)
    
    that sets a breakpoint just before the :latexmath:`n`th instruction after the given label. For example,
    
    ```scheme
    (set-breakpoint gcd-machine 'test-b 4)
    ```
    
    installs a breakpoint in `gcd-machine` just before the assignment to register `a`. When the simulator reaches the breakpoint it should print the label and the offset of the breakpoint and stop executing instructions. Alyssa can then use `get-register-contents` and `set-register-contents!` to manipulate the state of the simulated machine. She should then be able to continue execution by saying
    
    (proceed-machine :latexmath:`machine`)
    
    She should also be able to remove a specific breakpoint by means of
    
    (cancel-breakpoint :latexmath:`machine` :latexmath:`label` :latexmath:`n`)
    
    or to remove all breakpoints by means of
    
    (cancel-all-breakpoints :latexmath:`machine`)

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-19.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-19.test.scm

Solution
:
    **TP proposed solution**
    
    During assembly map each label-plus-offset to the corresponding instruction identity. Store breakpoints in the machine. Before executing such an instruction, suspend while preserving pc and all registers. proceed skips the breakpoint check once at the current pc, then resumes normal checks. Support removing one or all breakpoints and reject nonexistent labels or offsets.
    
    ```scheme
    ::include{exercise-5-19.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (break 1 done 2)
    ```
