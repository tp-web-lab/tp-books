---
math: latexmath
---

Title
: Exercise

Prompt
:
    `Let*` is similar to:tp-ref:{href="!sicp-index-d027a3a0652d7af1" silent id="index-occ-2352"}:tp-ref:{href="!sicp-index-037ce91532d35f46" silent id="index-occ-2353"}:tp-ref:{href="!sicp-index-c9496dd9d0ff1f44" silent id="index-occ-2354"} `let`, except that the bindings of the `let*` variables are performed sequentially from left to right, and each binding is made in an environment in which all of the preceding bindings are visible. For example
    
    ```scheme
    (let* ((x 3)
           (y (+ x 2))
           (z (+ x y 5)))
      (* x z))
    ```
    
    returns 39. Explain how a `let*` expression can be rewritten as a set of nested `let` expressions, and write a procedure `let*->nested-lets` that performs this transformation. If we have already implemented `let` (exercise 4.6) and we want to extend the evaluator to handle `let*`, is it sufficient to add a clause to `eval` whose action is
    
    ```scheme
    (eval (let*->nested-lets exp) env)
    ```
    
    or must we explicitly expand `let*` in terms of non-derived expressions?

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-7.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-7.test.scm

Solution
:
    **TP proposed solution**
    
    Transform let* into nested one-binding let expressions, ending in the original body. The empty binding list becomes a let with no bindings (or an equivalent begin in the appropriate context). This gives each initializer access to the preceding bindings.
    
    ```scheme
    ::include{exercise-4-7.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    15
    ```
