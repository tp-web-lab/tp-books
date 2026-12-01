---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write an ordinary:tp-ref:{href="!sicp-index-f50c8d9f1c1d5fbd" silent id="index-occ-2643"} Scheme program to solve the office move puzzle.

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-42.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-42.test.scm

Solution
:
    **TP proposed solution**
    
    Generate permutations of the five offices with an ordinary recursive list procedure, filter them by the puzzle restrictions, and return every surviving association list. This implements the same finite search as amb without continuation-based backtracking. Keep the same edition-specific names and predicates when comparing both solvers.
    
    ```scheme
    ::include{exercise-4-42.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 2 4 5 1))
    ```
