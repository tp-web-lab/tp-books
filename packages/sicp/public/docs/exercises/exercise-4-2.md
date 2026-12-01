---
math: latexmath
---

Title
: Exercise

Prompt
:
    Louis Reasoner plans to reorder the `cond` clauses in `eval` so that the clause for:tp-ref:{href="!sicp-index-aa915efb4da4f6db" silent id="index-occ-2340"} procedure applications appears before the clause for assignments. He argues that this will make the interpreter more efficient: Since programs usually contain more applications than assignments, definitions, and so on, his modified `eval` will usually check fewer clauses than the original `eval` before identifying the type of an expression.
    a. What is wrong with Louis's plan? (Hint: What will Louis's evaluator do with the expression `(define x 3)`?)
    b. Louis is upset that his plan didn't work. He is willing to go to any lengths to make his evaluator recognize procedure applications before it checks for most other kinds of expressions. Help him by changing the:tp-ref:{href="!sicp-index-43aa93be5e933bf6" silent id="index-occ-2341"} syntax of the evaluated language so that procedure applications start with `call`. For example, instead of `(factorial 3)` we will now have to write `(call factorial 3)` and instead of `(+ 1 2)` we will have to write `(call + 1 2)`.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-2.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-2.test.scm

Solution
:
    **TP proposed solution**
    
    An arbitrary pair is currently recognized as an application, so testing application? first misclassifies assignments and definitions. Introduce an explicit call tag, recognize `(call operator operand ...)`, and let operator select cadr and operands select cddr. Then application dispatch can precede the other tagged forms without swallowing them.
    
    ```scheme
    ::include{exercise-4-2.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```
