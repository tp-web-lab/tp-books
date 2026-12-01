---
math: latexmath
---

Title
: Exercise

Prompt
:
    Generalizing one- and two-dimensional tables, show how to implement a table in which values are stored under an:tp-ref:{href="!sicp-index-b005bf71d9a6b4e8" silent id="index-occ-1795"} arbitrary number of keys and different values may be stored under different numbers of keys. The `lookup` and `insert!`procedures should take as input a list of keys used to access the table.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.25: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.25: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-25.test.scm

Solution
:
    **TP proposed solution**
    
    Represent each node by an optional value plus a table of children keyed by the next key. Walk the key list recursively, creating missing children on insertion. Store an explicit value-present flag so a prefix can simultaneously hold a value and have children, and so #f can be a stored value.
    
    ```scheme
    ::include{exercise-3-25.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2)
    ```
