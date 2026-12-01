---
math: latexmath
---

Title
: Exercise

Prompt
:
    Give an implementation of:tp-ref:{href="!sicp-index-9fdd89d42b351757" silent id="index-occ-1157"} `adjoin-set` using the ordered representation. By analogy with `element-of-set?` show how to take advantage of the ordering to produce a procedure that requires on the average about half as many steps as with the unordered representation.

Context
: [Original page](../13-2-3-symbolic-data.md)

Program
:
    ```scheme
    ; Exercise 2.61: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.61: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-61.test.scm

Solution
:
    **TP proposed solution**
    
    For an empty ordered set return a singleton. If x equals the head, return the set; if x is smaller, cons it onto the whole set; otherwise preserve the head and recurse on the tail. Stop as soon as the insertion point is found.
    
    ```scheme
    ::include{exercise-2-61.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4 5)
    ```
