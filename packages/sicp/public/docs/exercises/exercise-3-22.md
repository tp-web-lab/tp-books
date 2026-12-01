---
math: latexmath
---

Title
: Exercise

Prompt
:
    Instead of representing a queue as a pair of pointers, we can build a queue as a procedure:tp-ref:{href="!sicp-index-affcaa0b613f1f02" silent id="index-occ-1767"} with local state. The local state will consist of pointers to the beginning and the end of an ordinary list. Thus, the `make-queue`procedure will have the form
    
    (define (make-queue) (let ((front-ptr :latexmath:`\ldots` ) (rear-ptr :latexmath:`\ldots` )) definitions of internal procedures (define (dispatch m) :latexmath:`\ldots`) dispatch))
    
    Complete the definition of `make-queue` and provide implementations of the queue operations using this representation.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.22: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.22: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-22.test.scm

Solution
:
    **TP proposed solution**
    
    Close over front-ptr and rear-ptr in make-queue, and return a dispatcher for empty?, front, insert!, delete! and print. Insertion into an empty queue updates both pointers; other insertions splice a new tail and update rear. Deletion advances front and can clear rear when the queue becomes empty. All end operations remain constant time.
    
    ```scheme
    ::include{exercise-3-22.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (b (b))
    ```
