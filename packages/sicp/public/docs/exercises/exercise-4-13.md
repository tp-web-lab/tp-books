---
math: latexmath
---

Title
: Exercise

Prompt
:
    Scheme allows us to create new bindings for variables by means of `define`, but provides no way to get rid of bindings. Implement for the evaluator a special form `make-unbound!` that removes the binding of a given symbol from the environment in which the `make-unbound!` expression is evaluated. This problem is not completely specified. For example, should we remove only the binding in the first frame of the environment? Complete the specification and justify any choices you make.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-13.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-13.test.scm

Solution
:
    **TP proposed solution**
    
    Choose lexical semantics: remove only a binding in the current frame, exposing a shadowed outer binding afterward. Add a make-unbound! syntax clause, obtain the named variable without evaluating it, and unlink its binding from the frame. Signal an error when that frame has no such binding. Removing an outer binding instead would be a different, explicit language design.
    
    ```scheme
    ::include{exercise-4-13.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```
