---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement the:tp-ref:{href="!sicp-index-883a033961ee2ac9" silent id="index-occ-1150"} `union-set` operation for the unordered-list representation of sets.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.59: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.59: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-59.test.scm

Solution
:
    **TP proposed solution**
    
    If set1 is empty return set2. Otherwise union its tail with set2 and adjoin the first element only when it is not already present. This removes duplicate membership and takes quadratic time in the worst case for unordered lists.
    
    ```scheme
    ::include{exercise-2-59.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4)
    ```
