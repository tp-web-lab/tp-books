---
math: latexmath
---

Title
: Exercise

Prompt
:
    We specified that a set would be represented as a list with no duplicates. Now suppose we allow duplicates. For instance, the set :latexmath:`\{1,2,3\}` could be represented as the list `(2 3 2 1 3 2 2)`. Design procedures`element-of-set?`,`adjoin-set`,`union-set`, and `intersection-set` that operate on this representation. How does the efficiency of each compare with the corresponding procedure for the non-duplicate representation? Are there applications for which you would use this representation in preference to the non-duplicate one?

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.60: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.60: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-60.test.scm

Solution
:
    **TP proposed solution**
    
    Membership remains a linear search. Adjoin becomes cons and union becomes append, since duplicates are allowed. Intersection can retain elements from the first list that belong to the second, allowing duplicates in the result. This representation benefits insertion-heavy workloads but makes lists grow and membership/intersection progressively more expensive.
    
    ```scheme
    ::include{exercise-2-60.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((1 1 2) (1 2 2 3) (2 2))
    ```
