---
math: latexmath
---

Title
: Exercise

Prompt
:
    Implement register machines for the following:tp-ref:{href="!sicp-index-374dbca4dacd4c0d" silent id="index-occ-3222"} procedures. Assume that the list-structure memory operations are available as machine primitives.
    a. Recursive `count-leaves`:
    
    ```scheme
    (define (count-leaves tree)
      (cond ((null? tree) 0)
            ((not (pair? tree)) 1)
            (else (+ (count-leaves (car tree))
                     (count-leaves (cdr tree))))))
    ```
    
    b. Recursive `count-leaves` with explicit counter:
    
    ```scheme
    (define (count-leaves tree)
      (define (count-iter tree n)
        (cond ((null? tree) n)
              ((not (pair? tree)) (+ n 1))
              (else (count-iter (cdr tree)
                                (count-iter (car tree) n)))))
      (count-iter tree 0))
    ```

Context
: [Original page](../30-5-3-storage-allocation-and-garbage-collection.md)

Source
: [Editable project](exercise-5-21.json)

Query
: `(run-exercise)`

Feedback
: exercise-5-21.test.scm

Solution
:
    **TP proposed solution**
    
    For recursive count-leaves, distinguish null, non-pair leaf and pair; save the second subtree and continuation while counting the first, then add both counts. For the accumulator version thread a count register through both traversals, incrementing it at leaves. The accumulator removes pending additions, but a stack or explicit work list is still needed to remember unexplored branches.
    
    ```scheme
    ::include{exercise-5-21.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    4
    ```
