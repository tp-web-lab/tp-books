---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure that examines a list and:tp-ref:{href="!sicp-index-c57470161ff5bec2" silent id="index-occ-1726"} determines whether it contains a cycle, that is, whether a program that tried to find the end of the list by taking successive `cdr`s would go into an infinite loop. Exercise 3.13 constructed such lists.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.18: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.18: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-18.test.scm

Solution
:
    **TP proposed solution**
    
    Traverse successive cdr links while recording their pair identities. A null tail means no cycle; encountering an already recorded pair means a cycle. Reject or separately classify an improper atomic tail. This algorithm uses linear extra storage.
    
    ```scheme
    ::include{exercise-3-18.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#f #t)
    ```
