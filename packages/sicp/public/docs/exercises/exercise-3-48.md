---
math: latexmath
---

Title
: Exercise

Prompt
:
    Explain in detail why the:tp-ref:{href="!sicp-index-3bb1793cc5f7293d" silent id="index-occ-2010"} deadlock-avoidance method described above, (i.e., the accounts are numbered, and each process attempts to acquire the smaller-numbered account first) avoids deadlock in the exchange problem. Rewrite `serialized-exchange` to incorporate this idea. (You will also need to modify `make-account` so that each account is created with a number, which can be accessed by sending an appropriate message.)

Context
: [Original page](../20-3-4-concurrency-time-is-of-the-essence.md)

Program
:
    ```scheme
    ; Exercise 3.48: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.48: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-48.test.scm

Solution
:
    **TP proposed solution**
    
    Assign a unique number to each account, order the two accounts by that number, and acquire their serializers in increasing order. Every waiting edge then points from a lower-numbered held lock to a higher-numbered requested lock; a cycle would require a strictly increasing sequence to return to its start, which is impossible. Handle exchanging an account with itself without acquiring its lock twice.
    
    ```scheme
    ::include{exercise-3-48.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (20 10)
    ```
