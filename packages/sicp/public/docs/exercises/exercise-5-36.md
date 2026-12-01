---
math: latexmath
---

Title
: Exercise

Prompt
:
    What:tp-ref:{href="!sicp-index-c90a5053b412f747" silent id="index-occ-3490"}:tp-ref:{href="!sicp-index-1a43c1902c6e4c61" silent id="index-occ-3491"} order of evaluation does our compiler produce for operands of a combination? Is it left-to-right (as mandated by the ECMAScript specification), right-to-left, or some other order? Where in the compiler is this order determined? Modify the compiler so that it produces some other order of evaluation. (See the discussion of order of evaluation for the explicit-control evaluator in section 5.4.1.) How does changing the order of operand evaluation affect the efficiency of the code that constructs the argument list?

Context
: [Original page](../32-5-5-compilation.md)

Source
: [Editable project](exercise-5-36.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-36.test.scm

Solution
:
    **TP proposed solution**
    
    The argument construction in the book’s compiler starts with the last operand, so operand evaluation is right-to-left. To make it left-to-right, compile operand expressions in their source order and append each result to the argument list (or build a reversed accumulator and reverse once before application). Preserve registers around each operand according to the actual dependencies; changing only the final list order does not change evaluation order.
    
    ```scheme
    ::include{exercise-5-36.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2)
    ```
