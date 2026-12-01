---
math: latexmath
---

Title
: Exercise

Prompt
:
    We argued in section 4.1.6 that internal definitions for block structure should not be considered "real"`define`s. Rather, a procedure body should be interpreted as if the internal variables being defined were installed as ordinary `lambda` variables initialized to their correct values using `set!`. Section 4.1.6 and exercise 4.17 showed how to modify the metacircular interpreter to accomplish this by:tp-ref:{href="!sicp-index-d3c26ec8714107a7" silent id="index-occ-3512"}:tp-ref:{href="!sicp-index-db5b45db08517611" silent id="index-occ-3513"} scanning out internal definitions. Modify the compiler to perform the same transformation before it compiles a procedure body.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-43.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-43.test.scm

Solution
:
    **TP proposed solution**
    
    Before compiling a lambda body, scan its internal definitions into bindings initialized to an unassigned marker plus assignments, as in exercise 4.17. Extend the compile-time environment with those names in the same order as the runtime frame. Both lexical lookup and runtime name lookup must reject reads before initialization.
    
    ```scheme
    ::include{exercise-5-43.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
