---
math: latexmath
---

Title
: Exercise

Prompt
:
    Use the results of exercises 2.63 and 2.64 to give :latexmath:`\Theta(n)` implementations of:tp-ref:{href="!sicp-index-9912479bdc419824" silent id="index-occ-1191"} `union-set` and:tp-ref:{href="!sicp-index-2f08c9b8e657ca8e" silent id="index-occ-1192"} `intersection-set` for sets implemented as (balanced) binary trees.:tp-ref:{href="^2-41"}

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.65: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.65: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-65.test.scm

Solution
:
    **TP proposed solution**
    
    Convert both trees to sorted lists with tree->list-2, perform the linear ordered-list union or intersection, then rebuild with list->tree. Conversion, merging and rebuilding each take linear time; repeated insertion into a tree is unnecessary.
    
    ```scheme
    ::include{exercise-2-65.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4 5)
    ```
