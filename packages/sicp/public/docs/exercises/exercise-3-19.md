---
math: latexmath
---

Title
: Exercise

Prompt
:
    Redo exercise 3.18 using an algorithm that takes only a constant amount of space. (This requires a very clever idea.)

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.19: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.19: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-19.test.scm

Solution
:
    **TP proposed solution**
    
    Use two pointers, advancing one by one cdr and the other by two. If either reaches a non-pair tail, there is no cycle; if the pointers become eq?, there is a cycle. Check equality only after advancing from their initially identical position. Floyd’s method uses constant extra space.
    
    ```scheme
    ::include{exercise-3-19.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#f #t)
    ```
