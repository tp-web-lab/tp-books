---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the office-move procedure to omit the requirement that Louis's office is not next to Cy's. How many solutions are there to this modified puzzle?

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-39.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-39.test.scm

Solution
:
    **TP proposed solution**
    
    Remove only the adjacency requirement between Louis and Cy, retaining distinct offices and all other restrictions. Enumerate every solution by repeated try-again, rather than returning only the first. A deterministic permutation solver provides an independent cross-check of the count; use the names and restrictions in this edition instead of a differently named variant of the puzzle.
    
    ```scheme
    ::include{exercise-4-39.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    5
    ```
