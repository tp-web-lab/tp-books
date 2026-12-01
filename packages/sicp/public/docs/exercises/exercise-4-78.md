---
math: latexmath
---

Title
: Exercise

Prompt
:
    In section 4.4.3 we saw that:tp-ref:{href="!sicp-index-ef6b98b094bd24e5" silent id="index-occ-2951"}:tp-ref:{href="!sicp-index-34f2d4dceffaa712" silent id="index-occ-2952"}:tp-ref:{href="!sicp-index-dd1073c04eeb6892" silent id="index-occ-2953"}:tp-ref:{href="!sicp-index-93ea628096dbcd7e" silent id="index-occ-2954"} `not` and:tp-ref:{href="!sicp-index-7a08f98abbc7e8ec" silent id="index-occ-2955"} `lisp-value` can cause the query language to give "wrong" answers if these filtering operations are applied to frames in which variables are unbound. Devise a way to fix this shortcoming. One idea is to perform the filtering in a "delayed" manner by appending to the frame a "promise" to filter that is fulfilled only when enough variables have been bound to make the operation possible. We could wait to perform filtering until all other operations have been performed. However, for efficiency's sake, we would like to perform filtering as soon as possible so as to cut down on the number of intermediate frames generated.

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-78.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-78.test.scm

Solution
:
    **TP proposed solution**
    
    Keep unresolved not/lisp-value goals pending for each frame. Select an executable goal, propagate its bindings, and reconsider the pending filters. A filter runs once its variables are bound. If no remaining goal can provide the missing bindings, report the unresolved filter.
    
    ```scheme
    ::include{exercise-4-78.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1
    ```
