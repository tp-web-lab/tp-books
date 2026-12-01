---
math: latexmath
---

Title
: Exercise

Prompt
:
    Measure the number of pushes and the maximum stack depth required to compute:tp-ref:{href="!sicp-index-be7fac7c1c90cfba" silent id="index-occ-3162"} :latexmath:`n!` for various small values of :latexmath:`n` using the factorial machine shown in figure 5.11. From your data determine formulas in terms of :latexmath:`n` for the total number of push operations and the maximum stack depth used in computing :latexmath:`n!` for any :latexmath:`n > 1`. Note that each of these is a linear function of :latexmath:`n` and is thus determined by two constants. In order to get the statistics printed, you will have to augment the factorial machine with instructions to initialize the stack and print the statistics. You may want to also modify the machine so that it repeatedly reads a value for :latexmath:`n`, computes the factorial, and prints the result (as we did for the GCD machine in figure ??), so that you will not have to repeatedly invoke `get-register-contents`,`set-register-contents!`, and `start`.

Context
: [Original page](../29-5-2-a-register-machine-simulator.md)

Source
: [Editable project](exercise-5-14.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-14.test.scm

Solution
:
    **TP proposed solution**
    
    Run the recursive factorial controller on small positive n and record total pushes and maximum depth. Each non-base call saves n and continue, so both counts are 2(n-1) for the book’s base case n=1. A variant whose base case is n=0 instead gives 2n; tie the formula to the actual controller being measured.
    
    ```scheme
    ::include{exercise-5-14.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 (0 0 0)) (6 (4 4 0)) (120 (8 8 0)))
    ```
