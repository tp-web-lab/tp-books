---
math: latexmath
---

Title
: Exercise

Prompt
:
    Modify the `pairs`procedure so that `(pairs integers integers)` will produce the stream of *all* pairs of integers :latexmath:`(i,j)` (without the condition :latexmath:`i \leq j`). Hint: You will need to mix in an additional stream.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.67: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.67: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-67.test.scm

Solution
:
    **TP proposed solution**
    
    After (S0,T0), fairly interleave the remaining first row `(S0,Tj)`, the remaining first column `(Si,T0)`, and recursive pairs of both tails. This covers all ordered pairs without restricting i≤j; fair interleaving ensures that no infinite row starves the other parts.
    
    ```scheme
    ::include{exercise-3-67.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
