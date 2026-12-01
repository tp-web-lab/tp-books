---
math: latexmath
---

Title
: Exercise

Prompt
:
    Suppose we want to have a polynomial system that is efficient for both sparse and dense polynomials. One way to do this is to allow both kinds of term-list representations in our system. The situation is analogous to the complex-number example of section 2.4, where we allowed both rectangular and polar representations. To do this we must distinguish different types of term lists and make the operations on term lists generic. Redesign the polynomial system to implement this generalization. This is a major effort, not a local change.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.90: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.90: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-90.test.scm

Solution
:
    **TP proposed solution**
    
    Tag term lists as sparse or dense and dispatch first-term, rest-terms, adjoin-term and empty-termlist? through a common interface. Keep polynomial arithmetic independent of the representation. To combine differing representations, convert one to a chosen common representation or provide mixed methods; do not call sparse selectors directly on dense lists.
    
    ```scheme
    ::include{exercise-2-90.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (sparse (2 3) (1 3) (0 2))
    ```
