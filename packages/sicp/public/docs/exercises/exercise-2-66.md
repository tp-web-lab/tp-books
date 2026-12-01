---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement the `lookup`procedure for the case where the set of records is structured as a binary tree, ordered by the numerical values of the keys.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.66: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.66: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-66.test.scm

Solution
:
    **TP proposed solution**
    
    At an empty tree report failure. Compare the requested key to the entry key: return the record on equality, search the left subtree if smaller and the right if larger. A balanced tree gives logarithmic search depth; an unbalanced tree may still take linear time.
    
    ```scheme
    ::include{exercise-2-66.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (3 . c)
    ```
