---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-3e1c35a21be3ec17" silent id="index-occ-1417"} Show how to generalize `apply-generic` to handle coercion in the general case of multiple arguments. One strategy is to attempt to coerce all the arguments to the type of the first argument, then to the type of the second argument, and so on. Give an example of a situation where this strategy (and likewise the two-argument version given above) is not sufficiently general. (Hint: Consider the case where there are some suitable mixed-type operations present in the table that will not be tried.)

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.82: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.82: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-82.test.scm

Solution
:
    **TP proposed solution**
    
    For each candidate target type, attempt to coerce every argument to that type, leaving already matching arguments unchanged; call a matching n-argument method when all conversions succeed. Searching only the argument types is incomplete: a method may exist at a higher type not present among the operands. A general solution searches reachable signatures in the coercion graph and guards against cycles.
    
    ```scheme
    ::include{exercise-2-82.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
