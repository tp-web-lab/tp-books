---
math: latexmath
---

Title
: Exercise

Prompt
:
    Redefine `count-leaves` from section 2.2.2 as an accumulation::tp-ref:{href="!sicp-index-ec8dcacdd459d93a" silent id="index-occ-0970"}
    
    ```scheme
    (define (count-leaves t)
       (accumulate ?? ?? (map ?? ??)))
    ```

Context
: [Original page](../12-2-2-hierarchical-data-and-the-closure-property.md)

Program
:
    ```scheme
    ; Exercise 2.35: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (count-leaves t)
    ;    (accumulate ?? ?? (map ?? ??)))
    
    (define (run-exercise)
      (error "Exercise 2.35: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-35.test.scm

Solution
:
    **TP proposed solution**
    
    Map each element to 1 when it is a leaf, to 0 when null, or to count-leaves of that element when it is a pair. Accumulate the resulting counts with + and 0. Equivalently accumulate directly while recursively counting each subtree.
    
    ```scheme
    ::include{exercise-2-35.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    4
    ```
