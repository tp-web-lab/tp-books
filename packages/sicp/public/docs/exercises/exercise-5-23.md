---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-5ae47e7cfcbdaa95" silent id="index-occ-3325"}:tp-ref:{href="!sicp-index-b003e28c0369fb99" silent id="index-occ-3326"}:tp-ref:{href="!sicp-index-b631262fc430592b" silent id="index-occ-3327"} Extend the evaluator to handle derived expressions such as `cond`, `let`, and so on (section 4.1.2). You may "cheat" and assume that the syntax transformers such as `cond->if` are available as machine operations.:tp-ref:{href="^5-26"}

Context
: [Original page](../31-5-4-the-explicit-control-evaluator.md)

Source
: [Editable project](exercise-5-23.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-23.test.scm

Solution
:
    **TP proposed solution**
    
    Add dispatch cases for each derived form, replace exp by the corresponding transformed expression, and jump back to eval-dispatch. Environment and continuation remain those of the original expression. The transformer may be a machine primitive as allowed by the exercise.
    
    ```scheme
    ::include{exercise-5-23.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    9
    ```
