---
math: latexmath
---

Title
: Exercise

Prompt
:
    As a counterpoint to exercise 5.51, modify the compiler so that it compiles Scheme procedures into sequences of:tp-ref:{href="!sicp-index-ada038126e673caf" silent id="index-occ-3546"}:tp-ref:{href="!sicp-index-8527ad2b902e54e6" silent id="index-occ-3547"}:tp-ref:{href="!sicp-index-f9798758afae4d9d" silent id="index-occ-3548"} C instructions. Compile the metacircular evaluator of section 4.1 to produce a Scheme interpreter written in C.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-52.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-52.test.scm

Solution
:
    **TP proposed solution**
    
    Generate a C function for each expression, with explicit closures, lexical environments, argument evaluation and primitive calls. The included C runtime supplies tagged values, mutable pairs, input/output and procedure application. Run `(display (scheme->c meta-program))` to obtain the complete C evaluator, then compile the saved file with `cc -std=c11 evaluator.c -lm -o evaluator`. Replace the final tests in meta-program with `(meta-driver)` to start its read/evaluate/print loop.
    
    ```scheme
    ::include{exercise-5-52.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
