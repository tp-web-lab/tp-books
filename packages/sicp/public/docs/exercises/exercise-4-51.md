---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement a new special form `ramb` that is like `amb` except that it searches alternatives in a random order, rather than from left to right. Show how this can help with Alyssa's problem in exercise 4.50.

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-51.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-51.test.scm

Solution
:
    **TP proposed solution**
    
    In analyze-ramb, analyze the alternatives, create a fresh random permutation of them for each evaluation, then try that finite permutation using the ordinary amb success/failure continuations. A permutation visits each alternative once; repeatedly choosing a random index could repeat branches and omit others.
    
    ```scheme
    ::include{exercise-4-51.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
