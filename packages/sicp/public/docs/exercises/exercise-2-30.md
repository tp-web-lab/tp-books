---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a procedure`square-tree` analogous to the `square-list`procedure of exercise 2.21. That is, `square-tree` should behave as follows:
    
    ::: tp-scheme {mode="simple" id="example-046" title="Example 46" filename="example-046.scm" src="examples/example-046.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    (1 (4 (9 16) 25) (36 49))
    ```
    
    </details>
    
    Define `square-tree` both directly (i.e., without using any higher-order procedures) and also by using `map` and recursion.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.30: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.30: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-30.test.scm

Solution
:
    **TP proposed solution**
    
    The direct tree walk distinguishes null, pair and leaf; square leaves and cons the recursively transformed car and cdr. The map version maps a function that recursively handles sublists and squares atomic elements. Preserve the tree structure, including empty sublists.
    
    ```scheme
    ::include{exercise-2-30.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 (4 (9 16) 25) (36 49))
    ```
