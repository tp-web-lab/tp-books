---
math: latexmath
---

Title
: Exercise

Prompt
:
    In the office move problem, how many sets of assignments are there of people to offices, both before and after the requirement that office assignments be distinct? It is very inefficient to generate all possible assignments of people to offices and then leave it to backtracking to eliminate them. For example, most of the restrictions depend on only one or two of the person-office variables, and can thus be imposed before offices have been selected for all the people. Write and demonstrate a much more efficient nondeterministic procedure that solves this problem based upon generating only those possibilities that are not already ruled out by previous restrictions. (Hint: This will require a nest of `let` expressions.)

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-41.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-41.test.scm

Solution
:
    **TP proposed solution**
    
    There are 5^5=3125 unrestricted assignments and 5!=120 distinct assignments before the remaining restrictions. Choose successive people from the remaining offices, enforcing each applicable restriction immediately, rather than generating all complete assignments and filtering afterward. This prunes the search tree before its leaves.
    
    ```scheme
    ::include{exercise-4-41.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (((3 2 4 5 1)) #t)
    ```
