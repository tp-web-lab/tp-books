---
math: latexmath
---

Title
: Exercise

Prompt
:
    A *deque*:tp-ref:{href="!sicp-index-1213574304e47463" silent id="index-occ-1768"}:tp-ref:{href="!sicp-index-3e225d3be7bc9308" silent id="index-occ-1769"} ("double-ended queue") is a sequence in which items can be inserted and deleted at either the front or the rear. Operations on deques are the constructor `make-deque`, the predicate `empty-deque`, selectors `front-deque` and `rear-deque`, and mutators `front-insert-deque!`,`front-delete-deque!`,`rear-insert-deque!`, and `rear-delete-deque`. Show how to represent deques using pairs, and give implementations of the operations.:tp-ref:{href="^3-24"} All operations should be accomplished in :latexmath:`\Theta(1)` steps.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.23: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.23: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-23.test.scm

Solution
:
    **TP proposed solution**
    
    Use a doubly linked chain with front and rear pointers. Each node stores value, previous and next. Front/rear insertions allocate one node and update the adjacent endpoint; deletions unlink one node and clear both endpoints when deleting the sole node. These local pointer changes give constant-time operations at either end.
    
    ```scheme
    ::include{exercise-3-23.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 3 2)
    ```
