---
math: latexmath
---

Title
: Exercise

Prompt
:
    `Eval` uses `actual-value` rather than `eval` to evaluate the operator before passing it to `apply`, in order to force the value of the operator. Give an example that demonstrates the need for this forcing.

Context
: [Original page](../24-4-2-variations-on-a-scheme-lazy-evaluation.md)

Source
: [Editable project](exercise-4-29.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-29.test.scm

Solution
:
    **TP proposed solution**
    
    Use a procedure that returns its argument, called with a lambda expression, then apply the returned value. In a lazy evaluator that value can still be a thunk. Forcing the operator with actual-value reveals the procedure before apply inspects its type; leaving it unforced causes “unknown procedure type”.
    
    ```scheme
    ::include{exercise-4-29.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    49
    ```
