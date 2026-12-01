---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle tests the lazy list implementation given above by evaluating the expression
    
    ```scheme
    (car '(a b c))
    ```
    
    To his surprise, this produces an error. After some thought, he realizes that the "lists" obtained by reading in quoted expressions are different from the lists manipulated by the new definitions of `cons`,`car`, and `cdr`. Modify the evaluator's treatment of quoted expressions so that quoted lists typed at the driver loop will produce true lazy lists.

Context
: [Original page](../24-4-2-variations-on-a-scheme-lazy-evaluation.md)

Source
: [Editable project](exercise-4-34.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-34.test.scm

Solution
:
    **TP proposed solution**
    
    A quoted host list is made of ordinary pairs, while the lazy pair selectors expect the new representation. Translate quoted lists recursively into applications of the lazy cons constructor, quoting atomic elements. Use hygienic/internal access to the constructor so a user binding named cons does not accidentally change quotation semantics.
    
    ```scheme
    ::include{exercise-4-34.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    b
    ```
