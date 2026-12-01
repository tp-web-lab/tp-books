---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the compiler to maintain the:tp-ref:{href="!sicp-index-078b58455a130d8b" silent id="index-occ-3510"} compile-time environment as described above. That is, add a compile-time-environment argument to `compile` and the various code generators, and extend it in `compile-lambda-body`.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-40.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-40.test.scm

Solution
:
    **TP proposed solution**
    
    Add the compile-time environment to compile and every code generator. Entering a lambda prepends its parameter-name list; leaving it returns to the caller’s environment. All subexpressions receive the environment of their lexical position. Runtime environment construction remains separate.
    
    ```scheme
    ::include{exercise-5-40.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (7 (((x)) ((y) (x))))
    ```
