---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure:tp-ref:{href="!sicp-index-9854aca94d34b82b" silent id="index-occ-3506"}:tp-ref:{href="!sicp-index-1840c19779e8a5b9" silent id="index-occ-3507"}`lexical-address-lookup` that implements the new lookup operation. It should take two arguments—a lexical address and a runtime environment—and return the value of the variable stored at the specified lexical address. `Lexical-address-lookup` should signal an error if the value of the variable is the symbol `*unassigned*`.:tp-ref:{href="^5-44"} Also write a procedure`lexical-address-set!` that implements the operation that changes the value of the variable at a specified lexical address.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-39.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-39.test.scm

Solution
:
    **TP proposed solution**
    
    A lexical address is (frame-index, displacement), both zero-based. Follow enclosing environments frame-index times, select the displacement-th value in that frame, and reject the unassigned marker. lexical-address-set! mutates that value cell. Validate addresses or rely on compiler invariants, but do not search variable names at runtime.
    
    ```scheme
    ::include{exercise-5-39.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```
