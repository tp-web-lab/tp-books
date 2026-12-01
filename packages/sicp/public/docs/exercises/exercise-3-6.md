---
math: latexmath
---

Title
: Exercise

Prompt
:
    It is useful to be able to:tp-ref:{href="!sicp-index-27c12c1b50c78bea" silent id="index-occ-1595"}:tp-ref:{href="!sicp-index-23e188a42ab89188" silent id="index-occ-1596"} reset a random-number generator to produce a sequence starting from a given value. Design a new `rand`procedure that is called with an argument that is either the symbol `generate` or the symbol `reset` and behaves as follows: `(rand 'generate)` produces a new random number; `((rand 'reset)`:latexmath:`\langle \textit{new-value} \rangle``)` resets the internal state variable to the designated *new-value*. Thus, by resetting the state, one can generate repeatable sequences. These are very handy to have when testing and debugging programs that use random numbers.

Context
: [Original page](../17-3-1-assignment-and-local-state.md)

Program
:
    ```scheme
    ; Exercise 3.6: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.6: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-6.test.scm

Solution
:
    **TP proposed solution**
    
    Close over the generator state. On generate, replace state by rand-update(state) and return it. On reset, return a procedure that sets the state to its argument. A reset followed by the same number of generate calls reproduces the sequence, provided rand-update is deterministic.
    
    ```scheme
    ::include{exercise-3-6.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
