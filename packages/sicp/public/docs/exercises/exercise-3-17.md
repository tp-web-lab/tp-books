---
math: latexmath
---

Title
: Exercise

Prompt
:
    Devise a correct version of the `count-pairs`procedure of exercise 3.16 that returns the number of distinct pairs in any structure. (Hint: Traverse the structure, maintaining an auxiliary data structure that is used to keep track of which pairs have already been counted.)

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.17: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.17: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-17.test.scm

Solution
:
    **TP proposed solution**
    
    Maintain a set of pair identities already visited. An atom or previously visited pair contributes zero. Otherwise record the pair before recursively counting car and cdr, then add one. Recording before descent handles cycles. Use memq, not structural equal?, to distinguish shared cells.
    
    ```scheme
    ::include{exercise-3-17.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    2
    ```
