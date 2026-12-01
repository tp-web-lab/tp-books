---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-91168cdf4266b462" silent id="index-occ-1418"} Suppose you are designing a generic arithmetic system for dealing with the tower of types shown in figure 2.25: integer, rational, real, complex. For each type (except complex), design a procedure that raises objects of that type one level in the tower. Show how to install a generic `raise` operation that will work for each type (except complex).

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.83: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.83: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-83.test.scm

Solution
:
    **TP proposed solution**
    
    Raise integer n to rational n/1, rational n/d to its real value, and real x to complex x+0i. Install raise for each source type; the top type has no raise. Preserve exact rationals until the chosen real representation requires approximation.
    
    ```scheme
    ::include{exercise-2-83.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    ((rational 2 1) (real 1/2))
    ```
