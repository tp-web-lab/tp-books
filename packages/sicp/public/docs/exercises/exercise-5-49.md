---
math: latexmath
---

Title
: Exercise

Prompt
:
    As an alternative to using the explicit-control evaluator's read-eval-print loop, design a register machine that performs a read-compile-execute-print loop. That is, the machine should run a loop that reads an expression, compiles it, assembles and executes the resulting code, and prints the result. This is easy to run in our simulated setup, since we can arrange to call the procedures`compile` and `assemble` as "register-machine operations."

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-49.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-49.test.scm

Solution
:
    **TP proposed solution**
    
    Create a controller loop that reads an expression, compiles it, assembles its instructions, installs the current global environment and a return continuation, then jumps to the compiled code. On return print val and repeat. Compilation and assembly are machine operations; no interpretation of the expression is needed.
    
    ```scheme
    ::include{exercise-5-49.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (ok 42 6)
    ```
