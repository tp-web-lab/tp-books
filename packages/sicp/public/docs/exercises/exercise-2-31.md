---
math: latexmath
---

Title
: Exercise

Prompt
:
    Abstract your answer to exercise 2.30 to produce a procedure:tp-ref:{href="!sicp-index-3cb6caf219daf2c0" silent id="index-occ-0929"}`tree-map` with the property that `square-tree` could be defined as
    
    ```scheme
    (define (square-tree tree) (tree-map square tree))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.31: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (square-tree tree) (tree-map square tree))
    
    (define (run-exercise)
      (error "Exercise 2.31: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-31.test.scm

Solution
:
    **TP proposed solution**
    
    Replace the square operation in square-tree by a parameter. Define tree-map(proc,tree) by applying proc only to leaves and recursively rebuilding pairs. Then `(define (square-tree t) (tree-map (lambda (x) (* x x)) t))`.
    
    ```scheme
    ::include{exercise-2-31.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 (4 (9 16) 25) (36 49))
    ```
