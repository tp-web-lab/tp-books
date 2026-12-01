---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure:tp-ref:{href="!sicp-index-603a2fc1a1c78d60" silent id="index-occ-0998"}`unique-pairs` that, given an integer :latexmath:`n`, generates the sequence of pairs :latexmath:`(i, j)` with :latexmath:`1\leq j < i\leq n`. Use `unique-pairs` to simplify the definition of `prime-sum-pairs` given above.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.40: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.40: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-40.test.scm

Solution
:
    **TP proposed solution**
    
    For each i in 1…n, map `(lambda (j) (list i j))` over 1…i-1, then flatten the results. Prime-sum-pairs filters these unique-pairs by primality of their sum and maps each to `(i j i+j)`.
    
    ```scheme
    ::include{exercise-2-40.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((2 1 3) (3 2 5) (4 1 5) (4 3 7))
    ```
