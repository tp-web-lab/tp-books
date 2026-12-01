---
math: latexmath
---

Title
: Exercise

Prompt
:
    Demonstrate that Lem is right. Investigate the behavior of the system on a variety of arithmetic expressions. Make some intervals :latexmath:`A` and :latexmath:`B`, and use them in computing the expressions :latexmath:`A/A` and :latexmath:`A/B`. You will get the most insight by using intervals whose width is a small percentage of the center value. Examine the results of the computation in center-percent form (see exercise 2.12).

Context
: [Original page](../11-2-1-introduction-to-data-abstraction.md)

Program
:
    ```scheme
    ; Exercise 2.14: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.14: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-14.test.scm

Solution
:
    **TP proposed solution**
    
    For a positive non-degenerate interval A, A/A is [lower(A)/upper(A),upper(A)/lower(A)], not [1,1]. The arithmetic treats the two occurrences independently and loses their correlation. The formula using reciprocal sums mentions each uncertain resistance once, so it usually gives a tighter enclosure. Compare actual endpoint enclosures, not just rounded centers.
    
    ```scheme
    ::include{exercise-2-14.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
