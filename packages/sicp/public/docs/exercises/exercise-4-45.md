---
math: latexmath
---

Title
: Exercise

Prompt
:
    Exercise 2.42 described the:tp-ref:{href="!sicp-index-6ebd7a71032b4ad7" silent id="index-occ-2649"}:tp-ref:{href="!sicp-index-da3b964d62728971" silent id="index-occ-2650"}:tp-ref:{href="!sicp-index-c2f7303d6b1e61c2" silent id="index-occ-2651"}:tp-ref:{href="!sicp-index-f50c8d9f1c1d5fbd" silent id="index-occ-2652"} "eight-queens puzzle" of placing queens on a chessboard so that no two attack each other. Write a nondeterministic program to solve this puzzle.

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-45.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-45.test.scm

Solution
:
    **TP proposed solution**
    
    Choose a row for each successive column with amb. Immediately require that no existing queen shares its row or either diagonal. On reaching column n+1, return the board. Backtracking enumerates all 92 size-eight arrangements if reflections and rotations are not identified.
    
    ```scheme
    ::include{exercise-4-45.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((3 1 4 2) (2 4 1 3))
    ```
