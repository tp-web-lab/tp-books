---
math: latexmath
---

Title
: Exercise

Prompt
:
    Using `find-variable` from exercise 5.41, rewrite `compile-variable` and `compile-assignment` to output lexical-address instructions. In cases where `find-variable` returns `not-found` (that is, where the variable is not in the compile-time environment), you should have the code generators use the evaluator operations, as before, to search for the binding. (The only place a variable that is not found at compile time can be is in the global environment, which is part of the runtime environment but is not part of the compile-time environment.:tp-ref:{href="^5-45"} Thus, if you wish, you may have the evaluator operations looks directly in the global environment, which can be obtained with the operation `(op get-global-environment)`, instead of having them search the whole runtime environment found in `env`.) Test the modified compiler on a few simple cases, such as the nested `lambda` combination at the beginning of this section.

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-42.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-42.test.scm

Solution
:
    **TP proposed solution**
    
    Use find-variable in variable references and assignments. On success emit lexical-address-lookup or lexical-address-set! with a constant address and env; on not-found emit the existing name-based global lookup/assignment. Preserve the usual target/linkage and register-needs metadata.
    
    ```scheme
    ::include{exercise-5-42.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```
