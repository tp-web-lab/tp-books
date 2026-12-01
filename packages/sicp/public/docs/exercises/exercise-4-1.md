---
math: latexmath
---

Title
: Exercise

Prompt
:
    Notice that we cannot tell whether the metacircular evaluator:tp-ref:{href="!sicp-index-ef2051db7ca5fc87" silent id="index-occ-2315"}:tp-ref:{href="!sicp-index-2a2c10d53e44c907" silent id="index-occ-2316"} evaluates operands from left to right or from right to left. Its evaluation order is inherited from the underlying Lisp: If the arguments to `cons` in `list-of-values` are evaluated from left to right, then `list-of-values` will evaluate operands from left to right; and if the arguments to `cons` are evaluated from right to left, then `list-of-values` will evaluate operands from right to left.
    
    Write a version of `list-of-values` that evaluates operands from left to right regardless of the order of evaluation in the underlying Lisp. Also write a version of `list-of-values` that evaluates operands from right to left.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-1.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-1.test.scm

Solution
:
    **TP proposed solution**
    
    For left-to-right evaluation, bind the value of the first operand with let before recursively evaluating the rest. For right-to-left, bind the recursively obtained rest first, then evaluate the first operand and cons its value onto that rest. The returned argument order remains the source order in both versions; only evaluation order changes.
    
    ```scheme
    ::include{exercise-4-1.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 2) (2 1))
    ```
