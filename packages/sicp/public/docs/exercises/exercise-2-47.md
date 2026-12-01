---
math: latexmath
---

Title
: Exercise

Prompt
:
    Here are two possible constructors for frames::tp-ref:{href="!sicp-index-02cd27c76761a82a" silent id="index-occ-1051"}
    
    ```scheme
    (define (make-frame origin edge1 edge2)
      (list origin edge1 edge2))
    
    (define (make-frame origin edge1 edge2)
      (cons origin (cons edge1 edge2)))
    ```
    
    For each constructor supply the appropriate selectors to produce an implementation for frames.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.47: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (make-frame origin edge1 edge2)
    ;   (list origin edge1 edge2))
    ; 
    ; (define (make-frame origin edge1 edge2)
    ;   (cons origin (cons edge1 edge2)))
    
    (define (run-exercise)
      (error "Exercise 2.47: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-47.test.scm

Solution
:
    **TP proposed solution**
    
    For `(list origin edge1 edge2)`, selectors are car, cadr and caddr. For `(cons origin (cons edge1 edge2))`, they are car, cadr and cddr. The origin and first edge selectors happen to agree; the last selector is representation-dependent.
    
    ```scheme
    ::include{exercise-2-47.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((0 . 1) (0 . 1))
    ```
