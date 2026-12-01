---
math: latexmath
---

Title
: Exercise

Prompt
:
    Extend the grammar given above to handle more complex sentences. For example, you could extend noun phrases and verb phrases to include adjectives and adverbs, or you could handle compound sentences.:tp-ref:{href="^4-52"}

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-49.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-49.test.scm

Solution
:
    **TP proposed solution**
    
    Add vocabulary categories and parsing procedures for adjectives/adverbs. A noun phrase can consume zero or more adjectives before its noun; a verb phrase can accept adverbs at a specified position. Compound sentences consume a conjunction and another sentence. Every recursive alternative must consume input or have a finite stopping alternative, otherwise depth-first amb search can diverge.
    
    ```scheme
    ::include{exercise-4-49.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    1
    ```
