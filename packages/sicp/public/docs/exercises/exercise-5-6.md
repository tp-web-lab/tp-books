---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle observes that the Fibonacci machine's controller sequence has an extra `save` and an extra `restore`, which can be removed to make a faster machine. Where are these instructions?

Context
: [Original page](../28-5-1-designing-register-machines.md)

Source
: [Editable project](exercise-5-6.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-6.test.scm

Solution
:
    **TP proposed solution**
    
    After computing Fib(n-1), the original controller restores continue only to save it again immediately before computing Fib(n-2). Remove that restore/save pair and leave the continuation on the stack until after the second recursive result. Preserve the required save/restore operations for n and the first result.
    
    ```scheme
    ::include{exercise-5-6.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    21
    ```
