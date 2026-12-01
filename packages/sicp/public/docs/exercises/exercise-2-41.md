---
math: latexmath
---

Title
: Exercise

Prompt
:
    Write a procedure to find all ordered triples of distinct positive integers :latexmath:`i`, :latexmath:`j`, and :latexmath:`k` less than or equal to a given integer :latexmath:`n` that sum to a given integer :latexmath:`s`.

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.41: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.41: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-41.test.scm

Solution
:
    **TP proposed solution**
    
    If “ordered triples” means i>j>k, enumerate i=1…n, j=1…i-1 and k=1…j-1, retaining i+j+k=s. If all permutations are requested, enumerate all distinct i,j,k in 1…n instead. State the convention; for decreasing triples n=6,s=10 gives (5 4 1), (6 3 1) and (5 3 2).
    
    ```scheme
    ::include{exercise-2-41.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((5 3 2) (5 4 1) (6 3 1))
    ```
