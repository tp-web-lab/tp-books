---
math: latexmath
---

Title
: Exercise

Prompt
:
    Exercise 3.69 discussed how to generate the stream of *all*:tp-ref:{href="!sicp-index-1dec7d66eaf200bf" silent id="index-occ-2630"}:tp-ref:{href="!sicp-index-690a67547ca38082" silent id="index-occ-2631"} Pythagorean triples, with no upper bound on the size of the integers to be searched. Explain why simply replacing `an-integer-between` by `an-integer-starting-from` in the procedure in exercise 4.36 is not an adequate way to generate arbitrary Pythagorean triples. Write a procedure that actually will accomplish this. (That is, write a procedure for which repeatedly typing `try-again` would in principle eventually generate all Pythagorean triples.)

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-37.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-37.test.scm

Solution
:
    **TP proposed solution**
    
    An unbounded innermost k search can run forever for one fixed i,j and never backtrack to the next pair. Instead enumerate k from an unbounded outer stream/choice and choose bounded i≤j≤k inside it. Every fixed k has finitely many possibilities, so all triples are eventually considered.
    
    ```scheme
    ::include{exercise-4-37.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 4 5))
    ```
