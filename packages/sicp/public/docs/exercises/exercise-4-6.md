---
math: latexmath
---

Title
: Exercise

Prompt
:
    `Let` expressions are derived expressions,:tp-ref:{href="!sicp-index-c9496dd9d0ff1f44" silent id="index-occ-2351"} because
    
    ```scheme
    (let ((var$_{1}$ exp$_{1}$) $\ldots$ (var$_{n}$ exp$_{n}$))
      body)
    ```
    
    is equivalent to
    
    ```scheme
    ((lambda (var$_{1}$ $\ldots$ var$_{n}$)
       body)
     exp$_{1}$
     $\vdots$
     exp$_{n}$)
    ```
    
    Implement a syntactic transformation `let->combination` that reduces evaluating `let` expressions to evaluating combinations of the type shown above, and add the appropriate clause to `eval` to handle `let` expressions.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-6.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-6.test.scm

Solution
:
    **TP proposed solution**
    
    Extract the variables and initializers from the let bindings. Transform to `((lambda (variables...) body...) initializer...)`. Initializers are evaluated in the surrounding environment, so sibling bindings are not visible to each other.
    
    ```scheme
    ::include{exercise-4-6.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```
