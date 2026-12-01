---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure`find-variable` that takes as arguments a variable and a:tp-ref:{href="!sicp-index-078b58455a130d8b" silent id="index-occ-3511"} compile-time environment and returns the lexical address of the variable with respect to that environment. For example, in the program fragment that is shown above, the compile-time environment during the compilation of expression :latexmath:`e_1` is `((y z) (a b c d e) (x y))`. `Find-variable` should produce
    
    ::: tp-scheme {mode="simple" id="example-113" title="Example 113" filename="example-113.scm" src="examples/example-113.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (1 2)
    (2 0)
    not-found
    ```
    
    </details>

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-41.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-41.test.scm

Solution
:
    **TP proposed solution**
    
    Search successive compile-time frames, counting depth from zero; within each frame search names, counting displacement from zero. Return the first match, so inner bindings shadow outer ones, or the symbol not-found after all frames. The algorithm returns lexical positions, not runtime values.
    
    ```scheme
    ::include{exercise-5-41.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 0) (0 0) not-found)
    ```
