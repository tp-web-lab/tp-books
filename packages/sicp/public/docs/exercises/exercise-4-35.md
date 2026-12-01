---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the driver loop for the evaluator so that lazy pairs and lists will print in some reasonable way. (What are you going to do about infinite lists?) You may also need to modify the representation of lazy pairs so that the evaluator can identify them in order to print them.

Context
: [Original page](../24-4-2-variations-on-a-scheme-lazy-evaluation.md)

Source
: [Editable project](exercise-4-35.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-35.test.scm

Solution
:
    **TP proposed solution**
    
    Tag lazy pairs distinctly and have user-print traverse them through the lazy selectors. Limit depth and the number of printed elements, emitting an ellipsis beyond the limit. Also detect already visited pair identities where possible. This displays finite prefixes of infinite lists without forcing unbounded computation; an error in a forced head is still a real error.
    
    ```scheme
    ::include{exercise-4-35.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4 …)
    ```
