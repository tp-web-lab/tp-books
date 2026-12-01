---
math: latexmath
---

Title
: Exercise

Prompt
:
    :tp-ref:{href="!sicp-index-19109b6328f5d3de" silent id="index-occ-1419"} Using the `raise` operation of exercise 2.83, modify the `apply-generic`procedure so that it coerces its arguments to have the same type by the method of successive raising, as discussed in this section. You will need to devise a way to test which of two types is higher in the tower. Do this in a manner that is "compatible" with the rest of the system and will not lead to problems in adding new levels to the tower.

Context
: [Original page](../15-2-5-systems-with-generic-operations.md)

Program
:
    ```scheme
    ; Exercise 2.84: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 2.84: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-2-84.test.scm

Solution
:
    **TP proposed solution**
    
    Determine the relative heights by repeatedly raising one operand until its tag matches the other or the top is reached. Raise the lower argument to the higher type and retry dispatch. If equal types still have no method, either search a deliberately supported higher common type or report failure; never loop with an identity conversion.
    
    ```scheme
    ::include{exercise-2-84.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (rational 5 2)
    ```
