---
math: latexmath
---

Title
: Exercise

Prompt
:
    Give a :latexmath:`\Theta(n)` implementation of:tp-ref:{href="!sicp-index-987f9c5c5b1b9da7" silent id="index-occ-1158"} `union-set` for sets represented as ordered lists.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.62: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.62: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-62.test.scm

Solution
:
    **TP proposed solution**
    
    Merge the two ordered lists. If heads agree, output one and advance both; otherwise output the smaller and advance that list. When either is empty append the other. Each element is visited at most once, giving linear time.
    
    ```scheme
    ::include{exercise-2-62.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4 5)
    ```
