---
math: latexmath
---

Title
: Exercise

Prompt
:
    Does the order of the restrictions in the office-move procedure affect the answer? Does it affect the time to find an answer? If you think it matters, demonstrate a faster program obtained from the given one by reordering the restrictions. If you think it does not matter, argue your case.

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-40.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-40.test.scm

Solution
:
    **TP proposed solution**
    
    The set of solutions is unchanged by reordering pure restrictions, but the search work can change greatly. Check one-person bounds immediately after choosing that person, and binary constraints as soon as both participants are bound. Keep expensive distinctness checks incremental. Count candidate extensions to compare orders independently of clock noise.
    
    ```scheme
    ::include{exercise-4-40.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (((3 2 4 5 1)) #t)
    ```
