---
math: latexmath
---

Title
: Exercise

Prompt
:
    Newton's method for:tp-ref:{href="!sicp-index-4a2ef462e55494e9" silent id="index-occ-0291"}:tp-ref:{href="!sicp-index-1ffff0fdc190b2ea" silent id="index-occ-0292"} cube roots is based on the fact that if :latexmath:`y` is an approximation to the cube root of :latexmath:`x`, then a better approximation is given by the value
    
    
    
    ```latexmath
    \begin{array}{lll}
    \dfrac{x/y^{2}+2y} {3}
    \end{array}
    ```
    
    
    
    Use this formula to implement a cube-root procedure analogous to the square-root procedure. (In section 1.3.4 we will see how to implement Newton's method in general as an abstraction of these square-root and cube-root procedures.)

Context
: [Original page](../07-1-1-the-elements-of-programming.md)

Program
:
    ```scheme
    ; Exercise 1.8: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    
    (define (run-exercise)
      (error "Exercise 1.8: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-1-8.test.scm

Solution
:
    **TP proposed solution**
    
    Use `(/ (+ (/ x (* y y)) (* 2 y)) 3)` as the improvement. Iterate until successive guesses agree to a relative tolerance, starting at 1 for positive x and -1 for negative x. Handle x=0 separately. Cubing the resulting approximation should recover x within the tolerance.
    
    ```scheme
    ::include{exercise-1-8.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (#t #t)
    ```
