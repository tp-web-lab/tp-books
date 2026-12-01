---
math: latexmath
---

Title
: Exercise

Prompt
:
    The `integral`procedure used above was analogous to the "implicit" definition of the infinite stream of integers in section 3.5.2. Alternatively, we can give a definition of `integral` that is more like `integers-starting-from` (also in section 3.5.2)::tp-ref:{href="!sicp-index-ea71fa937bfe17b9" silent id="index-occ-2209"}
    
    ```scheme
    (define (integral integrand initial-value dt)
      (cons-stream initial-value
                   (if (stream-null? integrand)
                       the-empty-stream
                       (integral (stream-cdr integrand)
                                 (+ (* dt (stream-car integrand))
                                    initial-value)
                                 dt))))
    ```
    
    When used in systems with loops, this procedure has the same problem as does our original version of `integral`. Modify the procedure so that it expects the `integrand` as a delayed argument and hence can be used in the `solve`procedure shown above.

Context
: [Original page](../21-3-5-streams.md)

Program
:
    ```scheme
    ; Exercise 3.77: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define (integral integrand initial-value dt)
    ;   (cons-stream initial-value
    ;                (if (stream-null? integrand)
    ;                    the-empty-stream
    ;                    (integral (stream-cdr integrand)
    ;                              (+ (* dt (stream-car integrand))
    ;                                 initial-value)
    ;                              dt))))
    
    (define (run-exercise)
      (error "Exercise 3.77: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-77.test.scm

Solution
:
    **TP proposed solution**
    
    Make the integrand parameter a delayed object. Emit initial-value first; inside the delayed tail force the integrand, stop if it is empty, otherwise recur with its delayed tail and initial-value+dt*head. Delaying the access to the integrand permits feedback definitions such as solve.
    
    ```scheme
    ::include{exercise-3-77.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (1 11/10 121/100 1331/1000)
    ```
