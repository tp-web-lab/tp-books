---
math: latexmath
---

Title
: Exercise

Prompt
:
    Generalize the:tp-ref:{href="!sicp-index-7e1353bab9bf946a" silent id="index-occ-2211"} `solve-2nd` procedure of exercise 3.78 so that it can be used to solve general second-order differential equations :latexmath:`d^{2} y/dt^{2}=f(dy/dt,\, y)`.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.79: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 3.79: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-79.test.scm

Solution
:
    **TP proposed solution**
    
    Keep the two integral equations from 3.78 and define ddy by stream-map of f over dy and y. The supplied f computes the second derivative from the current derivative and position, allowing nonlinear equations.
    
    ```scheme
    ::include{exercise-3-79.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 1 99/100 97/100)
    ```
