---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure:tp-ref:{href="!sicp-index-bc518eb8fb262f51" silent id="index-occ-0917"}:tp-ref:{href="!sicp-index-8871740302b7c53c" silent id="index-occ-0918"}`fringe` that takes as argument a tree (represented as a list) and returns a list whose elements are all the leaves of the tree arranged in left-to-right order. For example,
    
    ```scheme
    (define x (list (list 1 2) (list 3 4)))
    ```
    
    ::: tp-scheme {mode="simple" id="example-044" title="Example 44" filename="example-044.scm" src="examples/example-044.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (1 2 3 4)
    (1 2 3 4 1 2 3 4)
    ```
    
    </details>

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.28: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define x (list (list 1 2) (list 3 4)))
    
    (define (run-exercise)
      (error "Exercise 2.28: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-28.test.scm

Solution
:
    **TP proposed solution**
    
    Use three cases: null gives the empty list; an atom gives a one-element list; a pair gives the append of the fringes of its car and cdr. This handles uneven trees and preserves left-to-right leaf order.
    
    ```scheme
    ::include{exercise-2-28.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 2 3 4)
    ```
