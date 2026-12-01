---
math: latexmath
---

Title
: Exercise

Prompt
:
    Give some examples that illustrate the difference between the streams of chapter 3 and the "lazier" lazy lists described in this section. How can you take advantage of this extra laziness?

Context
: [Original page](../24-4-2-variations-on-a-scheme-lazy-evaluation.md)

Source
: [Editable project](exercise-4-33.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-33.test.scm

Solution
:
    **TP proposed solution**
    
    Define a lazy list whose head would divide by zero but whose tail is useful. A fully lazy pair lets a client inspect that tail without forcing the head, whereas the chapter-3 cons-stream evaluates its head eagerly. Similarly, an unused divergent head need not prevent access to later structure when both fields are delayed.
    
    ```scheme
    ::include{exercise-4-33.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    7
    ```
