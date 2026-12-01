---
math: latexmath
---

Title
: Exercise

Prompt
:
    Many languages support a variety of iteration constructs, such as:tp-ref:{href="!sicp-index-c9496dd9d0ff1f44" silent id="index-occ-2360"}:tp-ref:{href="!sicp-index-51801ed1c74188fe" silent id="index-occ-2361"} `do`, `for`, `while`, and `until`. In Scheme, iterative processes can be expressed in terms of ordinary procedure calls, so special iteration constructs provide no essential gain in computational power. On the other hand, such constructs are often convenient. Design some iteration constructs, give examples of their use, and show how to implement them as derived expressions.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-9.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-9.test.scm

Solution
:
    **TP proposed solution**
    
    Express a while loop as a fresh local recursive procedure that tests the condition, runs the body and calls itself. until negates the termination test. for additionally initializes its bindings and performs updates between iterations. Use fresh identifiers and tail calls, and specify update order explicitly.
    
    ```scheme
    ::include{exercise-4-9.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    5
    ```
