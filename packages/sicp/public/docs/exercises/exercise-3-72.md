---
math: latexmath
---

Title
: Exercise

Prompt
:
    In a similar way to exercise 3.71 generate a stream of all numbers that can be written as the sum of two squares in three different ways (showing how they can be so written).

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.72: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.72: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-72.test.scm

Solution
:
    **TP proposed solution**
    
    Use weight i²+j² and collect runs of at least three distinct representations. Emit each qualifying weight and all its representations once. The first is 325: (1,18), (6,17), (10,15). Preserve equal-weight pairs in merge-weighted.
    
    ```scheme
    ::include{exercise-3-72.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    325
    ```
