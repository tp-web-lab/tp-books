---
math: latexmath
---

Title
: Exercise

Prompt
:
    Define a generic predicate:tp-ref:{href="!sicp-index-7268b68dd15cda1d" silent id="index-occ-1384"}:tp-ref:{href="!sicp-index-0e88fa248cd299a1" silent id="index-occ-1385"} `=zero?` that tests if its argument is zero, and install it in the generic arithmetic package. This operation should work for ordinary numbers, rational numbers, and complex numbers.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.80: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.80: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-80.test.scm

Solution
:
    **TP proposed solution**
    
    For host numbers test =0; for rationals test the numerator; for complex numbers test that both components are zero. Use generic =zero? recursively when components can themselves be generic numbers.
    
    ```scheme
    ::include{exercise-2-80.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #f)
    ```
