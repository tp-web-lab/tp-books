---
math: latexmath
---

Title
: Exercise

Prompt
:
    Scheme allows an additional syntax for:tp-ref:{href="!sicp-index-84298d479db46250" silent id="index-occ-2348"}:tp-ref:{href="!sicp-index-14dc90c013a3bfa8" silent id="index-occ-2349"}:tp-ref:{href="!sicp-index-c9496dd9d0ff1f44" silent id="index-occ-2350"} `cond` clauses, `(`*test*`=>`*recipient*`)` If *test* evaluates to a true value, then *recipient* is evaluated. Its value must be a procedure of one argument; this procedure is then invoked on the value of the *test*, and the result is returned as the value of the `cond` expression. For example
    
    ```scheme
    (cond ((assoc 'b '((a 1) (b 2))) => cadr)
          (else false))
    ```
    
    returns 2. Modify the handling of `cond` so that it supports this extended syntax.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-5.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-5.test.scm

Solution
:
    **TP proposed solution**
    
    Expand a recipient clause by evaluating its test into a fresh temporary. If that value is true, evaluate and call the recipient with it; otherwise evaluate the expansion of the remaining clauses. Do not substitute the test expression twice. Reject recipient clauses with an invalid number of expressions and keep else last.
    
    ```scheme
    ::include{exercise-4-5.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    25
    ```
