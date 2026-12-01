---
math: latexmath
---

Title
: Exercise

Prompt
:
    Recall:tp-ref:{href="!sicp-index-c9496dd9d0ff1f44" silent id="index-occ-2345"}:tp-ref:{href="!sicp-index-3a39299511429e1a" silent id="index-occ-2346"}:tp-ref:{href="!sicp-index-6ed313f2f9608b80" silent id="index-occ-2347"} special forms `and` and `or` from section 1.1.6:
    - `and`: The expressions are evaluated from left to right. If any expression evaluates to false, false is returned; any remaining expressions are not evaluated. If all the expressions evaluate to true values, the value of the last expression is returned. If there are no expressions then true is returned.
    - `or`: The expressions are evaluated from left to right. If any expression evaluates to a true value, that value is returned; any remaining expressions are not evaluated. If all expressions evaluate to false, or if there are no expressions, then false is returned.
    Install `and` and `or` as new special forms for the evaluator by defining appropriate syntax procedures and evaluation procedures `eval-and` and `eval-or`. Alternatively, show how to implement `and` and `or` as derived expressions.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-4.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-4.test.scm

Solution
:
    **TP proposed solution**
    
    and evaluates operands in order and returns #f immediately on a false result, otherwise the last value; empty and returns #t. or returns the first nonfalse value, otherwise #f. Direct evaluator clauses implement this without evaluating skipped operands. A derived-syntax version uses nested if expressions, binding each or operand to a fresh temporary so a successful operand is evaluated only once.
    
    ```scheme
    ::include{exercise-4-4.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #f 2 7)
    ```
